'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {loadApp}=require('./helpers/load-app.cjs');

test('cached account lists refresh from the server and the Accounts page renders newly added staff',async()=>{
  const {dom,t,q,wait,errors}=await loadApp('accounts');
  try{
    const db=t.LocalDB.load();
    db.accounts.push({id:'ACC-REFERENCE-TEST',username:'senna_test',nama:'SENNA',role:'STAF',password:'synthetic-test-only'});
    t.LocalDB.save(db);
    assert(!t.Store.accounts.some(a=>a.id==='ACC-REFERENCE-TEST'));
    assert(!q('#pageContent').textContent.includes('SENNA'));
    for(const kind of ['accounts','templates'])t.Store.moduleMeta[kind].from_cache=true;
    await t.ReferenceManager.ensure();
    await wait(()=>q('#pageContent').textContent.includes('SENNA'),'fresh account appears without leaving the page');
    assert(t.Store.accountOptions().some(a=>a.id==='ACC-REFERENCE-TEST'));

    const next=t.LocalDB.load();next.accounts.push({id:'ACC-REFERENCE-NEW',username:'new_test',nama:'Staf baru lain',role:'STAF',password:'synthetic-test-only'});t.LocalDB.save(next);
    const reload=q('[data-action="refresh-accounts"]');assert(reload);reload.click();
    await wait(()=>q('#pageContent').textContent.includes('Staf baru lain'),'explicit reload bypasses fresh client cache');
    assert.deepEqual(errors,[]);
  }finally{dom.window.close();}
});

test('reference refresh is deduplicated, preserves data on failures and rejects a previous session response',async()=>{
  const {dom,t}=await loadApp('accounts');const original=t.API.call;
  try{
    let count=0,release;const held=new Promise(resolve=>release=resolve);
    t.API.call=(action,...args)=>{if(action==='getReferencePack'){count++;return held;}return original(action,...args);};
    const pack={accounts:[{id:'A-NEW',nama:'New account',role:'STAF'}],templates:[],complete:true};
    const first=t.ReferenceManager.ensure({force:true}),second=t.ReferenceManager.ensure({force:true});
    release(pack);await Promise.all([first,second]);assert.equal(count,1);
    const before=JSON.stringify(t.Store.accounts);
    t.API.call=(action,...args)=>action==='getReferencePack'?Promise.reject(new Error('Koneksi uji terputus')):original(action,...args);
    await assert.rejects(t.ReferenceManager.ensure({force:true}),/Koneksi/);assert.equal(JSON.stringify(t.Store.accounts),before);

    let finish;const late=new Promise(resolve=>finish=resolve);
    t.API.call=(action,...args)=>action==='getReferencePack'?late:original(action,...args);
    const old=t.ReferenceManager.ensure({force:true});
    t.Auth.set({token:'NEW-SESSION-TEST',user:{id:'OTHER-TEST',nama:'Other user',role:'STAF'}});t.ReferenceManager.reset();t.Store.accounts=[];
    finish(pack);assert.equal(await old,false);assert.equal(t.Store.accounts.length,0);
  }finally{t.API.call=original;dom.window.close();}
});

test('expired references refresh while a warm editor still opens immediately',async()=>{
  const {dom,t,q,wait}=await loadApp('briefs');const original=t.API.call;
  try{
    let requested=0,resolve;const response=new Promise(r=>resolve=r);
    t.API.call=(action,...args)=>{if(action==='getReferencePack'){requested++;return response;}return original(action,...args);};
    for(const kind of ['accounts','templates'])t.Store.moduleMeta[kind].server_fetched_at=Date.now()-61000;
    await t.BriefModule.openForm();assert(q('#briefForm'));assert.equal(requested,1);
    resolve({accounts:[{id:'STAFF-REFRESH',nama:'Staff refreshed',role:'STAF'}],templates:[],complete:true});
    await wait(()=>t.Store.accounts.some(a=>a.id==='STAFF-REFRESH'),'server refresh completes in background');
    assert(q('#briefForm'),'background refresh preserves the open form');
  }finally{t.API.call=original;dom.window.close();}
});
