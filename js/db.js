/* =========================================================
   DB: the browser is the database.
   IndexedDB "uxtestquest" with two object stores:
     kv        key/value  → "state" (profile, XP, best scores, badges…)
     attempts  auto-id    → one record per mission play (indexed by mission + time)
   Falls back to localStorage (+ in-memory attempts) if IndexedDB is unavailable
   (e.g. some private-browsing modes). All data stays on this device.
   ========================================================= */
const DB=(()=>{
  const NAME="uxtestquest", VER=1, LS_STATE="uxtestquest.v2", LS_ATT="uxtestquest.attempts";
  let db=null, engine="memory", memAttempts=[], saveTimer=null;

  const req=r=>new Promise((res,rej)=>{r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});
  const tx=(store,mode="readonly")=>db.transaction(store,mode).objectStore(store);
  const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}};
  const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}};

  function open(){
    return new Promise((res,rej)=>{
      if(!("indexedDB" in window)) return rej(new Error("no indexedDB"));
      const r=indexedDB.open(NAME,VER);
      r.onupgradeneeded=()=>{
        const d=r.result;
        if(!d.objectStoreNames.contains("kv")) d.createObjectStore("kv");
        if(!d.objectStoreNames.contains("attempts")){
          const a=d.createObjectStore("attempts",{keyPath:"id",autoIncrement:true});
          a.createIndex("mission","mission"); a.createIndex("at","at");
        }
      };
      r.onsuccess=()=>{clearTimeout(t);res(r.result);}; r.onerror=()=>rej(r.error); r.onblocked=()=>rej(new Error("blocked"));
      const t=setTimeout(()=>rej(new Error("indexedDB open timed out")),4000);   // never let a stuck IDB block the app
    });
  }

  async function init(){
    try{
      db=await open(); engine="indexeddb";
      let st=await req(tx("kv").get("state"));
      if(!st){                                   // one-time migration from the localStorage version
        const old=lsGet(LS_STATE);
        if(old){ st=old; await req(tx("kv","readwrite").put(old,"state")); try{localStorage.removeItem(LS_STATE);}catch(e){} }
      }
      return st||null;
    }catch(e){
      db=null;
      engine=lsSet("uxtestquest.probe",1)?"localstorage":"memory";
      memAttempts=lsGet(LS_ATT)||[];
      return lsGet(LS_STATE);
    }
  }

  /* debounced so rapid XP changes coalesce into one write */
  function saveState(state){
    clearTimeout(saveTimer);
    const snap=JSON.parse(JSON.stringify(state));
    saveTimer=setTimeout(()=>{
      if(db) tx("kv","readwrite").put(snap,"state");
      else if(engine==="localstorage") lsSet(LS_STATE,snap);
    },120);
  }
  function flush(state){ clearTimeout(saveTimer); if(db) tx("kv","readwrite").put(JSON.parse(JSON.stringify(state)),"state"); else if(engine==="localstorage") lsSet(LS_STATE,state); }

  async function addAttempt(rec){
    rec=Object.assign({at:Date.now()},rec);
    if(db){ rec.id=await req(tx("attempts","readwrite").add(rec)); }
    else { rec.id=(memAttempts.at(-1)?.id||0)+1; memAttempts.push(rec); if(engine==="localstorage") lsSet(LS_ATT,memAttempts.slice(-500)); }
    return rec;
  }
  async function attempts(mission){
    if(db){
      const s=tx("attempts");
      const all=mission?await req(s.index("mission").getAll(mission)):await req(s.getAll());
      return all.sort((a,b)=>a.at-b.at);
    }
    return memAttempts.filter(a=>!mission||a.mission===mission);
  }
  async function exportAll(state){
    return {app:"UX Test Quest",format:1,exportedAt:new Date().toISOString(),state:JSON.parse(JSON.stringify(state)),attempts:await attempts()};
  }
  async function importAll(data){
    if(!data||data.app!=="UX Test Quest"||!data.state) throw new Error("This file isn't a UX Test Quest backup.");
    const atts=Array.isArray(data.attempts)?data.attempts:[];
    if(db){
      const t=db.transaction(["kv","attempts"],"readwrite");
      t.objectStore("kv").put(data.state,"state");
      const a=t.objectStore("attempts"); a.clear(); atts.forEach(r=>a.put(r));
      await new Promise((res,rej)=>{t.oncomplete=res;t.onerror=()=>rej(t.error);});
    } else { memAttempts=atts; lsSet(LS_STATE,data.state); lsSet(LS_ATT,atts); }
    return data.state;
  }
  async function wipe(){
    if(db){
      const t=db.transaction(["kv","attempts"],"readwrite");
      t.objectStore("kv").clear(); t.objectStore("attempts").clear();
      await new Promise(res=>t.oncomplete=res);
    }
    memAttempts=[]; try{localStorage.removeItem(LS_STATE);localStorage.removeItem(LS_ATT);}catch(e){}
  }
  async function info(){
    const out={engine,persisted:null,usage:null,quota:null,count:(await attempts()).length};
    try{ if(navigator.storage?.persisted) out.persisted=await navigator.storage.persisted();
         if(navigator.storage?.estimate){const e=await navigator.storage.estimate();out.usage=e.usage;out.quota=e.quota;} }catch(e){}
    return out;
  }
  async function persist(){ try{ return navigator.storage?.persist?await navigator.storage.persist():false; }catch(e){return false;} }

  return {init,saveState,flush,addAttempt,attempts,exportAll,importAll,wipe,info,persist,get engine(){return engine;}};
})();
