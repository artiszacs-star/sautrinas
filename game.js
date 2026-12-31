/* Šautriņas: 3D dēlis, metiens, pretinieks. Noteikumi ir rules.js, teksti text.js. Mērvienība: milimetri, dēļa centrs ir 0,0,0 */
const start=()=>{
const $=i=>document.getElementById(i),T3=THREE,D=Darts,TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const nav=(navigator.language||'en').slice(0,2);let O={game:'301',who:'ai',lvl:0,legs:1,dbl:0,lang:TEXT[nav]?nav:'en',snd:true},BEST={};
try{Object.assign(O,JSON.parse(localStorage.getItem('darts')||'{}'));BEST=JSON.parse(localStorage.getItem('darts-best')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('darts',JSON.stringify(O));localStorage.setItem('darts-best',JSON.stringify(BEST))}catch(e){}};
const t=(k,...a)=>String(TEXT[O.lang][k]).replace(/\{(\d)\}/g,(m,i)=>a[i]);
/* ---------- ainava ---------- */
const cv=$('c'),R=new T3.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.outputEncoding=T3.sRGBEncoding;R.toneMapping=T3.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=T3.PCFSoftShadowMap;
const BIG=Math.max(screen.width,screen.height)>=1000&&R.capabilities.maxTextureSize>=8192,S=new T3.Scene(),cam=new T3.PerspectiveCamera(34,1,20,9000);S.background=new T3.Color(0x050403);
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const x=new T3.CanvasTexture(c);x.encoding=T3.sRGBEncoding;x.anisotropy=Math.min(16,R.capabilities.getMaxAnisotropy());return x};
{const e=new T3.Scene(),bx=(c,i,x,y,z,sx,sy,sz)=>{const m=new T3.Mesh(new T3.BoxGeometry(sx,sy,sz),new T3.MeshBasicMaterial({color:new T3.Color(c).multiplyScalar(i)}));m.position.set(x,y,z);e.add(m)};
e.add(new T3.Mesh(new T3.SphereGeometry(50,16,12),new T3.MeshBasicMaterial({color:0x1a1410,side:T3.BackSide})));bx(0xffdca0,9,0,24,8,22,1,5);bx(0xffb866,5,-28,4,14,2,16,8);bx(0xffc987,5,28,4,14,2,16,8);bx(0x1f8a64,1.6,0,-20,12,30,1,10);bx(0xffe2b8,2.5,0,6,36,14,8,1);
const pm=new T3.PMREMGenerator(R);S.environment=pm.fromScene(e,.03).texture}
S.add(new T3.HemisphereLight(0xfff0dc,0x2a1a10,.28));
const lamp=new T3.SpotLight(0xffe4b8,1.7,0,.5,.6,0);lamp.position.set(-230,760,1500);lamp.castShadow=true;lamp.shadow.mapSize.setScalar(BIG?4096:2048);lamp.shadow.camera.near=700;lamp.shadow.camera.far=2600;lamp.shadow.bias=-.0006;lamp.shadow.radius=4;S.add(lamp,lamp.target);
/* istabas bilde aiz dēļa */
const wall=new T3.Mesh(new T3.PlaneGeometry(1,1),new T3.MeshBasicMaterial({color:0xffffff,toneMapped:false}));wall.position.z=-60;S.add(wall);wall.visible=false;
new T3.TextureLoader().load('room.webp',x=>{x.encoding=T3.sRGBEncoding;x.anisotropy=8;wall.material.map=x;wall.material.needsUpdate=true;wall.visible=true;size()});
const glow=(w,h,x,y,z,stops)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(256,256,g=>{const q=g.createRadialGradient(128,128,0,128,128,128);for(const[a,c]of stops)q.addColorStop(a,c);g.fillStyle=q;g.fillRect(0,0,256,256)})}));m.position.set(x,y,z);S.add(m);return m};
glow(860,860,26,-46,-52,[[0,'rgba(0,0,0,.95)'],[.62,'rgba(0,0,0,.8)'],[1,'rgba(0,0,0,0)']]);
/* dēlis */
const N=BIG?4096:2048,px=N/460,std=o=>new T3.MeshPhysicalMaterial(o);
const gold=new T3.MeshStandardMaterial({color:0xe8b04a,metalness:.85,roughness:.26,envMapIntensity:1.3}),steel=new T3.MeshStandardMaterial({color:0xcfd2d4,metalness:1,roughness:.24,envMapIntensity:1.3});
const face=tex(N,N,g=>{const c=N/2,arc=(r0,r1,a0,a1,f)=>{g.beginPath();g.arc(c,c,r1*px,a0,a1);g.arc(c,c,r0*px,a1,a0,true);g.closePath();g.fillStyle=f;g.fill()};
  g.fillStyle='#0b0a09';g.fillRect(0,0,N,N);const w=Math.PI/10;
  for(let i=0;i<20;i++){const a=i*w-Math.PI/2-w/2,b=a+w,e=i%2===0;arc(15.9,99,a,b,e?'#15120f':'#e6d3a6');arc(107,162,a,b,e?'#15120f':'#e6d3a6');arc(99,107,a,b,e?'#b3140f':'#0d6b41');arc(162,170,a,b,e?'#b3140f':'#0d6b41')}
  arc(0,15.9,0,TAU,'#0d6b41');arc(0,6.35,0,TAU,'#b3140f');
  /* sizala šķiedras */
  const n=BIG?90000:36000;for(let i=0;i<n;i++){const r=Math.sqrt(Math.random())*171*px,a=rnd(0,TAU),x=c+Math.cos(a)*r,y=c+Math.sin(a)*r,s=rnd(1,3.4)*px*.45,q=rnd(0,TAU);g.strokeStyle=Math.random()<.5?`rgba(0,0,0,${rnd(.04,.2)})`:`rgba(255,244,214,${rnd(.03,.13)})`;g.lineWidth=rnd(.5,1.5)*N/3000;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(q)*s,y+Math.sin(q)*s);g.stroke()}
  const v=g.createRadialGradient(c,c,60*px,c,c,172*px);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.22)');g.fillStyle=v;g.beginPath();g.arc(c,c,171*px,0,TAU);g.fill();
  /* cipari */
  g.font=`700 ${31*px}px Bask,serif`;g.textAlign='center';g.textBaseline='middle';for(let i=0;i<20;i++){const a=i*w,x=c+Math.sin(a)*198*px,y=c-Math.cos(a)*198*px;const q=g.createLinearGradient(0,y-16*px,0,y+16*px);q.addColorStop(0,'#fff0bd');q.addColorStop(.45,'#efc566');q.addColorStop(.7,'#b9822c');q.addColorStop(1,'#f3d283');g.fillStyle=q;g.fillText(D.S[i],x,y+1.5*px)}});
