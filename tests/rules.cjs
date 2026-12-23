'use strict';
// Run from any directory with node tests/rules.cjs. No installed packages needed.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const load=file=>fs.readFileSync(path.join(__dirname,'..',file+'.js'),'utf8');
const {G,Stages,Promises}=vm.runInThisContext('(()=>{'+load('story')+'\n'+load('engine')+'\nreturn {G:Game,Stages,Promises}})()');
const routes=[
 {withdraw:'heat nick mirror probe3 rate',chat:'drinks toast hobby cat',normal:'answer0 answer1 answer2 answer3 answer4 answer5',limit:'probe0 probe1 probe2 probe3 probe4'},
 {withdraw:'weight pad slope game',chat:'beans grind pour break pad coop',normal:'answer0 answer1 answer2 answer3 answer4 answer5',limit:'probe0 probe1 probe2 probe3'},
 {withdraw:'vision swap host audit',chat:'drink3 tea past pair',normal:'answer0 answer1 answer2 answer3 answer4 answer5',limit:'probe0 probe1 probe2 probe3'}
];
// A high-pressure counter can succeed on the same action as reaching the limit.
const simultaneous=G.start(0);
for(const id of routes[0].withdraw.split(' ')){
 assert.ok(G.act(simultaneous,id));G.next(simultaneous);
}
assert.equal(simultaneous.pressure,10);
assert.equal(simultaneous.ease,0);
assert.equal(simultaneous.outcome,'withdraw');
// The same question sounds different depending on what the applicant actually did.
for(const route of ['nick heat mirror','weight pad slope','vision swap host'].entries()){
 const [index,ids]=route;
 const bold=G.start(index),quiet=G.start(index);
 assert.equal(G.strain(bold.ease),0);
 for(const [turn,id] of ids.split(' ').entries()){
   const prompt=G.prompt(bold);
   assert.ok(G.act(bold,id));
   assert.equal(G.strain(bold.ease),turn+1);
   assert.equal(bold.history.at(-1).before,bold.history.at(-2)?.ease??12);
   assert.ok(G.next(bold));
   assert.ok(G.act(quiet,'answer'+turn));G.next(quiet);
   assert.equal(G.strain(quiet.ease),0);
   assert.equal(G.question(quiet),G.question(bold));
   assert.notEqual(G.prompt(bold).text,G.prompt(quiet).text);
   assert.equal(G.prompt(quiet).text,G.question(quiet).text);
   assert.ok(prompt.follow.length);
 }
 assert.equal(G.strain(G.start(index).ease),0);
}
const refresh=G.start(0);
for(const id of ['drinks','heat','shoes']){G.act(refresh,id);G.next(refresh)}
assert.equal(G.strain(refresh.ease),2);
G.act(refresh,'toast');G.next(refresh);
assert.equal(G.strain(refresh.ease),1);
assert.equal(G.strain(simultaneous.ease),4);
for(const [index,stage] of Stages.entries()){
 assert.equal(stage.questions.length,6);
 assert.ok(stage.actions.filter(a=>a.combo).length>=3);
 const ids=new Set(stage.actions.map(a=>a.id));
 assert.equal(stage.actions.length,ids.size);
 for(const q of stage.questions){
  assert.ok(Promises[q.promise]&&q.text&&q.pressureLine&&q.answer);
  if(q.callback)assert.ok(ids.has(q.callback[0])&&q.callback[1]);
 }
 const callbacks=new Set();
 for(const a of stage.actions){
  assert.ok(G.targets[a.target]&&G.kinds[a.kind]&&a.title&&a.log&&a.lines&&a.note);
  for(const need of a.need)assert.ok(ids.has(need)||Promises[need]);
 }
 for(const [goal,route] of Object.entries(routes[index])){
  const s=G.start(index);
  assert.equal(s.promises.size,1);assert.equal(s.history.length,0);
  assert.equal(G.next(s),false);
  const locked=G.actions(s).find(a=>!G.available(s,a));
  assert.equal(G.act(s,locked.id),false);assert.equal(s.history.length,0);
  for(const id of route.split(' ')){
   assert.ok(G.act(s,id),index+' '+id+' '+goal+' '+s.outcome);
   assert.ok(!G.act(s,id));assert.ok(!G.act(s,'answer'+s.turn));
   assert.ok(G.next(s));assert.ok(!G.act(s,id));
  }
  assert.equal(s.phase,'end');assert.equal(s.outcome,goal);assert.equal(G.next(s),false);
  const rec=G.record(s);
  assert.equal(rec.history.map(h=>h.id).join(' '),route);
  assert.equal(rec.history.filter(h=>h.event).length,s.shared.size);
  assert.ok(stage.ends[goal].every(Boolean));
 }
 const tie=G.start(index);tie.turn=5;tie.pressure=10;tie.ease=0;
 assert.equal(G.outcome(tie),'withdraw');tie.shared=new Set(['a','b','c']);assert.equal(G.outcome(tie),'chat');
 tie.shared.clear();tie.ease=1;assert.equal(G.outcome(tie),'limit');
 tie.pressure=9;assert.equal(G.outcome(tie),'normal');
 // Check reachable decision states. Equivalent histories share the same flags and gauges.
 const seen=new Set(),reached=new Set(),ends=new Set(),earliest={};
 function walk(s){
  const key=[s.turn,s.pressure,s.ease,...[...s.flags].filter(k=>ids.has(k)).sort()].join(':');
  if(seen.has(key))return;seen.add(key);
  const prompt=G.prompt(s);
  assert.ok(prompt.text&&prompt.follow);
  const alt=G.question(s).callback;
  if(alt&&s.flags.has(alt[0]))callbacks.add(s.turn);
  let count=0;
  for(const a of G.actions(s)){
   if(!G.available(s,a))continue;
   count++;reached.add(a.id);
   const t={...s,promises:new Set(s.promises),flags:new Set(s.flags),shared:new Set(s.shared),history:[...s.history]};
   assert.ok(G.act(t,a.id));assert.ok(t.history.at(-1).lines.every(v=>v.trim()));
   const base=(typeof a.lines==='function'?a.lines(s):a.lines).split('|');
   assert.equal(t.history.at(-1).lines.filter((_,i)=>i%2===0).join('|'),base.filter((_,i)=>i%2===0).join('|'));
   if(a.event)assert.equal(t.history.at(-1).lines.join('|'),base.join('|'));
   assert.equal(t.pressure,G.predict(s,a).pressure);assert.equal(t.ease,G.predict(s,a).ease);
   assert.ok(G.next(t));
   if(t.outcome){
    ends.add(t.outcome);
    if(!earliest[t.outcome]||t.history.length<earliest[t.outcome].length)earliest[t.outcome]=t.history.map(h=>h.id);
   }else walk(t);
  }
  assert.ok(count>=2);
 }
 walk(G.start(index));
 for(const a of ids)assert.ok(reached.has(a),a);
 assert.equal(ends.size,4);
 assert.equal(callbacks.size,stage.questions.filter(q=>q.callback).length);
 console.log(stage.role,seen.size,'states. All actions and endings reachable.',earliest);
}
console.log('PASS');
