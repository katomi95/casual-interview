'use strict';
const Sound=(()=>{
 let ctx,master,music,playing=false,beat=0,nextTime=0,timer;
 let volume=.45,quiet=false,level=0;
 function strain(value) {level=value}
 function enable(){
  try{
    if(!ctx){
     ctx=new (window.AudioContext||window.webkitAudioContext)();
     master=ctx.createGain(); master.connect(ctx.destination);
     mix(volume,quiet);
    }
    if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  }catch{ctx=null}
 }
 function mix(v,m){
  volume=v;quiet=m;
  if(master)master.gain.setTargetAtTime(m?0:v*.48,ctx.currentTime,.02);
 }
 function note(n,start,duration,amp,type='sine',dest=master,slide){
  if(!ctx||ctx.state!=='running')return;
  try{
   const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime+start;
   osc.type=type;
   osc.frequency.value=440*2**((n-69)/12);
   if(slide)osc.frequency.exponentialRampToValueAtTime(slide,t+duration*.76);
   gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(amp,t+.009);
   gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
   osc.connect(gain);gain.connect(dest);osc.start(t);osc.stop(t+duration+.03);
  }catch{}
 }
 // Eight bars, syncopated electric piano, upright bass and brushed clicks.
 const chords=[[48,64,67,71,74],[45,60,64,67,71],[50,65,69,72,76],[43,59,65,69,74],
               [41,57,60,64,67],[40,59,62,67,71],[45,60,64,67,71],[43,59,65,69,74]];
 const tune=[76,79,83,81,74,76,72,71,69,72,76,74,72,71,69,74];
 function schedule(){
  if(!ctx||!playing||ctx.state!=='running')return;
  if(nextTime<ctx.currentTime-.1)nextTime=ctx.currentTime+.04;
  while(nextTime<ctx.currentTime+.18){
   const step=beat%8,bar=Math.floor(beat/8)%8,t=Math.max(.002,nextTime-ctx.currentTime),ch=chords[bar];
   if((level<3?[0,3,6]:[0]).includes(step))ch.slice(1).forEach((n,j)=>note(n,t+.008*j,step===3?.48:.95,.075,'sine',music));
   if(step===0||step===4)note(ch[0]-(step===4?5:12),t,.84,.32,'triangle',music);
   if(level<2&&(beat%16===2||beat%16===6||beat%16===9||beat%16===11))note(tune[Math.floor(beat/16)*4+[2,6,9,11].indexOf(beat%16)],t,.83,.11,'sine',music);
   if(level<3&&step%2===0)note(step%4?103:93,t,.047,.033,'triangle',music,700);
   nextTime+=step%2?.264:.36;beat=(beat+1)%64;
  }
 }
 function loop(on){
  if(!on){playing=false;clearInterval(timer);music?.disconnect();music=null;return}
  if(playing||!ctx)return;
  try{
   beat=0;playing=true;nextTime=ctx.currentTime+.04;
   music=ctx.createGain();music.connect(master);
   timer=setInterval(schedule,90);schedule();
  }catch{playing=false}
 }
 function cue(name){
  if(!ctx||quiet)return;
  if(name==='pressure2'||name==='pressure3'){
   const heavy=name==='pressure3';
   note(heavy?51:54,0,.44,.29,'triangle',master,heavy?48:72);
   note(69,0,.155,.09,'sine',master,172);
   return;
  }
  if(name==='slip'||name==='hesitate'){
   note(76,0,.18,.16);
   note(name==='slip'?69:75,.14,.26,.13,'triangle',master,name==='slip'?235:555);
   return;
  }
  if(name==='thud'){note(50,0,.42,.64,'triangle',master,39);note(70,.04,.09,.18,'triangle',master,110);return}
  const sounds={tap:[78,83],paper:[82,88],share:[72,76,79,84],counter:[55,62],calm:[79,76],prep:[65,72],chat:[72,76,79,83,86],end:[67,64,60]};
  (sounds[name]||[78]).forEach((n,i)=>note(n,i*.082,.31,.22,'sine'));
 }
 return {enable,mix,loop,cue,strain};
})();
