/* Music Shelf — app logic (sample data, simulated playback) */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const app=$('#app');
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- sample catalogue (fictional) ---------- */
const AL=[
['Golden Hour Drive','Mira Vale',2024,'Indie Pop',['#f0a03c','#6b2a1a','#fde7c4'],0],
['Low Tide Letters','The Harbour Lights',2022,'Folk',['#2f6f7e','#0e2a33','#cfe8e4'],3],
['Neon Monsoon','Kavi & The Static',2025,'Electronic',['#d6336c','#1d1340','#ffd36b'],2],
['Paper Satellites','Juno Park',2023,'Dream Pop',['#8ab6d6','#23324f','#f2efe6'],5],
['Velvet Static','Odette Ray',2021,'R&B',['#7d2340','#1a0b12','#e7b8a6'],1],
['Desert Radio','Los Caminos',2020,'Rock',['#c8642c','#3a1d10','#f3d29b'],6],
['Saffron Skies','Arjun Mehra',2024,'Indie Pop',['#f29f05','#5a1e02','#fff1d0'],0],
['Glass Garden','Nils Aaberg',2022,'Ambient',['#9fc5a8','#20372b','#eef5ee'],7],
['Midnight Ferry','Sora Kim',2025,'City Pop',['#3c3b8f','#0d0c26','#ff9f80'],4],
['Copper Hearts','Ruby Lane',2019,'Soul',['#b5651d','#2b1608','#f6d7b0'],1],
['Northern Lines','Fjell',2023,'Rock',['#5f8f9e','#14262b','#e0d6c2'],3],
['Polaroid Summer','The Daydreams',2024,'Indie Pop',['#ef7a85','#3b1720','#fde2d0'],2],
['Blue Hour Jazz','Eli Moreau Trio',2018,'Jazz',['#2b5876','#0b1a26','#d9b26f'],5],
['Monsoon Tapes','Ira Sen',2025,'Lo-fi',['#5c7a5a','#18231a','#e6dcc0'],7],
['Electric Meadow','Pale Comet',2021,'Electronic',['#ff6f3c','#2a0f3b','#ffd166'],4],
['Stone & Silk','Amara Osei',2022,'Soul',['#c99a2e','#2e1d06','#f5e6c4'],6]];
const W1=['Slow','Golden','Paper','Velvet','Quiet','Electric','Silver','Midnight','Northern','Glass','Amber','Soft','Wild','Blue','Distant','Little'];
const W2=['Light','Rivers','Static','Echoes','Gardens','Letters','Avenue','Signals','Weather','Hearts','Lanterns','Motion','Tides','Fever','Stations','Rooms'];
const tn=(a,t)=>t===0?AL[a][0]:W1[(a*3+t*5)%16]+' '+W2[(a*7+t*3+1)%16];
const dur=(a,t)=>150+((a*37+t*53)%130);
const NT=a=>5+(a%3);
const albumQ=a=>Array.from({length:NT(a)},(_,t)=>[a,t]);
const fmt=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const rng=s=>()=>{s=(s*9301+49297)%233280;return s/233280};
const enc=s=>encodeURIComponent(s).replace(/[()'!*]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase());
function art(c,m,seed){
 const r=rng(seed),[a,b,d]=c;
 let s=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='200' height='200' fill='url(#g)'/>`;
 if(m===0){s+=`<circle cx='100' cy='92' r='48' fill='${d}' opacity='.92'/>`;for(let i=0;i<6;i++)s+=`<rect x='0' y='${120+i*12}' width='200' height='${4+i}' fill='${b}' opacity='.75'/>`}
 else if(m===1){for(let i=-200;i<200;i+=22)s+=`<path d='M${i} 200 L${i+200} 0' stroke='${d}' stroke-width='${(3+r()*7).toFixed(1)}' opacity='.5'/>`;s+=`<rect x='34' y='34' width='132' height='132' fill='none' stroke='${d}' stroke-width='2' opacity='.75'/>`}
 else if(m===2){for(let x=0;x<4;x++)for(let y=0;y<4;y++)s+=`<circle cx='${32+x*45}' cy='${32+y*45}' r='${(8+r()*14).toFixed(1)}' fill='${(x+y)%2?d:b}' opacity='.85'/>`}
 else if(m===3){for(let i=0;i<8;i++){const y=34+i*21;s+=`<path d='M0 ${y} C50 ${y-20} 110 ${y+20} 200 ${y-6}' stroke='${d}' stroke-width='${2+i*.7}' fill='none' opacity='${(.3+i*.08).toFixed(2)}'/>`}}
 else if(m===4){for(let i=0;i<9;i++)s+=`<rect x='${(r()*150).toFixed(0)}' y='${(r()*150).toFixed(0)}' width='${(20+r()*60).toFixed(0)}' height='${(20+r()*60).toFixed(0)}' fill='${i%2?d:b}' opacity='${(.35+r()*.5).toFixed(2)}' transform='rotate(${(r()*30-15).toFixed(0)} 100 100)'/>`}
 else if(m===5){const cx=60+seed%60;for(let i=9;i>0;i--)s+=`<circle cx='${cx}' cy='112' r='${i*13}' fill='none' stroke='${d}' stroke-width='1.6' opacity='${(.9-i*.08).toFixed(2)}'/>`;s+=`<circle cx='${cx}' cy='112' r='15' fill='${d}'/>`}
 else if(m===6){s+=`<circle cx='148' cy='48' r='19' fill='${d}'/><polygon points='0,200 60,92 108,160 150,72 200,140 200,200' fill='${b}' opacity='.92'/><polygon points='0,200 40,142 92,182 140,122 200,172 200,200' fill='${d}' opacity='.45'/>`}
 else{for(let i=0;i<64;i++)s+=`<circle cx='${(r()*200).toFixed(0)}' cy='${(r()*200).toFixed(0)}' r='${(1+r()*5).toFixed(1)}' fill='${d}' opacity='${(.3+r()*.6).toFixed(2)}'/>`}
 return `url(data:image/svg+xml,${enc(s+'</svg>')})`;
}
const ART=AL.map((x,i)=>art(x[4],x[5],i*17+3));
const PL=[{n:'Sunday Morning',c:['#e9c46a','#264653','#fefae0'],m:5,tr:[[0,1],[3,2],[7,0],[12,3],[1,4]]},
{n:'Night Drive',c:['#5a189a','#10002b','#ff9e00'],m:3,tr:[[8,0],[14,1],[2,2],[4,0],[8,3]]},
{n:'Focus Room',c:['#7b9e89','#1b2a22','#f1f1e6'],m:7,tr:[[7,1],[13,0],[12,2],[3,1]]},
{n:'Road Trip Mix',c:['#e76f51','#3d1a12','#f4a261'],m:6,tr:[[5,0],[0,0],[10,2],[11,1],[6,3],[15,0]]},
{n:'Rainy Day Soul',c:['#4a6fa5','#14213d','#e5c07b'],m:1,tr:[[9,0],[4,2],[15,1],[12,0]]}];
const PLART=PL.map((p,i)=>art(p.c,p.m,i*31+7));

/* ---------- state ---------- */
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const DEF={prefs:{wstyle:'classic',wsize:'medium',rpm:33,introSpeed:1,zoom:16,mat:'walnut',spot:1,dtheme:'light',haptics:true,reduce:RM,history:true,cacheArt:true},
 fav:['0-1','2-0','6-2','8-1','12-0','9-0'],saved:[1,4,7,10,13],recent:[6,2,8,0,11,4,14,9,3],order:[...Array(16).keys()],
 q:albumQ(6),qi:0,last:[6,0],shuffle:false,repeat:0,device:0,viz:true,from:'Saffron Skies',
 wall:{cols:[{n:'Living room',ids:[6,2,8,0,11,14]},{n:'Late nights',ids:[4,12,9,3]}],ci:0,trans:'slide-h',interval:4,speed:900,auto:true,mat:'walnut',wc:'#2a1d14',sc:'#ffe2aa',si:1,gap:14,ex:22,n:3}};
const KEY='musicshelf-proto-1';
let st=null;
try{st=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!st||!st.prefs||!st.wall)st=JSON.parse(JSON.stringify(DEF));
if(st.prefs.wstyle==='album')st.prefs.wstyle='classic';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const P=()=>st.prefs;
const reduce=()=>!!P().reduce;
let playing=false,pos=0,cs='home';
const cur=()=>st.q[st.qi]||st.last;
const wallC=()=>st.wall.cols[st.wall.ci]||st.wall.cols[0];

function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2600)}
function haptic(){if(!P().haptics)return;try{navigator.vibrate&&navigator.vibrate(10)}catch(e){}}

/* ---------- CD case markup ---------- */
function cdHTML(style,a,t){return `<div class="cd"><div class="cd-rot"><div class="hub"></div></div><div class="cd-shine"></div></div>`}
function caseHTML(style){const[a,t]=st.last;return `<div class="case s-${style}"><div class="tray"></div>${cdHTML(style,a,t)}<div class="lid"><div class="glare"></div></div></div>`}
function widgetHTML(size){const[a,t]=st.last,s=P().wstyle;
 if(size==='small')return `<button class="wsm" data-w aria-label="Open Music Shelf"><div class="cw">${caseHTML(s)}</div></button>`;
 return `<button class="wmed" data-w aria-label="Open Music Shelf"><div class="cw">${caseHTML(s)}</div><div class="wtxt"><small>Last played</small><b>${esc(tn(a,t))}</b><span>${esc(AL[a][1])}</span><em>Music Shelf</em></div></button>`}
function renderWidgets(){
 const ic=`<button class="ai" data-app aria-label="Notes"><span class="ic" style="background:#f2e6b8"><svg class="i" style="color:#8a6d1f"><use href="#i-folder"/></svg></span>Notes</button><button class="ai" data-app aria-label="Clock"><span class="ic" style="background:#1c1c1c"><svg class="i" style="color:#fff"><use href="#i-clock"/></svg></span>Clock</button><button class="ai" data-app aria-label="Maps"><span class="ic" style="background:#dfeee2"><svg class="i" style="color:#2f7d4a"><use href="#i-compass"/></svg></span>Maps</button><button class="ai" data-app aria-label="Settings"><span class="ic" style="background:#8e8e93"><svg class="i" style="color:#fff"><use href="#i-user"/></svg></span>Settings</button>`;
 $('#hW').innerHTML=P().wsize==='small'?`<div class="hgrid">${widgetHTML('small')}${ic}</div>`:`${widgetHTML('medium')}<div class="hgrid">${ic}</div>`;
 if(cs==='wid')renderWid();
}

/* ---------- opening sequence ---------- */
let busy=false,skip=false;
async function openIntro(fromEl){
 if(busy)return;busy=true;skip=false;
 const ov=$('#intro'),home=$('#home');
 const finish=()=>{renderShelf(true);showMain('shelf');ov.animate([{opacity:1},{opacity:0}],{duration:reduce()?200:520,easing:'ease-out'}).finished.then(()=>{ov.classList.remove('on','dark');$('#i3d').innerHTML='';busy=false});home.classList.remove('blur');home.classList.add('gone');if(fromEl)fromEl.style.visibility=''};
 const cw=fromEl&&fromEl.querySelector('.cw');
 if(reduce()||!cw){ov.classList.add('on','dark');await wait(30);finish();return}
 const S=1/P().introSpeed, Z=P().zoom, A=app.getBoundingClientRect(), R=cw.getBoundingClientRect();
 const W=A.width,H=A.height,k=(W*.7)/R.width;
 const x0=R.left-A.left,y0=R.top-A.top,dx=W*.56-(x0+R.width/2),dy=H*.47-(y0+R.height/2);
 $('#i3d').innerHTML=`<div class="icase" style="left:${x0}px;top:${y0}px;width:${R.width}px">${caseHTML(P().wstyle)}</div>`;
 const ic=$('.icase'),tray=$('.tray',ic),lid=$('.lid',ic),glare=$('.glare',ic),cd=$('.cd',ic),rot=$('.cd-rot',ic),shine=$('.cd-shine',ic);
 ov.classList.add('on');cw.style.visibility='hidden';
 const end=`translate(${dx}px,${dy}px) scale(${k})`;
 try{
  // 1 touch response
  haptic();
  await ic.animate([{transform:'scale(1)'},{transform:'scale(.93)',offset:.45},{transform:'scale(.98)'}],{duration:260*S,easing:'cubic-bezier(.3,.7,.4,1)',fill:'forwards'}).finished;
  if(skip)throw 0;
  // 2 spatial transition
  home.style.transitionDuration=(700*S)+'ms';home.classList.add('blur');
  await ic.animate([{transform:'scale(.98)'},{transform:`${end} rotateX(12deg) rotateY(-10deg)`}],{duration:850*S,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'}).finished;
  if(skip)throw 0;
  // 3 lid opens on its hinge
  ic.animate([{transform:`${end} rotateX(12deg) rotateY(-10deg)`},{transform:`${end} rotateX(4deg) rotateY(6deg)`}],{duration:1100*S,easing:'cubic-bezier(.45,.05,.2,1)',fill:'forwards'});
  glare.animate([{backgroundPosition:'85% 0'},{backgroundPosition:'5% 0'}],{duration:1100*S,easing:'ease-in-out',fill:'forwards'});
  await lid.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(-170deg)'}],{duration:1100*S,easing:'cubic-bezier(.5,.05,.25,1)',fill:'forwards'}).finished;
  if(skip)throw 0;
  // 4 floating CD
  ov.classList.add('dark');
  const sp=rot.animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:2800,iterations:Infinity});
  shine.animate([{transform:'rotate(-16deg)'},{transform:'rotate(16deg)'}],{duration:1600,direction:'alternate',iterations:Infinity,easing:'ease-in-out'});
  tray.animate([{opacity:1},{opacity:0}],{duration:900*S,delay:250*S,fill:'forwards'});
  lid.animate([{opacity:1},{opacity:0}],{duration:700*S,fill:'forwards'});
  const tx=(W/2-(x0+dx+R.width/2+.0425*R.width*k))/k, ty=(H*.5-(y0+dy+R.height/2))/k;
  const lift=`translate(${tx}px,${ty}px) translateZ(60px) scale(1.06)`;
  await cd.animate([{transform:'none'},{transform:lift}],{duration:1100*S,easing:'cubic-bezier(.34,1.45,.5,1)',fill:'forwards'}).finished;
  ic.animate([{transform:`${end} rotateX(4deg) rotateY(6deg)`},{transform:`${end} rotateX(0deg) rotateY(0deg)`}],{duration:500*S,fill:'forwards'});
  await wait(380*S);
  if(skip)throw 0;
  // 5 deep zoom through the centre hole
  sp.updatePlaybackRate(2.4);
  cd.animate([{opacity:1},{opacity:1,offset:.78},{opacity:0}],{duration:1500*S,fill:'forwards'});
  await cd.animate([{transform:lift},{transform:`translate(${tx}px,${ty}px) translateZ(60px) scale(${Z})`}],{duration:1500*S,easing:'cubic-bezier(.7,0,.22,1)',fill:'forwards'}).finished;
 }catch(e){}
 home.style.transitionDuration='';
 // 6 library reveal
 finish();
}
$('#iSkip').onclick=()=>{skip=true;$('#intro').getAnimations({subtree:true}).forEach(a=>{try{a.finish()}catch(e){a.cancel()}})};
$('#hW').addEventListener('click',e=>{const w=e.target.closest('[data-w]');if(w)openIntro(w);else if(e.target.closest('[data-app]'))toast('Sample icon — only the CD widget and Music Shelf open here')});
$('#appIcon').onclick=()=>{if(busy)return;renderShelf(true);showMain('shelf');$('#home').classList.add('gone')};
$$('.dock [data-app]').forEach(b=>b.onclick=()=>toast('Sample icon — only the CD widget and Music Shelf open here'));

/* ---------- navigation ---------- */
function showMain(s){$('#main').classList.remove('hide');go(s)}
function showHome(){$('#main').classList.add('hide');const h=$('#home');h.classList.remove('gone','blur');cs='home';app.dataset.s='home';app.dataset.light='';renderWidgets()}
function go(s){
 if(cs==='wall'&&s!=='wall')exitFull();
 cs=s;app.dataset.s=s;
 $$('.scr').forEach(x=>x.classList.toggle('on',x.id==='s-'+s));
 $$('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.go===s));
 app.dataset.light=(s==='disc'&&P().dtheme==='light')?'1':'';
 if(s==='disc'){renderDisc();requestAnimationFrame(carFx)}
 if(s==='wall'){renderWallUI();buildFrame()}
 if(s==='wid')renderWid();
 if(s==='np')renderNP();
 if(s==='shelf')markPlaying();
 renderMini();
}
$('#nav').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});
app.addEventListener('click',e=>{
 const g=e.target.closest('[data-goto]');if(g){go(g.dataset.goto);if(g.hasAttribute('data-focus'))setTimeout(()=>$('#shQ').focus(),80)}
 if(e.target.closest('[data-settings]'))openSettings();
 if(e.target.closest('[data-close]'))closeSheet();
});

/* ---------- playback (simulated) ---------- */
function play(q,i,from){st.q=q;st.qi=i;pos=0;playing=true;if(from)st.from=from;onTrack()}
function onTrack(){const[a]=cur();st.last=cur().slice();if(P().history)st.recent=[a,...st.recent.filter(x=>x!==a)].slice(0,12);save();renderNP();renderWidgets();markPlaying();renderMini()}
function next(auto){
 if(auto&&st.repeat===2){pos=0;return}
 const n=st.q.length;
 if(st.shuffle&&n>1){let j;do j=Math.floor(Math.random()*n);while(j===st.qi);st.qi=j}
 else if(st.qi<n-1)st.qi++;
 else if(st.repeat===1||!auto)st.qi=0;
 else{playing=false;pos=0;renderCtrl();return}
 pos=0;onTrack()}
function prev(){if(pos>3){pos=0;updProgress();return}st.qi=Math.max(0,st.qi-1);pos=0;onTrack()}
function toggle(){playing=!playing;haptic();renderCtrl()}
let npAlbum=-1;
function renderNP(){
 const[a,t]=cur(),A=AL[a],np=$('#s-np');
 np.style.setProperty('--c0',A[4][0]);np.style.setProperty('--c1',A[4][1]);
 $('#npT').textContent=tn(a,t);$('#npA').textContent=A[1]+' · '+A[0];$('#npFrom').textContent=st.from||A[0];
 const id=a+'-'+t,f=st.fav.includes(id);
 $('#npFav').classList.toggle('on',f);$('#npFav use').setAttribute('href',f?'#i-heart-f':'#i-heart');$('#npFav').setAttribute('aria-pressed',f);
 $('#npWall').classList.toggle('on',wallC().ids.includes(a));
 $('#tDur').textContent=fmt(dur(a,t));
 if(a!==npAlbum){
  const swap=()=>{$('#npSleeve').style.setProperty('--art',ART[a]);$('#npLbl').style.setProperty('--art',ART[a])};
  if(npAlbum<0||reduce()||cs!=='np')swap();
  else{const vp=$('#npVpos'),sl=$('#npSleeve');
   vp.getAnimations().forEach(x=>x.cancel());
   sl.animate([{opacity:1,transform:'none'},{opacity:.15,transform:'translateX(-14px) scale(.97)'}],{duration:360,easing:'ease-in'});
   vp.animate([{transform:'translateX(31%)'},{transform:'translateX(0%)'}],{duration:360,easing:'cubic-bezier(.4,0,.6,1)'}).finished.then(()=>{swap();
    sl.animate([{opacity:.15,transform:'translateX(14px) scale(.97)'},{opacity:1,transform:'none'}],{duration:440,easing:'cubic-bezier(.2,.8,.2,1)'});
    vp.animate([{transform:'translateX(0%)'},{transform:'translateX(31%)'}],{duration:700,delay:140,easing:'cubic-bezier(.2,.9,.25,1.12)',fill:'backwards'})}).catch(()=>{});
  }
  npAlbum=a}
 renderCtrl();updProgress();
}
function renderCtrl(){
 const ic=playing?'#i-pause':'#i-play',lb=playing?'Pause':'Play';
 $('#bPlay use').setAttribute('href',ic);$('#bPlay').setAttribute('aria-label',lb);$('#miniP use').setAttribute('href',ic);$('#miniP').setAttribute('aria-label',lb);
 $('#bShuf').classList.toggle('on',st.shuffle);$('#bShuf').setAttribute('aria-pressed',st.shuffle);
 $('#bRep').classList.toggle('on',st.repeat>0);$('#bRep i').textContent=st.repeat===2?'1':'';
 $('#bRep').setAttribute('aria-label',['Repeat off','Repeat all','Repeat one'][st.repeat]);
 $('#devN').textContent=DEVS[st.device][0];
 $('#bViz').setAttribute('aria-pressed',st.viz);$('#bViz').style.color=st.viz?'var(--champ)':'';
 $('#viz').style.visibility=$('#vizL').style.visibility=st.viz?'visible':'hidden';
}
let dragging=false;
function updProgress(){const[a,t]=cur(),d=dur(a,t);$('#tCur').textContent=fmt(pos);if(!dragging){const s=$('#seek');s.value=Math.round(pos/d*1000);s.style.setProperty('--p',(pos/d*100)+'%')}}
const seek=$('#seek');
seek.addEventListener('input',()=>{dragging=true;const[a,t]=cur();pos=seek.value/1000*dur(a,t);seek.style.setProperty('--p',seek.value/10+'%');$('#tCur').textContent=fmt(pos)});
seek.addEventListener('change',()=>{dragging=false});
$('#bPlay').onclick=toggle;$('#miniP').onclick=toggle;
$('#bNext').onclick=()=>next(false);$('#miniN').onclick=()=>next(false);$('#bPrev').onclick=prev;
$('#bShuf').onclick=()=>{st.shuffle=!st.shuffle;save();renderCtrl();toast(st.shuffle?'Shuffle on':'Shuffle off')};
$('#bRep').onclick=()=>{st.repeat=(st.repeat+1)%3;save();renderCtrl();toast(['Repeat off','Repeat all','Repeat this song'][st.repeat])};
$('#bViz').onclick=()=>{st.viz=!st.viz;save();renderCtrl()};
$('#npFav').onclick=()=>{const[a,t]=cur(),id=a+'-'+t;st.fav=st.fav.includes(id)?st.fav.filter(x=>x!==id):[...st.fav,id];save();haptic();renderNP();toast(st.fav.includes(id)?'Added to favourite songs':'Removed from favourites')};
$('#npWall').onclick=()=>{const[a]=cur();toggleWall(a);renderNP()};
$('#miniTx').onclick=()=>go('np');
const DEVS=[['This phone','Simulated'],['Living room speaker','Sample device'],['Laptop','Sample device']];
$('#bDev').onclick=()=>{sheet(`<h2>Play on</h2><p>Switching devices needs Spotify Connect, which isn't connected in this prototype. The choice below only changes the label.</p><div class="dvl">${DEVS.map((d,i)=>`<button data-dev="${i}" class="${i===st.device?'on':''}"><svg class="i"><use href="#i-speaker"/></svg><span>${d[0]}<small>${d[1]}</small></span></button>`).join('')}</div>`);
 $$('[data-dev]').forEach(b=>b.onclick=()=>{st.device=+b.dataset.dev;save();renderCtrl();closeSheet()})};
const VZ=$('#viz');VZ.innerHTML='<i></i>'.repeat(32);const VB=[...VZ.children];
let vh=VB.map(()=>2);
function vizStep(t){if(!st.viz)return;VB.forEach((b,i)=>{const tg=playing?6+Math.abs(Math.sin(t/260+i*.6)*Math.cos(t/410+i*1.3))*26+Math.sin(t/90+i)*3:2;vh[i]+=(tg-vh[i])*.2;b.style.height=vh[i].toFixed(1)+'px'})}
function renderMini(){const m=$('#mini'),on=cs!=='np'&&cs!=='home'&&!$('#wHost').classList.contains('full');m.classList.toggle('off',!on);const[a,t]=cur();$('#miniT').textContent=tn(a,t);$('#miniA').textContent=AL[a][1];$('#miniL').style.setProperty('--art',ART[a])}

/* ---------- shelf ---------- */
const CATS=[['recent','Recently played'],['albums','Albums'],['playlists','Playlists'],['fav','Favourite songs'],['artists','Artists'],['saved','Saved records'],['wall','My music wall']];
let cat='recent',q='',sortBy='default',genre='',mode='',pick=null,IT=[];
$('#cats').innerHTML=CATS.map(([k,n])=>`<button class="chip" data-cat="${k}">${n}</button>`).join('');
$('#shGen').innerHTML=`<option value="">Genre</option>`+[...new Set(AL.map(x=>x[3]))].sort().map(g=>`<option>${esc(g)}</option>`).join('');
function albumItem(a){const A=AL[a];return{k:'al'+a,title:A[0],sub:A[1],art:ART[a],album:a,year:A[2],genre:A[3],play:()=>play(albumQ(a),0,A[0])}}
function items(){let L;
 if(cat==='recent')L=st.recent.map(albumItem);
 else if(cat==='albums')L=st.order.map(albumItem);
 else if(cat==='saved')L=st.saved.map(albumItem);
 else if(cat==='wall')L=wallC().ids.map(albumItem);
 else if(cat==='playlists')L=PL.map((p,i)=>({k:'pl'+i,title:p.n,sub:p.tr.length+' songs',art:PLART[i],pl:i,play:()=>play(p.tr,0,p.n)}));
 else if(cat==='fav'){const fq=st.fav.map(f=>f.split('-').map(Number));L=fq.map(([a,t],i)=>({k:'tr'+a+'-'+t,title:tn(a,t),sub:AL[a][1],art:ART[a],album:a,tr:t,genre:AL[a][3],year:AL[a][2],play:()=>play(fq,i,'Favourite songs')}))}
 else{const m=new Map();AL.forEach((A,i)=>{if(!m.has(A[1]))m.set(A[1],[]);m.get(A[1]).push(i)});L=[...m].map(([n,ids])=>({k:'ar'+ids[0],title:n,sub:ids.length+(ids.length>1?' records':' record'),art:ART[ids[0]],genre:AL[ids[0]][3],year:AL[ids[0]][2],open:()=>{setCat('albums');q=n;$('#shQ').value=n;renderShelf()}}))}
 const s=q.trim().toLowerCase();if(s)L=L.filter(x=>(x.title+' '+x.sub).toLowerCase().includes(s));
 if(genre)L=L.filter(x=>x.genre===genre);
 if(sortBy==='title')L.sort((x,y)=>x.title.localeCompare(y.title));else if(sortBy==='artist')L.sort((x,y)=>x.sub.localeCompare(y.sub));else if(sortBy==='year')L.sort((x,y)=>(y.year||0)-(x.year||0));
 return L}
function recHTML(x,i,c){return `<button class="rec" data-i="${i}" style="--c:${c};--art:${x.art}" aria-label="${esc(x.title)} — ${esc(x.sub)}"><span class="spot"></span><span class="box"><span class="vin"><span class="vinyl"><span class="lbl"></span></span></span><span class="slv"></span><span class="chk"><svg class="i"><use href="#i-check"/></svg></span><span class="eqd"><i></i><i></i><i></i></span></span></button>`}
function renderShelf(reveal){
 IT=items();const box=$('#rows');
 $$('#cats .chip').forEach(b=>b.classList.toggle('on',b.dataset.cat===cat));
 if(!IT.length){box.innerHTML=cat==='wall'?`<div class="empty"><b>Your wall is empty</b>Tap the select button above, then pick records to hang.</div>`:`<div class="empty"><b>Nothing on this shelf</b>${q||genre?'No records match your search or filter.':'Records you add will appear here.'}</div>`;return}
 let h='';
 for(let r=0;r<IT.length;r+=3){const row=IT.slice(r,r+3),pad='<i class="gap"></i>'.repeat(3-row.length);
  h+=`<div class="row" style="--r:${r/3}"><div class="recs">${row.map((x,c)=>recHTML(x,r+c,c)).join('')}${pad}</div><div class="plank"></div><div class="caps">${row.map(x=>`<span><b>${esc(x.title)}</b>${esc(x.sub)}</span>`).join('')}${pad}</div></div>`}
 box.innerHTML=h;box.classList.remove('reveal','fade');void box.offsetWidth;box.classList.add(reveal&&!reduce()?'reveal':'fade');
 markPlaying();renderMbar();
}
function markPlaying(){const[a,t]=cur(),w=wallC().ids;
 $$('#rows .rec').forEach(b=>{const x=IT[+b.dataset.i];if(!x)return;
  const pl=playing&&((x.album===a&&(x.tr===undefined||x.tr===t))||(x.pl!==undefined&&st.from===PL[x.pl].n));
  b.classList.toggle('playing',!!pl);b.classList.toggle('onwall',x.album!==undefined&&x.tr===undefined&&w.includes(x.album));b.classList.toggle('pick',pick===+b.dataset.i)})}
function renderMbar(){const m=$('#mbar');
 if(mode==='select')m.innerHTML=`<div class="mbar"><span>Picking for wall <b>${esc(wallC().n)}</b> — tap albums to add or remove.</span><button data-done>Done</button></div>`;
 else if(mode==='arrange')m.innerHTML=`<div class="mbar"><span>Tap one album, then another to swap their places.</span><button data-done>Done</button></div>`;
 else m.innerHTML='';
 $('#bSel').classList.toggle('on',mode==='select');$('#bArr').classList.toggle('on',mode==='arrange')}
$('#mbar').addEventListener('click',e=>{if(e.target.closest('[data-done]')){mode='';pick=null;renderMbar();markPlaying()}});
function setCat(c){cat=c;const b=$(`#cats [data-cat="${c}"]`);b&&b.scrollIntoView({inline:'center',block:'nearest',behavior:reduce()?'auto':'smooth'});renderShelf()}
$('#cats').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(b){q='';$('#shQ').value='';setCat(b.dataset.cat)}});
$('#shQ').addEventListener('input',e=>{q=e.target.value;renderShelf()});
$('#shSort').onchange=e=>{sortBy=e.target.value;renderShelf()};
$('#shGen').onchange=e=>{genre=e.target.value;renderShelf()};
$('#bSel').onclick=()=>{mode=mode==='select'?'':'select';pick=null;renderMbar();markPlaying()};
$('#bArr').onclick=()=>{if(mode==='arrange'){mode='';pick=null}else{mode='arrange';pick=null;if(cat!=='albums'){q='';$('#shQ').value='';sortBy='default';$('#shSort').value='default';genre='';$('#shGen').value='';setCat('albums')}}renderMbar();markPlaying()};
function toggleWall(a){const w=wallC();if(w.ids.includes(a)){w.ids=w.ids.filter(x=>x!==a);toast('Removed from '+w.n)}else{w.ids.push(a);toast('Added to '+w.n)}haptic();save();if(cs==='wall'){renderWallUI();buildFrame()}}
let swiped=false,sx=0,sy=0;
const rowsEl=$('#rows');
rowsEl.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;const b=e.target.closest('.rec');if(b&&!mode)b.classList.add('press')});
const unpress=()=>$$('#rows .rec.press:not(.go)').forEach(b=>b.classList.remove('press'));
rowsEl.addEventListener('pointerup',e=>{const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)>70&&Math.abs(dy)<50){swiped=true;setTimeout(()=>swiped=false,60);const i=CATS.findIndex(c=>c[0]===cat),n=(i+(dx<0?1:-1)+CATS.length)%CATS.length;q='';$('#shQ').value='';setCat(CATS[n][0])}setTimeout(unpress,120)});
rowsEl.addEventListener('pointerleave',unpress);rowsEl.addEventListener('pointercancel',unpress);
rowsEl.addEventListener('click',e=>{const b=e.target.closest('.rec');if(!b||swiped)return;const i=+b.dataset.i,x=IT[i];if(!x)return;
 if(mode==='select'){if(x.album===undefined||x.tr!==undefined){toast('Only albums can hang on the wall — open Albums or Recently played');return}toggleWall(x.album);markPlaying();return}
 if(mode==='arrange'){if(pick===null){pick=i;haptic();markPlaying();return}if(pick!==i){const o=st.order;[o[pick],o[i]]=[o[i],o[pick]];save();haptic()}pick=null;renderShelf();return}
 if(x.open){x.open();return}
 b.classList.add('press','go');haptic();
 setTimeout(()=>{x.play();go('np');b.classList.remove('press','go')},reduce()?0:460)});