const B=new T3.Group();S.add(B);
{const m=new T3.Mesh(new T3.CircleGeometry(225.5,160),std({map:face,roughness:.88,envMapIntensity:.22}));const uv=m.geometry.attributes.uv,p=m.geometry.attributes.position;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/460+.5,p.getY(i)/460+.5);m.receiveShadow=true;B.add(m);
const side=new T3.Mesh(new T3.CylinderGeometry(225.5,225.5,40,120,1,true),std({color:0x14100d,roughness:.6}));side.rotation.x=Math.PI/2;side.position.z=-20;side.castShadow=true;B.add(side);
/* stieples */
const ring=(r,k,mt)=>{const q=new T3.Mesh(new T3.TorusGeometry(r,k,8,160),mt);q.position.z=.5;q.castShadow=true;B.add(q)};for(const r of[6.35,15.9,99,107,162,170])ring(r,.55,steel);
for(let i=0;i<20;i++){const a=(i+.5)*Math.PI/10,l=170-15.9,q=new T3.Mesh(new T3.CylinderGeometry(.5,.5,l,6),steel);q.position.set(Math.sin(a)*(15.9+l/2),Math.cos(a)*(15.9+l/2),.5);q.rotation.z=-a;q.castShadow=true;B.add(q)}
/* ādas gredzens ar zelta naglām */
const pr=[[226,-38],[226,14],[232,24],[246,31],[272,33],[294,28],[304,16],[306,-38]].map(a=>new T3.Vector2(...a)),su=new T3.Mesh(new T3.LatheGeometry(pr,160),std({color:0x260b04,roughness:.5,clearcoat:.3,clearcoatRoughness:.35,envMapIntensity:.38,side:T3.DoubleSide,bumpScale:.6,bumpMap:(()=>{const x=tex(512,512,g=>{g.fillStyle='#808080';g.fillRect(0,0,512,512);for(let i=0;i<5200;i++){g.fillStyle=`rgba(${Math.random()<.5?0:255},${0},0,.0)`;const r=rnd(2,7),q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,'rgba(255,255,255,.35)');q.addColorStop(1,'rgba(0,0,0,.18)');g.save();g.translate(rnd(0,512),rnd(0,512));g.fillStyle=q;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.restore()}});x.wrapS=x.wrapT=T3.RepeatWrapping;x.repeat.set(24,2);return x})()}));su.rotation.x=Math.PI/2;su.castShadow=su.receiveShadow=true;B.add(su);
for(const r of[229,303]){const q=new T3.Mesh(new T3.TorusGeometry(r,2.4,12,180),gold);q.position.z=r<250?20:20;B.add(q)}
const st=new T3.SphereGeometry(4.6,18,12),im=new T3.InstancedMesh(st,gold,40),mx=new T3.Matrix4();for(let i=0;i<40;i++){const a=(i+.5)*TAU/40;mx.makeScale(1,1,.6);mx.setPosition(Math.sin(a)*268,Math.cos(a)*268,33);im.setMatrixAt(i,mx)}im.castShadow=true;B.add(im)}
/* šautriņa: smaile ir 0,0,0 un skatās -z virzienā */
const lat=(p,mt,n=28)=>{const m=new T3.Mesh(new T3.LatheGeometry(p.map(a=>new T3.Vector2(a[0],a[1])),n),mt);m.rotation.x=Math.PI/2;m.castShadow=true;return m};
const knurl=(()=>{const p=[[1,30],[2.6,33],[3.3,38]];for(let z=42;z<76;z+=2.6)p.push([3.4,z],[3.4,z+1.3],[2.9,z+1.5],[2.9,z+2.4]);p.push([3.3,79],[2.4,83],[2.2,84]);return p})();
const flight=c=>tex(256,256,g=>{const q=g.createLinearGradient(0,0,256,256);q.addColorStop(0,c[0]);q.addColorStop(1,c[1]);g.fillStyle=q;g.fillRect(0,0,256,256);g.strokeStyle='#f3cf7c';g.lineWidth=9;g.strokeRect(6,6,244,244);g.fillStyle='#f3cf7c';g.save();g.translate(128,128);g.rotate(Math.PI/4);g.fillRect(-30,-30,60,60);g.fillStyle=c[1];g.fillRect(-17,-17,34,34);g.restore()});
const FM=[['#d42a1c','#5a0a06'],['#1c7f8a','#062a33']].map(c=>new T3.MeshStandardMaterial({map:flight(c),side:T3.DoubleSide,roughness:.45,envMapIntensity:.7}));
const FG=(()=>{const s=new T3.Shape();s.moveTo(0,-4);s.lineTo(22,8);s.lineTo(25,31);s.lineTo(20,40);s.lineTo(0,40);s.closePath();const g=new T3.ShapeGeometry(s),u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/25,(p.getY(i)+4)/44);return g})();
const shaftM=std({color:0x0c0b0b,roughness:.3,clearcoat:.8});
function dart(p){const g=new T3.Group();g.add(lat([[0,0],[.55,3],[1.05,9],[1.1,32]],steel,12),lat(knurl,gold,32),lat([[2.2,84],[2.6,86],[1.8,90],[1.7,120],[2.1,128],[0,129]],shaftM,14));for(let i=0;i<4;i++){const f=new T3.Mesh(FG,FM[p]);f.rotation.set(Math.PI/2,0,0);const h=new T3.Group();h.add(f);h.rotation.z=i*Math.PI/2+Math.PI/4;h.position.z=112;f.castShadow=true;g.add(h)}g.visible=false;S.add(g);return g}
const PO=[0,1].map(p=>[0,1,2].map(()=>dart(p)));
/* tēmēklis */
const line=(c,o)=>new T3.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthTest:false,depthWrite:false,toneMapped:false});
const ret=new T3.Group();ret.renderOrder=9;S.add(ret);ret.visible=false;const rg=new T3.Mesh(new T3.RingGeometry(.87,1,72),line(0xffc21f,1)),rs=new T3.Mesh(new T3.RingGeometry(.79,1.08,72),line(0x000000,.8)),rf=new T3.Mesh(new T3.CircleGeometry(1,48),line(0xffd060,.13)),dot=new T3.Mesh(new T3.CircleGeometry(1.9,20),line(0xffffff,1)),dob=new T3.Mesh(new T3.CircleGeometry(3,20),line(0x000000,.7));[rs,rf,rg,dob,dot].forEach((m,i)=>{m.renderOrder=10+i;ret.add(m)});
/* izgaismotais lauks, kurp dators vai padoms mērķē */
const hiM=line(0xffe9a8,.0);let hi=new T3.Mesh(new T3.BufferGeometry(),hiM);hi.position.z=.9;hiM.depthTest=true;S.add(hi);
function mark(h){hi.geometry.dispose();if(!h||!h.m){hi.geometry=new T3.BufferGeometry();return}const i=D.S.indexOf(h.n),w=Math.PI/10,a=Math.PI/2-(i+.5)*w;hi.geometry=h.n===25?new T3.RingGeometry(h.m===2?0:6.35,h.m===2?6.35:15.9,48):h.m===1?new T3.RingGeometry(107,162,24,1,a,w):new T3.RingGeometry(h.m===3?99:162,h.m===3?107:170,24,1,a,w)}
/* ---------- skaņa ---------- */
let AC=null;const audio=()=>{if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}if(AC&&AC.state==='suspended')AC.resume()};
function tone(f,v,d,at=0,type='triangle',to){if(!AC||!O.snd)return;const n=AC.currentTime+at,o=AC.createOscillator(),a=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+d);a.gain.setValueAtTime(v,n);a.gain.exponentialRampToValueAtTime(.0004,n+d);o.connect(a).connect(AC.destination);o.start(n);o.stop(n+d)}
function noise(v,d,f,at=0){if(!AC||!O.snd)return;const n=AC.currentTime+at,b=AC.createBuffer(1,AC.sampleRate*d,AC.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length)**2;const s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;q.type='bandpass';q.frequency.value=f;q.Q.value=.8;g.gain.value=v;s.connect(q).connect(g).connect(AC.destination);s.start(n)}
const thud=ok=>{noise(ok?.9:.5,.09,ok?420:900);tone(ok?130:210,.35,.1,0,'sine',70)};
/* ---------- spēle ---------- */
let st='menu',P=0,first=0,left=[0,0],from=0,legs=[0,0],thrown=[0,0],points=[0,0],turn=[],live=false,aimP={x:0,y:0},hold=null,ph=0,sway=0,fl=null,ai=null,wait=0,after=null,lock=false;
const clock=()=>O.game==='clock',isAi=p=>O.who==='ai'&&p===1,np=()=>O.who==='solo'?1:2,name=p=>O.who==='two'?t(p?'p2':'p1'):t(p?'cpu':'you'),dbl=()=>!!O.dbl&&!clock();
const lab=n=>n>20?t('bull'):String(n);
/* help: cik daudz spēle pievelk pie vajadzīgā lauka; sd: rokas trīce; ai: datora kļūda, mm */
const LV=[{help:.6,sd:3,ai:36},{help:.35,sd:4,ai:20},{help:.1,sd:5,ai:10}];
/* cik stipri met tieši šis spēlētājs: spēle to iemācās, atsevišķi pelei un pirkstam */
let POW={mouse:.75,touch:.75,n:0};try{Object.assign(POW,JSON.parse(localStorage.getItem('darts-hand')||'{}'))}catch(e){}
const later=(ms,f)=>{wait=ms/1000;after=f};
function match(){legs=[0,0];first=0;leg()}
function leg(){left=clock()?[1,1]:[+O.game,+O.game];thrown=[0,0];points=[0,0];P=first;live=true;$('menu').hidden=$('end').hidden=true;for(const a of PO)for(const d of a)d.visible=false;begin()}
function begin(){turn=[];from=left[P];for(const a of PO)for(const d of a)d.visible=false;st=isAi(P)?'ai':'aim';hud();if(np()===2)say(isAi(P)?t('turnP',name(1)):O.who==='two'?t('turnP',name(P)):t('turn'),'',900);if(st==='ai')later(1000,think)}
/* labākais mērķis tagad */
const goal=()=>clock()?{n:left[P]>20?25:left[P],m:left[P]>20?1:1,s:0}:D.aim(left[P],3-turn.length,dbl());
const gauss=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(TAU*Math.random());
function think(){const h=goal(),p=clock()&&left[P]>20?[0,0]:D.at(h.n,h.m),s=LV[O.lvl].ai;st='aiAim';mark(h);ai={x:p[0]+gauss()*s,y:p[1]+gauss()*s};later(650,()=>throwAt(ai.x,ai.y))}
function throwAt(x,y,from3){const i=turn.length,d=PO[P][i],r=Math.hypot(x,y);if(r>300){x*=300/r;y*=300/r}
  const s=from3||{x:rnd(90,200),y:-150,z:base.d*.86};fl={d,x,y,z:Math.hypot(x,y)>226?(Math.hypot(x,y)<304?33:0):0,s,k:0,r:rnd(0,TAU),tx:rnd(-.06,.06),ty:rnd(.1,.22)};d.visible=true;st='fly';ret.visible=false;mark(null);noise(.16,.2,1500)}
