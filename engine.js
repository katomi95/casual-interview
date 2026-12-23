'use strict';
// Pure game rules. Conversation and animation never control the outcome.
const Game = (() => {
  const names = {withdraw:'カジュアル撤回', chat:'本当の雑談', normal:'通常終了', limit:'圧迫終了'};
  const kinds = {calm:'くつろぐ', counter:'切り返す', prep:'準備する', share:'一緒に', answer:'答える'};
  const targets = {self:'あなた', other:'面接官', sofa:'ソファ', coffee:'コーヒー', desk:'テーブル', board:'ボード', chair:'椅子', bean:'クッション'};
  const limit = 10, initialEase = 12;
  function start(index) {
    const state = {index, turn:0, pressure:0, ease:initialEase, promises:new Set(), flags:new Set(),
      shared:new Set(), unlocked:new Set(), history:[], phase:'ask', outcome:null};
    enter(state);
    return state;
  }
  const stage = s => Stages[s.index];
  const question = s => stage(s).questions[s.turn];
  // One source of truth for the acting, dialogue and score. A drink can
  // restore a point of ease. A fresh interview starts at full composure.
  function strain(ease) {
    return ease<=0 ? 4 : ease<=4 ? 3 : ease<=8 ? 2 : ease<initialEase ? 1 : 0;
  }
  function prompt(s) {
    const q=question(s), alt=stage(s).strain[s.turn], level=strain(s.ease);
    const hasProp=q.callback&&s.flags.has(q.callback[0]);
    const variant=level>=3 ? alt?.frayed : level===2 ? alt?.tense : null;
    const text=variant?.[0] || (level && alt?.slip) || q.text;
    const follow=hasProp ? alt?.prop?.[level-2] || q.callback[1] : variant?.[1] || q.pressureLine;
    return {text,follow};
  }
  function exchange(s,a,level) {
    const st=stage(s);
    const lines=(typeof a.lines==='function'?a.lines(s):a.lines).split('|');
    if(level<2 || a.event)return lines;
    let reaction=st.retorts[a.id]?.[level===2 ? 0 : 1];
    if(level>=3 && a.kind==='answer') reaction=st.composedAnswers[s.turn];
    if(level>=3 && a.id==='probe'+s.turn) reaction=st.cornered[s.turn];
    if(reaction) lines[lines.length%2?lines.length:lines.length-1]=reaction;
    return lines;
  }
  function enter(s) {
    s.phase='ask';
    const {promise}=question(s);
    s.fresh = !s.promises.has(promise);
    s.promises.add(promise);
  }
  function actions(s) {
    const q = question(s);
    const safe = {id:'answer'+s.turn, title:q.answerTitle, kind:'answer', relief:2, hit:0, target:'self',
      need:[], lines:q.answer, log:q.answerTitle, note:'落ち着いて答える'};
    const [title,lines]=stage(s).probes[s.turn];
    const probe={id:'probe'+s.turn,title,kind:'counter',relief:0,hit:2,target:'other',need:[],lines,log:title,note:'今回の質問を掘り下げる'};
    return [...stage(s).actions, safe,probe];
  }
  function missing(s,a) {
    return a.need.filter(key=> !s.promises.has(key) && !s.flags.has(key));
  }
  function unused(s,a) {
    return !s.flags.has(a.id) && !a.block?.some(id=>s.flags.has(id));
  }
  function available(s,a) {return unused(s,a) && !missing(s,a).length}
  function outcome(s) {
    if(s.shared.size>=3) return 'chat';
    if(s.ease<=0) return 'withdraw';
    if(s.pressure>=limit) return 'limit';
    if(s.turn>=stage(s).questions.length-1) return 'normal';
    return null;
  }
  function predict(s,a) {
    return {pressure: Math.max(0,Math.min(limit,s.pressure+question(s).weight-a.relief)),
      ease: Math.max(0,Math.min(initialEase,s.ease-a.hit))};
  }
  function act(s,id) {
    if(s.phase!=='ask') return false;
    const a=actions(s).find(a=>a.id===id);
    if(!a || !available(s,a)) return false;
    s.previousChoices=new Set(stage(s).actions.filter(item=>available(s,item)).map(item=>item.id));
    const before=s.ease, after=predict(s,a);
    const lines=exchange(s,a,strain(after.ease));
    Object.assign(s,after);
    s.phase='reply';
    s.flags.add(a.id);
    if(a.grant) s.promises.add(a.grant);
    if(a.event) s.shared.add(a.event);
    s.history.push({id,title:a.title,log:a.log,lines,before,event:a.event,grant:a.grant,
      pressure:s.pressure,ease:s.ease,weight:question(s).weight,hit:a.hit,relief:a.relief,kind:a.kind});
    s.outcome=outcome(s);
    return true;
  }
  function next(s){
    if(s.phase!=='reply')return false;
    if(s.outcome) s.phase='end';
    else {
      s.turn++;enter(s);
      s.unlocked=new Set(stage(s).actions.filter(a=>available(s,a)&&!s.previousChoices.has(a.id)).map(a=>a.id));
    }
    return true;
  }
  function record(s) {
    return {index:s.index, outcome:s.outcome, history:s.history.map(h=>({...h})),
      flags:[...s.flags], promises:[...s.promises],shared:[...s.shared],pressure:s.pressure,ease:s.ease};
  }
  return {start,stage,question,strain,prompt,actions,available,missing,unused,act,next,outcome,predict,record,names,kinds,targets,initialEase,limit};
})();