/* ---------- discover ---------- */
const FL={
Global:`<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#1b1a18"/><g fill="none" stroke="#ecd3a0" stroke-width="2"><circle cx="30" cy="30" r="15"/><ellipse cx="30" cy="30" rx="6.5" ry="15"/><path d="M15 30h30M17.5 22h25M17.5 38h25"/></g></svg>`,
India:`<svg viewBox="0 0 60 60"><rect width="60" height="20" fill="#FF9933"/><rect y="20" width="60" height="20" fill="#fff"/><rect y="40" width="60" height="20" fill="#138808"/><circle cx="30" cy="30" r="7" fill="none" stroke="#000080" stroke-width="1.6"/><circle cx="30" cy="30" r="1.4" fill="#000080"/></svg>`,
'United States':`<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#fff"/>${[0,2,4,6,8,10,12].map(i=>`<rect y="${i*4.62}" width="60" height="4.62" fill="#B22234"/>`).join('')}<rect width="28" height="32.3" fill="#3C3B6E"/>${[0,1,2,3].map(r=>[0,1,2,3].map(c=>`<circle cx="${5+c*6}" cy="${5+r*7.4}" r="1.2" fill="#fff"/>`).join('')).join('')}</svg>`,
'United Kingdom':`<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#012169"/><path d="M0 0L60 60M60 0L0 60" stroke="#fff" stroke-width="12"/><path d="M0 0L60 60M60 0L0 60" stroke="#C8102E" stroke-width="4"/><path d="M30 0v60M0 30h60" stroke="#fff" stroke-width="18"/><path d="M30 0v60M0 30h60" stroke="#C8102E" stroke-width="10"/></svg>`,
Japan:`<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#fff"/><circle cx="30" cy="30" r="14" fill="#BC002D"/></svg>`,
'South Korea':`<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#fff"/><path d="M18 30a12 12 0 0 1 24 0a6 6 0 0 1-12 0a6 6 0 0 0-12 0z" fill="#CD2E3A"/><path d="M42 30a12 12 0 0 1-24 0a6 6 0 0 1 12 0a6 6 0 0 0 12 0z" fill="#0047A0"/><g stroke="#000" stroke-width="2"><path d="M7 15l6-6M9.5 17.5l6-6M47 9l6 6M44.5 11.5l6 6M7 45l6 6M9.5 42.5l6 6M47 51l6-6M44.5 48.5l6-6"/></g></svg>`,
Brazil:`<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#009C3B"/><path d="M30 10L54 30 30 50 6 30z" fill="#FFDF00"/><circle cx="30" cy="30" r="11" fill="#002776"/><path d="M19.5 27.5c7-2 15-1 21.5 3" stroke="#fff" stroke-width="2" fill="none"/></svg>`,
France:`<svg viewBox="0 0 60 60"><rect width="20" height="60" fill="#0055A4"/><rect x="20" width="20" height="60" fill="#fff"/><rect x="40" width="20" height="60" fill="#EF4135"/></svg>`,
Germany:`<svg viewBox="0 0 60 60"><rect width="60" height="20" fill="#000"/><rect y="20" width="60" height="20" fill="#DD0000"/><rect y="40" width="60" height="20" fill="#FFCE00"/></svg>`,
Mexico:`<svg viewBox="0 0 60 60"><rect width="20" height="60" fill="#006847"/><rect x="20" width="20" height="60" fill="#fff"/><rect x="40" width="20" height="60" fill="#CE1126"/><circle cx="30" cy="30" r="5" fill="#8c5a2b"/></svg>`,
Nigeria:`<svg viewBox="0 0 60 60"><rect width="20" height="60" fill="#008751"/><rect x="20" width="20" height="60" fill="#fff"/><rect x="40" width="20" height="60" fill="#008751"/></svg>`};
const RG=Object.keys(FL);let rg=0;
function pickSet(seed,n){const r=rng(seed),o=[...AL.keys()];for(let i=o.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o.slice(0,n)}
function renderDisc(){
 const rc=st.recent.slice(0,8);
 $('#carCount').textContent=rc.length+' records';
 $('#car').innerHTML=rc.map(a=>`<button class="cv" data-a="${a}" style="--art:${ART[a]}" aria-label="Play ${esc(AL[a][0])}"><span class="bx"><span class="cvin"><span class="vinyl"><span class="lbl"></span></span></span><span class="cslv"></span></span><span class="ccap"><b>${esc(AL[a][0])}</b>${esc(AL[a][1])}</span></button>`).join('');
 $('#flags').innerHTML=RG.map((n,i)=>`<button class="fl ${i===rg?'on':''}" data-rg="${i}" aria-pressed="${i===rg}"><span class="f">${FL[n]}</span>${n==='United States'?'USA':n==='United Kingdom'?'UK':n==='South Korea'?'Korea':n}</button>`).join('');
 renderPicks();
 $('#pop').innerHTML=pickSet(99,8).map(a=>`<button class="pc" data-a="${a}" style="--art:${ART[a]}"><span class="a" style="display:block"></span><b>${esc(AL[a][0])}</b><span>${esc(AL[a][1])}</span></button>`).join('');
 const SH=[['i-search','Find music','find'],['i-mic','Identify song','id'],['i-folder','My collection','col'],['i-heart','Favourite songs','fav'],['i-clock','Recently played','rec'],['i-grid','Music wall','wall']];
 $('#shorts').innerHTML=SH.map(s=>`<button class="sct" data-sh="${s[2]}"><svg class="i"><use href="#${s[0]}"/></svg>${s[1]}</button>`).join('');
 if(!$('#shz').dataset.init)renderShz();
}
function renderPicks(){const n=RG[rg];$('#picks').innerHTML=`<div style="font-size:12px;font-weight:700;color:var(--d-mut);padding:10px 0 4px">Sample picks · ${esc(n)}</div>`+pickSet(rg*13+5,5).map(a=>`<button class="pk" data-a="${a}"><span class="a" style="--art:${ART[a]}"></span><span><b>${esc(AL[a][0])}</b><span>${esc(AL[a][1])} · ${esc(AL[a][3])}</span></span><span class="pl"><svg class="i"><use href="#i-play"/></svg></span></button>`).join('')}
function carFx(){const c=$('#car'),cx=c.scrollLeft+c.clientWidth/2;$$('.cv',c).forEach(el=>{const m=el.offsetLeft+el.offsetWidth/2,d=Math.min(1,Math.abs(m-cx)/el.offsetWidth);el.style.setProperty('--d',d.toFixed(3))})}
let cfr=0;$('#car').addEventListener('scroll',()=>{cancelAnimationFrame(cfr);cfr=requestAnimationFrame(carFx)},{passive:true});
const carStep=d=>{const c=$('#car'),w=c.querySelector('.cv');if(w)c.scrollBy({left:d*w.offsetWidth,behavior:reduce()?'auto':'smooth'})};
$('#carP').onclick=()=>carStep(-1);$('#carN').onclick=()=>carStep(1);
$('#car').addEventListener('keydown',e=>{if(e.key==='ArrowRight')carStep(1);if(e.key==='ArrowLeft')carStep(-1)});
$('#s-disc').addEventListener('click',e=>{
 const p=e.target.closest('[data-a]');if(p&&!p.closest('#shz')){const a=+p.dataset.a;haptic();play(albumQ(a),0,AL[a][0]);go('np');return}
 const f=e.target.closest('[data-rg]');if(f){rg=+f.dataset.rg;$$('#flags .fl').forEach(b=>{b.classList.toggle('on',+b.dataset.rg===rg);b.setAttribute('aria-pressed',+b.dataset.rg===rg)});renderPicks();return}
 const s=e.target.closest('[data-sh]');if(s){const k=s.dataset.sh;
  if(k==='find'){go('shelf');setTimeout(()=>$('#shQ').focus(),80)}
  else if(k==='id')$('#shzH').scrollIntoView({behavior:reduce()?'auto':'smooth'});
  else if(k==='wall')go('wall');
  else{q='';$('#shQ').value='';cat={col:'albums',fav:'fav',rec:'recent'}[k];go('shelf');setCat(cat)}}
});
function renderShz(){const z=$('#shz');z.dataset.init=1;z.innerHTML=`<button class="lis" id="lis" aria-label="Identify song (demo)"><svg class="i"><use href="#i-mic"/></svg></button><p id="shzP">Tap to identify a song playing around you.</p><span class="demo">Demo — microphone is not used</span><div id="shzR"></div>`;
 $('#lis').onclick=async()=>{const b=$('#lis');if(b.classList.contains('on'))return;b.classList.add('on');$('#shzP').textContent='Listening… (demonstration)';$('#shzR').innerHTML='';haptic();await wait(2600);b.classList.remove('on');
  const a=pickSet(Date.now()%997,1)[0],A=AL[a];$('#shzP').textContent='Demo result — picked from the sample catalogue, not from real audio.';
  $('#shzR').innerHTML=`<div class="res"><span class="a" style="--art:${ART[a]}"></span><div><b>${esc(tn(a,0))}</b><span>${esc(A[1])}</span><span>Album: ${esc(A[0])} · ${A[2]} · ${esc(A[3])}</span></div></div><div class="rbtn"><button data-sz="sp">Open in Spotify</button><button data-sz="col">Add to collection</button><button data-sz="wall">Add to music wall</button></div>`;
  $$('[data-sz]').forEach(x=>x.onclick=()=>{const k=x.dataset.sz;if(k==='sp')toast('Unavailable in prototype — needs a Spotify connection');else if(k==='col'){if(!st.saved.includes(a))st.saved.push(a);save();toast('Saved to your records')}else toggleWall(a)})}}

/* ---------- music wall ---------- */
const TRS=[['slide-h','Slide'],['slide-v','Vertical'],['fade','Fade'],['carousel','3D carousel'],['zoom','Zoom'],['gallery','Gallery']];
const WCS=['#2a1d14','#3b3430','#e9e4dc','#1f2a2e','#3a1f24','#101010'],SCS=['#ffe2aa','#fff4e0','#ffc58a','#cfe3ff','#f5b8c8'];
let widx=0,wt=0,gal=0,wbusy=false;
const W=()=>st.wall;
function applyWallLook(){const w=W(),s=$('#wSt');s.style.setProperty('--wc',w.wc);s.style.setProperty('--sc',w.sc);s.style.setProperty('--si',w.si);s.style.setProperty('--gap',w.gap+'px');s.style.setProperty('--ex',w.ex);s.style.setProperty('--n',w.n);$('#wPl').parentElement.dataset.mat=w.mat;$('#wPl').setAttribute('data-mat',w.mat);
 const M={walnut:['#5b3a22','#3a2414','#24160c'],oak:['#cfa676','#a47a4b','#7a5733'],white:['#f1efea','#d4d1ca','#b4b0a8'],black:['#2d2b29','#141312','#060606']}[w.mat];
 [$('#wPl')].forEach(p=>{p.style.setProperty('--p1',M[0]);p.style.setProperty('--p2',M[1]);p.style.setProperty('--p3',M[2])})}
function wrHTML(a){return `<div class="wr" style="--art:${ART[a]}"><div class="v"><div class="vinyl"><span class="lbl"></span></div></div><div class="s"></div></div>`}
function frameHTML(){const ids=wallC().ids,n=ids.length;if(!n)return `<div class="wempty">This wall is empty. Use "Pick from shelf" below to hang records.</div>`;
 if(W().trans==='gallery'){const L=[...ids,...ids,...ids];return `<div class="wtr" id="wTrk">${L.map(wrHTML).join('')}</div>`}
 const c=Math.min(W().n,n);let h='';for(let k=0;k<c;k++)h+=wrHTML(ids[(widx+k)%n]);return `<div class="wf">${h}</div>`}
function buildFrame(){applyWallLook();const n=wallC().ids.length;if(n)widx%=n;else widx=0;$('#wFh').innerHTML=frameHTML();gal=0;renderWW()}
function advance(dir){const ids=wallC().ids,n=ids.length;if(!n||wbusy)return;
 if(W().trans==='gallery'){const tr=$('#wTrk');if(tr){const w=tr.querySelector('.wr');gal+=dir*(w?w.offsetWidth+W().gap:120)}return}
 if(n<=1)return;
 widx=(widx+dir+n)%n;const host=$('#wFh'),old=host.querySelector('.wf');const tmp=document.createElement('div');tmp.innerHTML=frameHTML();const nf=tmp.firstElementChild;host.appendChild(nf);renderWW();
 if(reduce()||!old){old&&old.remove();return}
 const d=W().speed,e='cubic-bezier(.65,0,.25,1)',t=W().trans;let A,B;
 if(t==='slide-h'){A=[{transform:'translateX(0)'},{transform:`translateX(${-100*dir}%)`}];B=[{transform:`translateX(${100*dir}%)`},{transform:'translateX(0)'}]}
 else if(t==='slide-v'){A=[{transform:'translateY(0)'},{transform:`translateY(${-100*dir}%)`}];B=[{transform:`translateY(${100*dir}%)`},{transform:'translateY(0)'}]}
 else if(t==='fade'){A=[{opacity:1},{opacity:0}];B=[{opacity:0},{opacity:1}]}
 else if(t==='carousel'){A=[{transform:'translateX(0) rotateY(0)',opacity:1},{transform:`translateX(${-70*dir}%) rotateY(${55*dir}deg) translateZ(-120px)`,opacity:0}];B=[{transform:`translateX(${70*dir}%) rotateY(${-55*dir}deg) translateZ(-120px)`,opacity:0},{transform:'translateX(0) rotateY(0)',opacity:1}]}
 else{A=[{transform:'scale(1)',opacity:1},{transform:'scale(1.3)',opacity:0}];B=[{transform:'scale(.82)',opacity:0},{transform:'scale(1)',opacity:1}]}
 wbusy=true;old.animate(A,{duration:d,easing:e,fill:'forwards'});nf.animate(B,{duration:d,easing:e}).finished.then(()=>{old.remove();wbusy=false}).catch(()=>{wbusy=false})}
function wallTick(dt){if(cs!=='wall'||!W().auto)return;
 if(W().trans==='gallery'){const tr=$('#wTrk');if(!tr)return;gal+=dt*(18000/W().speed);}
 else{wt+=dt;if(wt>=W().interval){wt=0;advance(1)}}}
function galApply(){const tr=$('#wTrk');if(!tr)return;const third=tr.scrollWidth/3;if(third>0){gal=((gal%third)+third)%third}tr.style.transform=`translateX(${-gal}px)`}
function renderWW(){const ids=wallC().ids,n=ids.length,ww=$('#wW');ww.style.setProperty('--wc',W().wc);
 ww.innerHTML=n?`<div class="in">${[0,1].map(k=>`<span style="--art:${ART[ids[(widx+k)%n]]}"></span>`).join('')}</div><div class="wpl" style="--p1:${$('#wPl').style.getPropertyValue('--p1')};--p2:${$('#wPl').style.getPropertyValue('--p2')};--p3:${$('#wPl').style.getPropertyValue('--p3')}"></div>`:''}
function renderWallUI(){const w=W(),c=wallC();
 $('#wCols').innerHTML=w.cols.map((x,i)=>`<button class="chip ${i===w.ci?'on':''}" data-ci="${i}">${esc(x.n)} · ${x.ids.length}</button>`).join('');
 $('#wTr').innerHTML=TRS.map(([k,n])=>`<button data-tr="${k}" class="${w.trans===k?'on':''}">${n}</button>`).join('');
 $('#wInt').value=w.interval;$('#wIntV').textContent=w.interval+'s';$('#wSpd').value=w.speed;$('#wSpdV').textContent=(w.speed/1000).toFixed(1)+'s';
 $('#wMat').innerHTML=[['walnut','Walnut'],['oak','Light oak'],['white','White'],['black','Black']].map(([k,n])=>`<button data-mat="${k}" class="${w.mat===k?'on':''}">${n}</button>`).join('');
 $('#wWc').innerHTML=WCS.map(x=>`<button data-wc="${x}" class="${w.wc===x?'on':''}" style="background:${x}" aria-label="Wall colour ${x}"></button>`).join('');
 $('#wSc').innerHTML=SCS.map(x=>`<button data-sc="${x}" class="${w.sc===x?'on':''}" style="background:${x}" aria-label="Spotlight colour ${x}"></button>`).join('');
 $('#wSi').value=w.si;$('#wSiV').textContent=Math.round(w.si*100)+'%';$('#wGap').value=w.gap;$('#wGapV').textContent=w.gap+'px';$('#wEx').value=w.ex;$('#wExV').textContent=w.ex+'%';
 $('#wN').innerHTML=[1,2,3,4].map(n=>`<button data-n="${n}" class="${w.n===n?'on':''}">${n}</button>`).join('');
 $('#wPlay use').setAttribute('href',w.auto?'#i-pause':'#i-play');$('#wPlay').setAttribute('aria-label',w.auto?'Pause slideshow':'Resume slideshow');
 $('#wList').innerHTML=c.ids.length?c.ids.map((a,i)=>`<div class="wli"><span class="a" style="--art:${ART[a]}"></span><div>${esc(AL[a][0])}<br><span>${esc(AL[a][1])}</span></div><button data-mv="${i}" data-d="-1" ${i===0?'disabled':''} aria-label="Move up"><svg class="i"><use href="#i-up"/></svg></button><button data-mv="${i}" data-d="1" ${i===c.ids.length-1?'disabled':''} aria-label="Move down"><svg class="i"><use href="#i-down"/></svg></button><button data-rm="${i}" aria-label="Remove"><svg class="i"><use href="#i-trash"/></svg></button></div>`).join(''):`<p style="margin:0;font-size:13px;opacity:.6">No records yet.</p>`;
}
const wsv=()=>{save();renderWallUI()};
$('#s-wall').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const w=W(),c=wallC(),d=t.dataset;
 if(d.ci!==undefined){w.ci=+d.ci;widx=0;wsv();buildFrame()}
 else if(d.tr){w.trans=d.tr;wt=0;wsv();buildFrame()}
 else if(d.mat){w.mat=d.mat;wsv();applyWallLook();renderWW()}
 else if(d.wc){w.wc=d.wc;wsv();applyWallLook();renderWW()}
 else if(d.sc){w.sc=d.sc;wsv();applyWallLook()}
 else if(d.n){w.n=+d.n;wsv();buildFrame()}
 else if(d.mv!==undefined){const i=+d.mv,j=i+(+d.d),a=c.ids;[a[i],a[j]]=[a[j],a[i]];wsv();buildFrame()}
 else if(d.rm!==undefined){c.ids.splice(+d.rm,1);wsv();buildFrame()}
});
$('#wInt').oninput=e=>{W().interval=+e.target.value;$('#wIntV').textContent=W().interval+'s';save()};
$('#wSpd').oninput=e=>{W().speed=+e.target.value;$('#wSpdV').textContent=(W().speed/1000).toFixed(1)+'s';save()};
$('#wSi').oninput=e=>{W().si=+e.target.value;$('#wSiV').textContent=Math.round(W().si*100)+'%';save();applyWallLook()};
$('#wGap').oninput=e=>{W().gap=+e.target.value;$('#wGapV').textContent=W().gap+'px';save();applyWallLook()};
$('#wEx').oninput=e=>{W().ex=+e.target.value;$('#wExV').textContent=W().ex+'%';save();applyWallLook()};
$('#wPlay').onclick=()=>{W().auto=!W().auto;wt=0;wsv();toast(W().auto?'Slideshow resumed':'Slideshow paused')};
$('#wPrev').onclick=()=>{wt=0;advance(-1)};$('#wNext').onclick=()=>{wt=0;advance(1)};
$('#wAdd').onclick=()=>{mode='select';pick=null;q='';$('#shQ').value='';go('shelf');setCat('albums')};
$('#wFavs').onclick=()=>{const c=wallC();let k=0;st.fav.forEach(f=>{const a=+f.split('-')[0];if(!c.ids.includes(a)){c.ids.push(a);k++}});wsv();buildFrame();toast(k?`Added ${k} record${k>1?'s':''} from favourites`:'All favourite records are already on this wall')};
$('#wNew').onsubmit=e=>{e.preventDefault();const n=$('#wNewN').value.trim();if(!n){toast('Give the new wall a name');return}W().cols.push({n,ids:[]});W().ci=W().cols.length-1;$('#wNewN').value='';widx=0;wsv();buildFrame();toast('Created wall “'+n+'”')};
function exitFull(){$('#wHost').classList.remove('full');renderMini()}
$('#wFull').onclick=()=>{$('#wHost').classList.add('full');renderMini();setTimeout(buildFrame,30)};
$('#wExit').onclick=()=>{exitFull();setTimeout(buildFrame,30)};
{let x0=0;const s=$('#wSt');s.addEventListener('pointerdown',e=>{x0=e.clientX});s.addEventListener('pointerup',e=>{const dx=e.clientX-x0;if(Math.abs(dx)>40){wt=0;if(W().trans==='gallery')gal-=dx;else advance(dx<0?1:-1)}})}