function land(){const h=D.hit(fl.x,fl.y);fl.d.userData.q=1;thud(h.m>0);thrown[P]++;const o=fl;fl=null;let msg=h.m?D.name(h).replace('BULL',t('bull')):t('miss'),big='';
  if(clock()){const want=left[P],ok=want>20?h.n===25:h.n===want;if(ok){left[P]=want>20?22:Math.min(21,want+h.m);tone(700+want*22,.14,.18)}turn.push({h,s:ok?1:0});pop(ok?(left[P]>21?t('bull')+'!':lab(want)+' ✓'):msg,o,!ok);hud();if(left[P]>21)return win()}
  else{const a=D.apply(left[P],h,dbl());turn.push({h,s:h.s});if(a.bust){pop(t('bust'),o,true);left[P]=from;tone(200,.2,.4,0,'sawtooth',90);hud(true);say(t('bust')+' '+t('bustS'),'bad',1500);st='show';return later(1500,next)}
    left[P]=a.left;points[P]+=h.s;pop(h.m>1&&h.n!==25?h.s+'':h.s?h.s+'':t('miss'),o,!h.s);if(h.m===3)tone(880,.12,.2);if(h.s===50)tone(990,.14,.3);hud();if(a.win)return win()}
  if(turn.length===3){const s=turn.reduce((q,b)=>q+b.s,0);if(!clock()&&s>=100){say(s===180?'180!':String(s),'gold',1700);[523,659,784,1047].forEach((f,i)=>tone(f,.13,.35,i*.09))}st='show';later(clock()||s<100?1150:1900,next)}
  else{st=isAi(P)?'ai':'aim';hud();if(isAi(P))later(550,think)}}
