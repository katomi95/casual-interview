'use strict';
// Drawing units are shared by the lounge, the close-ups and the title.
const Art=(()=>{
const ink='#2e3041', paper='#fffdf4', skin='#ffdcba', tan='#f5ae90', navy='#384059', mint='#4dbeb4', gold='#ffcb50', red='#ff765f';
const g=(t,s,attr='')=>`<g transform="${t}" ${attr}>${s}</g>`;
const p=(d,c='none',w=4,b=ink,attr='')=>`<path d="${d}" fill="${c}" stroke="${b}" stroke-width="${w}" ${attr}/>`;
const e=(x,y,rx,ry,c,w=4,b=ink)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${b}" stroke-width="${w}"/>`;
const r=(x,y,w,h,rad,c,l=4,b=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${c}" stroke="${b}" stroke-width="${l}"/>`;
const label=(x,y,s,size,color=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="900" fill="${color}" stroke="none">${s}</text>`;
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const svg=(box,s,id='')=>`<svg ${id} xmlns="http://www.w3.org/2000/svg" viewBox="${box}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`;
const sparkle=(x,y,k=1,c=gold)=>g(`translate(${x} ${y}) scale(${k})`,p('M0 -23 Q3 -4 17 0 Q3 3 0 23 Q-4 4 -17 0 Q-4 -4 0 -23Z',c,3));
const sweat=(x,y,k=1)=>g(`translate(${x} ${y}) scale(${k})`,p('M0 -16 Q-17 4 -8 11 C4 22 18 8 0 -16Z','#89e5f5',3)+e(-4,5,2,4,paper,0),'class="drip"');
const pop=(x,y,t=0)=>g(`translate(${x} ${y}) rotate(${t})`,p('M-9 -6 L-26 -33 L-12 -38 L-3 -10Z M5 -8 L13 -32 L24 -25 L11 -4Z M16 3 L32 -6 L35 4 L18 9Z',gold,3.5));
function mug(x,y,k=1,c=paper){
  return g(`translate(${x} ${y}) scale(${k})`,r(-37,-11,24,22,10,c)+r(-31,-5,10,10,5,'#ffdab6',2)+p('M-24 -16 H24 L22 10 Q20 25 0 25 Q-22 25 -23 10Z',c)+p('M-16 -10 L-15 4 Q-15 16 0 18','none',5,'#b3dcd7')+e(0,-15,24,6,'#904c3d',3.5)+p('M-8 -29 C-18 -42 1 -43 -8 -56 M7 -31 C0 -39 16 -45 8 -50','none',4,paper,'class="steam"'));
}
function head(type,mood,options={}){
 const hr=type===1, boss=type===3, lead=type===2, me=!type, tight=mood==='tight'||mood==='panic', panic=mood==='panic', calm=mood==='calm', happy=mood==='happy', stiff=mood==='stiff';
 const hair=[ink,'#a74735','#563a49','#a3b0be'][type];
 let back=hr?p('M-80 27 C-95 -36 -67 -97 -10 -90 Q28 -100 54 -66 C89 -38 79 6 85 47 Q86 62 91 69 Q45 85 6 74 Q-35 85 -83 68 Q-91 65 -80 27Z',hair,5)+p('M-64 19 Q-75 66 -77 68 L-37 74 L55 69 L66 27Z','#753947',0):'';
 let face=p('M-63 2 Q-69 -70 -2 -72 Q66 -75 69 -9 C71 17 83 20 72 43 C61 66 26 72 -15 66 Q-62 61 -63 2Z',skin,5);
 face+=p('M-55 13 Q-43 65 27 65 Q-46 74 -55 13Z',tan,0);
 let fringe=me?
 p('M-51 35 Q-74 29 -79 -2 L-86 5 Q-97 -11 -82 -36 L-95 -36 Q-92 -54 -61 -68 Q-59 -82 -77 -93 Q-46 -100 -28 -81 Q-3 -107 46 -92 L35 -83 C74 -86 84 -50 93 -49 Q86 -42 74 -42 L83 -26 Q50 -13 24 -40 Q18 -24 -12 -17 L-8 -30 Q-21 -11 -37 -7 L-39 17 L-52 10Z',navy,5)+p('M-81 -28 Q-61 -33 -49 -56 Q-40 -45 -44 -37 Q-23 -42 -10 -60 Q6 -42 32 -50 Q64 -37 75 -45 Q66 -44 75 -29 Q42 -22 24 -45 Q10 -25 -6 -22 L-2 -38 L-38 -10 L-40 6 L-56 9 L-63 21 Q-81 2 -81 -28',ink,0)+p('M-43 -68 Q-19 -86 6 -81 L-9 -70 Q-26 -70 -43 -63 M17 -80 L32 -76 L20 -68 L9 -69','#58637b',0)
 :hr?p('M-76 9 Q-89 -51 -50 -78 Q-10 -108 32 -82 Q65 -83 78 -33 Q77 -22 67 -14 Q40 -16 22 -53 Q17 -21 -20 -13 L-16 -27 Q-24 -16 -38 -10 L-41 13 L-52 12 L-62 -2Z','#c8583e',5)+p('M-60 -39 Q-47 -74 -12 -74 Q-48 -58 -60 -39 M-41 -41 L-24 -55 L-16 -50 L-32 -38 M-8 -60 L3 -61 L-4 -51 L-14 -50 M44 -62 Q59 -59 64 -39','#ff9964',0)+p('M-63 -19 L-43 -30 M-59 -10 L-39 -21','none',5,gold)
 :lead?p('M-50 25 Q-82 32 -78 3 Q-100 -4 -78 -31 Q-101 -59 -68 -63 Q-74 -95 -38 -83 Q-21 -113 3 -89 Q28 -107 41 -82 Q69 -89 65 -65 Q96 -67 77 -39 Q87 -17 61 -20 Q49 -13 36 -35 Q18 -15 -2 -26 Q-28 -4 -33 -23 L-39 8Z',hair,5)+p('M-53 -55 Q-51 -69 -35 -62 M-23 -71 Q-10 -81 0 -70 M22 -69 Q33 -73 38 -61','none',6,'#926070')
 :p('M-52 29 Q-95 -4 -68 -56 Q-59 -77 -37 -74 Q-9 -109 69 -90 L51 -80 Q72 -80 85 -70 Q73 -34 11 -43 Q-21 -44 -29 -25 L-37 10Z',hair,5)+p('M-62 -23 Q-60 -57 -35 -61 M-29 -64 Q-6 -86 38 -82 M-21 -54 Q12 -71 65 -69','none',7,paper);
 const level=options.level||0;
 const pressure=options.pressure||0;
 // Only during a question, the smile stays put while the eyes and posture change.
 const shadow=pressure&&level<2?g('',p('M-45 -47 L-13 -63 Q56 -74 65 -25 Q69 -8 69 7 Q21 23 -45 12Z','url(#brow-shade)',0)+repeat(6,n=>p('M'+(-35+n*5)+' -19 l-1 '+(31-2*n),'none',1.5,'#42385680')),'class="cold"'):'';
 const brows=me?(stiff?'M-18 -15 L3 -15 M39 -15 L56 -15':'M-18 -14 Q-6 -19 4 -16 M38 -18 Q48 -21 57 -16')
 :tight?'M-21 -11 Q-6 -8 2 -19 M38 -20 Q46 -10 60 -12':stiff?'M-18 -15 L5 -12 M36 -12 L56 -15':'M-16 -14 Q-4 -23 4 -17 M37 -17 Q47 -23 57 -13';
 const eye=x=>g(`translate(${x} 7)`,happy?p('M-10 1 Q0 -13 10 1','none',5):calm?p('M-10 0 Q0 8 10 0','none',4.5):panic?e(0,0,6,10,paper,3)+e(1,1,2,4,ink,0):e(0,0,tight?4:5,tight?7:9,ink,0)+(hr?p('M-2 -6 L-8 -9','none',3):''));
 const cheeks=repeat(2,i=>g('translate('+(i?57:-23)+' 27)',e(0,0,i?10:14,7,'#ff9c85',0)+p('M-5 -3 L-7 3 M1 -3 L-1 3 M7 -3 L5 3','none',1.6,'#ee7665')));
 const mouth=stiff?p('M11 39 L33 39','none',4):me&&!happy?p(calm?'M9 34 Q22 43 35 32':'M10 34 Q23 43 35 31','none',4):panic?p('M-7 30 Q19 41 48 30 Q47 58 21 58 Q-2 58 -7 30Z','#772f3f',4)+p('M4 46 Q22 40 38 49 Q26 62 4 46','#ff8480',0)+p('M-3 33 Q20 41 45 33 L41 38 Q20 45 1 38',paper,0)
 : tight?p('M-3 31 Q19 38 42 30 Q42 43 37 43 Q18 47 0 42Z',paper,3.5)
 :p('M3 32 Q20 37 39 31 Q37 54 21 54 Q6 54 3 32','#943d46',4)+p('M12 46 Q20 41 31 46 Q22 57 12 46','#ff9489',0);
 const ear=p('M-41 9 C-61 -10 -78 14 -63 29 Q-53 39 -41 31',skin,4)+p('M-56 14 Q-48 13 -48 21','none',3,'#ce795e')+(hr?e(-55,34,6,6,gold,3):'');
 const glasses=lead? r(-29,-9,44,36,13,'#fff6',4.5)+r(29,-9,40,36,13,'#fff6',4.5)+p('M15 4 Q22 1 29 4 M-29 3 L-47 0')+p('M-21 4 L-16 -1 M38 4 L43 -1','none',4,paper)
 :boss?p('M21 27 C-2 14 -5 34 -21 29 Q-8 50 21 35 Q51 45 60 28 Q49 36 39 25 Q29 20 21 27Z','#bac5cd',3)+p('M-15 50 L-13 53 M-4 55 L-2 58 M42 54 L41 57 M52 48 L51 52','none',3,'#ae7f71'):'';
 const watch=x=>g('translate('+x+' 7)',p('M-11 -4 L11 -4 Q10 8 1 8 Q-9 8 -11 -4Z',paper,2.8)+e(2,0,3.5,5,ink,0)+p('M-12 -4 L12 -4','none',3.5));
 const friendly=p(brows,'none',boss?7:4,boss?'#606370':ink)+eye(-5)+eye(46)+mouth;
 const stare=p(tight?brows:'M-18 -14 L4 -12 M36 -12 L57 -14','none',boss?6:3.5,ink)+watch(-5)+watch(46)+
   (tight?mouth:p(boss?'M5 39 Q23 58 39 38':'M-1 30 Q18 53 40 30','none',4.5));
 // The confident stare falters, then the forced smile gives out entirely.
 const strainedEye=x=>g('translate('+x+' 6)',e(0,0,8,10,paper,2.7)+e(pressure?3:-2,1,3,5,ink,0));
 const falter=p('M-20 -11 Q-8 -8 2 -18 M37 -15 Q49 -20 57 -12','none',4)+
   (pressure?watch(-5):eye(-5))+eye(46)+p(boss?'M3 40 Q21 53 38 38':'M-1 30 Q14 46 42 31','none',4);
 const worry=p(brows,'none',4.5)+strainedEye(-5)+strainedEye(46);
 const frozen=e(-5,7,11,12,paper,3)+e(46,7,11,12,paper,3)+e(-5,7,2.5,3,ink,0)+e(46,7,2.5,3,ink,0)+p('M-16 -12 L4 -12 M36 -12 H56 M8 44 H33','none',4);
 const mask=level===4?frozen:level===3?worry+p(boss?'M3 44 q7 -4 12 2 t11 0 t11 -2':'M-1 33 q4 9 11 4 t10 1 t11 0 t11 -5','none',4)
   :level===2?worry+mouth:level===1?falter:pressure?g('',friendly,'class="warm"')+g('',stare,'class="cold"'):friendly;
 const pallor=level>=3?p('M-36 -22 Q-16 -48 17 -52 L61 -41 L69 -5 Q34 9 -35 1Z',level===4?'#7281ad99':'#8377a76b',0)+repeat(5,n=>p('M'+(-33+n*6)+' -22 v'+(30-3*n),'none',2,'#5f5878')):'';
 const rims=lead&&level>=2?g('rotate('+[0,0,4,7,9][level]+' 0 0) translate(0 '+(level*.75)+')',glasses):glasses;
 return back+face+shadow+pallor+fringe+ear+(level>=3?'':cheeks)+
   (pressure&&level===3?g('',worry+p('M1 35 Q22 51 41 32','none',4),'class="warm"')+g('',mask,'class="cold"'):mask)+rims+
 (level===1?sweat(-33,5,.67):level===4?'':tight?sweat(-33,8,.68)+sweat(-92,-19,1)+(panic?sweat(-110,10,.7)+sweat(65,-55,.8):''):'')+(happy?sparkle(-96,-33,.63):'');
}
function leg(x,y,angle,socks,color=navy){
 return g(`translate(${x} ${y}) rotate(${angle})`,
 p('M-15 46 L13 43 L16 79 Q54 81 46 101 L-14 101Z',paper,4)+
 (socks?p('M-10 76 L12 76 M-10 82 H12','none',4,red)+p('M32 85 Q49 88 44 99 H29Z',red,0):
 p('M-16 80 Q-1 91 14 78 Q56 77 51 105 L-17 105Z',ink)+p('M22 83 L17 88 M32 85 L27 90 M-12 98 H46','none',3,'#81859b'))+
 p('M-27 -3 Q1 -17 23 1 L22 68 L-21 68Z',color)+p('M-17 58 H17','none',3,'#ffffff55'));
}
function shoes(x,y){
 return g(`translate(${x} ${y})`,repeat(2,i=>g(`translate(${i*22} ${i*10})`,p('M-18 -20 Q-1 -9 14 -22 Q57 -20 52 0 H-18Z',navy)+p('M21 -18 L15 -11 M31 -16 L26 -10 M-13 -5 H47','none',3,'#bbbfd2'))));
}
function catCard(){return r(-28,-38,56,84,9,ink,3)+r(-23,-30,46,64,3,'#ffc39a',0)+p('M-17 9 L-17 -15 L-5 -6 H4 L16 -15 L17 10 Q1 26 -17 9Z',paper,2.5)+p('M-8 1 V4 M8 1 V4 M0 6 V8','none',3)+e(0,40,3,3,paper,0)}
function person(type,mood,pose={}){
 const me=type===0, hr=type===1, tech=type===2,boss=type===3;
 const coat=[paper,'#fa856e','#9684ce','#366a89'][type], shade=['#b6d7dd','#c45550','#715aa3','#29536b'][type];
 const pants=me?navy:hr?'#713e50':tech?navy:'#324565';
 const {lean=0,socks,lie,hold,nick,raised,strict,footrest,level=0}=pose;
 const relaxed=mood==='happy'||mood==='calm';
 let lower=p('M-44 -28 Q-65 6 -16 12 L80 14 L93 -23 L33 -38Z',pants,5)
 +leg(92,-14,lie?-80:footrest?-59:socks?-32:-11,socks,pants)
 +leg(51,-10,lie?-65:footrest?-51:strict?0:socks?-23:5,socks,pants);
 const body=p('M-46 0 Q-57 -64 -29 -98 L-6 -110 L30 -96 Q53 -78 52 -24 L45 2Z',coat,5)+
 p('M-44 -3 Q-53 -56 -29 -85 Q-39 -13 48 -21 L43 -2Z',shade,0)+
 (tech?p('M-46 -96 Q-65 -82 -26 -66 L18 -80 L41 -68 L53 -93Z',shade)+p('M3 -72 L5 -43 M28 -72 V-48'):
 p('M-21 -98 L16 -42 L41 -94Z',me?'#d4f3ef':paper)+
 (me?pose.flat?'':p('M-1 -86 L17 -94 L31 -85 L24 -67 L40 -15 L27 -4 L14 -13 L13 -67Z',mint)+p('M18 -44 L28 -51 M20 -34 L31 -41','none',5,'#147f85')
 :p('M-35 -84 L-16 -89 L24 -20 L-21 -52 L-16 -60Z M43 -84 L57 -74 L47 -63 L53 -55 L24 -20Z',shade,3))
 +(boss?g('rotate('+[0,0,-11,-24,-36][level]+' 15 -76)',p('M13 -79 L-6 -89 L-6 -65 L13 -73 L35 -65 L34 -89Z',red)+e(15,-76,7,7,red,3))+e(2,-25,5,5,gold,2):''))
 + (hr?p('M-26 -96 L2 -46 M23 -46 L35 -93','none',4,'#8b3652')+g('rotate('+[0,0,11,28,37][level]+' 20 -38)',r(-8,-46,55,30,4,paper,3)+g('translate(20 -26) scale(-1 1)',label(0,0,nick?'人事っち':'人 事',nick?11:13))):'');
 const farHand=level===3?g(hold==='clip'?'translate(16 -22) rotate(-9)':'',p('M29 -75 Q53 -66 63 -46 L90 -64 L104 -35 Q61 -2 45 -20Z',coat)+p('M88 -58 C75 -76 76 -90 85 -83 L93 -75 L87 -99 Q89 -110 97 -100 L103 -82 L101 -107 Q107 -116 111 -104 L115 -82 L116 -100 Q123 -108 125 -95 L124 -78 Q141 -92 136 -72 Q129 -48 103 -43Z',skin)):raised?p('M39 -76 Q62 -64 75 -47 L94 -80 L123 -63 Q98 8 45 -30Z',coat)+p('M94 -77 Q91 -103 102 -95 L109 -86 L113 -114 Q119 -123 123 -110 L124 -100 Q153 -90 121 -65Z',skin):p('M34 -71 Q55 -63 66 -31 L53 -13 L36 -20Z',coat)+e(72,-24,21,14,skin);
 let arm=p('M-27 -78 Q-53 -76 -48 -35 Q-43 -9 1 -8 L10 -35 L-14 -46 L-12 -60',coat,5)+p('M-45 -43 L-17 -49 L-13 -30 L-43 -23Z',me?'#e6faf6':shade,3)+p('M-19 -36 Q-6 -37 9 -29 Q24 -43 34 -25 Q40 -8 12 -6 L-24 -13 Q-32 -19 -19 -36Z',skin);
 if(hold==='pillow') arm=g('rotate(-8)',r(-16,-75,108,98,22,gold)+p('M1 -61 L72 7 M7 2 L75 -63','none',7,'#ffe7a2'))+p('M-26 -66 Q-69 -56 -28 -14 Q12 6 44 -21 Q58 -47 26 -43 L-14 -34 L-12 -52',skin)+p('M-24 -78 Q-62 -73 -49 -40 L-13 -51 L-15 -62',coat);
 if(['cup','phone','game'].includes(hold))arm=g('translate(-13 -11) rotate(-9)',arm)+g('translate(72 -54)',hold==='cup'?mug(0,0,1.15):hold==='game'?g('rotate(7) scale(.88)',gamepad(0,0)):g('rotate(14)',catCard()))+p('M-29 -32 Q-14 -8 28 -28 Q55 -19 54 -47 Q53 -67 31 -55 L19 -51 L-17 -57',skin)+p('M-30 -79 Q-61 -74 -45 -33 L-13 -46 L-15 -64',coat);
 if(hold==='clip')arm=g('translate(63 -31) rotate('+(15+Math.max(0,level-1)*12)+')',r(-47,-66,98,117,7,'#87534b',5)+r(-36,-57,77,95,2,'#fff1cd',2)+r(-21,-72,42,19,5,'#adb7c9',3)+p('M-24 -34 H23 M-24 -20 H15 M-24 -6 H22', 'none',4,'#b5ada5'))+p('M-24 -56 Q-39 -5 0 -4 L24 -16 Q43 -28 23 -48 L2 -39 L-6 -61Z',skin)+p('M-27 -79 Q-65 -71 -44 -21 L-7 -32 L-9 -57',coat);
 const top=farHand+body+
 g(`translate(0 -158) rotate(${pose.tilt??(mood==='panic'?-9:strict?0:relaxed?-7:2)})`,head(type,mood,pose))+arm;
 return lower+g(`rotate(${lie?-65:lean})`,top,'class="torso"');
}
function plant(x,y,k=1){
 const stem='#326363';
 return g(`translate(${x} ${y}) scale(${k})`,
 repeat(7,i=>g(`rotate(${[-46,28,2,-20,48,-64,67][i]} 0 -59) translate(0 ${[0,-37,-69,-39,3,41,46][i]})`,
 p('M0 -108 Q4 -53 0 -21','none',5,stem)+
 p('M0 -95 Q-44 -92 -35 -138 Q-26 -175 1 -191 Q33 -168 32 -133 Q30 -95 0 -95Z', ['#65c5a0','#388e7f','#6dc59f','#399884','#9ed975','#93d37c','#65c59a'][i],3,stem)+
 p('M0 -93 V-168 M0 -125 L17 -143 M0 -143 L-15 -157 M0 -114 L-15 -128','none',3,stem)))+
 p('M-49 -73 H49 L37 -4 Q0 8 -37 -4Z','#fef0cc',3,stem)+r(-54,-83,108,18,6,'#f4b77f',3,stem)+p('M-37 -48 L-22 -32 L-7 -48 L8 -32 L23 -48 L38 -32','none',5,'#e69b7c'));
}
function backdrop(w,h,i=0){
 const wall=['#ffefcf','#eee6ff','#ffead6'][i], sky=['#a2e3e3','#c8defd','#ffd891'][i],cloud=['#e2f9ed','#f5f5ff','#fff1cb'][i],line='#716065';
 const pl=h*.76;
 const pane=(w-120)/5;
 return r(0,0,w,h,0,wall,0)+
 r(60,-10,w-120,pl-19,3,sky,4,line)+
 p(`M62 ${pl*.48} q40 -26 80 -10 q13 -56 80 -45 q61 -73 143 6 q81 -10 102 65 l-405 13Z`,cloud,0)+
 g(`translate(${w-60} ${pl*.27}) scale(-1 1)`,p('M1 0 Q35 -10 42 1 Q68 -34 100 -18 Q148 -81 206 -8 Q257 -12 287 26 H1Z',cloud,0))+
 repeat(12,j=>{const b=(w-124)/12;const ht=pl*[.48,.36,.56,.35,.44,.32,.58,.42,.51,.34,.57,.4][j];
 return g(`translate(${62+b*j} ${pl-33-ht})`,r(0,0,b+1,ht,0,[['#7bcece','#a7d9d4'],['#a1bded','#bbcfef'],['#fcb795','#f9c8a4']][i][j%2],0)+repeat(3,k=>r(10+k*b*.3,12,b*.15,ht-22,0,cloud,0)))})+
 repeat(5,j=>g(`translate(${60+pane*j} 0)`,p(`M${pane*.65} 0 H${pane*.98} L${pane*.1} ${pl-32} H0 V${pl*.65}Z`,'#ffffff49',0)+r(-6,-9,13,pl-20,0,paper,3,line)))+
 r(w-67,-5,14,pl-24,0,paper,3,line)+r(45,pl-43,w-90,19,4,paper,3,line)+
 r(-6,pl,w+12,h-pl+2,0,'#f2ba89',3,line)+repeat(10,j=>p(`M${j*w/9} ${pl} l${(j-4.5)*19} ${h-pl}`,'none',2,'#dc956d'))+
 r(-5,pl-10,w+10,14,0,'#fff5d6',3,line)+
 repeat(2,j=>g(`translate(${j?w*.83:w*.17} 0) scale(${w/1050})`,p('M0 -5 V34','none',5,line)+e(0,65,18,18,'#fff9b6',3,line)+p('M-52 62 Q-48 26 -12 24 L-8 14 H8 L12 24 Q48 26 52 62Z',j?mint:gold,4,line)+p('M-31 48 L-24 39','none',6,'#fffadd')))+
 plant(w*.06,pl+36,.94)+plant(w*.94,pl+44,1.12);
}
function sofa(x,y,k=1,w=420,c='#63cfc2',d='#368f8e'){
 return g(`translate(${x} ${y}) scale(${k})`,
 p(`M28 -34 v47 h19 l9 -47 M${w-28} -34 v47 h-19 l-9 -47`,'#a56447')+
 r(5,-204,w-10,167,42,d,5)+r(11,-206,w-22,136,35,c)+
 repeat(2,j=>g(`translate(${j*(w/2-12)+13} 0)`,r(0,-201,w/2-15,120,28,c,3)+p(`M16 -168 Q16 -186 39 -186 H${w*.5-49}`,'none',8,'#ffffff6b')+e(w*.25,-146,6,6,d,2)))+
 r(4,-79,w-8,82,16,d,5)+r(14,-98,w-28,63,19,c)+p(`M32 -83 H${w-33}`,'none',6,'#ffffff55')+
 r(-7,-129,61,131,21,c,5)+r(w-54,-129,61,131,21,c,5)+p(`M4 -96 Q4 -117 26 -117 M${w-43} -96 Q${w-43} -117 ${w-24} -117`,'none',6,'#ffffff70'));
}
function coffee(x,y,k=1,on=false) {
 return g(`translate(${x} ${y}) scale(${k})`,r(-77,-12,154,111,4,'#d88d60',4)+r(-82,-23,164,18,5,'#ffddb2')+r(-58,-139,117,116,12,navy)+r(-44,-99,85,64,6,ink,0)+r(-53,-136,107,38,10,on?mint:'#ffd55e',3)+e(-24,-118,7,7,red,3)+r(-9,-123,43,10,4,ink,0)+r(-17,-99,34,17,3,'#958897',3)+mug(1,-57,.77));
}
function stack(x,y,n,k=1){
 return g(`translate(${x} ${y}) scale(${k})`,repeat(n,j=>g(`translate(${j%2*6} ${-15*j})`,r(-63,-16,126,20,3,paper,3)+p('M-60 -6 H-20 M-4 -9 H57','none',2,'#a4aac5')+r(24,-14,26,10,1,[gold,red,mint][j%3],1)))+p(`M-62 ${-15*n+1} l15 -15 h102 l12 15Z`,paper,3));
}
function graph(dog,name){
 return p('M-106 -58 V47 H101','none',3)+p('M-101 17 L-76 -6 L-59 10 L-34 -28 L-7 -44 L35 -38 L41 -11 L86 -9 L83 12 L64 25 L26 27 L21 42','none',6,'#35958b')+
 (dog?p('M-29 -27 Q-10 -95 4 -59 L-16 -3 Q-40 16 -29 -27Z','#f6bf6f',3)+e(20,-20,4,5,ink,0)+e(80,-7,9,8,ink,0)+p('M60 8 Q54 18 44 10','none',3)+p('M46 25 Q53 51 64 25Z',red,3):'')+
 (name?label(-46,36,'ノビシロ',18):'');
}
function chair(x,y,fancy) {
 return g(`translate(${x} ${y})`,fancy?
 p('M-15 -68 H15 L10 -14 H68 V-4 H-68 V-14 H-10Z',navy)+e(-64,0,10,10,ink)+e(64,0,10,10,ink)+
 r(-125,-332,250,251,50,'#824457',5)+r(-111,-320,222,219,43,'#b35562',3)+
 repeat(3,j=>p(`M${-94+j*45} -317 l100 174 M${-94+j*45} -143 l100 -174`,'none',3,'#753a51'))+
 r(-133,-141,266,97,20,'#8a3d53',5)+r(-138,-112,276,50,19,'#b35562')+
 p('M-42 -332 L-56 -365 L-23 -350 L0 -376 L23 -350 L56 -365 L42 -332Z',gold)+e(0,-349,7,9,red,3)
 :p('M-67 -92 L-78 3 H-62 L-46 -92 M67 -92 L78 3 H62 L46 -92','#a56749')+r(-88,-177,176,95,12,'#e7ab6e')+r(-94,-101,188,28,9,'#ffce91'));
}
function bean(x,y,k) {
 return g(`translate(${x} ${y}) scale(${k})`,p('M0 -143 C73 -181 93 -126 148 -98 C246 -50 198 18 114 14 Q18 35 -75 14 C-169 28 -232 -33 -156 -80 Q-79 -175 0 -143Z','#f9bb42',5)+p('M-154 -49 Q-33 -6 119 -43 Q182 -59 155 -94 Q242 -53 170 -5 Q86 21 11 16 Q-145 6 -154 -49','#e69448',0)+p('M-63 -142 Q-89 -113 -79 -81 M45 -145 Q22 -118 16 -97 M-176 -46 Q-35 8 167 -47','none',4,'#bb6938')+p('M-155 -69 Q-114 -125 -91 -124','none',11,'#ffe18c'));
}
function mill(x,y) {
 return g(`translate(${x} ${y})`,r(-29,-45,58,47,6,'#b66846')+r(-20,-39,40,32,3,'#fdc78c',3)+e(0,-23,6,6,ink,0)+p('M-15 -46 L-33 -76 H33 L15 -46Z',gold)+p('M0 -78 V-90 H43 V-96')+e(43,-100,10,6,'#9d6151',3));
}
function gamepad(x,y){
 return g(`translate(${x} ${y})`,r(-63,-28,126,56,15,red)+r(-63,-28,42,56,14,mint)+r(-40,-28,80,56,1,navy)+r(-33,-21,66,42,4,'#b0eabd',2)+p('M-56 0 H-46 M-51 -5 V5')+e(50,0,4,4,ink,0)+p('M-31 10 H-8 V0 H14 V-11 H31 V20 H-31Z','#62b2b4',2)+e(-21,1,6,6,red,2));
}
function mic(x,y){
 return g(`translate(${x} ${y}) rotate(18)`,p('M-16 -69 L-7 0 H7 L16 -69Z',navy)+e(0,-71,20,21,'#627084')+p('M-12 -41 H12','none',7,gold));
}
function scene(s){
 const i=s.index,f=k=>s.flags.has(k),last=s.history.at(-1)?.id, end=s.phase==='end'?s.outcome:'',chat=end==='chat',strict=end==='withdraw';
 const sharing=s.phase==='reply'&&s.history.at(-1)?.event&&s.outcome!=='withdraw';
 const level=chat||strict||sharing?0:Game.strain(s.ease);
 const mood=chat||sharing?'happy':strict?'stiff':level>=3?'panic':level===2?'tight':'smile';
 const lie=f('lie'), pair=f('pair'), swapped=f('swap');
 const close=i===0&&s.turn>=1, x=lie?292:198, right=close?695:748;
 const photo=f('cat'),cup=f('toast')||f('grind')||f('pour')||f('tea');
 let room=backdrop(960,438,i)+e(468,380,424,53,['#fff5c9','#fdf5ed','#ffdcad'][i],4,'#de9574')+e(468,380,395,43,'none',3,'#ecba83');
 let hot=[],add=(key,x,y,w,h)=>hot.push({key,x,y,w,h});
 const you=person(0,chat?'happy':lie||f('shoes')||cup?'calm':'smile',{lie,footrest:f('rest'),flat:f('flat'),socks:f('shoes')||pair,lean:chat?-15:cup?-10:0,
  hold:f('pillow')?'pillow':photo?'phone':['game','coop'].includes(last)?'game':cup?'cup':'',raised:['weak','mirror','heat','rate','vision','cost','audit'].includes(last)});
 const pressure=s.phase==='ask'?Game.question(s).weight:0;
 const lean=pressure?[pressure*4+(close?3:0),5,-3,-10,0][level]:[close?9:2,0,-8,-15,0][level];
 const other=person(i+1,mood,{pressure,level,lean:strict?(i===2?8:0):chat||sharing?-15:lean,
  tilt:level?[0,-3,5,-6,0][level]:undefined,strict,nick:f('nick')&&!strict,
  hold:strict||level===4?'':['game','coop'].includes(last)?'game':(f('toast')||f('pour')||f('tea'))?'cup':i===1&&!f('pour')?'clip':'',raised:level===2});
 if(i===0){
  room+=coffee(480,233,.83,f('drinks'))+sofa(28,376,1,395)+g('',sofa(right-125,376,1,260,'#ffb38a','#d97d65'),'class="hr-chair"');
  if(!f('pillow'))room+=g('translate(110 247) rotate(-13)',r(-45,-44,90,88,19,gold)+p('M-32 -13 L0 15 L32 -13 M-31 7 L0 35 L31 7','none',6,'#ffeb9c'));
  room+=g(`translate(${x} 293)`,you,'class="player"')+g(`translate(${right} 293) scale(-1 1)`,other,'class="rival"');
  if(f('shoes'))room+=shoes(188,407);
  add('sofa',12,165,407,220);add('self',lie?45:104,38,190,202);add('other',right-128,35,249,327);add('coffee',395,90,170,160);
 }
 if(i===1){
  room+=g('translate(469 141) rotate('+(f('slope')?-11:0)+')',p('M-104 60 L-122 227 H-109 L-91 60 M104 60 L122 227 H109 L91 60','#818698')+
   r(-150,-106,300,205,10,'#8996ad')+r(-141,-98,282,183,5,paper,3)+graph(f('dog'),f('draw'))+r(-26,78,62,8,3,red,2),'class="board"');
  room+=coffee(66,226,.78,f('beans'))+sofa(91,375,.95,259,'#fcb87b','#dd835e')+sofa(618,375,.95,262,'#9691e5','#655a8f')+
    (f('rest')?stack(316,405,4,.91):'')+g('translate(205 295)',you,'class="player"')+g('translate(753 295) scale(-1 1)',other,'class="rival"');
  if(f('break'))room+=g('translate(888 141) rotate(12)',r(-44,-50,88,102,4,paper,3)+r(-37,-43,74,74,0,'#8ed9f3',0)+p('M-28 0 Q-30 -19 -16 -17 Q-3 -37 12 -22 Q27 -22 28 -9 Q32 5 -28 0',paper,2));
  add('coffee',0,96,122,179);add('board',322,35,298,179);add('self',126,17,193,293);add('other',645,29,236,258);
 }
 if(i===2){
   const y1=pair?320:swapped?275:292,y2=pair?320:swapped?292:275,x1=pair?355:210,x2=pair?605:748;
   if(pair)room+=g('translate(4 105) scale(.72)',chair(150,389,swapped)+chair(1160,389,!swapped))+bean(480,338,1.63);
   else room+=g('',chair(x1,380,swapped),'class="chair-a"')+g('',chair(x2,380,!swapped),'class="chair-b"')+e(482,333,168,26,'#cf8b68',0)+bean(485,313,.85);
   if(f('ceiling'))room+=p('M334 35 L366 39 L411 53 L456 30 L484 57 L533 56 L569 20','none',3,ink)+repeat(7,j=>sparkle([334,366,411,456,484,533,569][j],[35,39,53,30,57,56,20][j],.49));
   room+=g(`translate(${x1} ${y1}) rotate(${pair?-13:0})`,you,'class="player"')+
    g(`translate(${x2} ${y2}) scale(-1 1) rotate(${pair&&!strict?-13:0})`,other,'class="rival"');
   if(pair)room+=p('M159 310 Q298 342 350 341 Q486 310 617 347 Q723 346 805 306 Q719 402 485 400 Q212 393 159 310Z','#ffc45b',4)+p('M269 365 Q457 411 691 364','none',5,'#da8946');
   if(f('past'))room+=label(x2+136,179,'♫',49,'#934768')+label(x2+163,139,'♪',29,ink);
   if(f('audit')&&!strict)room+=g(`translate(${x2} ${y2+3}) rotate(-5)`,r(-58,-20,116,40,4,paper,3)+label(0,9,'応募者',24));
   add('bean',pair?389:338,pair?251:138,pair?179:310,pair?100:116);add('chair',pair?8:swapped?84:624,4,pair?207:252,99);add('self',x1-98,pair?90:103,196,196);add('other',x2-95,103,190,187);
 }
 if(!pair)room+=p('M411 349 L394 414 H411 L436 348 M548 349 L571 414 H553 L522 348','#995844')+r(350,316,260,44,20,'#bd7356')+e(480,318,131,23,'#ffe2af');
 if(!i){
  room+=g('translate(475 304) rotate(-7)',r(-64,-6,118,27,3,paper,3)+p('M-44 2 H22 M-41 10 H3','none',3,'#9b9da6'));
  if(f('nick')&&!strict)room+=g('translate(542 287)',p('M-49 24 L-37 -15 H40 L50 24Z',gold,3)+label(0,11,f('mirror')?'友達候補':'人事っち',17));
  if(f('rate'))room+=g('translate(425 309) rotate(9)',r(-37,-18,74,34,3,'#c4edc2',3)+label(0,8,'￥？',21));
  if(f('drinks')&&!cup)room+=mug(427,290,.84)+mug(517,290,.84);
  if(f('hobby'))room+=g('translate(385 308)',e(0,5,37,8,paper,3)+p('M-24 0 L-17 -27 H17 L24 0 Q0 11 -24 0Z',gold,3)+e(0,-26,18,6,'#a65136',3));
  if(f('sleep')) room+=g('translate(97 331) rotate(-13)',e(-21,-29,13,10,red,3)+e(21,-29,13,10,red,3)+e(0,0,32,32,paper)+p('M0 -21 V0 L-9 14'))+label(324,156,'Z z z',31);
  if(f('cat')&&f('pillow'))room+=g('translate(454 276) rotate(-7)',catCard());
 }
 if(i===1){
  if(f('beans'))room+=g('',mill(388,311),'class="grinder"');
  room+=g('',stack(544,322,Math.min(9,s.turn+3),.87),'class="stack"');
  if(f('grind'))room+=mug(440,310,.77,gold);
  if(f('pad')&&!['game','coop'].includes(last))room+=gamepad(522,285);
  if(f('coop')||f('game'))room+=sparkle(580,229)+sparkle(464,238,.8);
 }
 if(i===2){
   const by=pair?422:318;
   if(f('host'))room+=mic(395,by);
   if(f('flat'))room+=g('translate(569 '+(by-14)+') rotate(77)',p('M0 -29 L9 19 L0 29 L-9 19Z',mint,3));
   if(f('drink3')&&!cup)room+=mug(460,by-22,.81,'#fff5a2')+mug(519,by-22,.81,'#fff5a2');
   if(f('vote'))room+=g('translate(484 '+(by-18)+') rotate(5)',r(-60,-27,120,50,4,paper,3)+label(0,10,'１：１',32));
 }
 add('desk',350,pair?329:254,256,105);
 if(chat) room+=sparkle(353,68)+sparkle(582,105,.8)+sparkle(523,39,.6);
 else if(s.phase==='reply'&&level>Game.strain(s.history.at(-1).before)){
   const beat=[['','あはっ','え、待っ','あのですね','…………'],['','おっと','ちょっ…','すみません','…………'],['','ほう…','いや、僕は','あの、私…','…………']][i][level];
   const bx=pair?826:level===4?right-181:Math.min(862,right+158),by=pair?91:level===4?133:49;
   const aside=p('M-51 -31 H51 Q81 -31 81 -4 V4 Q81 31 51 31 H-23 L-64 56 L-52 31 Q-81 31 -81 4 V-4 Q-81 -31 -51 -31Z',paper,4);
   room+=g('translate('+bx+' '+by+')',(level===4&&!pair?g('scale(-1 1)',aside):aside)+label(0,9,beat,26),'class="flub"');
 }else if(s.phase==='reply'&&s.history.at(-1).hit>=3)room+=pop(right+105,69,20);
 if(strict){
   room+=label(i===2&&pair?446:519,75,'・・・',31);
   if(i===1)room+=sparkle(779,124,1.04,paper);
 }
 if(s.phase==='reply'&&['game','coop','audit','mirror','weak','vote','cost','close','sleep','spin','weight'].includes(last)){
   const caption={game:'クリア！',coop:'大勝利！',audit:'立場逆転',mirror:'友達面接',weak:'本音が出た',vote:'同票！',cost:'工数発生',close:'終了！',sleep:'翌朝７時',spin:'一回転！',weight:'ずしっ！'}[last];
   room+=g('translate(466 55) rotate(-5)',r(-80,-26,160,52,22,gold,4)+label(0,10,caption,27),'class="comic"');
 }
 if(pressure){
   const tint=level===1?.3:pressure===3?.68:.5;
   room='<defs><linearGradient id="brow-shade" x1="0" x2="0" y1="0" y2="1"><stop offset="0.4" stop-color="#2d2440" stop-opacity="'+tint+'"/><stop offset="1" stop-color="#573953" stop-opacity=".1"/></linearGradient></defs>'+room;
 }
 return {html:svg('0 0 960 438',room),hot};
}
function titleArt(){
 const floor=backdrop(1480,850)+e(737,788,595,99,'#ffedbf',4,'#df956a')+e(737,790,525,86,'none',5,'#d9a362');
 const bg=svg('0 0 1480 850',floor,'preserveAspectRatio="xMidYMid slice" class="wall"');
 const page=(x,y,a,k)=>g(`translate(${x} ${y}) rotate(${a}) scale(${k})`,
 p('M-61 -67 Q-6 -85 63 -66 Q45 35 70 79 Q-17 61 -54 82 Q-80 33 -61 -67Z',paper,5)+p('M-40 -37 L26 -42 M-41 -17 L9 -22 M-43 8 L37 3 M-38 31 L32 26','none',7,'#b5bccc'));
 const main=
 plant(50,649,1.84)+plant(1410,658,2)+
 sofa(-117,744,1.55,413)+sofa(1001,756,1.53,341,'#ffb38a','#d97d65')+
 g('translate(132 503) rotate(-17)',r(-100,-93,203,194,45,'#ffc957',7)+p('M-67 -30 L3 22 L67 -30 M-64 11 L4 63 L65 11','none',13,'#ffedac'))+
 '<g class="candidate-art">'+g('translate(294 597) scale(1.74) rotate(-3)',person(0,'calm',{lean:-21,socks:true,hold:'cup',tilt:5}),'class="relax"')+
 shoes(173,779)+'</g><g class="hr-art">'+
 g('translate(1193 581) scale(-1.8 1.8)',person(1,'panic',{lean:-6,hold:'clip',tilt:3}),'class="worry"')+
 '</g>'+
 page(1387,493,17,.85)+page(1020,626,-32,.63)+
 sparkle(69,187,1.08)+sparkle(367,367,.82)+sparkle(335,393,.45)+
 p('M358 794 L347 844 H370 L395 802 M1087 794 L1107 847 H1084 L1044 802','#a3573b',6)+
 e(726,797,402,85,'#b56745',7)+e(726,771,405,88,'#ffce91',7)+e(726,766,380,76,'none',5,'#fff1bc')+
 g('translate(621 775) rotate(-7) skewX(18) scale(1 .54)',r(-118,-76,244,157,5,paper,6)+r(-97,-50,59,65,4,'#9bdbd9',4)+e(-67,-30,11,13,navy,0)+p('M-86 6 Q-83 -18 -66 -18 Q-48 -16 -47 6',navy,0)+p('M-10 -33 H90 M-10 -5 H63 M-94 38 H92','none',8,'#8c94a0'))+
 g('translate(787 791) rotate(-30)',r(-78,-7,154,15,7,mint,4)+p('M-79 -6 L-98 0 L-79 7Z',gold,3))+
 e(916,750,75,26,paper,5)+mug(917,708,1.85,paper);
 return bg+svg('0 0 1480 850',main,'class="actors" preserveAspectRatio="none"');
}
function portrait(i,mood='smile'){
 return svg('0 0 248 225',g('translate(128 279) scale(-1 1)',person(i+1,mood,{tilt:-5,raised:mood!=='stiff'}))+sparkle(28,105,.6));
}
function stars(){
 return svg('0 0 800 416',sparkle(56,113,1.32)+sparkle(86,64,.65)+sparkle(757,142,.72)+g('translate(706 67) rotate(39) scale(1.34)',pop(0,0))+
 p('M34 184 L5 158 M40 166 L25 144 M764 360 L788 368 M752 378 L769 400','none',8,ink));
}
return {scene,titleArt,stars,portrait};
})();