/* ---------- widget tab ---------- */
function renderWid(){const[a,t]=cur();
 $('#wPv').innerHTML=P().wsize==='small'?widgetHTML('small'):`<div style="width:100%">${widgetHTML('medium')}</div>`;
 $('#wSz').innerHTML=[['small','Small'],['medium','Medium']].map(([k,n])=>`<button data-sz="${k}" class="${P().wsize===k?'on':''}">${n}</button>`).join('');
 $('#wSty').innerHTML=[['classic','Silver CD'],['retro','Retro black disc'],['minimal','Minimal CD']].map(([k,n])=>`<button data-sty="${k}" class="${P().wstyle===k?'on':''}"><div class="mcd s-${k}">${cdHTML(k,st.last[0],st.last[1])}</div>${n}</button>`).join('');
 $('#wInfo').innerHTML=`<b>${esc(tn(st.last[0],st.last[1]))}</b> — ${esc(AL[st.last[0]][1])}<br>Updates when a new song starts. Kept when the music app is closed.`}
$('#s-wid').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.sz){P().wsize=b.dataset.sz;save();renderWidgets();renderWid()}
 else if(b.dataset.sty){P().wstyle=b.dataset.sty;save();renderWidgets();renderWid()}
 else if(b.matches('#wPv [data-w]'))toast('This is a preview — use "Play opening" to see the sequence')});