function next(){if(np()===2)P=1-P;begin()}
function win(){st='show';legs[P]++;live=legs[P]<O.legs&&np()===2;[523,659,784,1047,1319].forEach((f,i)=>tone(f,.15,.5,i*.12));later(1300,()=>{st='end';const solo=O.who==='solo',m=solo||legs[P]>=O.legs,k=O.game+O.dbl,n=thrown[P];let rec=false;if(solo&&(!BEST[k]||n<BEST[k])){BEST[k]=n;rec=true;save()}
  $('eT').textContent=solo?t('solo1'):O.who==='two'?t(m?'mWin':'wins',name(P)):P?t(m?'mLose':'wins',name(1)):t(m?'mWinY':'winY');
  $('eS').textContent=solo?t('darts',n)+(rec?'. '+t('rec'):'. '+t('best',BEST[k])):t('score',legs[0],legs[1])+(clock()?'':'. '+avg(P));
  $('eN').textContent=t(m?'anew':'next');$('eN').onclick=()=>{first=np()===2?1-first:0;m?match():leg()};$('end').hidden=false;hud()})}
const avg=p=>t('avg',thrown[p]?(points[p]/thrown[p]*3).toLocaleString(O.lang,{maximumFractionDigits:1}):0);
/* ---------- paneļi ---------- */
let mt=0;function say(x,c,ms){const m=$('msg');m.textContent=x;m.className='s '+(c||'');clearTimeout(mt);mt=setTimeout(()=>m.className=c||'',ms)}
function pop(x,o,bad){const v=new T3.Vector3(o.x,o.y,20).project(cam),e=document.createElement('div');e.className='pop'+(bad?' bad':'');e.textContent=x;e.style.left=clamp((v.x+1)/2*innerWidth,60,innerWidth-60)+'px';e.style.top=(1-v.y)/2*innerHeight-20+'px';document.body.append(e);setTimeout(()=>e.remove(),1300)}
function hud(bust){const two=np()===2,off=st==='menu';for(const i of['p0','p1','bot'])$(i).style.visibility=off?'hidden':'';$('p1').hidden=!two;for(const p of[0,1]){const e=$('p'+p),q=s=>e.querySelector(s);e.classList.toggle('on',P===p&&live);q('.n').textContent=O.who==='solo'?t('solo'):name(p);q('.w').textContent=O.legs>1&&two?t('won',legs[p]):'';q('.big').textContent=clock()?lab(Math.min(21,left[p])):left[p];q('.l').textContent=clock()?t('goal'):t('left');q('.a').textContent=clock()?t('darts',thrown[p]):avg(p)}
  $('slots').replaceChildren(...[0,1,2].map(i=>{const e=document.createElement('span'),d=turn[i];e.className='p'+(d?' f':'')+(bust?' x':'')+(!d&&i===turn.length&&live?' c':'');e.textContent=d?(d.h.m?D.name(d.h).replace('BULL',t('bull')):'0'):'';return e}));
  const h=$('hint');let x='';if(st==='aim'){const o=clock()?null:D.out(left[P],3-turn.length,dbl());x=note?t(note):tries<2&&!hold?t('hold'):clock()?t('goal')+': '+lab(left[P]):o?t('tip',o.p.map(D.name).join('  ').replace(/BULL/g,t('bull'))):t('hold')}h.textContent=x;h.classList.toggle('s',!!x)}
