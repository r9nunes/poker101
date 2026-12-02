import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import test from "node:test";
import {
  PROGRESS_STORAGE_KEY, SESSION_HISTORY_KEY, buildProgressBackup, createProgressStore,
  createSessionHistoryStore, parseProgressBackup, readLocalProgress,
  buildProgressImportPlan, commitProgressImport,
} from "../src/learning/index.js";

const t1="2026-12-02T12:00:00.000Z";
const t2="2026-12-02T12:01:00.000Z";

function memory(seed={}){
  const data=new Map(Object.entries(seed));let setCount=0;const failSet=new Map();let failRemove=false;
  return {data,getItem:key=>data.has(key)?data.get(key):null,
    setItem(key,value){setCount+=1;const failure=failSet.get(setCount);if(failure?.mutate)data.set(key,value);if(failure)throw Error(`set failed ${setCount}`);data.set(key,value);},
    removeItem(key){if(failRemove)throw Error("remove failed");data.delete(key);},
    failSetAt(count,{mutate=false}={}){failSet.set(count,{mutate});},failRemove(){failRemove=true;},get setCount(){return setCount;}};
}
function attempt({topic="identify-category",difficulty="beginner",isCorrect=true,recordedAt=t1}={}){return {topic,difficulty,isCorrect,recordedAt};}
function exerciseSession({id="exercise-1",results=[]}={}){return {id,format:"exercise",topics:["identify-category"],difficulty:"beginner",mode:"fixed",plannedCount:3,startedAt:t1,endedAt:t2,status:"completed",results};}
function simSession({id="sim-1",status="completed",endedAt=t2,results=[{outcome:"showdown",recordedAt:t2}]}={}){return {id,format:"simulation",topics:["guided-simulation"],difficulty:null,mode:"single-hand",plannedCount:1,startedAt:t1,endedAt,status,results};}
function backup({attempts=[attempt()],sessions=[exerciseSession()]}={}){return {application:"Poker101",schemaVersion:1,exportedAt:t2,progress:{attempts},sessions};}
const serialize=value=>JSON.stringify(value);

test("validates and imports a T-024 JSON backup into both versioned stores",()=>{
  const source=memory();const progress=createProgressStore({storage:source,now:()=>new Date(t1)});
  const history=createSessionHistoryStore({storage:source,now:()=>new Date(t1)});
  progress.recordResult({exercise:{topic:"identify-category",difficulty:"beginner"},isCorrect:true});
  const id=history.start({format:"simulation",topics:["guided-simulation"],mode:"single-hand",plannedCount:1});history.record(id,{outcome:"uncontested"});history.finish(id);
  const file=buildProgressBackup({progressStore:progress,sessionHistoryStore:history,exportedAt:new Date(t2)});
  const parsed=parseProgressBackup(JSON.stringify(file));const target=memory();const current=readLocalProgress(target);
  const plan=buildProgressImportPlan({backup:parsed,current,mode:"replace"});commitProgressImport({storage:target,plan});
  assert.deepEqual(JSON.parse(target.getItem(PROGRESS_STORAGE_KEY)).attempts,file.progress.attempts);
  assert.deepEqual(JSON.parse(target.getItem(SESSION_HISTORY_KEY)).sessions,file.sessions);
});

test("rejects malformed envelope and session domains without writing either key",()=>{
  const storage=memory({[PROGRESS_STORAGE_KEY]:"old-v1",[SESSION_HISTORY_KEY]:"old-v2"});
  const invalid=[
    {...backup(),application:"Other"},
    {...backup(),schemaVersion:2},
    {...backup(),unexpected:true},
    {...backup(),exportedAt:"2026-12-02T12:00:00Z"},
    {...backup(),progress:{attempts:[{...attempt(),difficulty:"impossible"}]}},
    {...backup(),sessions:[{...exerciseSession(),mode:"single-hand"}]},
    {...backup(),sessions:[{...simSession(),results:[{outcome:"unknown",recordedAt:t2}]}]},
    {...backup(),sessions:[{...exerciseSession(),unexpected:1}]},
  ];
  const before=[...storage.data];
  for(const value of invalid)assert.throws(()=>parseProgressBackup(JSON.stringify(value)));
  assert.deepEqual([...storage.data],before);
});

