import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import test from "node:test";
import {createSessionHistoryStore,SESSION_HISTORY_KEY,buildProgressBackup,createProgressStore} from "../src/learning/index.js";
import {generateExercise} from "../src/learning/exercise-generator.js";
import {gradeExercise} from "../src/learning/exercise-grader.js";

function memory(seed={}){const data=new Map(Object.entries(seed));return {getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k),data};}

test("session history records exercise results and preserves interrupted sessions",()=>{
  const storage=memory();const store=createSessionHistoryStore({storage,now:()=>new Date("2026-12-02T12:00:00Z")});
  const id=store.start({format:"exercise",topics:["strategy-decision"],difficulty:"beginner",mode:"fixed",plannedCount:5});
  store.record(id,{topic:"strategy-decision",isCorrect:true});
  assert.equal(store.getHistory()[0].results.length,1);
  assert.equal(JSON.parse(storage.getItem(SESSION_HISTORY_KEY)).sessions[0].status,"incomplete");
  store.finish(id);assert.equal(store.getHistory()[0].status,"completed");
});

test("V1 reset does not remove simulation history and one-hand sessions retain their format",()=>{
  const storage=memory();const progress=createProgressStore({storage});const history=createSessionHistoryStore({storage});
  const id=history.start({format:"simulation",topics:["guided-simulation"],mode:"single-hand",plannedCount:1});
  history.record(id,{outcome:"showdown"});history.finish(id);progress.reset();
  const session=history.getHistory()[0];assert.equal(session.mode,"single-hand");assert.equal(session.plannedCount,1);assert.equal(session.results[0].outcome,"showdown");
});

test("session UI offers compatible formats and separate V2 history controls",async()=>{
  const html=await readFile("index.html","utf8");const app=await readFile("src/app.js","utf8");
  assert.match(html,/id="practice-format"[\s\S]*value="exercise"[\s\S]*value="simulation"/);
  assert.match(app,/format:"simulation"[\s\S]*mode:"single-hand",plannedCount:1/);
  assert.match(app,/Simulações guiadas: \$\{x\.attempts\} mãos/);
  assert.match(app,/getStore\(\)\.reset\(\)/);assert.match(app,/sessionHistory:/);
});

test("backup includes V1 attempts and V2 sessions without changing either store",()=>{
  const storage=memory();const progress=createProgressStore({storage,now:()=>new Date("2026-12-02T12:00:00Z")});
  progress.recordResult({exercise:{topic:"identify-category",difficulty:"beginner"},isCorrect:true});
  const history=createSessionHistoryStore({storage,now:()=>new Date("2026-12-02T12:00:00Z")});history.start({format:"simulation"});
  const before=[...storage.data];const backup=buildProgressBackup({progressStore:progress,sessionHistoryStore:history,exportedAt:new Date("2026-12-02T12:00:00Z")});
  assert.equal(backup.application,"Poker101");assert.equal(backup.schemaVersion,1);assert.equal(backup.progress.attempts.length,1);assert.equal(backup.sessions.length,1);assert.deepEqual([...storage.data],before);
});

test("empty backup is absent and malformed V2 history is not overwritten",()=>{
  const storage=memory({[SESSION_HISTORY_KEY]:JSON.stringify({schemaVersion:99,sessions:[]})});
  const history=createSessionHistoryStore({storage});
  assert.throws(()=>history.start({format:"exercise"}),/unsupported/);
  assert.equal(storage.getItem(SESSION_HISTORY_KEY),JSON.stringify({schemaVersion:99,sessions:[]}));
  const clean=createSessionHistoryStore({storage:memory()});
  assert.equal(buildProgressBackup({progressStore:createProgressStore({storage:memory()}),sessionHistoryStore:clean}),null);
});

test("probability and strategy occurrences grade against the source rules and legal actions",()=>{
  const p=generateExercise({topic:"probabilities",difficulty:"beginner",random:()=>0});
  assert.equal(gradeExercise(p,{percentage:p.answerKey.percentage}).isCorrect,true);
  for(const value of [0,0.34,0.67]){
    const s=generateExercise({topic:"strategy-decision",difficulty:"beginner",random:()=>value});
    assert.ok(s.scenario.actions.includes(s.answerKey.action));
    assert.equal(s.scenario.bigBlinds,100);assert.ok(s.scenario.amountToCall>=0);
    assert.match(gradeExercise(s,{action:s.answerKey.action}).explanation,/Ações legais/);
    const illegal=s.options.find(a=>!s.scenario.actions.includes(a));
    assert.equal(gradeExercise(s,{action:illegal}).isCorrect,false);
  }
});