function lang(){document.documentElement.lang=O.lang;document.title=t('title');for(const e of document.querySelectorAll('[data-t]'))e.textContent=t(e.dataset.t);$('rl').innerHTML=TEXT[O.lang].R.map(r=>`<li>${r}</li>`).join('');for(const s of document.querySelectorAll('.seg'))for(const b of s.children)b.setAttribute('aria-pressed',String(String(O[s.dataset.k])===b.dataset.v));$('oLegs').hidden=O.who==='solo';$('oDbl').hidden=clock();$('bSnd').querySelector('span').textContent=t(O.snd?'snd':'mute');$('bSnd').querySelector('.on').style.display=O.snd?'':'none';for(const[i,k]of[['bRules','rules'],['bMenu','menu']])$(i).querySelector('span').textContent=t(k);const b=BEST[O.game+(clock()?0:O.dbl)];$('bb').textContent=O.who==='solo'&&b?t('best',b):'';hud()}
for(const s of document.querySelectorAll('.seg'))s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=s.dataset.k,v=b.dataset.v,ch=String(O[k])!==v;O[k]=['lvl','legs','dbl'].includes(k)?+v:v;if(clock())O.dbl=0;if(ch&&!['lang','lvl'].includes(k)){live=false;st='menu';after=null;fl=null;for(const a of PO)for(const d of a)d.visible=false;$('cont').hidden=true}save();lang()});
$('play').onclick=()=>{audio();match()};$('cont').onclick=()=>{$('menu').hidden=true};$('bMenu').onclick=()=>{hold=null;cv.style.cursor='';$('menu').hidden=false;$('cont').hidden=!live};$('eM').onclick=()=>{$('end').hidden=true;$('menu').hidden=false;$('cont').hidden=true;st='menu';live=false;hud()};
$('mRules').onclick=$('bRules').onclick=()=>$('rules').hidden=false;$('rOk').onclick=()=>$('rules').hidden=true;$('bSnd').onclick=()=>{O.snd=!O.snd;save();lang();audio()};
/* ---------- metiens ar roku: satver, nomērķē, strauji pārvelc uz augšu ---------- */
const ray=new T3.Raycaster(),pl=new T3.Plane(new T3.Vector3(0,0,1),0),v3=new T3.Vector3();
/* pirksta vieta uz dēļa plaknes, milimetros; kamera šim ir nekustīga, lai tēmējums nelēkā */
const mm=(x,y)=>{const k=2*Math.tan(17*Math.PI/180)*base.d/innerHeight;return{x:(x-innerWidth/2)*k,y:base.y-(y-innerHeight/2)*k,k}};
const rest=()=>({x:innerWidth/2,y:innerHeight*(document.body.classList.contains('ls')?.76:innerWidth<700?.86:.84)});
const lim=p=>{const r=Math.hypot(p.x,p.y),k=r>215?215/r:1;return{x:p.x*k,y:p.y*k}};
let hand=null,note='',noteT=0,tries=0;const tell=k=>{note=k;noteT=1.6;hud()};
cv.addEventListener('pointerdown',e=>{audio();if(st!=='aim'||hold||e.button>0)return;cv.setPointerCapture(e.pointerId);hold={id:e.pointerId,t:0,k:e.pointerType==='mouse'?'mouse':'touch',s:[[e.timeStamp,e.clientX,e.clientY]]};delete K.on;cv.style.cursor='grabbing';hud()});
cv.addEventListener('pointermove',e=>{if(!hold||hold.id!==e.pointerId)return;const L=e.getCoalescedEvents?e.getCoalescedEvents():[];for(const q of L.length?L:[e])hold.s.push([q.timeStamp,q.clientX,q.clientY]);if(hold.s.length>400)hold.s.splice(0,200)});
function flick(S,now){/* atgriež metiena sākumu, virzienu un ātrumu ekrāna augstumos sekundē */
  const h=innerHeight,n=S.length;if(n<3)return null;const vel=(i,j)=>{const d=Math.max(1,S[i][0]-S[j][0]);return[(S[i][1]-S[j][1])/d*1000/h,-(S[i][2]-S[j][2])/d*1000/h]};
  const back=(i,ms)=>{let j=i;while(j>0&&S[i][0]-S[j][0]<ms)j--;return j};
  let top=0,ti=-1;for(let i=n-1;i>0&&now-S[i][0]<190;i--){const v=vel(i,back(i,32))[1];if(v>top){top=v;ti=i}}
  if(ti<0||top<.75||now-S[n-1][0]>130)return null;
  let b=ti;while(b>0){const j=back(b,24);if(j===b||vel(b,j)[1]<Math.max(.32,top*.16))break;b=j}
  const e=n-1,dx=S[e][1]-S[b][1],dy=S[b][2]-S[e][2];if(dy<h*.035)return null;
  /* virziens: taisne, kas vislabāk iet caur visu kustību */
  let mx=0,my=0,c=0;for(let i=b;i<=e;i++){mx+=S[i][1];my+=S[i][2];c++}mx/=c;my/=c;let u=0,w=0;for(let i=b;i<=e;i++){const p=S[i][1]-mx,q=S[i][2]-my;u+=p*q;w+=q*q}const tn=w>1?-u/w:dx/dy;
  return{x:S[b][1],y:S[b][2],tan:clamp((tn+dx/dy)/2,-2.5,2.5),v:top,len:Math.hypot(dx,dy)/h}}
