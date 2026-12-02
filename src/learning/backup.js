export function buildProgressBackup({progressStore,sessionHistoryStore,exportedAt=new Date()}={}) {
  if(!progressStore||!sessionHistoryStore)throw new TypeError("Both progress stores are required.");
  const progress=progressStore.getProgress();const sessions=sessionHistoryStore.getHistory();
  if(!progress.attempts.length&&!sessions.length)return null;
  return {application:"Poker101",schemaVersion:1,exportedAt:(exportedAt instanceof Date?exportedAt:new Date(exportedAt)).toISOString(),progress:{attempts:progress.attempts},sessions};
}