test("merge deduplicates exact V1 attempts and V2 sessions but preserves distinct records",()=>{
  const local=memory();local.setItem(PROGRESS_STORAGE_KEY,serialize({schemaVersion:1,attempts:[attempt(),attempt({recordedAt:t2})]}));
  local.setItem(SESSION_HISTORY_KEY,serialize({schemaVersion:1,sessions:[exerciseSession()]}));
  const current=readLocalProgress(local);
  const plan=buildProgressImportPlan({backup:backup({attempts:[attempt(),attempt({isCorrect:false}),attempt({recordedAt:"2026-12-02T12:02:00.000Z"})],sessions:[exerciseSession(),simSession()]}),current,mode:"merge"});
  assert.equal(plan.complete,true);assert.equal(plan.attempts.length,4);assert.equal(plan.sessions.length,2);
  assert.equal(plan.summary.attemptsDeduplicated,1);assert.equal(plan.summary.sessionsDeduplicated,1);assert.equal(plan.summary.sessionsAdded,1);
});

test("conflicting same-ID sessions require a choice and support local, backup, or a unique copy",()=>{
  const localSession=simSession({status:"incomplete",endedAt:null,results:[]});
  const imported=simSession({results:[{outcome:"showdown",recordedAt:t2}]});
  const current={attempts:[],sessions:[localSession]};const incoming=backup({attempts:[],sessions:[imported]});
  const unresolved=buildProgressImportPlan({backup:incoming,current,mode:"merge"});
  assert.equal(unresolved.complete,false);assert.equal(unresolved.conflicts.length,1);
  const keepLocal=buildProgressImportPlan({backup:incoming,current,mode:"merge",conflictChoices:{"sim-1":"local"}});
  assert.equal(keepLocal.sessions[0].status,"incomplete");
  const useBackup=buildProgressImportPlan({backup:incoming,current,mode:"merge",conflictChoices:{"sim-1":"backup"}});
  assert.equal(useBackup.sessions[0].status,"completed");
  const reservedCopy=simSession({id:"sim-1-backup-copy-1",results:[{outcome:"uncontested",recordedAt:t2}]});
  const keepBoth=buildProgressImportPlan({backup:incoming,current:{attempts:[],sessions:[localSession,reservedCopy]},mode:"merge",conflictChoices:{"sim-1":"both"}});
  assert.equal(keepBoth.sessions.length,3);assert.equal(keepBoth.sessions[2].id,"sim-1-backup-copy-2");
  const repeated=buildProgressImportPlan({backup:incoming,current:{attempts:[],sessions:keepBoth.sessions},mode:"merge"});
  assert.equal(repeated.complete,true);assert.equal(repeated.summary.sessionsDeduplicated,1);assert.equal(repeated.sessions.length,3);
});

test("replace honors empty arrays while merge with empty arrays preserves local stores",()=>{
  const current={attempts:[attempt()],sessions:[exerciseSession()]};
  const empty=backup({attempts:[],sessions:[]});
  const replace=buildProgressImportPlan({backup:empty,current,mode:"replace"});
  const merge=buildProgressImportPlan({backup:empty,current,mode:"merge"});
  assert.deepEqual(replace.attempts,[]);assert.deepEqual(replace.sessions,[]);
  assert.deepEqual(merge.attempts,current.attempts);assert.deepEqual(merge.sessions,current.sessions);
});