function release(e){const q=hold;hold=null;cv.style.cursor='';if(st!=='aim')return;const f=flick(q.s,e.timeStamp);if(!f){tell(q.t>.15?'soft':'hold');return}
  const l=LV[O.lvl],A=mm(f.x,f.y),q0=rest(),N0=-mm(q0.x,q0.y).y,force=f.v**.6*f.len**.4,cs=1/Math.hypot(1,f.tan),far=N0*Math.min(2.1,(force/POW[q.k])**.75);
  let x=A.x+f.tan*cs*far,y=A.y+cs*far;const w=goal(),g=clock()&&left[P]>20?[0,0]:D.at(w.n,w.m),gx=g[0]-A.x,gy=g[1]-A.y,need=Math.hypot(gx,gy),ang=Math.abs(Math.atan2(gx,gy)-Math.atan(f.tan));
  /* iemācās spēlētāja spēku no metieniem, kas gāja vajadzīgā lauka virzienā */
  const dy=y-g[1],dx=x-g[0];if(ang<.4&&need>40&&far/need>.4&&far/need<2.3){const best=force/(need/N0)**(1/.75);POW[q.k]=clamp(POW[q.k]*Math.exp((POW.n<4?.55:.22)*Math.log(best/POW[q.k])),.2,3);POW.n++;try{localStorage.setItem('darts-hand',JSON.stringify(POW))}catch(e){}}
  const d=Math.hypot(dx,dy),pull=l.help*clamp(1.35-d/150,0,1);x-=dx*pull;y-=dy*pull;x+=gauss()*l.sd;y+=gauss()*l.sd;tries++;
  if(d>58)tell(Math.abs(dy)>Math.abs(dx)?(dy>0?'fast':'slow'):dx>0?'toR':'toL');
  const p=PO[P][turn.length].position;throwAt(x,y,{x:p.x,y:p.y,z:p.z});if(fl)fl.dur=clamp(.4-.05*f.v,.22,.4)}
