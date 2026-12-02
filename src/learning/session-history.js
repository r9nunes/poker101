export const SESSION_HISTORY_KEY="poker101.sessions.v2";
const SCHEMA_VERSION=1;

export function createSessionHistoryStore({storage=globalThis.localStorage,now=()=>new Date()}={}) {
  if(!storage||!["getItem","setItem"].every(k=>typeof storage[k]==="function")) throw new TypeError("storage must implement getItem and setItem.");
  const read=()=>{
    const raw=storage.getItem(SESSION_HISTORY_KEY); if(raw===null)return [];
    const env=JSON.parse(raw);
    if(!env||env.schemaVersion!==SCHEMA_VERSION||!Array.isArray(env.sessions)||!env.sessions.every(validSession)) throw new TypeError("Stored session history is malformed or unsupported.");
    return env.sessions;
  };
  const write=s=>storage.setItem(SESSION_HISTORY_KEY,JSON.stringify({schemaVersion:SCHEMA_VERSION,sessions:s}));
  const stamp=()=>{const d=now();return (d instanceof Date?d:new Date(d)).toISOString();};
  function start({format,topics=[],difficulty=null,mode=null,plannedCount=null}={}) {
    if(!["exercise","simulation"].includes(format))throw new TypeError("Unknown session format.");
    const sessions=read(); const session={id:`session-${Date.now()}-${Math.random().toString(36).slice(2,8)}`,format,topics:[...topics],difficulty,mode,plannedCount,startedAt:stamp(),endedAt:null,status:"incomplete",results:[]};
    sessions.push(session);write(sessions);return session.id;
  }
  function record(id,result){const sessions=read();const s=sessions.find(x=>x.id===id);if(!s)throw new RangeError("Unknown session.");s.results.push({...result,recordedAt:stamp()});write(sessions);}
  function finish(id,status="completed"){const sessions=read();const s=sessions.find(x=>x.id===id);if(!s)throw new RangeError("Unknown session.");s.status=status;s.endedAt=stamp();write(sessions);}
  function getHistory(){return read().map(s=>({...s,topics:[...s.topics],results:s.results.map(r=>({...r}))}));}
  return Object.freeze({start,record,finish,getHistory});
}

function validSession(s){return Boolean(s&&typeof s==="object"&&!Array.isArray(s)&&typeof s.id==="string"&&["exercise","simulation"].includes(s.format)&&Array.isArray(s.topics)&&["incomplete","completed"].includes(s.status)&&typeof s.startedAt==="string"&&Number.isFinite(Date.parse(s.startedAt))&&(s.endedAt===null||typeof s.endedAt==="string")&&Array.isArray(s.results)&&s.results.every(r=>r&&typeof r==="object"&&typeof r.recordedAt==="string"));}