test("write failures roll back both keys; rollback failure reports partial keys",()=>{
  const seed={[PROGRESS_STORAGE_KEY]:"before-v1",[SESSION_HISTORY_KEY]:"before-v2"};
  for(const failureIndex of [1,2]){
    const storage=memory(seed);storage.failSetAt(failureIndex);
    const plan=buildProgressImportPlan({backup:backup(),current:{attempts:[],sessions:[],raw:{progress:"before-v1",sessions:"before-v2"}},mode:"replace"});
    assert.throws(()=>commitProgressImport({storage,plan}),/dados anteriores foram restaurados/);
    assert.equal(storage.getItem(PROGRESS_STORAGE_KEY),"before-v1");assert.equal(storage.getItem(SESSION_HISTORY_KEY),"before-v2");
  }
  const partial=memory(seed);partial.failSetAt(2,{mutate:true});partial.failSetAt(3); // restoring the failed second key also fails
  const plan=buildProgressImportPlan({backup:backup(),current:{attempts:[],sessions:[],raw:{progress:"before-v1",sessions:"before-v2"}},mode:"replace"});
  assert.throws(()=>commitProgressImport({storage:partial,plan}),error=>error.partialKeys?.includes(SESSION_HISTORY_KEY)&&/Estado parcial possível/.test(error.message));
});

test("removes newly created keys during rollback when the old stores were absent",()=>{
  const storage=memory();storage.failSetAt(2,{mutate:true});
  const plan=buildProgressImportPlan({backup:backup(),current:readLocalProgress(storage),mode:"replace"});
  assert.throws(()=>commitProgressImport({storage,plan}),/dados anteriores foram restaurados/);
  assert.equal(storage.getItem(PROGRESS_STORAGE_KEY),null);assert.equal(storage.getItem(SESSION_HISTORY_KEY),null);
});

test("reports the key whose rollback removal fails",()=>{
  const storage=memory();storage.failSetAt(2,{mutate:true});storage.failRemove();
  const plan=buildProgressImportPlan({backup:backup(),current:readLocalProgress(storage),mode:"replace"});
  assert.throws(()=>commitProgressImport({storage,plan}),error=>error.partialKeys?.includes(SESSION_HISTORY_KEY)&&/Estado parcial possível/.test(error.message));
});

test("merge planning is read-only until commit",()=>{
  const storage=memory({[PROGRESS_STORAGE_KEY]:serialize({schemaVersion:1,attempts:[attempt()]}),[SESSION_HISTORY_KEY]:serialize({schemaVersion:1,sessions:[exerciseSession()]})});
  const before=[...storage.data];const current=readLocalProgress(storage);
  buildProgressImportPlan({backup:backup(),current,mode:"merge"});
  assert.deepEqual([...storage.data],before);
});

test("does not overwrite progress changed after the import summary was prepared",()=>{
  const storage=memory();const current=readLocalProgress(storage);const plan=buildProgressImportPlan({backup:backup(),current,mode:"replace"});
  storage.setItem(PROGRESS_STORAGE_KEY,serialize({schemaVersion:1,attempts:[attempt({isCorrect:false})]}));
  const changed=storage.getItem(PROGRESS_STORAGE_KEY);
  assert.throws(()=>commitProgressImport({storage,plan}),/mudou durante a importação/);
  assert.equal(storage.getItem(PROGRESS_STORAGE_KEY),changed);assert.equal(storage.getItem(SESSION_HISTORY_KEY),null);
});

test("progress screen exposes file import, explicit mode choices, conflict review, and confirmation",async()=>{
  const [html,app]=await Promise.all([readFile("index.html","utf8"),readFile("src/app.js","utf8")]);
  assert.match(html,/id="import-backup-file" type="file" accept="\.json,application\/json"/);
  for(const id of ["import-merge","import-replace","import-conflicts","confirm-import","cancel-import"])assert.match(html,new RegExp(`id="${id}"`));
  assert.match(app,/parseProgressBackup\(await file\.text\(\)\)/);
  assert.match(app,/commitProgressImport\(\{plan:pendingImport\.plan\}\)/);
  assert.match(app,/Manter a versão local/);assert.match(app,/Usar a versão do backup/);assert.match(app,/Manter ambas como sessões separadas/);
});