cv.addEventListener('pointerup',e=>{if(hold&&hold.id===e.pointerId)release(e)});cv.addEventListener('pointercancel',()=>{hold=null;hud()});cv.addEventListener('contextmenu',e=>e.preventDefault());
const K={};addEventListener('keydown',e=>{if(!$('menu').hidden||!$('rules').hidden||!$('end').hidden||st!=='aim')return;if(e.key.startsWith('Arrow'))K[e.key]=1;else if(e.code==='Space'){if(!e.repeat&&document.activeElement===document.body){audio();const l=LV[O.lvl],p=PO[P][turn.length].position;tries++;throwAt(aimP.x+gauss()*(8+l.sd*2),aimP.y+gauss()*(8+l.sd*2),{x:p.x,y:p.y,z:p.z})}}else return;K.on=1;e.preventDefault()});
addEventListener('keyup',e=>{delete K[e.key]});
/* ---------- kamera ---------- */
let base={d:1000,y:0},zoom=0,cx=0,cy=0;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let Q=1,slow=0,cnt=0;const ratio=(w,h)=>Math.max(.75,Math.min(Math.max(devicePixelRatio||1,BIG?2:1),3,Math.sqrt((BIG?8294400:3600000)/(w*h)))*Q);
function pace(ms){if(document.hidden||ms>400)return;cnt++;if(cnt<30)return;slow+=ms>25?1:-.6;if(slow<0)slow=0;if(slow>30&&Q>.4){Q*=.82;slow=0;cnt=0;R.setPixelRatio(ratio(innerWidth,innerHeight))}}
function size(){const w=innerWidth,h=innerHeight,as=w/h;R.setPixelRatio(ratio(w,h));R.setSize(w,h,false);cam.aspect=as;cam.updateProjectionMatrix();const ls=h<521&&w>h;document.body.classList.toggle('ls',ls);
  const tp=ls?10:w<700?226:74,bt=ls?10:w<700?86:104,av=Math.max(180,h-tp-bt),tn=Math.tan(17*Math.PI/180),need=ls||w>=700?626:560,dv=need/2/tn*h/av,dh=need/2/tn/as*(w<700?1.02:1.04);base.d=Math.max(dv,dh);base.y=((tp-bt)/2)/h*2*tn*base.d;
  /* istabas bilde aizpilda ekrānu; tās vidus ir aiz dēļa */
  const hv=tn*(base.d+60)*1.06,k=Math.max(1120,(hv+base.y)/.3984,(hv-base.y)/.6016,hv*as*2/16*9);wall.scale.set(k*16/9,k,1);wall.position.y=-.1016*k}
