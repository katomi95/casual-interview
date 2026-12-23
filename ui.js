'use strict';
const app=document.querySelector('#app'), modal=document.querySelector('#modal');
const icons={
 arrow:'M4 12h16m-7-7 7 7-7 7',play:'M6 4v16l14-8Z',back:'M4 12h16M11 5l-7 7 7 7', x:'M5 5l14 14M19 5 5 19',
 retry:'M4 10a8 8 0 1 1 1 8M4 4v6h6',sound:'M3 9h4l5-4v14l-5-4H3ZM16 9q3 3 0 6M19 5q6 7 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6',
 settings:'M3 7h4m5 0h9M3 17h10m5 0h3M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
 book:'M12 6q-4-3-10-1v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 home:'m2 11 10-9 10 9M5 10v11h5v-7h4v7h5V10',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',
 calm:'M3 8h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6ZM17 9h2a3 3 0 1 1-2 5M7 2v2m5-2v2',
 counter:'M14 2 4 14h7l-1 8 10-13h-7Z',
 prep:'M4 4h16v16H4ZM8 12h8m-4-4v8',share:'M12 21S1 14 2 8a5.5 5.5 0 0 1 10-2 5.5 5.5 0 0 1 10 2c1 6-10 13-10 13Z',
 answer:'M3 4h18v13H10l-6 4v-4H3ZM8 9h8m-8 4h4',combo:'m10 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2ZM19 2v5m-2.5-2.5h5M18 16v6m-3-3h6',
 note:'M4 3h16v12l-6 6H4ZM14 21v-6h6M8 8h8m-8 4h4',
 check:'m4 12 5 5L20 6',all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 pause:'M7 5v14M17 5v14',skip:'m4 5 10 7-10 7ZM19 5v14'
};
const ic=(name)=>`<svg class="ico" viewBox="0 0 24 24" fill="${name==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
const btn=(cmd,body,cl='',label='')=>`<button data-cmd="${cmd}" class="${cl}" ${label?'aria-label="'+label+'" title="'+label+'"':''}>${body}</button>`;
const round=(cmd,icon,label)=>btn(cmd,ic(icon),'round',label);
const num=n=>String(n).padStart(2,'0');
let s,screen,filter='',results=[],prefs={volume:45,mute:false,skip:false},seen=[],found=[];
function tools(){
 return `<nav>${round('sound',prefs.mute?'mute':'sound',prefs.mute?'音を出す':'ミュート')}${round('settings','settings','設定')}</nav>`;
}
function header(){
 return `<header><div>${round('home','home','タイトルへ')}<b>カジュアル圧迫面接</b></div><div>${round('help','book','遊び方')}${tools()}</div></header>`;
}
function askCue(){
 Sound.strain(Game.strain(s.ease));
 Sound.cue(s.index===1?'thud':'paper');
 if(!prefs.skip&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const focus=s,turn=s.turn;
   setTimeout(()=>{
     if(screen==='play'&&s===focus&&s.phase==='ask'&&s.turn===turn&&!modal.open)
       Sound.cue(Game.strain(s.ease)>=3?'hesitate':Game.question(s).weight===3?'pressure3':'pressure2');
   },430);
 }
}
function begin(index){
 screen='play';document.body.dataset.view='play';filter='';s=Game.start(index);askCue();draw();
}
function gauge(left) {
 const v=left?s.pressure:s.ease, max=left?10:12;
 return `<div data-strain="${left?0:Game.strain(v)}" class="gauge ${left?'stress':'ease'}"><div><b>${left?'あなたの圧迫度':'面接官の余裕'}</b><strong><span class="prediction"></span>${v}<small> / ${max}</small></strong></div><div class="bar">${Array.from({length:max},(_,i)=>`<i class="${i<v?'on':!left&&s.phase==='reply'&&i<s.history.at(-1).before?'spent':''}"></i>`).join('')}</div></div>`;
}
function room(){
 const {html,hot}=Art.scene(s);
 return `<div data-strain="${Game.strain(s.ease)}" data-pressure="${s.phase==='ask'?Game.question(s).weight:0}" data-close="${s.index===0&&s.turn===1&&s.phase==='ask'}" data-scene="${s.phase==='reply'?s.history.at(-1).id:s.phase==='end'?s.outcome:''}" class="room ${s.phase==='reply'?'respond':''}">${html}${s.phase!=='ask'?'':hot.map(o=>
 `<button class="spot ${filter===o.key?'focus':''}" data-cmd="focus:${o.key}" aria-label="${Game.targets[o.key]}を調べる" style="left:${o.x/9.6}%;top:${o.y/4.38}%;width:${o.w/9.6}%;height:${o.h/4.38}%"><span>${Game.targets[o.key]}</span></button>`).join('')}</div>`;
}
function notePanel(){
 const q=Game.question(s),a=s.history.at(-1);
 return `<div class="notes"><div class="row"><b>${ic('note')}場の約束</b>${btn('events',ic('share')+'雑談 '+s.shared.size+' / 3','bond')}</div>
 <div class="stickers">${[...s.promises].map(id=>`<span class="${(s.phase==='ask'?s.fresh&&q.promise===id:a?.grant===id)?'new':''}">${Promises[id]}</span>`).join('')}</div>
 ${s.shared.size?`<div class="events">${[...s.shared].map(t=>'✓ '+t).join('　')}</div>`:''}</div>`;
}
function missingLabel(k){return Promises[k]?'「'+Promises[k]+'」':Game.stage(s).actions.find(a=>a.id===k).title}
function actionCard(a){
 const missing=Game.missing(s,a), lock=!!missing.length;
 const plus=n=>n>0?'−'+n:n===0?'±0':'＋'+(-n);
 const combo=a.combo?a.need.filter(k=>Promises[k]).map(k=>Promises[k]).join(' ＋ '):'';
 const kind=Game.kinds[a.kind];
 const details=lock?'必要　'+missing.map(missingLabel).join(' ＋ '):a.note;
 const prediction=Game.predict(s,a);
 const danger=prediction.pressure>=10&&prediction.ease>0&&!(a.event&&s.shared.size>=2);
 return `<button data-cmd="do:${a.id}" class="option ${a.kind}" ${lock?'disabled':''}>
 <span class="tile" aria-label="${kind}">${ic(lock?'lock':a.kind)}</span>
 <span class="words"><strong>${a.combo?ic('combo'):''}${a.title}</strong>
 <small>${s.unlocked.has(a.id)?'<em>解禁</em> ':''}${details}</small>${!lock&&combo?`<small class="mix">${combo}</small>`:''}</span>
 <span class="effects"><span>圧迫 ${plus(a.relief)}</span><span>余裕 ${plus(a.hit)}</span>${danger&&!lock?'<b>限界に到達</b>':''}</span></button>`;
}
function preview(el) {
 const [left,right]=app.querySelectorAll('.prediction');
 if(!left||!right||s.phase!=='ask')return;
 const cmd=el?.closest('button.option:not(:disabled)')?.dataset.cmd;
 if(!cmd){left.textContent=right.textContent='';return}
 const a=Game.actions(s).find(item=>item.id===cmd.split(':')[1]);
 if(!a)return;
 const after=Game.predict(s,a);
 left.textContent='実行後 '+after.pressure;
 right.textContent='実行後 '+after.ease;
}
for(const event of ['pointerover','focusin'])app.addEventListener(event,e=>preview(e.target));
app.addEventListener('pointerleave',()=>preview());
app.addEventListener('focusout',()=>preview());
function choices(){
 const all=Game.actions(s).filter(a=>Game.unused(s,a)&&(!filter||a.target===filter||(filter==='sofa'&&a.id==='shoes')||(filter==='desk'&&['game','coop'].includes(a.id))||(filter==='combo'&&a.combo)));
 const open=all.filter(a=>Game.available(s,a)).sort((a,b)=>Number(s.unlocked.has(b.id))-Number(s.unlocked.has(a.id))), locked=all.filter(a=>!Game.available(s,a));
 return `<div class="choice-head"><b>${filter==='combo'?'組み合わせ':Game.targets[filter]||'どうする？'} <small>${open.length}件</small></b>
 ${filter?btn('clear',ic('x')+'一覧に戻る','mini'):btn('focus:combo',ic('combo')+'組み合わせ','mini')}</div>
 <div class="list">${open.map(actionCard).join('')||'<p class="empty">今できる行動はありません。</p>'}
 ${locked.length?'<div class="divider">これからできること</div>'+locked.map(actionCard).join(''):''}</div>`;
}
function questionBox(){
 const q=Game.question(s),st=Game.stage(s);
 const {text,follow}=Game.prompt(s);
 const hint=s.index&&s.turn===0?'新しい会社です。前の面談の約束はリセットされました。':s.index===0?['時間制限はないよ。付箋の約束を使って、相手の余裕を0にしよう！','約束はこの面談中ずっと有効。部屋の人や物を押すと、関連する行動が見られる。','約束を組み合わせて、相手の余裕をゼロにしよう。'][s.turn]:'';
 return `<div class="talk"><div class="row"><b class="tag">${st.role}　${st.name}</b><b class="weight">${ic('counter')}今回の圧 ＋${q.weight}</b></div>
 <p class="question"><span>${text}</span><strong class="sting"><span>${follow}</span></strong></p><small>${hint||'質問の圧と行動の効果は同時に反映。圧迫度10で限界、相手の余裕0で撤回！'}</small></div>`;
}
function replyBox(){
 const h=s.history.at(-1);
 return `<div class="talk"><div class="row"><b class="tag">${ic(h.kind)}${h.title}</b><span class="weight">圧 ＋${h.weight}　軽減 −${h.relief}</span></div>
 ${h.lines.map((line,i)=>`<div class="line ${i%2?'them':''}"><b>${i%2?Game.stage(s).name:'あなた'}</b><span>${line}</span></div>`).join('')}</div>`;
}
function feedback(){
 const h=s.history.at(-1);
 const unlocked=Game.actions(s).filter(a=>Game.available(s,a)&&(a.need.includes(h.id)||a.need.includes(h.grant)));
 return `<div class="feedback"><b>${ic('check')} 面談メモ</b><p>${h.log}</p>
 ${h.event?'<div class="good">♡ '+h.event+'　雑談 '+s.shared.size+'/3</div>':''}
 ${h.grant?'<div class="good">新しい約束「'+Promises[h.grant]+'」</div>':''}
 ${!s.outcome&&unlocked.length?'<small>次から選べる行動</small>'+unlocked.map(a=>'<div>＋ '+a.title+'</div>').join(''):''}
 ${btn('next',(s.outcome?'結末を見る':'次の質問へ')+ic('arrow'),'primary go')}</div>`;
}
function draw() {
 const st=Game.stage(s);
 app.innerHTML=header()+`<div class="game"><div class="stage-line"><div><span class="no">面談 ${num(s.index+1)}</span><b>${st.company}</b></div><strong>質問　${s.turn+1} / 6</strong></div>
 <section class="play-grid"><div class="left"><div class="frame"><div class="metrics">${gauge(true)}${gauge(false)}</div>${room()}</div>
 <div aria-live="polite">${s.phase==='ask'?questionBox():replyBox()}</div></div>
 <aside>${notePanel()}<div class="picker">${s.phase==='ask'?choices():feedback()}</div></aside>
 </section></div>`;
 window.scrollTo(0,0);
}
let fromSummary=false,started=false;
const storeKey='casual-interview.v1';
function loadSave(){
 try {
  const data=JSON.parse(localStorage.getItem(storeKey));
  if(!data)return;
  if(data.prefs)Object.assign(prefs,data.prefs);
  if(Array.isArray(data.seen))seen=data.seen;
  if(Array.isArray(data.found))found=data.found;
 } catch{}
}
function save(){
 try{localStorage.setItem(storeKey,JSON.stringify({prefs,seen,found}))}catch{}
}
function sync(){
 document.body.classList.toggle('skip',prefs.skip);
 Sound.mix(prefs.volume/100,prefs.mute);
 document.querySelectorAll('[data-cmd="sound"]').forEach(b=>{
  b.innerHTML=ic(prefs.mute?'mute':'sound');
  b.title=b.ariaLabel=prefs.mute?'音を出す':'ミュート';
 });
}
function page(key,html){
 screen=key;
 document.body.dataset.view=key;
 app.innerHTML=html;
 window.scrollTo(0,0);
}
function title(){
 Sound.loop(false);started=false;
 page('title',`<div class="cover">
 <div class="theater">${Art.titleArt()}</div>
 <div class="utilities">${btn('album',ic('note')+'面談記録','secondary record')}${tools()}</div>
 <section class="menu">
 <h1 aria-label="カジュアル圧迫面接"><img alt="カジュアル圧迫面接" src="./logo.svg">${Art.stars()}</h1>
 <div class="tagline">「気軽にどうぞ」って、言いましたよね？</div>
 <div class="menu-actions">${btn('start',ic('play')+'面談をはじめる','primary start')}${btn('help',ic('book')+'遊び方','secondary help')}</div>
 </section></div>`);
}
function enterStage(i,force=false){
 const st=Stages[i];
 if(!force&&seen.includes(i)){begin(i);return}
 page('intro',header()+`<section class="center"><div class="panel intro">
 <div class="portrait color${i}">${Art.portrait(i)}</div>
 <div class="intro-text"><span class="no">面談 ${num(i+1)} / 03</span><h2>${st.theme}</h2>
 <b>${st.company} ・ ${st.name}</b><p>${st.intro}</p>
 <div class="hint">${i?'別の会社に到着。場の約束と数値はここから新しくなります。':'求人票には「お互いを知るための気軽な面談」とある。では、お言葉に甘えてみよう。'}</div>
 ${btn('begin:'+i,'入室する'+ic('arrow'),'primary go')}</div></div></section>`);
}
function finish(){
 Sound.strain(0);
 const st=Game.stage(s),key=s.outcome,end=st.ends[key];
 results[s.index]=Game.record(s);
 const id=s.index+'-'+key;
 if(!found.includes(id)){found.push(id);save()}
 if(key==='withdraw')Sound.loop(false);
 else Sound.cue(key==='chat'?'chat':'end');
 const mail=key==='chat'?`<div class="mail"><b>翌朝、${st.name}からのメール</b><p>昨日はありがとうございました。<br>採用について話し忘れたため、改めて面接のお時間をいただけますでしょうか。</p></div>`:'';
 page('end',header()+`<section class="ending"><div class="stage-line"><div><span class="no">面談 ${num(s.index+1)}</span>${st.company}</div><b>${s.turn+1} 問目</b></div>
 <div class="panel conclusion ${key}">${room()}<div class="endtext">
 <b class="tag">${Game.names[key]}</b><h2>${{withdraw:'カジュアル面談、終了。',chat:'本当に、ただの雑談。',normal:'おつかれさまでした。',limit:'圧迫度、限界。'}[key]}</h2>
 <p>${end[0]}</p><div class="line them"><b>${st.name}</b><span>${end[1]}</span></div><div class="line"><b>あなた</b><span>${end[2]}</span></div>${mail}</div></div>
 <div class="actions">${btn('retry',ic('retry')+'この面談をやり直す','secondary')}${btn('advance',(s.index===2||fromSummary?'総合リザルトへ':'次の面談へ')+ic('arrow'),'primary')}</div></section>`);
}
function summary(){
 Sound.loop(true);
 const count=key=>results.filter(t=>t.outcome===key).length;
 page('summary',header()+`<div class="summary"><h2>総合リザルト</h2>
 <p>カジュアル撤回　${count('withdraw')} 社　 / 　本当の雑談　${count('chat')} 社</p>
 <div class="records">${results.map((t,i)=>`<section class="panel">
 <div class="rec-head color${i}">${Art.portrait(i,t.outcome==='chat'?'happy':t.outcome==='withdraw'?'stiff':'smile')}<div><small>面談 ${num(i+1)} ・ ${Stages[i].role}</small>
 <h3>${Game.names[t.outcome]}</h3></div></div>
 <div class="rec-body"><b>${Stages[i].company}</b>
 <div class="rec-stats">圧迫度 ${t.pressure}/10　余裕 ${t.ease}/12　雑談 ${t.shared.length}/3</div>
 <ol>${t.history.map(h=>'<li>'+h.log+'</li>').join('')}</ol>
 ${t.outcome==='chat'?'<div class="good">採用について話し忘れた</div>':''}
 ${btn('again:'+i,ic('retry')+'再挑戦する','secondary')}</div></section>`).join('')}</div>
 <div class="actions">${btn('title','タイトルへ','secondary')}${btn('start',ic('play')+'もう一周する','primary')}</div></div>`);
}
function dialog(name,content){
 modal.innerHTML=`<div class="row"><h2 id="dialog-title">${name}</h2>${round('close','x','閉じる')}</div>${content}`;
 if(!modal.open)modal.showModal();
}
function settings(){
 dialog('設定',`<div class="setting"><label for="volume">音量　<output id="level">${prefs.volume}%</output></label>${round('sound',prefs.mute?'mute':'sound',prefs.mute?'音を出す':'ミュート')}</div>
 <input id="volume" type="range" min="0" max="100" value="${prefs.volume}">
 <label class="toggle"><input type="checkbox" id="quiet" ${prefs.mute?'checked':''}>ミュート</label>
 <label class="toggle"><input type="checkbox" id="skip" ${prefs.skip?'checked':''}>演出をスキップする</label>
 <p class="sub">音がなくても最後まで遊べます。端末の「動きを減らす」設定にも対応しています。</p>
 ${screen==='play'?btn('restart',ic('retry')+'この面談を最初から','secondary go'):''}
 ${btn('close','ゲームに戻る','primary go')}`);
}
function guide(){
 dialog('遊び方',`<div class="manual"><h3>${ic('note')} 約束はずっと有効</h3>
 <p>相手の「気軽に」をそのまま使おう。付箋は自動で増え、同じ面談の間は何度でも使えます。</p>
 <h3>${ic('counter')} 1問につき1行動、全6問</h3>
 <p>部屋の物や人を押すと、行動を絞り込めます。一覧の行動を選ぶと実行。準備や約束の組み合わせで、新しい行動が増えます。</p>
 <p>質問の圧と行動の効果を一緒に計算。自分の<b>圧迫度が10</b>で限界です。くつろぎながら切り返し、<b>相手の余裕を0</b>にして「カジュアル」を撤回させよう。</p>
 <h3>${ic('share')} 二人でくつろぐのも成功</h3>
 <p>ハートの行動を3種類選ぶと「本当の雑談」に。「雑談」ボタンで達成状況を確認できます。</p>
 <p class="sub">クリック・タップ、または Tab で選んで Enter で決定。Esc で説明や絞り込みを閉じます。各社の結果にかかわらず次へ進めます。</p></div>${btn('close','わかった','primary go')}`);
}
function events(){
 dialog('雑談のきっかけ　'+s.shared.size+'/3','<p>このうち3種類を二人で楽しむと、本当の雑談が成立します。</p>'+Game.stage(s).actions.filter(a=>a.event).map(a=>{
 const done=s.shared.has(a.event),missing=Game.missing(s,a);
 return `<div class="eventrow"><b>${ic(done?'check':'share')}${a.event}</b><p>${a.title}</p><small>${done?'達成済み':missing.length?'必要　'+missing.map(missingLabel).join(' ＋ '):'選択可能'}</small></div>`;
 }).join('')+btn('close','閉じる','primary go'));
}
function album(){
 dialog('面談記録　'+found.length+' / 12',`<p>これまでに見た結末</p>`+Stages.map((st,i)=>`<div class="eventrow"><b>${num(i+1)}　${st.company}</b><div class="stamps">${Object.entries(Game.names).map(([key,label])=>`<span class="${found.includes(i+'-'+key)?'done':''}">${found.includes(i+'-'+key)?'✓':'・'} ${label}</span>`).join('')}</div></div>`).join('')+
 (results.length===3?btn('summary','今回の総合リザルト','primary go'):'')+btn('close','閉じる','secondary go'));
}
function confirmLeave(retry){
 dialog(retry?'この面談をやり直す？':'タイトルに戻る？','<p>'+(retry?'この面談の最初の質問からやり直します。':'面談の途中経過はリセットされます。見た結末は面談記録に残ります。')+'</p>'+btn(retry?'retry':'title',retry?'やり直す':'タイトルへ','primary go')+btn('close','キャンセル','secondary go'));
}
function audioStart(){
 Sound.strain(0);
 started=true; Sound.enable();Sound.loop(true);Sound.cue('tap');
}
function onClick(cmd){
 const [op,key]=cmd.split(':');
 if(['close','title','retry','summary'].includes(op)&&modal.open)modal.close();
 switch(op){
 case 'settings':settings();break;
 case 'help':guide();break;
 case 'events':events();break;
 case 'album':album();break;
 case 'home':confirmLeave(false);break;
 case 'restart':confirmLeave(true);break;
 case 'title':title();break;
 case 'sound':
  prefs.mute=!prefs.mute;
  if(!prefs.mute&&!prefs.volume)prefs.volume=45;
  if(document.querySelector('#quiet')){document.querySelector('#quiet').checked=prefs.mute;document.querySelector('#volume').value=prefs.volume;document.querySelector('#level').value=prefs.volume+'%'}
  sync();save();
  if(started&&!prefs.mute){Sound.enable();if(!((screen==='end'||screen==='play')&&s.outcome==='withdraw'))Sound.loop(true);Sound.cue('tap')}
  break;
 case 'start':
  results=[];fromSummary=false;audioStart();enterStage(0);break;
 case 'begin':if(!seen.includes(+key)){seen.push(+key);save()}begin(+key);break;
 case 'again':fromSummary=true;audioStart();begin(+key);break;
 case 'retry':audioStart();begin(s.index);break;
 case 'advance':
  Sound.strain(0);Sound.loop(true);
  if(fromSummary||s.index===2)summary();else enterStage(s.index+1);
  break;
 case 'summary':audioStart();summary();break;
 case 'do':
  if(screen==='play'&&Game.act(s,key)){
   filter='';
   const h=s.history.at(-1), level=Game.strain(s.ease);
   if(s.outcome==='withdraw')Sound.loop(false);
   else {
    Sound.strain(s.outcome==='chat'?0:level);
    Sound.cue(level>=2&&level>Game.strain(h.before)?'slip':h.kind);
   }
   draw();
  }break;
 case 'next':
  if(screen==='play'&&Game.next(s)){
   if(s.phase==='end')finish();
   else {askCue();draw()}
  }break;
 case 'clear':case 'focus':
   filter=key||'';
   document.querySelector('.picker').innerHTML=choices();
   document.querySelector('.list').scrollTop=0;
   document.querySelectorAll('.spot').forEach(el=>el.classList.toggle('focus',el.dataset.cmd===cmd));
   if(innerWidth<821)document.querySelector('.picker').scrollIntoView({block:'start'});
   break;
 }
}
let lastPoint;
document.addEventListener('click',e=>{
 const el=e.target.closest('button[data-cmd]');
 if(!el||el.disabled)return;
 // Guard a second pointer click on a newly rendered control at the same spot.
 const repeated=e.detail>1&&lastPoint&&Math.hypot(e.clientX-lastPoint.x,e.clientY-lastPoint.y)<6;
 lastPoint=e.detail?{x:e.clientX,y:e.clientY}:null;
 if(repeated&&(el.dataset.cmd==='next'||el.dataset.cmd.startsWith('do:'))&&
    app.getAnimations?.({subtree:true}).some(a=>a.playState==='running'&&a.effect?.getTiming().iterations===1))return;
 onClick(el.dataset.cmd);
 if(e.detail===0&&!modal.open&&!el.isConnected){
   (app.querySelector('.picker button.option:not(:disabled),.feedback .go,.intro .go,.actions .primary,.menu .start')||app.querySelector('.picker .mini')||app.querySelector('button'))?.focus();
 }
});
modal.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='volume'){prefs.volume=+el.value;document.querySelector('#level').value=prefs.volume+'%'}
 if(el.id==='quiet')prefs.mute=el.checked;
 if(el.id==='skip')prefs.skip=el.checked;
 sync();save();
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!modal.open&&screen==='play'&&filter)onClick('clear');
 if(e.repeat&&['Enter',' '].includes(e.key)&&e.target.matches('button'))e.preventDefault();
});
loadSave();title();sync();