$('#bHome').onclick=()=>showHome();
$('#bReplay').onclick=async()=>{showHome();await wait(500);openIntro($('#hW [data-w]'))};

/* ---------- sheet + settings ---------- */
function sheet(html){$('#shIn').innerHTML=html;const s=$('#sheet');s.classList.add('on');s.setAttribute('aria-hidden','false')}
function closeSheet(){const s=$('#sheet');s.classList.remove('on');s.setAttribute('aria-hidden','true')}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
let draft=null;
function openSettings(){draft=JSON.parse(JSON.stringify(P()));
 const seg=(k,o)=>`<div class="seg">${o.map(([v,n])=>`<button data-k="${k}" data-v="${v}" class="${draft[k]===v?'on':''}">${n}</button>`).join('')}</div>`;
 const tg=(k,n)=>`<label class="tg">${n}<input type="checkbox" data-t="${k}" ${draft[k]?'checked':''}></label>`;
 const rg=(k,n,a,b,s,u)=>`<div class="fld"><label>${n}<b data-o="${k}">${draft[k]}${u}</b></label><input class="rng" type="range" data-r="${k}" data-u="${u}" min="${a}" max="${b}" step="${s}" value="${draft[k]}"></div>`;
 sheet(`<h2>Settings<button class="ib" data-close aria-label="Close"><svg class="i"><use href="#i-x"/></svg></button></h2>
 <p>Changes show in the preview first. Tap Apply to use them.</p>
 <div class="pv" id="pv"></div>
 <div class="pan"><h3>Spotify</h3><p style="margin:0 0 10px">Not connected. This prototype uses a sample collection and simulated playback.</p><div class="brow" style="margin:0"><button class="btn" id="sCon">Connect Spotify</button><button class="btn ghost" disabled>Disconnect</button></div><p style="margin:10px 0 0;font-size:11.5px;opacity:.55">When connected, music data and artwork would be credited to Spotify here, never on the CD case.</p></div>
 <div class="pan"><h3>Widget</h3><div class="fld"><span>CD artwork style</span>${seg('wstyle',[['classic','Silver'],['retro','Retro'],['minimal','Minimal']])}</div><div class="fld"><span>Size</span>${seg('wsize',[['small','Small'],['medium','Medium']])}</div></div>
 <div class="pan"><h3>Motion</h3>${rg('rpm','Vinyl rotation speed',10,45,1,' rpm')}${rg('introSpeed','Opening animation speed',.5,2,.1,'×')}${rg('zoom','CD zoom depth',12,18,1,'×')}${tg('reduce','Reduce motion')}${tg('haptics','Haptic feedback')}</div>
 <div class="pan"><h3>Shelf &amp; light</h3><div class="fld"><span>Shelf material</span>${seg('mat',[['walnut','Walnut'],['oak','Oak'],['white','White'],['black','Black']])}</div>${rg('spot','Spotlight brightness',.2,1.6,.1,'')}<div class="fld"><span>Discover theme</span>${seg('dtheme',[['light','Light'],['dark','Dark']])}</div><div class="fld"><span>Music wall transition</span><button class="btn ghost" data-goto="wall" data-close style="justify-content:flex-start">Open wall settings</button></div></div>
 <div class="pan"><h3>Privacy &amp; storage</h3>${tg('history','Keep listening history on this device')}${tg('cacheArt','Cache artwork for offline use')}<div class="brow"><button class="btn ghost" id="sClr"><svg class="i"><use href="#i-trash"/></svg>Clear cached data</button></div></div>
 <div class="sticky"><button class="btn ghost" data-close>Cancel</button><button class="btn" id="sApply">Apply</button></div>`);
 drawPv();
 const pn=$('#shIn');
 pn.onclick=e=>{const b=e.target.closest('[data-k]');if(b){draft[b.dataset.k]=b.dataset.v;$$(`[data-k="${b.dataset.k}"]`,pn).forEach(x=>x.classList.toggle('on',x===b));drawPv()}};
 pn.oninput=e=>{const r=e.target;if(r.dataset.r){draft[r.dataset.r]=+r.value;$(`[data-o="${r.dataset.r}"]`,pn).textContent=r.value+r.dataset.u;drawPv()}if(r.dataset.t){draft[r.dataset.t]=r.checked;drawPv()}};
 $('#sApply').onclick=()=>{st.prefs=draft;save();applyPrefs();closeSheet();toast('Settings applied')};
 $('#sCon').onclick=()=>sheet(`<h2>Connect Spotify<button class="ib" data-close aria-label="Close"><svg class="i"><use href="#i-x"/></svg></button></h2><p>Unavailable in this prototype. The production app signs in with Spotify's official Authorization Code flow with PKCE, stores tokens securely on the device and refreshes them automatically.</p><p>It needs a registered Spotify developer app first, and some playback controls need Spotify Premium. Those rules are checked before the real integration is built.</p><button class="btn" data-close style="width:100%">Got it</button>`);
 $('#sClr').onclick=()=>{try{localStorage.removeItem(KEY)}catch(e){}st=JSON.parse(JSON.stringify(DEF));draft=JSON.parse(JSON.stringify(P()));npAlbum=-1;applyPrefs();renderNP();renderShelf();closeSheet();toast('Cached data cleared — sample collection restored')};
}
function drawPv(){const d=draft,[a,t]=st.last,M={walnut:['#5b3a22','#3a2414','#24160c'],oak:['#cfa676','#a47a4b','#7a5733'],white:['#f1efea','#d4d1ca','#b4b0a8'],black:['#2d2b29','#141312','#060606']}[d.mat];
 const pv=$('#pv');if(!pv)return;pv.style.setProperty('--sp',d.spot);
 pv.innerHTML=`<div class="pc1 s-${d.wstyle}">${cdHTML(d.wstyle,a,t)}</div><div class="pc2"><div class="vinyl" style="--art:${ART[a]};${d.reduce?'':`animation:spin ${(60/d.rpm).toFixed(2)}s linear infinite`}"><span class="lbl"></span></div><div class="sheen"></div></div><div class="pc3" style="--p1:${M[0]};--p2:${M[1]};--p3:${M[2]}"></div>`}