addEventListener('resize',size);
/* šautriņa rokā: seko pirkstam, smaile skatās uz tēmēkli */
let hp={x:0,y:0},lean=0;const hd=new T3.Vector3();
function holdDart(dt){const d=PO[P][turn.length];if(!d)return;const q=rest(),z=base.d*.6,bob=calm||hold?0:Math.sin(sway*2.2)*7;let tx=q.x,ty=q.y+bob;if(hold){const l=hold.s[hold.s.length-1];tx=l[1];ty=l[2]}const ox=hp.x;
  if(!d.visible){d.visible=true;hp={x:q.x,y:innerHeight+120}}const k=Math.min(1,dt*(hold?45:7));hp.x+=(tx-hp.x)*k;hp.y+=(ty-hp.y)*k;
  hd.set(hp.x/innerWidth*2-1,1-hp.y/innerHeight*2,.5).unproject(cam).sub(cam.position).normalize();const s=(z-cam.position.z)/hd.z;d.position.copy(cam.position).addScaledVector(hd,s);
  /* smaile sliecas kustības virzienā */lean+=((hold?clamp((hp.x-ox)*14,-170,170):0)-lean)*Math.min(1,dt*12);const t=K.on?aimP:{x:d.position.x*.5+lean,y:20};hd.set(d.position.x-t.x,d.position.y-t.y,d.position.z).normalize();d.quaternion.copy(q1.setFromUnitVectors(Z,hd));d.rotateZ(.4);d.userData.q=0;d.position.addScaledVector(hd,-55)}
/* ---------- cikls ---------- */
const e0=f=>f.dur||.34;let pt=0;const Z=new T3.Vector3(0,0,1),q1=new T3.Quaternion(),dir=new T3.Vector3();
function frame(n){requestAnimationFrame(frame);const dt=Math.min(.05,(n-pt)/1000);if(!window.__hq)pace(n-pt);pt=n;const pause=!$('menu').hidden&&live||!$('rules').hidden;
  if(!pause){sway+=dt;if(after){wait-=dt;if(wait<=0){const f=after;after=null;f()}}
  if(st==='aim'){const s=dt*(150);if(K.ArrowLeft)aimP.x-=s;if(K.ArrowRight)aimP.x+=s;if(K.ArrowUp)aimP.y+=s;if(K.ArrowDown)aimP.y-=s;aimP=lim(aimP);if(hold)hold.t+=dt;if(noteT>0){noteT-=dt;if(noteT<=0){note='';hud()}}holdDart(dt)}
  if(fl){fl.k=Math.min(1,fl.k+dt/(e0(fl)));const k=fl.k,e=fl,z0=e.s.z,x=e.s.x+(e.x-e.s.x)*k,y=e.s.y+(e.y-e.s.y)*k+Math.sin(k*Math.PI)*46,z=z0+(e.z-z0)*k;dir.set((e.x-e.s.x)*.25/z0*4,((e.y-e.s.y)+Math.cos(k*Math.PI)*Math.PI*46)*-1/z0,1).multiplyScalar(1);dir.x*=-1;const m=k*k;dir.x=dir.x*(1-m)+e.tx*m;dir.y=dir.y*(1-m)+-e.ty*m;q1.setFromUnitVectors(Z,dir.normalize());e.d.position.set(x,y,z);e.d.quaternion.copy(q1);e.d.rotateZ(e.r+k*5);e.d.userData.q0=e.d.quaternion.clone();if(k>=1){e.d.position.z=e.z-7;land()}}}
  for(const a of PO)for(const d of a){const u=d.userData;if(u.q>0){u.q=Math.max(0,u.q-dt*2.6);d.quaternion.copy(u.q0);d.rotateX(Math.sin(u.q*38)*u.q*u.q*.075)}}
  const on=st==='aim'&&!pause&&$('menu').hidden&&K.on;ret.visible=!!on;if(on){ret.position.set(aimP.x,aimP.y,6);for(const m of[rg,rs,rf])m.scale.setScalar(16)}
  hiM.opacity=st==='aiAim'?.32+.18*Math.sin(n/90):0;
  const f=0,kk=calm?1:Math.min(1,dt*5);zoom+=(f-zoom)*kk;const m=st==='menu'&&!calm?Math.sin(n/4200):0;cx+=((f?aimP.x*.4:m*90)-cx)*kk;cy+=((f?aimP.y*.4:0)-cy)*kk;const d=base.d*(1-.15*zoom);cam.position.set(cx+m*60,base.y*(1-.15*zoom)+cy,d);cam.lookAt(cx*.9,base.y*(1-.15*zoom)+cy*.9,0);R.render(S,cam)}
window.__d={R,S,flick,PO,get s(){return{st,P,left,legs,turn,thrown}},put(x,y){throwAt(x,y)},goal};
lang();size();requestAnimationFrame(n=>{pt=n;frame(n);$('load').remove()});
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
};
Promise.race([Promise.all([document.fonts.load('700 74px Bask','0123456789'),document.fonts.load('700 17px PT','Šā')]),new Promise(f=>setTimeout(f,2500))]).then(start,start);