function applyPrefs(){$('#s-shelf').dataset.mat=P().mat;$('#s-shelf').style.setProperty('--sp',P().spot);app.dataset.dt=P().dtheme;app.dataset.light=(cs==='disc'&&P().dtheme==='light')?'1':'';renderWidgets();if(cs==='wid')renderWid()}

/* ---------- loop ---------- */
let last=performance.now(),ang=0,vel=0,acc=0;
const npV=$('#npV'),miniV=$('#miniV');
function loop(t){const dt=Math.min(.05,(t-last)/1000);last=t;
 if(playing){pos+=dt;const[a,tt]=cur();if(pos>=dur(a,tt))next(true)}
 const target=playing&&!reduce()?P().rpm*6:0;vel+=(target-vel)*Math.min(1,dt*(playing?3:1.4));if(!playing&&vel<.3)vel=0;ang=(ang+vel*dt)%360;
 if(cs==='np'){npV.style.transform=`rotate(${ang.toFixed(2)}deg)`;vizStep(t)}
 if(cs!=='np'&&cs!=='home')miniV.style.transform=`rotate(${ang.toFixed(2)}deg)`;
 acc+=dt;if(acc>.25){acc=0;updProgress()}
 wallTick(dt);if(cs==='wall'&&W().trans==='gallery')galApply();
 requestAnimationFrame(loop)}

/* ---------- clock + init ---------- */
function clock(){const d=new Date(),h=d.getHours()%12||12,m=String(d.getMinutes()).padStart(2,'0');$('#sbT').textContent=$('#hClock').textContent=h+':'+m;$('#hDate').textContent=d.toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long'})}
clock();setInterval(clock,15000);
applyPrefs();renderShelf();renderNP();renderMini();
requestAnimationFrame(loop);
}
