{
const {MUSCLES,EX,PICTOS,PROPS}=window.FORGE_DATA;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=(v,d=0)=>{const n=parseFloat(v);return Number.isFinite(n)?n:d};
const r0=n=>Math.round(num(n)), r1=n=>Math.round(num(n)*10)/10;
const z=n=>String(n).padStart(2,'0');
const dkey=(d=new Date())=>`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`;
const parseKey=k=>{const [y,m,d]=String(k).split('-').map(Number);return new Date(y,(m||1)-1,d||1)};
const toMin=t=>{const m=/^(\d{1,2}):(\d{2})/.exec(String(t||''));return m?(+m[1])*60+(+m[2]):0};
const fromMin=m=>{m=((Math.round(m)%1440)+1440)%1440;return z(Math.floor(m/60))+':'+z(m%60)};
const t12=t=>{const m=toMin(t),h=Math.floor(m/60);return `${h%12||12}:${z(m%60)}<small>${h<12?'am':'pm'}</small>`};
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const L=ml=>(num(ml)/1000).toFixed(2).replace(/\.?0+$/,'')+' L';
const fmtD=d=>d.toLocaleDateString('en-AU',{day:'numeric',month:'short',year:'numeric'});
const fmtS=d=>d.toLocaleDateString('en-AU',{day:'numeric',month:'short'});
const hms=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return h?`${h}:${z(m)}:${z(x)}`:`${m}:${z(x)}`};
const pace=(sec,m)=>m>0?hms(sec/(m/1000)):'–';
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],DOWL=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const SLOTS=['Breakfast','Lunch','Snack','Dinner'];
const SLOTK={Breakfast:'--pro',Lunch:'--stp',Snack:'--carb',Dinner:'--slp'};
const slotNow=()=>{const m=nowMin();return m<630?'Breakfast':m<900?'Lunch':m<1050?'Snack':'Dinner'};
const MET={Run:9.8,'Incline walk':6,Walk:4.3,Ride:7.5,Hike:6,Row:7,HIIT:8,Skipping:11,Swim:7,Sport:7,'Cross-trainer':6.5,'Stair climber':9,Treadmill:9,'Bike machine':7};
const TABS=['today','food','train','move','you'];
const IC={
 check:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
 cam:'<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
 drop:'<svg viewBox="0 0 24 24"><path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/></svg>',
 dumb:'<svg viewBox="0 0 24 24"><path d="M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12"/></svg>',
 run:'<svg viewBox="0 0 24 24"><circle cx="14" cy="4.5" r="1.8"/><path d="M8 21l3-6 3 2v4M6 11l3-3 4 1 2 4 3 1M11 15l2-6"/></svg>',
 foot:'<svg viewBox="0 0 24 24"><path d="M7 3c2 0 3 2 3 5s-1 5-3 5-3-2-3-5 1-5 3-5zM5 16h4v2a2 2 0 0 1-4 0zM17 8c2 0 3 2 3 5s-1 5-3 5-3-2-3-5 1-5 3-5zM15 21h4"/></svg>',
 moon:'<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
 sun:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
 heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/><path d="M5 12h4l1.5-3 2 6 1.5-3h5"/></svg>',
 scale:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 9.5a5 5 0 0 1 7 0M12 9.5l1.5-2"/></svg>',
 flame:'<svg viewBox="0 0 24 24"><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/></svg>',
 bowl:'<svg viewBox="0 0 24 24"><path d="M3 11h18a9 9 0 0 1-18 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/></svg>',
 bike:'<svg viewBox="0 0 24 24"><circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h5l3 7M10 9l3 7h-7M14 5h2"/></svg>',
 bolt:'<svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
 back:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>'
};
const TYPEK={Run:'--cal',Walk:'--stp',Hike:'--stp',Ride:'--wat',Swim:'--wat',Treadmill:'--cal','Bike machine':'--wat',Row:'--slp','Cross-trainer':'--pro','Stair climber':'--pro',Workout:'--pro',HIIT:'--hr'};
const typeIcon=t=>/ride|bike|cycl/i.test(t)?IC.bike:/walk|hike/i.test(t)?IC.foot:/run|tread/i.test(t)?IC.run:IC.bolt;
const isPace=t=>/run|walk|hike|tread/i.test(t);
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const S={profile:null,plan:null,days:{},acts:{},photos:[],tab:'today',mode:'device',off:null,prod:null,ai:null,snap:null,snapUrl:'',foodNote:'',planNote:'',planDow:new Date().getDay(),coach:null,future:null,futureFile:null,nudge:null,log:null,installState:'unavailable',deskNotif:'unavailable',trainSeg:'workout',moveSeg:'activities',youSeg:'future',muscle:'chest',mapSide:'f',actOpen:null,rec:null,recDone:null,strava:{},sheet:null};
window.ForgeDebug={get S(){return S},get ics(){return S.icsFile},day:k=>day(k)};
const newLog=()=>({type:'strength',title:'',rows:[{n:'',s:'3',r:'10',kg:''}],mins:'45',act:'Run',cmins:'30',km:''});
S.log=newLog();

/* ---------- storage: everything stays on this phone (IndexedDB) ---------- */
const LS={get(k){try{return JSON.parse(localStorage.getItem('forge:'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('forge:'+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem('forge:'+k)}catch(e){}}};
const IDB={db:null,
  open(){return new Promise(res=>{try{const r=indexedDB.open('forge',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>{this.db=r.result;res(true)};r.onerror=()=>res(false)}catch(e){res(false)}})},
  st(m){return this.db.transaction('kv',m).objectStore('kv')},
  all(){return new Promise(res=>{if(!this.db)return res({});const out={},c=this.st('readonly').openCursor();c.onsuccess=()=>{const x=c.result;if(x){out[x.key]=x.value;x.continue()}else res(out)};c.onerror=()=>res(out)})},
  put(k,v){return new Promise(res=>{if(!this.db){LS.set('kv:'+k,v);return res()}try{const r=this.st('readwrite').put(v,k);r.onsuccess=r.onerror=()=>res()}catch(e){res()}})},
  del(k){return new Promise(res=>{if(!this.db)return res();try{const r=this.st('readwrite').delete(k);r.onsuccess=r.onerror=()=>res()}catch(e){res()}})}};
function save(k,v){IDB.put(k,JSON.parse(JSON.stringify(v)))}
async function remove(k){await IDB.del(k)}
/* ---------- theme ---------- */
const viewerTheme=document.documentElement.getAttribute('data-theme');
function themePref(){return S.profile?.theme||LS.get('theme')||'system'}
function applyTheme(){const t=themePref(),r=document.documentElement;if(t==='system'){if(viewerTheme)r.setAttribute('data-theme',viewerTheme);else r.removeAttribute('data-theme')}else r.setAttribute('data-theme',t)}
function isDark(){const a=document.documentElement.getAttribute('data-theme');return a?a==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
new MutationObserver(()=>{const t=themePref(),a=document.documentElement.getAttribute('data-theme');if(t!=='system'&&a!==t)document.documentElement.setAttribute('data-theme',t)}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
function setTheme(t){LS.set('theme',t);if(S.profile){S.profile.theme=t;save('profile',S.profile)}applyTheme();render()}

/* ---------- body maths & targets ---------- */
function estBF(sex,w,h,age){const bmi=w/((h/100)**2);return Math.min(.5,Math.max(.08,(1.2*bmi+.23*age-10.8*(sex==='f'?0:1)-5.4)/100))}
function bf0(){const p=S.profile;return num(p.bf)>3?num(p.bf)/100:estBF(p.sex,p.startWeight,p.height,p.age)}
function bfAt(w){const p=S.profile,w0=p.startWeight,fm=w0*bf0()-.8*Math.max(0,w0-w);return Math.max(.05,fm/Math.max(30,w))}
function planDay(dow=new Date().getDay()){return S.plan?.days?.find(d=>d.dow===dow)||null}
function T(){
  const p=S.profile;if(!p)return null;const w=p.weight,bmr=10*w+6.25*p.height-5*p.age+(p.sex==='f'?-161:5);
  const tdee=bmr*({low:1.3,mid:1.45,high:1.6,athlete:1.75}[p.activity]||1.45),toLose=Math.max(0,w-p.goal);
  const weeksLeft=Math.max(1,(parseKey(p.targetDate)-new Date())/6048e5),wanted=toLose/weeksLeft,maxRate=w*.01,floor=p.sex==='f'?1300:1600;
  const kcal=toLose>0?Math.max(floor,Math.round((tdee-Math.min(wanted,maxRate)*1100)/10)*10):Math.round(tdee/10)*10;
  const rate=Math.max(0,(tdee-kcal)*7/7700),weeks=rate>0?toLose/rate:0;
  const protein=Math.round(Math.max(1.8*w,2.2*p.goal)/5)*5,fat=Math.round(kcal*.25/9),carbs=Math.max(60,Math.round((kcal-protein*4-fat*9)/4));
  const train=!!planDay()?.workout,water=Math.round((w*35+(train?500:0))/250)*250;
  return {bmr:r0(bmr),tdee:r0(tdee),kcal,protein,fat,carbs,water,rate,weeks,proj:new Date(Date.now()+weeks*6048e5),wanted,capped:wanted>maxRate+.01,toLose,train,steps:num(p.stepGoal,10000),sleep:num(p.sleepGoal,8)};
}
const hrMax=()=>Math.round(208-.7*S.profile.age);

/* ---------- days & activities ---------- */
const newDay=date=>({kind:'day',date,foods:[],water:0,workouts:[],weight:null,done:[],steps:0,sleep:null,rhr:null});
function day(k=dkey()){const d=S.days['d-'+k]||(S.days['d-'+k]=newDay(k));d.foods||=[];d.workouts||=[];d.done||=[];return d}
function saveDay(k=dkey()){save('d-'+k,day(k))}
const tot=d=>(d?.foods||[]).reduce((a,f)=>(a.kcal+=num(f.kcal),a.p+=num(f.protein),a.c+=num(f.carbs),a.f+=num(f.fat),a),{kcal:0,p:0,c:0,f:0});
const dayKeys=()=>Object.keys(S.days).sort();
function lastN(n,fn){const out=[];for(let i=n-1;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const k=dkey(d);out.push({d,k,v:fn(S.days['d-'+k],k)})}return out}
function streak(){const has=k=>{const x=S.days['d-'+k];return x&&(x.foods?.length||x.workouts?.length||x.water>0)};let n=0;const d=new Date();if(!has(dkey(d)))d.setDate(d.getDate()-1);while(has(dkey(d))){n++;d.setDate(d.getDate()-1)}return n}
const actList=()=>Object.values(S.acts).filter(a=>a&&a.start).sort((a,b)=>a.start<b.start?1:-1);
const actDay=a=>String(a.start).slice(0,10);
function saveAct(a){S.acts['a-'+a.id]=a;save('a-'+a.id,a)}

/* ---------- default routine ---------- */
const SPLITS=[
 {title:'Upper push + incline walk',mins:60,ex:[['Barbell bench press','4','6-8'],['Overhead press','3','8-10'],['Incline dumbbell press','3','10-12'],['Lateral raise','3','12-15'],['Triceps pushdown','3','12-15'],['Incline treadmill walk','1','20 min']]},
 {title:'Lower body + bike intervals',mins:60,ex:[['Back squat','4','6-8'],['Romanian deadlift','3','8-10'],['Walking lunge','3','12 / leg'],['Lying leg curl','3','12-15'],['Standing calf raise','3','15'],['Bike: 30 s hard / 60 s easy','1','15 min']]},
 {title:'Conditioning circuit',mins:45,ex:[['Rower','5','250 m'],['Farmer carry','4','40 m'],['Push-up','4','12'],['Goblet squat','4','15'],['Plank','3','45 s'],['Zone 2 cardio','1','20 min']]},
 {title:'Upper pull + core',mins:60,ex:[['Pull-up','4','6-10'],['Barbell row','3','8-10'],['Seated cable row','3','10-12'],['Face pull','3','15'],['Dumbbell curl','3','10-12'],['Hanging knee raise','3','12'],['Stair climber','1','15 min']]},
 {title:'Full body + steady cardio',mins:60,ex:[['Deadlift','3','5'],['Incline dumbbell press','3','10'],['Bulgarian split squat','3','10 / leg'],['Lat pulldown','3','12'],['Cable crunch','3','15'],['Steady run or cross-trainer','1','25 min']]},
 {title:'Glutes + shoulders',mins:50,ex:[['Hip thrust','4','10'],['Seated dumbbell press','3','10'],['Leg extension','3','15'],['Cable lateral raise','3','15'],['Dumbbell side bend','3','12'],['Skipping rope','5','1 min']]}];
function defaultPlan(p){
  const wake=toMin(p.wake),sl=toMin(p.sleep),sleep=sl>wake?sl:1439,gym=toMin(p.gym),td=p.trainDays||[];let si=0;const days=[];
  for(let dow=0;dow<7;dow++){const train=td.includes(dow),sp=train?SPLITS[si++%SPLITS.length]:null,items=[];let j=0;
    const add=(t,type,label,detail)=>items.push({id:`${dow}-${j++}`,t:fromMin(Math.max(wake,Math.min(sleep,t))),type,label,detail});
    add(wake,'wake','Wake up + 500 ml water','A big glass before tea or coffee');
    if(train&&gym<660){add(gym,'workout',sp.title,`${sp.mins} min — log it on Train`);add(gym+sp.mins+20,'meal','Post-workout breakfast','~40 g protein + carbs: eggs and toast, or oats with whey');add(Math.max(gym+sp.mins+260,750),'meal','Lunch','~40 g protein: chicken, fish, paneer or tofu with rice or roti');add(Math.max(gym+sp.mins+440,930),'meal','Afternoon snack','~25 g protein: shake, Greek yoghurt or eggs');add(sleep-180,'meal','Dinner','~40 g protein, lots of veg, lighter on carbs')}
    else{add(wake+45,'meal','Breakfast','~35 g protein: eggs, Greek yoghurt or protein oats');const lunch=Math.max(wake+255,750);add(lunch,'meal','Lunch','~40 g protein: chicken, fish, paneer or tofu with rice or roti');
      if(train){if(gym-90>lunch+90)add(gym-90,'meal','Pre-workout snack','~25 g protein + quick carbs: banana and yoghurt');add(gym,'workout',sp.title,`${sp.mins} min — log it on Train`);add(Math.min(gym+sp.mins+30,sleep-100),'meal','Post-workout dinner','~45 g protein + carbs: chicken, dal or fish with rice')}
      else{add(lunch+180,'meal','Afternoon snack','~25 g protein: shake, boiled eggs or roasted chana');add(dow===6?600:1020,'habit',dow===6?'Long walk, 45–60 min':'Easy walk, 30 min','Push toward your step goal');add(sleep-180,'meal','Dinner','~40 g protein, lots of veg, lighter on carbs')}}
    add(sleep-75,'habit','Evening protein (if short)','Milk, casein or Greek yoghurt');add(sleep-30,'habit','Screens off','Wind down for 7–8 hours of sleep');add(sleep,'sleep','Lights out','');
    items.sort((a,b)=>toMin(a.t)-toMin(b.t));
    days.push({dow,title:train?sp.title:(dow===0?'Rest + recovery':'Active recovery'),workout:sp?{title:sp.title,mins:sp.mins,ex:sp.ex.map(([n,s,r])=>({n,s,r}))}:null,items})}
  return {source:'default',created:dkey(),days};
}
const ITK={wake:'--wat',meal:'--pro',workout:'--cal',habit:'--slp',sleep:'--slp'};

/* ---------- exercise helpers & pictograms ---------- */
const norm=s=>String(s||'').toLowerCase().replace(/[^a-z]/g,'');
function matchEx(n){const s=norm(n);if(!s)return null;return EX.find(e=>norm(e.n)===s)||EX.find(e=>s.includes(norm(e.n)))||EX.find(e=>e.a.some(a=>s.includes(norm(a))))||EX.find(e=>norm(e.n).includes(s))||null}
const isCardio=n=>/run|walk|tread|bike|cycl|row(er)?\b|rower|stair|cardio|cross|swim|interval|zone/i.test(n)&&!/barbell row|cable row|dumbbell row|seated|upright/i.test(n);
function picKey(n){const e=matchEx(n);if(e)return e.p;return isCardio(n)?'run':'stand'}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function pose(str){const o={};String(str).replace(/([A-Za-z])(-?[\d.]+),(-?[\d.]+)/g,(_,k,x,y)=>{o[k]=[+x,+y]});for(const [a,b] of [['e','E'],['w','W'],['k','K'],['a','A'],['t','T']])o[a]||=o[b];return o}
const pt=p=>`${p[0]},${p[1]}`;
let picN=0;
function picto(key,k='--pro'){
  const P=PICTOS[key]||PICTOS.curl;const A=pose(P.a),B=pose(P.b),dur=(P.dur||2.4)+'s';
  const near=q=>`M${pt(q.S)}L${pt(q.P)}M${pt(q.S)}L${pt(q.E)}L${pt(q.W)}M${pt(q.P)}L${pt(q.K)}L${pt(q.A)}L${pt(q.T)}`;
  const far=q=>`M${pt(q.S)}L${pt(q.e)}L${pt(q.w)}M${pt(q.P)}L${pt(q.k)}L${pt(q.a)}L${pt(q.t)}`;
  const an=(attr,a,b)=>reduced?'':`<animate attributeName="${attr}" values="${a};${b};${a}" dur="${dur}" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>`;
  const S0=reduced?B:A;
  const eq=(P.eq||[]).map(([j,t])=>`<circle class="eq" cx="${S0[j][0]}" cy="${S0[j][1]}" r="${t==='plate'?6.5:3.8}">${an('cx',A[j][0],B[j][0])}${an('cy',A[j][1],B[j][1])}</circle>`).join('');
  const cab=(P.cable||[]).map(([j,x,y])=>`<line class="cable" x1="${x}" y1="${y}" x2="${S0[j][0]}" y2="${S0[j][1]}">${an('x2',A[j][0],B[j][0])}${an('y2',A[j][1],B[j][1])}</line>`).join('');
  return `<svg class="pic" viewBox="0 0 120 100" style="--k:var(${k})" aria-hidden="true"><g class="prop">${PROPS[P.props]||''}</g>${cab}<g class="${P.front?'front':''}"><path class="far" d="${far(S0)}">${an('d',far(A),far(B))}</path><path class="near" d="${near(S0)}">${an('d',near(A),near(B))}</path></g><circle class="head" cx="${S0.H[0]}" cy="${S0.H[1]}" r="7">${an('cx',A.H[0],B.H[0])}${an('cy',A.H[1],B.H[1])}</circle>${eq}</svg>`;
}
PICTOS.stand={a:'H60,14 S60,24 E60,40 W61,54 P60,54 K60,73 A60,92 T68,92',b:'H60,13 S60,23 E62,39 W64,53 P60,54 K60,73 A60,92 T68,92',props:'floor'};

/* ---------- graphics helpers ---------- */
function ringsSVG(list,center){const n=list.length,w=9,gap=2.5;return `<svg class="rings" viewBox="-80 -80 160 160" role="img" aria-label="${esc(list.map(r=>`${r.l} ${Math.round(r.f*100)}%`).join(', '))}">${list.map((r,i)=>{const R=74-w/2-i*(w+gap),c=2*Math.PI*R,f=Math.max(0,Math.min(1,r.f));return `<circle r="${R}" fill="none" stroke="var(${r.k})" stroke-opacity=".2" stroke-width="${w}"/><circle r="${R}" fill="none" stroke="var(${r.k})" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${(c*f).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90)" style="transition:stroke-dasharray .8s"/>`}).join('')}${center||''}</svg>`}
function oneRing(f,k,label,sub){const R=48,c=2*Math.PI*R;f=Math.max(0,Math.min(1,f));return `<svg viewBox="-60 -60 120 120" role="img" aria-label="${esc(label)}"><circle r="${R}" fill="none" stroke="var(${k})" stroke-opacity=".18" stroke-width="12"/><circle r="${R}" fill="none" stroke="var(${k})" stroke-width="12" stroke-linecap="round" stroke-dasharray="${(c*f).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90)"/><text y="6" text-anchor="middle" font-size="26" font-weight="800" fill="currentColor" font-family="Barlow Condensed,Arial Narrow,sans-serif">${esc(label)}</text>${sub?`<text y="24" text-anchor="middle" font-size="11" fill="var(--mut)">${esc(sub)}</text>`:''}</svg>`}
function barsSVG(vals,{k='--stp',goal=0,h=110,hit=null}={}){const n=vals.length,max=Math.max(goal*1.15,...vals.map(v=>num(v)),1),W=n*10;return `<svg class="bars" style="height:${h}px" viewBox="0 0 ${W} 100" preserveAspectRatio="none" aria-hidden="true">${vals.map((v,i)=>{const hh=num(v)/max*96;const ok=hit?hit(v):goal?num(v)>=goal:true;return `<rect x="${i*10+2}" y="${100-hh}" width="6" height="${hh}" rx="2" fill="var(${k})" fill-opacity="${ok?1:.4}"/>`}).join('')}${goal?`<line x1="0" x2="${W}" y1="${100-goal/max*96}" y2="${100-goal/max*96}" stroke="var(--ink)" stroke-dasharray="3 3" stroke-width="1" vector-effect="non-scaling-stroke" opacity=".5"/>`:''}</svg>`}
const blabels=(arr,f)=>`<div class="blabels" style="grid-template-columns:repeat(${arr.length},minmax(0,1fr))">${arr.map(f).join('')}</div>`;
let gradN=0;
function lineSVG(vals,{k='--hr',h=38,area=true,cls='spark',min=null,max=null}={}){const v=vals.map(num).filter((x,i)=>vals[i]!=null&&Number.isFinite(x));if(v.length<2)return `<svg class="${cls}" style="height:${h}px"></svg>`;const lo=min??Math.min(...v),hi=max??Math.max(...v),rg=(hi-lo)||1,id='lg'+(++gradN);const P=v.map((x,i)=>`${(i/(v.length-1)*100).toFixed(2)},${(96-(x-lo)/rg*90).toFixed(2)}`);return `<svg class="${cls}" style="height:${h}px" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(${k})" stop-opacity=".35"/><stop offset="1" stop-color="var(${k})" stop-opacity="0"/></linearGradient></defs>${area?`<polygon points="0,100 ${P.join(' ')} 100,100" fill="url(#${id})"/>`:''}<polyline points="${P.join(' ')}" fill="none" stroke="var(${k})" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`}
let mapN=0;
function routeSVG(pts,{w=320,h=200,thin=false}={}){
  const id='g'+(++mapN);const bg=`<defs><pattern id="${id}" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="var(--mapl)" stroke-width="1"/></pattern></defs><rect width="${w}" height="${h}" fill="var(--map)"/><rect width="${w}" height="${h}" fill="url(#${id})"/>`;
  if(!pts?.length||pts.length<2)return `<svg class="route" viewBox="0 0 ${w} ${h}" aria-hidden="true">${bg}<text x="${w/2}" y="${h/2+5}" text-anchor="middle" font-size="${w<150?11:14}" fill="var(--mut)">No GPS route</text></svg>`;
  const lat0=pts.reduce((a,p)=>a+p[0],0)/pts.length,kx=Math.cos(lat0*Math.PI/180),xs=pts.map(p=>p[1]*kx),ys=pts.map(p=>-p[0]);
  let mnx=Infinity,mxx=-Infinity,mny=Infinity,mxy=-Infinity;for(let i=0;i<xs.length;i++){mnx=Math.min(mnx,xs[i]);mxx=Math.max(mxx,xs[i]);mny=Math.min(mny,ys[i]);mxy=Math.max(mxy,ys[i])}
  const pad=thin?10:22,sc=Math.min((w-pad*2)/((mxx-mnx)||1e-9),(h-pad*2)/((mxy-mny)||1e-9)),ox=(w-(mxx-mnx)*sc)/2,oy=(h-(mxy-mny)*sc)/2;
  const P=xs.map((x,i)=>[(ox+(x-mnx)*sc).toFixed(1),(oy+(ys[i]-mny)*sc).toFixed(1)]),line=P.map(p=>p.join(',')).join(' '),s=P[0],e=P[P.length-1];
  return `<svg class="route" viewBox="0 0 ${w} ${h}" role="img" aria-label="Route map">${bg}<polyline points="${line}" fill="none" stroke="var(--card)" stroke-width="${thin?5:9}" stroke-linejoin="round" stroke-linecap="round" opacity=".8"/><polyline points="${line}" fill="none" stroke="var(--cal)" stroke-width="${thin?2.6:4.5}" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${s[0]}" cy="${s[1]}" r="${thin?3.5:7}" fill="var(--stp)" stroke="#fff" stroke-width="2"/><circle cx="${e[0]}" cy="${e[1]}" r="${thin?3.5:7}" fill="var(--ink)" stroke="#fff" stroke-width="2"/></svg>`;
}
const pct=(a,b)=>Math.max(0,Math.min(100,b?a/b*100:0));

/* ---------- AI: Google Gemini with your own free key (stored only on this phone) ---------- */
const GMODELS=['gemini-flash-latest','gemini-3.5-flash-lite','gemini-3.1-flash-lite'];
const aiKey=()=>LS.get('gkey')||'';
function looseJSON(t){try{return JSON.parse(t)}catch(e){}const m=t.match(/```(?:json)?\s*([\s\S]*?)```/);if(m){try{return JSON.parse(m[1])}catch(e){}}const a=t.search(/[\[{]/),b=Math.max(t.lastIndexOf('}'),t.lastIndexOf(']'));if(a>=0&&b>a){try{return JSON.parse(t.slice(a,b+1))}catch(e){}}throw{code:'invalid_json'}}
async function gemini(prompt,{images=[],json=false}={}){
  const key=aiKey();if(!key)throw{code:'no_key'};if(navigator.onLine===false)throw{code:'offline'};
  const parts=[{text:prompt}];for(const f of images){const url=await shrink(f,1024);parts.push({inline_data:{mime_type:'image/jpeg',data:url.split(',')[1]}})}
  const body=JSON.stringify({contents:[{role:'user',parts}],generationConfig:json?{responseMimeType:'application/json'}:{}});let last={code:'upstream_error'};
  for(const m of [...new Set([LS.get('gmodel'),...GMODELS].filter(Boolean))]){
    let r;try{r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(m)}:generateContent?key=${encodeURIComponent(key)}`,{method:'POST',headers:{'Content-Type':'application/json'},body})}catch(e){throw{code:'offline'}}
    const j=await r.json().catch(()=>({}));
    if(r.ok){const text=(j?.candidates?.[0]?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join('').trim();if(!text){last={code:j?.promptFeedback?.blockReason?'refused':'empty_completion'};continue}LS.set('gmodel',m);return json?looseJSON(text):text}
    const msg=String(j?.error?.message||'');if((r.status===400&&/api key/i.test(msg))||r.status===401||r.status===403)throw{code:'bad_key',message:msg};
    last={code:r.status===429?'rate_limited':'upstream_error',message:msg};if(r.status===404||r.status===429||r.status>=500||/not found|not supported/i.test(msg))continue;throw last}
  throw last}
const aiMsg=c=>({no_key:'Add your free Gemini key in You → Settings to use AI features.',bad_key:'Your Gemini key was rejected — check it in You → Settings.',offline:'You\'re offline — AI needs internet. Everything else works.',rate_limited:'Free AI limit reached for now — try again in a minute.',invalid_json:'The answer came back garbled. Try again.',refused:'The AI declined that one. Try rewording it.',empty_completion:'No answer came back. Try again.'}[c]||'Something went wrong. Try again.');
function ruleCoach(){const p=S.profile,t=T(),d=day(),s=tot(d),now=nowMin(),wake=toMin(p.wake),sl=toMin(p.sleep),f=Math.min(1,Math.max(.05,(now-wake)/Math.max(60,(sl>wake?sl:1439)-wake))),good=[],gaps=[];
  const chk=(v,goal,label,unit,fix)=>{if(v>=goal*f*.9)good.push(`${label} on pace (${r0(v)}${unit})`);else gaps.push({g:(goal*f-v)/goal,txt:`${label} behind: ${r0(v)} of ${r0(goal)}${unit}`,fix})};
  chk(s.p,t.protein,'Protein',' g',`Next meal: ~${Math.min(50,Math.max(25,r0(t.protein*f-s.p)))} g protein — 200 g Greek yoghurt + a scoop of whey, or 150 g chicken breast.`);
  chk(d.water,t.water,'Water',' ml',`Drink ${Math.min(750,Math.ceil((t.water*f-d.water)/250)*250)} ml in the next hour.`);
  chk(num(d.steps),t.steps,'Steps','',`A 20-minute brisk walk adds about 2,000 steps.`);
  if(s.kcal>t.kcal)gaps.unshift({g:2,txt:`Calories ${r0(s.kcal-t.kcal)} over target`,fix:'Keep the rest of today to lean protein and vegetables, and add a 30-minute walk.'});
  gaps.sort((a,b)=>b.g-a.g);return `${good.length?good.join(', ')+'.':'Fresh start — every logged meal counts.'}\n${gaps[0]?gaps[0].txt+'.':'No gaps right now — nice work.'}\n${gaps[0]?gaps[0].fix:'Stay the course: hit protein at dinner and lights out on time.'}`}

/* ---------- alerts ---------- */
let ac=null,desk=null;
function unlockAudio(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume?.()}catch(e){}}
function chime(){if(!ac)return;try{const t=ac.currentTime;[880,1320].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),s=t+i*.18;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.18,s+.02);g.gain.exponentialRampToValueAtTime(.001,s+.5);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+.55)})}catch(e){}}
function notify(title,body){S.nudge={title,body};if(S.tab==='today')rToday();else toast(title+' — '+body);chime();try{navigator.vibrate?.([120,60,120])}catch(e){}
  if(desk?.notification&&S.deskNotif==='granted')desk.notification.show({body:(title+': '+body).slice(0,300)}).catch(()=>{});else{try{if('Notification' in window&&Notification.permission==='granted')new Notification(title,{body})}catch(e){}}}
function checkReminders(){
  const p=S.profile;if(!p)return;const rm=p.remind||{},t=T(),d=day(),now=nowMin(),wake=toMin(p.wake),sl=toMin(p.sleep),sleep=sl>wake?sl:1439,fk='fired-'+dkey(),fired=LS.get(fk)||{};
  const fire=(k,ti,b)=>{if(fired[k])return;fired[k]=1;LS.set(fk,fired);notify(ti,b)};if(now<wake||now>=sleep)return;
  if(rm.plan!==false)for(const it of planDay()?.items||[]){const m=toMin(it.t);if(it.type!=='wake'&&now>=m&&now<m+20&&!d.done.includes(it.id))fire('it-'+it.id,it.label,it.detail||'Tick it off on Today when done.')}
  if(rm.water!==false){const iv=num(rm.every,60),slot=Math.floor((now-wake)/iv),exp=Math.min(1,(now-wake)/Math.max(60,sleep-60-wake))*t.water;if(slot>0&&d.water<exp-150)fire('w'+slot,'Water check',`You're at ${L(d.water)} of ${L(t.water)}. Drink ${Math.min(500,Math.ceil((exp-d.water)/50)*50)} ml now.`)}
  if(rm.protein!==false){const pr=tot(d).p;for(const [h,fr] of [[720,.3],[960,.55],[1170,.8]])if(now>=h&&now<h+120&&pr<t.protein*fr)fire('p'+h,'Protein check',`${r0(pr)} g of ${t.protein} g so far — get ${r0(t.protein*fr-pr)} g more at your next meal.`)}
  if(rm.steps!==false&&now>=1140&&now<1260&&num(d.steps)<t.steps*.7)fire('st','Steps check',num(d.steps)?`${num(d.steps).toLocaleString()} of ${t.steps.toLocaleString()} steps — a 20-minute walk adds about 2,000.`:`Log today's steps from your phone's Health app — goal ${t.steps.toLocaleString()}.`);
  const wo=planDay()?.items.find(i=>i.type==='workout');if(wo&&!d.workouts.length&&!actList().some(a=>actDay(a)===dkey())){const m=toMin(wo.t);if(now>=m+60&&now<m+240)fire('wo','Workout not logged yet',`${wo.label} — even 30 minutes keeps the streak alive.`)}
}
async function enableAlerts(){unlockAudio();LS.set('alertsOn',true);chime();toast('Alert sound on while Forge is open. Add calendar reminders for alerts when it is closed.');rYou()}
function openSheetHTML(h){S.sheet='custom';$('#sheetIn').innerHTML=h;$('#sheet').hidden=false}
const closeX=`<button class="iconbtn" type="button" data-act="closeSheet" aria-label="Close">×</button>`;
const icsEsc=s=>String(s).replace(/\\/g,'\\\\').replace(/;/g,'\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');
const icsFold=l=>{const o=[];while(l.length>73){o.push(l.slice(0,73));l=' '+l.slice(73)}o.push(l);return o.join('\r\n')};
function icsText(){const p=S.profile,t=T(),rm=p.remind||{},wake=toMin(p.wake),sl=toMin(p.sleep),sleep=sl>wake?sl:1439,stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,''),BY=['SU','MO','TU','WE','TH','FR','SA'],out=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Forge//Fitness//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:Forge'];let n=0;
  const dstr=d=>`${d.getFullYear()}${z(d.getMonth()+1)}${z(d.getDate())}`;const nextDay=dows=>{const d=new Date();for(let i=0;i<7;i++){if(dows.includes(d.getDay()))return d;d.setDate(d.getDate()+1)}return new Date()};
  const ev=(id,date,m,sum,desc,rule)=>{n++;out.push('BEGIN:VEVENT',`UID:forge-${id}@forge.local`,`DTSTAMP:${stamp}`,`DTSTART:${dstr(date)}T${z(Math.floor(m/60))}${z(m%60)}00`,'DURATION:PT5M',`RRULE:${rule}`,icsFold(`SUMMARY:${icsEsc(sum)}`),icsFold(`DESCRIPTION:${icsEsc(desc)}`),'TRANSP:TRANSPARENT','BEGIN:VALARM','ACTION:DISPLAY',icsFold(`DESCRIPTION:${icsEsc(sum)}`),'TRIGGER:PT0M','END:VALARM','END:VEVENT')};
  if(rm.water!==false){const iv=num(rm.every,60),slots=[];for(let m=wake+iv;m<=sleep-60;m+=iv)slots.push(m);const per=Math.ceil(t.water/Math.max(1,slots.length+1)/50)*50;slots.forEach((m,i)=>ev('w'+i,new Date(),m,`💧 Water — ${per} ml`,`Daily goal ${L(t.water)}. Log it in Forge.`,'FREQ=DAILY'))}
  if(rm.protein!==false)[[720,.3],[960,.55],[1170,.8]].forEach(([m,fr])=>ev('p'+m,new Date(),m,'🍗 Protein check',`Aim for ${r0(t.protein*fr)} g of ${t.protein} g by now.`,'FREQ=DAILY'));
  if(rm.steps!==false)ev('steps',new Date(),1140,'👟 Steps check',`Goal ${t.steps.toLocaleString()} steps — a 20-minute walk adds ~2,000.`,'FREQ=DAILY');
  if(rm.plan!==false){const g={};for(const d of S.plan?.days||[])for(const it of d.items){if(it.type==='wake')continue;const k=it.t+'|'+it.label;(g[k]||(g[k]={it,dows:[]})).dows.push(d.dow)}
    Object.values(g).forEach(({it,dows},i)=>ev('i'+i,nextDay(dows),toMin(it.t),`${it.type==='workout'?'🏋️ ':it.type==='meal'?'🍽 ':it.type==='sleep'?'🌙 ':''}${it.label}`,it.detail||'',`FREQ=WEEKLY;BYDAY=${dows.map(x=>BY[x]).join(',')}`))}
  out.push('END:VCALENDAR');return {txt:out.join('\r\n')+'\r\n',n}}
function exportICS(){const {txt,n}=icsText(),file=new File([txt],'forge-reminders.ics',{type:'text/calendar'});S.icsFile=file;const url=URL.createObjectURL(file);
  openSheetHTML(`<div class="between"><h1>Calendar reminders</h1>${closeX}</div><p>${n} repeating reminders for water, protein, steps, meals, workouts and sleep — built from your plan. Your iPhone Calendar shows them as alerts even when Forge is closed.</p>
  <div class="card"><b>Before you add them</b><p class="sm mut" style="margin:4px 0 0">In the Calendar app, tap Calendars → Add Calendar → name it <b>Forge</b>. When asked where to add the events, pick Forge — then you can switch all reminders off later by hiding or deleting that calendar.</p></div>
  <a class="btn c wide" style="margin-top:12px" href="${url}" target="_blank" rel="noopener">Add to Calendar</a>
  <button class="btn soft wide" style="margin-top:10px" type="button" data-act="shareICS">Share file instead…</button>
  <p class="xs mut" style="margin-top:10px">If nothing opens, use Share → Save to Files, then tap the file in the Files app. After you change your plan or reminder settings, delete the Forge calendar and add a fresh set.</p>`)}
/* ---------- Apple Health bridge (Forge Sync shortcut → clipboard) ---------- */
function applyHealth(txt){const parseNum=v=>{v=String(v??'').replace(/(\d),(\d{3})(?!\d)/g,'$1$2').replace(/(\d),(\d)/,'$1.$2');const m=v.match(/-?\d+(\.\d+)?/);return m?+m[0]:NaN};let n=0;
  const groups=String(txt).replace(/\r/g,'').split(/(?=date\s*=)/i);
  for(const g of groups){const kv={};g.split(/[;&\n]+/).forEach(s=>{const i=s.indexOf('=');if(i>0)kv[s.slice(0,i).trim().toLowerCase()]=s.slice(i+1).trim()});if(!Object.keys(kv).length)continue;
    const date=/^\d{4}-\d{2}-\d{2}$/.test(kv.date||'')?kv.date:dkey();const d=day(date);
    const st=parseNum(kv.steps);if(st>=0&&st<200000){d.steps=Math.round(st);n++}
    const rh=parseNum(kv.rhr);if(rh>=30&&rh<130){d.rhr=Math.round(rh);n++}
    const w=parseNum(kv.weight);if(w>=35&&w<300){d.weight=r1(w);n++;if(date>=dkey()){S.profile.weight=r1(w);save('profile',S.profile)}}
    let sl=parseNum(kv.sleep);if(sl>0){if(sl>1000)sl/=3600;else if(sl>24)sl/=60;if(sl>=1&&sl<=16){d.sleep={...(d.sleep||{q:3,bed:'',wake:''}),h:r1(sl),src:'health'};n++}}
    const ae=parseNum(kv.active);if(ae>0&&ae<6000)d.active=Math.round(ae);
    saveDay(date)}
  if(n){LS.set('healthLast',Date.now());toast(`Apple Health synced — ${n} value${n>1?'s':''} updated.`);if(S.sheet==='import'){$('#sheet').hidden=true;S.sheet=null}render();if(S.sheet&&!['import','custom','profile'].includes(S.sheet))rHealth()}
  else toast('Nothing recognised. Check the Forge Sync shortcut text (steps=…;rhr=…).');return n}
async function pasteHealth(){let txt='';try{txt=await navigator.clipboard.readText()}catch(e){}if(txt&&/steps|rhr|sleep|weight/i.test(txt)){applyHealth(txt);return}openHealth('import')}
function runShortcut(){LS.set('awaitHealth',Date.now());location.href='shortcuts://run-shortcut?name='+encodeURIComponent('Forge Sync')}
/* ---------- backup ---------- */
function backupObj(){return {app:'forge',version:2,exported:new Date().toISOString(),profile:S.profile,plan:S.plan,days:S.days,activities:S.acts,photos:S.photos}}
async function exportBackup(){const name=`forge-backup-${dkey()}.json`,file=new File([JSON.stringify(backupObj())],name,{type:'application/json'});
  try{if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:'Forge backup'});LS.set('backupLast',Date.now());toast('Backup shared — save it to Files or iCloud Drive.');rYou();return}}catch(e){if(e?.name==='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.appendChild(a);a.click();a.remove();LS.set('backupLast',Date.now());toast('Backup saved.');rYou()}
function importData(o){if(!o||typeof o!=='object')throw new Error('bad');let n=0;
  if(o.profile&&num(o.profile.weight)){S.profile={...o.profile};save('profile',S.profile);n++}
  if(o.plan?.days){S.plan=o.plan;save('plan',S.plan);n++}
  for(const [k,v] of Object.entries(o.days||{}))if(/^d-\d{4}-\d{2}-\d{2}$/.test(k)&&v&&typeof v==='object'){S.days[k]=v;save(k,v);n++}
  for(const [k,v] of Object.entries(o.activities||o.acts||{}))if(/^a-/.test(k)&&v?.start){S.acts[k]=v;save(k,v);n++}
  for(const ph of o.photos||[])if(ph?.date&&safeImg(ph.img)){S.photos=S.photos.filter(x=>x.date!==ph.date).concat(ph);save('p-'+ph.date,ph);n++}
  S.photos.sort((a,b)=>a.date<b.date?-1:1);return n}
function shortcutHelp(){return `<details style="margin-top:8px"><summary>Set up the Forge Sync shortcut (one time, ~5 min)</summary><ol class="sm" style="padding-left:18px;margin:6px 0 0;line-height:1.5">
<li>Open the <b>Shortcuts</b> app → <b>+</b> → name it exactly <b>Forge Sync</b>.</li>
<li>Add <b>Find Health Samples</b>: Type <i>Steps</i>, Start Date <i>is today</i>. Then <b>Calculate Statistics</b> → <i>Sum</i>. Then <b>Set Variable</b> <i>Steps</i>.</li>
<li>Add <b>Find Health Samples</b>: Type <i>Resting Heart Rate</i>, sort by Start Date, Latest First, Limit 1 → <b>Set Variable</b> <i>RHR</i>.</li>
<li>Add <b>Find Health Samples</b>: Type <i>Weight</i>, Latest First, Limit 1 → <b>Set Variable</b> <i>Weight</i>.</li>
<li>Optional sleep: <b>Find Health Samples</b>: Type <i>Sleep Analysis</i>, Start Date <i>is in the last 1 day</i>, Value <i>is not In Bed</i> and <i>is not Awake</i> → <b>Get Details of Health Sample</b>: Duration → <b>Calculate Statistics</b> Sum → <b>Set Variable</b> <i>Sleep</i>.</li>
<li>Add <b>Text</b> and type: <code>steps=</code>[Steps]<code>;rhr=</code>[RHR]<code>;weight=</code>[Weight]<code>;sleep=</code>[Sleep] — tap each [ ] to insert the variable.</li>
<li>Add <b>Copy to Clipboard</b>. Done.</li></ol>
<p class="xs mut" style="margin-top:6px">Allow Health access when asked the first time. To sync: tap Run Forge Sync, then come back to Forge and tap Paste. Optional: in Shortcuts → Automation, run it every evening.</p></details>`}
/* ---------- barcode + food database (Open Food Facts, free) ---------- */
const OFF='https://world.openfoodfacts.org',OFFF='code,product_name,product_name_en,brands,nutriments,serving_quantity';
function offItem(p){const n=p?.nutriments||{},g=k=>num(n[k+'_100g']);const kcal=g('energy-kcal')||g('energy')/4.184;return {code:String(p?.code||''),name:[p?.product_name||p?.product_name_en,String(p?.brands||'').split(',')[0]].filter(Boolean).join(' · ').slice(0,70)||'Food',kcal,protein:g('proteins'),carbs:g('carbohydrates'),fat:g('fat'),serving:num(p?.serving_quantity)||100}}
async function offSearch(q){S.off={busy:true,list:[],q};rFood();let list=null,net=false;
  const tries=[async()=>{const r=await fetch(`https://search.openfoodfacts.org/search?q=${encodeURIComponent(q)}&page_size=20&langs=en&fields=${OFFF}`);if(!r.ok)throw 0;const j=await r.json();return j.hits||j.products||[]},
    async()=>{const r=await fetch(`${OFF}/cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=20&fields=${OFFF}`);if(!r.ok)throw 0;const j=await r.json();return j.products||[]}];
  for(const t of tries){try{list=(await t()).map(offItem).filter(x=>x.kcal>0).slice(0,12);net=true;if(list.length)break}catch(e){}}
  S.off={q,list:list||[],err:net?'':(navigator.onLine===false?'You’re offline — search needs internet.':'The food database didn’t answer. Try again in a minute, or describe the meal below.'),none:net&&!list?.length};if(S.tab==='food')rFood()}
async function offBarcode(code){code=String(code).replace(/\D/g,'');if(!code)return;toast('Looking up '+code+'…');try{const r=await fetch(`${OFF}/api/v2/product/${code}.json?fields=${OFFF}`);const j=await r.json();if(!j.product)throw 0;const it=offItem({...j.product,code});if(!it.kcal)throw 0;openProduct(it)}catch(e){openSheetHTML(`<div class="between"><h1>No match</h1>${closeX}</div><p>Barcode ${esc(code)} isn't in the free food database yet. Snap a photo of the meal or search by name instead.</p>`)}}
function openProduct(it){S.prod=it;openSheetHTML(`<div class="between" style="align-items:flex-start"><h1 style="font-size:30px">${esc(it.name)}</h1>${closeX}</div><p class="sm mut">Per 100 g: ${r0(it.kcal)} kcal · P ${r1(it.protein)} · C ${r1(it.carbs)} · F ${r1(it.fat)}</p>
  <form id="prodForm" class="g2"><label class="f">Amount, g<input name="g" inputmode="decimal" value="${r0(it.serving)}"></label><label class="f">Meal<select name="slot">${SLOTS.map(x=>`<option${x===slotNow()?' selected':''}>${x}</option>`).join('')}</select></label><div class="totals" id="prodTot" style="grid-column:1/-1"></div><button class="btn c" style="grid-column:1/-1">Add to today</button></form><p class="xs mut">Data from Open Food Facts — check it against the label.</p>`);updProd()}
function updProd(){const f=$('#prodForm');if(!f||!S.prod)return;const g=num(f.elements.g.value)/100,it=S.prod;$('#prodTot').innerHTML=[[it.kcal*g,'kcal','--cal'],[it.protein*g,'protein','--pro'],[it.carbs*g,'carbs','--carb'],[it.fat*g,'fat','--fat']].map(([v,l,k])=>`<div style="--k:var(${k})"><b>${r0(v)}</b><span>${l}</span></div>`).join('')}
let scanner=null;
function loadScript(src){return new Promise((res,rej)=>{if(document.querySelector(`script[src="${src}"]`))return res();const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
async function openScanner(){openSheetHTML(`<div class="between"><h1>Scan barcode</h1>${closeX}</div><div id="reader" style="width:100%;border-radius:16px;overflow:hidden;background:#000;min-height:240px"></div>
  <form id="codeForm" class="row" style="margin-top:12px"><input name="c" inputmode="numeric" placeholder="Or type the barcode number" style="flex:1" aria-label="Barcode number"><button class="btn c">Look up</button></form>`);
  try{await loadScript('vendor/html5-qrcode.min.js');const Lib=window.__Html5QrcodeLibrary__||{},Q=window.Html5Qrcode||Lib.Html5Qrcode,F=window.Html5QrcodeSupportedFormats||Lib.Html5QrcodeSupportedFormats;
    scanner=new Q('reader',{formatsToSupport:F?[F.EAN_13,F.EAN_8,F.UPC_A,F.UPC_E]:undefined,verbose:false});
    await scanner.start({facingMode:'environment'},{fps:10,qrbox:{width:260,height:140}},code=>{stopScanner();offBarcode(code)},()=>{})}
  catch(e){const r=$('#reader');if(r)r.innerHTML='<p style="color:#fff;padding:20px;margin:0">Camera unavailable — allow camera access for Forge, or type the number below.</p>'}}
function stopScanner(){const s=scanner;scanner=null;try{s?.stop().catch(()=>{})}catch(e){}}

/* ---------- shell ---------- */
let toastT;
function toast(msg,action){const el=$('#toast');el.innerHTML=`<span></span>${action?`<button type="button">${esc(action.label)}</button>`:''}`;el.firstChild.textContent=msg;if(action)el.querySelector('button').onclick=()=>{el.classList.remove('on');action.fn()};el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),action?6500:4500)}
function go(tab){if(!TABS.includes(tab))tab='today';S.tab=tab;if(location.hash!=='#'+tab)location.hash=tab;render();window.scrollTo(0,0)}
function render(){if(!S.profile)return;$('#splash').hidden=true;$('.tabs').hidden=false;for(const t of TABS)$('#v-'+t).hidden=t!==S.tab;$$('.tabs button').forEach(b=>{b.classList.toggle('on',b.dataset.tab===S.tab);b.setAttribute('aria-current',b.dataset.tab===S.tab?'page':'false')});({today:rToday,food:rFood,train:rTrain,move:rMove,you:rYou})[S.tab]()}
const seg=(name,cur,opts)=>`<div class="seg" role="tablist">${opts.map(([v,l])=>`<button type="button" role="tab" aria-selected="${v===cur}" class="${v===cur?'on':''}" data-act="seg" data-s="${name}" data-v="${v}">${l}</button>`).join('')}</div>`;
const themeBtn=()=>`<button class="iconbtn" type="button" data-act="toggleTheme" aria-label="Switch to ${isDark()?'light':'dark'} mode">${isDark()?IC.sun:IC.moon}</button>`;
function head(title,sub,extra=''){return `<div class="top"><div><h1>${title}</h1>${sub?`<p class="mut">${sub}</p>`:''}</div><div class="row">${extra}${themeBtn()}</div></div>`}

/* ---------- TODAY ---------- */
function rToday(){
  const p=S.profile,t=T(),d=day(),s=tot(d),left=t.kcal-r0(s.kcal),pd=planDay(),now=nowMin(),st=streak();
  const items=pd?.items||[],up=items.filter(i=>!d.done.includes(i.id)&&toMin(i.t)+30>=now).slice(0,4);
  const last=k=>{for(const x of dayKeys().slice().reverse()){const v=S.days[x]?.[k];if(v)return {v,date:S.days[x].date}}return null};
  const steps7=lastN(7,x=>num(x?.steps)),sleep7=lastN(7,x=>num(x?.sleep?.h)),rhr14=lastN(14,x=>x?.rhr||null),w30=lastN(30,x=>x?.weight||null);
  const lastSleep=d.sleep||null,lastR=last('rhr'),wt=last('weight');
  const todays=actList().filter(a=>actDay(a)===dkey());
  const center=`<text y="2" text-anchor="middle" font-size="21" font-weight="800" fill="#fff">${Math.abs(left).toLocaleString()}</text><text y="13" text-anchor="middle" font-size="7.5" fill="#fff" opacity=".7">${left>=0?'kcal left':'kcal over'}</text>`;
  $('#v-today').innerHTML=`${head('Today',`${DOWL[new Date().getDay()]}, ${esc(fmtS(new Date()))}`,`<button class="chipx" type="button" data-act="healthMenu" style="border:0;cursor:pointer;color:var(--hr)" aria-label="Sync Apple Health"><span class="ico" style="display:inline-grid">${IC.heart}</span>Sync</button>`+(st?`<span class="chipx" style="color:var(--cal)"><span class="ico" style="display:inline-grid">${IC.flame}</span>${st} day${st>1?'s':''}</span>`:''))}
  ${!standalone()&&!LS.get('installHide')?`<div class="nudge" style="background:var(--stp)"><div><b>Install Forge</b>In Safari tap Share → Add to Home Screen. It then works offline and keeps your data safe.</div><button type="button" data-act="hideInstall">OK</button></div>`:''}
  <div class="hero">
    ${ringsSVG([{l:'Calories',f:s.kcal/t.kcal,k:'--cal'},{l:'Protein',f:s.p/t.protein,k:'--pro'},{l:'Water',f:d.water/t.water,k:'--wat'},{l:'Steps',f:num(d.steps)/t.steps,k:'--stp'}],center)}
    <div class="legend">
      <div class="lg" style="--k:var(--cal)"><i></i><div><b>${r0(s.kcal).toLocaleString()}<small>/ ${t.kcal.toLocaleString()}</small></b><span>Calories eaten</span></div></div>
      <div class="lg" style="--k:var(--pro)"><i></i><div><b>${r0(s.p)}<small>/ ${t.protein} g</small></b><span>Protein</span></div></div>
      <div class="lg" style="--k:var(--wat)"><i></i><div><b>${L(d.water).replace(' L','')}<small>/ ${L(t.water)}</small></b><span>Water</span></div></div>
      <div class="lg" style="--k:var(--stp)"><i></i><div><b>${num(d.steps).toLocaleString()}<small>/ ${(t.steps/1000).toFixed(t.steps%1000?1:0)}k</small></b><span>Steps</span></div></div>
    </div>
  </div>
  ${S.nudge?`<div class="nudge" role="alert"><div><b>${esc(S.nudge.title)}</b>${esc(S.nudge.body)}</div><button type="button" data-act="dismiss">Got it</button></div>`:''}
  <div class="quick">
    <button type="button" data-act="snapNow" style="--k:var(--cal)"><span class="qi">${IC.cam}</span>Snap food</button>
    <button type="button" data-act="water" data-ml="250" style="--k:var(--wat)"><span class="qi">${IC.drop}</span>+250 ml</button>
    <button type="button" data-act="goTab" data-v="train" style="--k:var(--pro)"><span class="qi">${IC.dumb}</span>Workout</button>
    <button type="button" data-act="goMove" data-v="record" style="--k:var(--stp)"><span class="qi">${IC.run}</span>Record</button>
  </div>
  <div class="tiles">
    <button class="tile" type="button" data-act="health" data-v="steps" style="--k:var(--stp)"><span class="th"><span class="dotic">${IC.foot}</span>Steps</span><span class="v">${num(d.steps).toLocaleString()}</span><span class="s">${num(d.steps)>=t.steps?'Goal hit':`${Math.max(0,t.steps-num(d.steps)).toLocaleString()} to goal`}</span>${barsSVG(steps7.map(x=>x.v),{k:'--stp',goal:t.steps,h:40})}</button>
    <button class="tile" type="button" data-act="health" data-v="sleep" style="--k:var(--slp)"><span class="th"><span class="dotic">${IC.moon}</span>Sleep</span><span class="v">${lastSleep?`${Math.floor(lastSleep.h)}<small>h</small> ${z(Math.round(lastSleep.h%1*60))}<small>m</small>`:'–'}</span><span class="s">${lastSleep?`Quality ${'●'.repeat(lastSleep.q)}${'○'.repeat(5-lastSleep.q)}`:'Log last night'}</span>${barsSVG(sleep7.map(x=>x.v),{k:'--slp',goal:t.sleep,h:40})}</button>
    <button class="tile" type="button" data-act="health" data-v="heart" style="--k:var(--hr)"><span class="th"><span class="dotic">${IC.heart}</span>Heart</span><span class="v">${lastR?`${lastR.v}<small>bpm</small>`:'–'}</span><span class="s">${lastR?'Resting heart rate':'Log resting HR'}</span>${lineSVG(rhr14.map(x=>x.v),{k:'--hr'})}</button>
    <button class="tile" type="button" data-act="goYou" data-v="progress" style="--k:var(--cal)"><span class="th"><span class="dotic">${IC.scale}</span>Weight</span><span class="v">${r1(wt?.v||p.weight)}<small>kg</small></span><span class="s">${r1(p.startWeight-(wt?.v||p.weight))>0?`−${r1(p.startWeight-(wt?.v||p.weight))} kg since start`:`${r1(Math.max(0,p.weight-p.goal))} kg to goal`}</span>${lineSVG(w30.map(x=>x.v),{k:'--cal'})}</button>
  </div>
  ${todays.length||d.workouts.length?`<h2>Today's training</h2>${todays.map(actCard).join('')}${d.workouts.map(w=>`<div class="acard" style="cursor:default"><div class="route" style="aspect-ratio:11/8;background:color-mix(in srgb,var(--pro) 16%,var(--card));display:grid;place-items:center;color:var(--pro)"><span class="ico" style="width:34px;height:34px">${IC.dumb}</span></div><div><h3>${esc(w.title)}</h3><div class="stats"><div><b>${w.mins}<small>min</small></b><span>Time</span></div><div><b>${w.rows?.length||'–'}</b><span>Exercises</span></div><div><b>${w.kcal}</b><span>kcal</span></div></div></div></div>`).join('')}`:''}
  <h2>Up next</h2>
  <div class="card"><ul class="tl">${up.map(it=>`<li style="--k:var(${ITK[it.type]||'--mut'})"><span class="pill">${t12(it.t)}</span><span><span class="lb">${esc(it.label)}</span>${it.detail?`<br><span class="dt">${esc(it.detail)}</span>`:''}</span><button class="tick" type="button" data-act="tick" data-id="${esc(it.id)}" aria-label="Mark ${esc(it.label)} done">${IC.check}</button></li>`).join('')||'<li><span></span><span class="mut">All done for today. Rest well.</span><span></span></li>'}</ul>
    <button class="btn soft wide" type="button" data-act="goYou" data-v="plan" style="margin-top:6px">Full day and week</button></div>
  <div class="card" style="background:linear-gradient(135deg,color-mix(in srgb,var(--slp) 18%,var(--card)),var(--card))">
    <h3>Coach check-in</h3><p class="sm" id="coachText">${S.coach?.text?esc(S.coach.text):'<span class="mut">A quick read on today and the one thing to do next.</span>'}</p>
    <button class="btn c" style="--k:var(--slp)" type="button" data-act="coach" ${S.coach?.busy?'disabled':''}>${S.coach?.busy?'<span class="spin"></span> Thinking':'Coach me'}</button></div>`;
}

/* ---------- health sheets ---------- */
function openHealth(kind){S.sheet=kind;rHealth();$('#sheet').hidden=false}
function rHealth(){
  const k=S.sheet,t=T(),d=day(),el=$('#sheetIn');if(!k)return;let h='';
  const close=`<button class="iconbtn" type="button" data-act="closeSheet" aria-label="Close">×</button>`;
  if(k==='steps'){const L14=lastN(14,x=>num(x?.steps)),avg=r0(L14.reduce((a,x)=>a+x.v,0)/Math.max(1,L14.filter(x=>x.v).length)),hit=L14.filter(x=>x.v>=t.steps).length;
    h=`<div class="between"><h1 style="color:var(--stp)">Steps</h1>${close}</div>
    <div class="restw" style="margin-top:8px"><div style="width:120px;height:120px">${oneRing(num(d.steps)/t.steps,'--stp',num(d.steps).toLocaleString(),'of '+t.steps.toLocaleString())}</div>
      <form id="stepForm" class="row" style="align-items:stretch"><label class="f" style="flex:1">Today's total<input name="s" inputmode="numeric" value="${num(d.steps)||''}" placeholder="e.g. 8400"></label><button class="btn c" style="--k:var(--stp);align-self:flex-end">Save</button></form></div>
    <div class="row" style="margin-top:10px">${[1000,2500,5000].map(v=>`<button class="chip" type="button" data-act="addSteps" data-v="${v}">+${v.toLocaleString()}</button>`).join('')}</div>
    <div class="card"><div class="between"><h3>Last 14 days</h3><span class="sm mut">avg ${avg.toLocaleString()} · goal hit ${hit}×</span></div>${barsSVG(L14.map(x=>x.v),{k:'--stp',goal:t.steps})}${blabels(L14,x=>DOW[x.d.getDay()][0])}</div>
    <div class="card"><h3>Daily goal</h3><div class="chips">${[6000,8000,10000,12000,15000].map(v=>`<button class="chip${t.steps===v?' on':''}" style="--k:var(--stp)" type="button" data-act="stepGoal" data-v="${v}">${(v/1000)}k</button>`).join('')}</div>
    <div class="row" style="margin-top:10px"><button class="btn c" style="--k:var(--hr)" type="button" data-act="runShortcut">Sync from Apple Health</button><button class="btn soft" type="button" data-act="pasteHealth">Paste data</button></div></div>`}
  if(k==='sleep'){const s=d.sleep||{bed:S.profile.sleep,wake:S.profile.wake,q:3},L14=lastN(14,x=>x?.sleep||null),vals=L14.map(x=>num(x.v?.h)),logged=vals.filter(Boolean),avg=logged.length?logged.reduce((a,b)=>a+b,0)/logged.length:0;
    h=`<div class="between"><h1 style="color:var(--slp)">Sleep</h1>${close}</div>
    <div class="card"><h3>Last night</h3><form id="sleepForm" class="g2" style="margin-top:8px"><label class="f">Went to bed<input type="time" name="bed" value="${esc(s.bed)}"></label><label class="f">Woke up<input type="time" name="wake" value="${esc(s.wake)}"></label>
      <div style="grid-column:1/-1"><span class="sm mut" style="font-weight:600">How rested do you feel?</span><div class="qual" style="margin-top:4px">${[1,2,3,4,5].map(q=>`<button type="button" data-act="sleepQ" data-v="${q}" class="${s.q===q?'on':''}">${q}</button>`).join('')}</div></div>
      <input type="hidden" name="q" value="${s.q}"><button class="btn c wide" style="--k:var(--slp);grid-column:1/-1">Save sleep</button></form></div>
    <div class="card"><div class="between"><h3>Last 14 nights</h3><span class="sm mut">avg ${avg?`${Math.floor(avg)} h ${z(Math.round(avg%1*60))} m`:'–'} · goal ${t.sleep} h</span></div>${barsSVG(vals,{k:'--slp',goal:t.sleep,hit:v=>num(v)>=t.sleep-.25})}${blabels(L14,x=>DOW[x.d.getDay()][0])}
    <p class="sm" style="margin-top:8px">${avg&&avg<7?'You\'re averaging under 7 hours. Short sleep raises hunger hormones and makes the deficit harder — aim for lights out 30 minutes earlier.':'Consistent 7–9 hour nights protect muscle and keep cravings down during a cut.'}</p></div>
    <div class="card"><h3>Goal</h3><div class="chips">${[7,7.5,8,8.5,9].map(v=>`<button class="chip${t.sleep===v?' on':''}" style="--k:var(--slp)" type="button" data-act="sleepGoal" data-v="${v}">${v} h</button>`).join('')}</div></div>`}
  if(k==='heart'){const mx=hrMax(),L14=lastN(14,x=>x?.rhr||null),zs=[[1,'Easy',.5,.6,'--wat'],[2,'Endurance',.6,.7,'--stp'],[3,'Tempo',.7,.8,'--carb'],[4,'Threshold',.8,.9,'--pro'],[5,'Max',.9,1,'--hr']],recent=actList().filter(a=>a.hrAvg).slice(0,5);
    h=`<div class="between"><h1 style="color:var(--hr)">Heart</h1>${close}</div>
    <div class="card"><form id="rhrForm" class="row" style="align-items:flex-end"><label class="f" style="flex:1">Resting heart rate this morning<input name="r" inputmode="numeric" value="${d.rhr||''}" placeholder="bpm"></label><button class="btn c" style="--k:var(--hr)">Save</button></form>
      <p class="sm mut" style="margin-top:8px">Measure lying in bed before getting up, or copy it from your watch. As fitness improves it usually drifts down.</p>
      ${lineSVG(L14.map(x=>x.v),{k:'--hr',h:90,cls:'bars'})}${blabels(L14,x=>DOW[x.d.getDay()][0])}</div>
    <div class="card"><h3>Your training zones</h3><p class="sm mut">Estimated max ${mx} bpm (from age). Most fat-loss cardio belongs in zone 2.</p>
      <div class="zones">${zs.map(([n,l,a,b,c])=>`<div class="zone" style="--k:var(${c})"><span class="num" style="font-weight:800">Z${n}</span><i style="width:${40+n*12}%">${l}</i><b>${Math.round(mx*a)}–${Math.round(mx*b)}</b></div>`).join('')}</div></div>
    ${recent.length?`<div class="card"><h3>Heart rate in recent sessions</h3>${recent.map(a=>`<div class="between sm" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>${esc(a.name)}</span><span><b style="color:var(--hr)">${r0(a.hrAvg)}</b> avg${a.hrMax?` · ${r0(a.hrMax)} max`:''}</span></div>`).join('')}</div>`:''}`}
  if(k==='import'){h=`<div class="between"><h1 style="color:var(--hr)">Apple Health</h1>${close}</div><p class="sm">Run the <b>Forge Sync</b> shortcut, then paste what it copied. It brings in StepsApp steps, resting heart rate, weight and sleep.</p>
    <div class="row"><button class="btn c" style="--k:var(--hr)" type="button" data-act="runShortcut">Run Forge Sync</button></div>
    <form id="healthForm" style="margin-top:12px"><textarea name="t" placeholder="steps=8421;rhr=58;weight=88.2;sleep=7.4" aria-label="Health data"></textarea><button class="btn c wide" style="--k:var(--stp);margin-top:10px">Import</button></form>${shortcutHelp()}`}
  el.innerHTML=h;
}

/* ---------- FOOD ---------- */
function rFood(){
  const d=day(),s=tot(d),a=S.ai,t=T();const kc=s.p*4+s.c*4+s.f*9||1;
  const seg3=[[s.p*4,'--pro'],[s.c*4,'--carb'],[s.f*9,'--fat']];let acc=0;const R=52,C=2*Math.PI*R;
  const donut=`<svg class="donut" viewBox="-70 -70 140 140" role="img" aria-label="Macro split"><circle r="${R}" fill="none" stroke="var(--card2)" stroke-width="16"/>${s.kcal?seg3.map(([v,k])=>{const f=v/kc,o=`<circle r="${R}" fill="none" stroke="var(${k})" stroke-width="16" stroke-dasharray="${(C*f).toFixed(1)} ${C}" stroke-dashoffset="${(-C*acc).toFixed(1)}" transform="rotate(-90)"/>`;acc+=f;return o}).join(''):''}<text y="2" text-anchor="middle" font-size="28" font-weight="800" fill="currentColor" font-family="Barlow Condensed,Arial Narrow,sans-serif">${Math.max(0,t.kcal-r0(s.kcal))}</text><text y="20" text-anchor="middle" font-size="11" fill="var(--mut)">kcal left</text></svg>`;
  let aiHtml='';
  if(a?.status==='loading')aiHtml=`<div class="card">${a.img?`<img class="prev" src="${a.img}" alt="Your meal">`:''}<p style="margin-top:12px"><span class="spin"></span> Reading your plate…</p></div>`;
  else if(a?.status==='error')aiHtml=`<div class="card">${a.img?`<img class="prev" src="${a.img}" alt="Your meal">`:''}<p class="err" style="margin-top:10px">${esc(a.msg)}</p>${a.code==='no_key'||a.code==='bad_key'?`<div class="row"><button class="btn c" type="button" data-act="goYou" data-v="settings">Add key in Settings</button><a class="btn soft" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Get a free key</a></div>`:'<button class="btn ghost" type="button" data-act="analyse">Try again</button>'}</div>`;
  else if(a?.status==='done')aiHtml=`<div class="card">${a.img?`<img class="prev" src="${a.img}" alt="Your meal">`:''}
      <h3 style="margin-top:12px">${esc(a.meal||'Your meal')} <span class="tag" style="--k:var(${a.conf==='high'?'--stp':a.conf==='low'?'--cal':'--carb'})">${esc(a.conf||'medium')} confidence</span></h3>
      <div class="items">${a.items.map((it,i)=>`<div class="item"><i></i><div><div class="n">${esc(it.name)}</div><div class="m">${esc(it.portion)}${it.grams?` · ${it.grams} g`:''} · ${it.kcal} kcal · P${it.protein} C${it.carbs} F${it.fat}</div></div>
        <select data-mult="${i}" aria-label="Portion for ${esc(it.name)}">${[[.5,'½×'],[1,'1×'],[1.5,'1½×'],[2,'2×'],[3,'3×']].map(([v,l])=>`<option value="${v}"${it.mult===v?' selected':''}>${l}</option>`).join('')}</select>
        <button class="x" type="button" data-act="aiDel" data-i="${i}" aria-label="Remove ${esc(it.name)}">×</button></div>`).join('')}</div>
      <div class="totals" id="aiTot"></div>${a.tip?`<p class="sm mut">${esc(a.tip)}</p>`:''}
      <div class="row"><select id="aiSlot" style="flex:1" aria-label="Meal">${SLOTS.map(x=>`<option${x===a.slot?' selected':''}>${x}</option>`).join('')}</select><button class="btn c" type="button" data-act="aiAdd" style="flex:1">Add to today</button></div>
      <p class="xs mut" style="margin-top:8px">Photo estimates can be 20%+ off — adjust portions if you know better.</p></div>`;
  const groups=SLOTS.map(sl=>({sl,list:d.foods.map((f,i)=>({...f,i})).filter(f=>(f.slot||'Snack')===sl)}));
  $('#v-food').innerHTML=`${head('Food',`${r0(s.kcal)} of ${t.kcal} kcal`)}
  <div class="card fhero">${donut}<div>
    ${[['Protein',s.p,t.protein,'--pro'],['Carbs',s.c,t.carbs,'--carb'],['Fat',s.f,t.fat,'--fat']].map(([l,v,g,k])=>`<div class="mrow" style="--k:var(${k})"><span>${l}</span><div class="meter"><i style="width:${pct(v,g)}%"></i></div><span class="num" style="font-size:17px">${r0(v)}<small>/${g}g</small></span></div>`).join('')}</div></div>
  <label class="snap"><input type="file" id="snapIn" accept="image/*" capture="environment" hidden><span class="ic">${IC.cam}</span><span><b>Snap your meal</b>Calories and macros from one photo</span></label>
  ${S.snapUrl&&!a?`<img class="prev" src="${S.snapUrl}" alt="Your meal">`:''}
  <div class="card"><div class="row"><button class="btn c" style="--k:var(--ink);color:var(--bg)" type="button" data-act="scan">Scan barcode</button><form id="offForm" class="row" style="flex:1;min-width:200px;flex-wrap:nowrap"><input name="q" placeholder="Search foods" value="${esc(S.off?.q||'')}" aria-label="Search foods"><button class="btn soft" aria-label="Search">Go</button></form></div>
    ${S.off?.busy?'<p class="sm" style="margin-top:10px"><span class="spin"></span> Searching…</p>':S.off?.err?`<p class="err" style="margin-top:10px">${esc(S.off.err)}</p>`:S.off?.list?`<div class="items">${S.off.list.map((it,i)=>`<button class="item" type="button" data-act="offPick" data-i="${i}" style="border:0;text-align:left;cursor:pointer;width:100%"><i style="--k:var(--pro)"></i><div><div class="n">${esc(it.name)}</div><div class="m">per 100 g · P ${r1(it.protein)} · C ${r1(it.carbs)} · F ${r1(it.fat)}</div></div><span class="kc">${r0(it.kcal)}</span><span></span></button>`).join('')||'<p class="sm mut" style="margin:8px 0 0">No packaged-food match. This database covers supermarket products — for restaurant meals (like Zambrero), describe it below and use Estimate nutrition.</p>'}</div>`:''}</div>
  <div class="card"><label class="f">Add detail, or describe the meal instead<textarea id="foodNote" placeholder="e.g. 2 rotis, a bowl of chicken curry, small mango lassi">${esc(S.foodNote)}</textarea></label>
  <button class="btn wide" type="button" data-act="analyse" style="margin-top:10px">Estimate nutrition</button></div>
  ${aiHtml}
  ${recent().length?`<h2>Eat it again</h2><div class="chips">${recent().map((f,i)=>`<button class="chip" type="button" data-act="readd" data-i="${i}" style="--k:var(${SLOTK[f.slot]||'--pro'})"><i></i>${esc(f.name)} · ${r0(f.kcal)}</button>`).join('')}</div>`:''}
  <h2>Today's meals</h2>
  ${groups.map(g=>{const kcal=r0(g.list.reduce((x,f)=>x+num(f.kcal),0));return `<div class="meal card" style="--k:var(${SLOTK[g.sl]})"><div class="mh"><span class="mi">${IC.bowl}</span><span style="flex:1">${g.sl}</span><span class="kc" style="color:var(--k)">${kcal}<small>kcal</small></span></div>
    ${g.list.length?`<div class="items">${g.list.map(f=>`<div class="item"><i></i><div><div class="n">${esc(f.name)}</div><div class="m">P ${r1(f.protein)} · C ${r1(f.carbs)} · F ${r1(f.fat)}${f.at?' · '+esc(f.at):''}</div></div><span class="kc">${r0(f.kcal)}</span><button class="x" type="button" data-act="delFood" data-i="${f.i}" aria-label="Delete ${esc(f.name)}">×</button></div>`).join('')}</div>`:`<p class="sm mut" style="margin:8px 0 0">Nothing yet.</p>`}</div>`}).join('')}
  <details class="card"><summary>Add a food by hand</summary>
    <form id="manForm" class="g2" style="margin-top:8px"><label class="f" style="grid-column:1/-1">Food<input name="name" required placeholder="e.g. Protein shake"></label>
    <label class="f">Calories<input name="kcal" inputmode="decimal" required></label><label class="f">Protein g<input name="protein" inputmode="decimal"></label>
    <label class="f">Carbs g<input name="carbs" inputmode="decimal"></label><label class="f">Fat g<input name="fat" inputmode="decimal"></label>
    <label class="f" style="grid-column:1/-1">Meal<select name="slot">${SLOTS.map(x=>`<option${x===slotNow()?' selected':''}>${x}</option>`).join('')}</select></label>
    <button class="btn" style="grid-column:1/-1">Add</button></form></details>`;
  if(a?.status==='done')updateAiTotal();
}
function recent(){const seen=new Set(),out=[];for(const k of dayKeys().reverse().slice(0,21))for(const f of [...(S.days[k].foods||[])].reverse()){const n=String(f.name).toLowerCase();if(!seen.has(n)){seen.add(n);out.push(f)}if(out.length>=12)return out}return out}
function updateAiTotal(){const a=S.ai,el=$('#aiTot');if(!el||!a)return;const s=a.items.reduce((o,i)=>(o.k+=i.kcal*i.mult,o.p+=i.protein*i.mult,o.c+=i.carbs*i.mult,o.f+=i.fat*i.mult,o),{k:0,p:0,c:0,f:0});el.innerHTML=[[s.k,'kcal','--cal'],[s.p,'protein','--pro'],[s.c,'carbs','--carb'],[s.f,'fat','--fat']].map(([v,l,k])=>`<div style="--k:var(${k})"><b>${r0(v)}</b><span>${l}</span></div>`).join('')}
function pickSnap(file){if(S.snapUrl)URL.revokeObjectURL(S.snapUrl);S.snap=file;S.snapUrl=URL.createObjectURL(file);S.ai=null;analyse()}
async function analyse(){
  const file=S.snap,note=($('#foodNote')?.value||S.foodNote||'').trim();if(!file&&!note){toast('Snap a photo or describe the meal first.');return}
  S.ai={status:'loading',img:S.snapUrl};render();
  const prompt=`Estimate the nutrition of a meal ${file?'shown in the attached photo':'described below'}.${note?`\nNotes from the person: ${note}`:''}
Rules: list each distinct food or drink separately. Estimate each portion in grams from visual cues (a dinner plate is about 26 cm across, a spoon about 15 cm). Assume typical home-cooked recipes; the cuisine may be Nepali, Indian, Australian or anything else, so recognise dishes such as dal bhat, momo, roti, curry, chow mein and sel roti. Count visible oil, ghee, sauces and drinks. Values are for the portion shown, not per 100 g.
Reply with only JSON: {"meal":"short name","items":[{"name":"","portion":"e.g. 1 cup or 2 pieces","grams":0,"kcal":0,"protein":0,"carbs":0,"fat":0}],"confidence":"low|medium|high","tip":"one short sentence on fitting this meal into a high-protein fat-loss day"}`;
  try{const r=await gemini(prompt,{images:file?[file]:[],json:true});const items=(Array.isArray(r?.items)?r.items:[]).slice(0,15).map(i=>({name:String(i?.name||'Food').slice(0,60),portion:String(i?.portion||'').slice(0,40),grams:r0(i?.grams),kcal:Math.max(0,r0(i?.kcal)),protein:Math.max(0,r1(i?.protein)),carbs:Math.max(0,r1(i?.carbs)),fat:Math.max(0,r1(i?.fat)),mult:1}));
    if(!items.length)throw{code:'empty_completion'};S.ai={status:'done',items,meal:String(r.meal||'').slice(0,60),conf:String(r.confidence||'').slice(0,10),tip:String(r.tip||'').slice(0,220),img:S.snapUrl,slot:slotNow()}}
  catch(e){S.ai={status:'error',code:e?.code,msg:e?.code==='empty_completion'?'No food found in that photo. Try a closer shot from above.':aiMsg(e?.code),img:S.snapUrl}}
  if(S.tab==='food')render();
}
function addFoods(list,slot){const d=day(),at=fromMin(nowMin());for(const f of list)d.foods.push({name:f.name,portion:f.portion||'',kcal:r0(f.kcal),protein:r1(f.protein),carbs:r1(f.carbs),fat:r1(f.fat),slot,at});saveDay()}

/* ---------- TRAIN ---------- */
function weekMuscles(){const mon=new Date();mon.setHours(0,0,0,0);mon.setDate(mon.getDate()-((mon.getDay()+6)%7));const h={};for(const k of dayKeys()){if(parseKey(S.days[k].date)<mon)continue;for(const w of S.days[k].workouts||[])for(const r of w.rows||[]){const e=matchEx(r.n);if(!e)continue;const sets=Math.max(1,num(r.s,3));e.m.forEach(m=>h[m]=(h[m]||0)+sets);e.s.forEach(m=>h[m]=(h[m]||0)+sets*.5)}}return h}
function muscleSVG(side,{sel=null,secs=[],heat=null}={}){
  const b=body(.11,'m');const mir=p=>p.replace(/(-?\d+\.?\d*),(-?\d+\.?\d*)/g,(_,x,y)=>`${r1(200-x)},${y}`);
  const shapes=MUSCLES.filter(m=>m.v.includes(side)).map(m=>{const cls=m.k===sel?'mu sel':secs.includes(m.k)?'mu sec':'mu';const st=heat&&heat[m.k]&&m.k!==sel?` style="fill:color-mix(in srgb,var(--cal) ${Math.min(90,20+heat[m.k]*7)}%,var(--card2))"`:'';
    return m.s.filter(s=>side==='f'?!s.b:!s.f).map(s=>{const parts=[];if(s.e){parts.push(`<ellipse cx="${s.e[0]}" cy="${s.e[1]}" rx="${s.e[2]}" ry="${s.e[3]}"/>`);if(s.m)parts.push(`<ellipse cx="${200-s.e[0]}" cy="${s.e[1]}" rx="${s.e[2]}" ry="${s.e[3]}"/>`)}else{parts.push(`<path d="${s.p}"/>`);if(s.m)parts.push(`<path d="${mir(s.p)}"/>`)}
      return `<g class="${cls}"${st} data-act="muscle" data-v="${m.k}" role="button" tabindex="0" aria-label="${m.l}">${parts.join('')}</g>`}).join('')}).join('');
  return `<svg class="mmap" viewBox="0 10 200 385" aria-label="${side==='f'?'Front':'Back'} muscle map"><path class="sil" d="${b.t}"/><path class="sil" d="${b.a1}"/><path class="sil" d="${b.a2}"/><circle class="sil" cx="100" cy="40" r="21"/><rect class="sil" x="91" y="56" width="18" height="24" rx="6"/>${shapes}</svg>`;
}
function rTrain(){
  const d=day(),pd=planDay(),lg=S.log;
  const mon=new Date();mon.setDate(mon.getDate()-((mon.getDay()+6)%7));
  const wk=[...Array(7)].map((_,i)=>{const x=new Date(mon);x.setDate(mon.getDate()+i);const k=dkey(x),dd=S.days['d-'+k];return {x,k,pl:!!planDay(x.getDay())?.workout,dn:!!dd?.workouts?.length||actList().some(a=>actDay(a)===k),td:k===dkey()}});
  const done=wk.filter(w=>w.dn).length,planned=wk.filter(w=>w.pl).length;
  let body_='';
  if(S.trainSeg==='workout'){
    body_=`<div class="week" style="margin-top:12px">${wk.map(w=>`<div class="${w.dn?'dn':w.pl?'pl':''}${w.td?' td':''}">${DOW[w.x.getDay()]}<b>${w.x.getDate()}</b></div>`).join('')}</div>
    ${pd?.workout?`<div class="card"><div class="between"><div><h3>${esc(pd.workout.title)}</h3><p class="sm mut">${pd.workout.mins} min · ${pd.workout.ex.length} exercises${d.workouts.length?' · logged':''}</p></div><button class="btn c" style="--k:var(--pro)" type="button" data-act="startPlan">Load</button></div>
      <div class="exs">${pd.workout.ex.map(e=>`<div class="exc">${picto(picKey(e.n),isCardio(e.n)?'--stp':'--pro')}<b>${esc(e.n)}</b><span>${esc(e.s)} × ${esc(e.r)}</span></div>`).join('')}</div></div>`:`<div class="card" style="background:color-mix(in srgb,var(--stp) 14%,var(--card))"><h3>Recovery day</h3><p class="sm mut">Walk, stretch and sleep well. Recording a walk on Move still counts.</p></div>`}
    <div class="card" id="logger">
      <div class="between"><h3 style="margin:0">Log a session</h3><div class="seg" style="box-shadow:none;background:var(--card2)">${[['strength','Strength'],['cardio','Cardio']].map(([v,l])=>`<button type="button" class="${lg.type===v?'on':''}" data-act="logType" data-v="${v}">${l}</button>`).join('')}</div></div>
      ${lg.type==='strength'?`<label class="f" style="margin-top:12px">Session name<input data-log="title" value="${esc(lg.title)}" placeholder="${esc(pd?.workout?.title||'Strength session')}"></label>
      <div class="exh"><span>Exercise</span><span>Sets</span><span>Reps</span><span>kg</span><span></span></div>
      ${lg.rows.map((r,i)=>`<div class="exrow"><input data-log="rows.${i}.n" value="${esc(r.n)}" placeholder="Exercise" aria-label="Exercise" list="exlist"><input data-log="rows.${i}.s" value="${esc(r.s)}" inputmode="numeric" aria-label="Sets"><input data-log="rows.${i}.r" value="${esc(r.r)}" aria-label="Reps"><input data-log="rows.${i}.kg" value="${esc(r.kg)}" inputmode="decimal" aria-label="Weight kg"><button class="x" type="button" data-act="rmRow" data-i="${i}" aria-label="Remove row">×</button></div>`).join('')}
      <datalist id="exlist">${EX.map(e=>`<option value="${esc(e.n)}">`).join('')}</datalist>
      <div class="row" style="margin-top:10px"><button class="btn soft" type="button" data-act="addRow">+ Exercise</button><button class="btn soft" type="button" data-act="seg" data-s="trainSeg" data-v="muscles">Browse by muscle</button><label class="f" style="flex:1;min-width:120px;grid-template-columns:auto 70px;align-items:center">Minutes<input data-log="mins" value="${esc(lg.mins)}" inputmode="numeric"></label></div>`:`
      <div class="g3" style="margin-top:12px"><label class="f">Activity<select data-log="act">${Object.keys(MET).map(k=>`<option${k===lg.act?' selected':''}>${k}</option>`).join('')}</select></label><label class="f">Minutes<input data-log="cmins" value="${esc(lg.cmins)}" inputmode="numeric"></label><label class="f">km<input data-log="km" value="${esc(lg.km)}" inputmode="decimal" placeholder="optional"></label></div>`}
      <button class="btn c wide" style="--k:var(--pro);margin-top:14px" type="button" data-act="saveWo">Save session</button></div>
    <div class="card restw"><div id="restRing">${oneRing(0,'--pro','0:00','rest')}</div><div><h3>Rest timer</h3><div class="row">${[60,90,120,180].map(s=>`<button class="chip" type="button" data-act="rest" data-s="${s}">${s<120?s+' s':s/60+' min'}</button>`).join('')}</div></div></div>`;
  }
  if(S.trainSeg==='muscles'){
    const m=MUSCLES.find(x=>x.k===S.muscle)||MUSCLES[0],list=EX.filter(e=>e.m.includes(m.k)),also=EX.filter(e=>!e.m.includes(m.k)&&e.s.includes(m.k)).slice(0,6),secs=[...new Set(list.flatMap(e=>e.s))],heat=weekMuscles();
    body_=`<div class="card"><div class="mapwrap">${muscleSVG('f',{sel:m.k,secs})}${muscleSVG('b',{sel:m.k,secs})}</div><div class="mapcap"><span>Front</span><span>Back</span></div>
      <p class="xs mut" style="text-align:center;margin:6px 0 0"><span class="tag" style="--k:var(--cal)">Target</span><span class="tag">Also works</span> Tap a muscle</p></div>
    <div class="chips" style="margin-top:12px">${MUSCLES.map(x=>`<button class="chip${x.k===m.k?' on':''}" style="--k:var(--cal)" type="button" data-act="muscle" data-v="${x.k}">${x.l}</button>`).join('')}</div>
    <h2>${m.l} <span class="mut sm">· ${list.length} exercises</span></h2>
    <div class="exl">${list.map(e=>exCard(e)).join('')}</div>
    ${also.length?`<h2 class="sm" style="font-size:20px">Also hits ${m.l.toLowerCase()}</h2><div class="exs">${also.map(e=>`<div class="exc">${picto(e.p,'--pro')}<b>${esc(e.n)}</b><span>${esc(e.sr)}</span></div>`).join('')}</div>`:''}
    <div class="card"><h3>This week's training heat</h3><p class="sm mut">Sets per muscle from your logged sessions — deeper red means more work.</p><div class="mapwrap">${muscleSVG('f',{heat})}${muscleSVG('b',{heat})}</div>
      ${Object.keys(heat).length?`<div class="row" style="margin-top:8px">${Object.entries(heat).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([k,v])=>`<span class="tag" style="--k:var(--cal)">${MUSCLES.find(x=>x.k===k)?.l} ${r1(v)}</span>`).join('')}</div>`:'<p class="sm mut">Log a strength session to light this up.</p>'}</div>`;
  }
  if(S.trainSeg==='history'){
    const hist=[];for(const k of dayKeys().reverse()){for(const w of [...(S.days[k].workouts||[])].reverse())hist.push({...w,date:S.days[k].date});if(hist.length>=20)break}
    const weeks=[...Array(8)].map((_,i)=>{const s=new Date(mon);s.setDate(mon.getDate()-7*(7-i));const e=new Date(s);e.setDate(s.getDate()+7);let n=0;for(const k of dayKeys()){const dt=parseKey(S.days[k].date);if(dt>=s&&dt<e)n+=(S.days[k].workouts||[]).length}n+=actList().filter(a=>{const dt=parseKey(actDay(a));return dt>=s&&dt<e}).length;return {s,n}});
    body_=`<div class="card"><div class="between"><h3>Sessions per week</h3><span class="sm mut">${done}/${planned} this week</span></div>${barsSVG(weeks.map(w=>w.n),{k:'--pro',goal:planned||S.profile.trainDays.length})}${blabels(weeks,w=>fmtS(w.s).split(' ')[0])}</div>
    <h2>Strength log</h2>${hist.map(w=>`<div class="card"><div class="between"><div><h3>${esc(w.title)}</h3><p class="sm mut">${esc(fmtS(parseKey(w.date)))} · ${w.mins} min · ~${w.kcal} kcal</p></div></div>${w.rows?`<div class="exs">${w.rows.map(r=>`<div class="exc">${picto(picKey(r.n),'--pro')}<b>${esc(r.n)}</b><span>${esc(r.s)}×${esc(r.r)}${r.kg?` @ ${esc(r.kg)} kg`:''}</span></div>`).join('')}</div>`:''}</div>`).join('')||'<p class="mut">Your sessions will show here.</p>'}`;
  }
  $('#v-train').innerHTML=`${head('Train',`${done} of ${planned} sessions this week`)}${seg('trainSeg',S.trainSeg,[['workout','Workout'],['muscles','Muscles'],['history','History']])}${body_}`;
}
function exCard(e){const eqk={Barbell:'--cal',Dumbbell:'--pro',Cable:'--wat',Machine:'--slp',Bodyweight:'--stp'}[e.eq]||'--pro';
  return `<div class="card">${picto(e.p,'--pro')}<div><h3>${esc(e.n)}</h3><div><span class="tag" style="--k:var(${eqk})">${esc(e.eq)}</span><span class="tag" style="--k:var(--ink)">${esc(e.sr)}</span>${e.s.map(s=>`<span class="tag">${MUSCLES.find(m=>m.k===s)?.l||s}</span>`).join('')}</div><p class="sm mut" style="margin:4px 0 8px">${esc(e.c)}</p><button class="btn soft" type="button" data-act="addEx" data-v="${esc(e.n)}">+ Add to workout</button></div></div>`}
let restIv=null;
function startRest(s){unlockAudio();const end=Date.now()+s*1000;clearInterval(restIv);const tick=()=>{const left=Math.max(0,Math.ceil((end-Date.now())/1000)),el=$('#restRing');if(el)el.innerHTML=oneRing(left/s,'--pro',left?hms(left):'Go','rest');if(!left){clearInterval(restIv);chime();try{navigator.vibrate?.(300)}catch(e){}}};tick();restIv=setInterval(tick,250)}
function saveWorkout(){const lg=S.log,p=S.profile;let w;
  if(lg.type==='strength'){const rows=lg.rows.filter(r=>String(r.n).trim());if(!rows.length){toast('Add at least one exercise.');return}const mins=num(lg.mins,45);w={type:'strength',title:String(lg.title).trim()||planDay()?.workout?.title||'Strength session',rows,mins,kcal:r0(5*p.weight*mins/60)}}
  else{const mins=num(lg.cmins,0);if(!mins){toast('Enter the minutes.');return}w={type:'cardio',title:lg.act,mins,km:num(lg.km,0)||null,kcal:r0((MET[lg.act]||7)*p.weight*mins/60)}}
  w.at=fromMin(nowMin());const d=day();d.workouts.push(w);const it=planDay()?.items.find(i=>i.type==='workout');if(it&&!d.done.includes(it.id))d.done.push(it.id);saveDay();S.log=newLog();toast(`Logged ${w.title} · about ${w.kcal} kcal. Keep eating to target — don't eat these back.`);render()}

/* ---------- MOVE ---------- */
function actStats(a){const pc=isPace(a.type);return [[a.dist?r1(a.dist/1000)+'<small>km</small>':'–','Distance'],[pc?(a.dist?pace(a.dur,a.dist)+'<small>/km</small>':'–'):(a.dist&&a.dur?r1(a.dist/a.dur*3.6)+'<small>km/h</small>':'–'),pc?'Pace':'Speed'],[hms(a.dur),'Time']]}
function actCard(a){const k=TYPEK[a.type]||'--cal';return `<button class="acard" type="button" data-act="openAct" data-v="${esc(a.id)}">${a.route?.length>1?routeSVG(a.route,{w:110,h:80,thin:true}):`<div class="route" style="aspect-ratio:11/8;background:color-mix(in srgb,var(${k}) 16%,var(--card));display:grid;place-items:center;color:var(${k})"><span class="ico" style="width:34px;height:34px">${typeIcon(a.type)}</span></div>`}
  <div><div class="xs mut" style="font-weight:700"><span style="color:var(${k})">${esc(a.type)}</span> · ${esc(fmtS(new Date(a.start)))}${a.src==='strava'?' · Strava':''}</div><h3 style="margin:2px 0 4px">${esc(a.name)}</h3><div class="stats">${actStats(a).map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join('')}</div></div></button>`}
function rMove(){
  let b='';const acts=actList();
  if(S.actOpen&&S.acts['a-'+S.actOpen]){const a=S.acts['a-'+S.actOpen];$('#v-move').innerHTML=actDetail(a);drawActCharts();initActMap(a);return}
  if(S.moveSeg==='activities'){
    const mon=new Date();mon.setHours(0,0,0,0);mon.setDate(mon.getDate()-((mon.getDay()+6)%7));
    const wkActs=acts.filter(a=>parseKey(actDay(a))>=mon),km=wkActs.reduce((x,a)=>x+num(a.dist),0)/1000,secs=wkActs.reduce((x,a)=>x+num(a.dur),0),elev=wkActs.reduce((x,a)=>x+num(a.elev),0);
    const perDay=[...Array(7)].map((_,i)=>{const x=new Date(mon);x.setDate(mon.getDate()+i);const k=dkey(x);return {x,v:acts.filter(a=>actDay(a)===k).reduce((s,a)=>s+num(a.dist),0)/1000}});
    b=`<div class="card" style="background:var(--hero);color:#fff"><div class="between"><h3>This week</h3><span class="xs" style="opacity:.7">from ${esc(fmtS(mon))}</span></div>
      <div class="bigstats" style="margin:8px 0 4px"><div><b>${r1(km)}</b><span style="color:#fff;opacity:.7">km</span></div><div><b>${hms(secs)}</b><span style="color:#fff;opacity:.7">time</span></div><div><b>${wkActs.length}</b><span style="color:#fff;opacity:.7">activities</span></div></div>
      ${barsSVG(perDay.map(x=>x.v),{k:'--stp',h:70})}${blabels(perDay,x=>`<span style="color:#fff;opacity:.6">${DOW[x.x.getDay()][0]}</span>`)}${elev?`<p class="xs" style="opacity:.7;margin:6px 0 0">${r0(elev)} m climbed</p>`:''}</div>
    <div class="row" style="margin-top:12px"><button class="btn c" style="--k:var(--stp);flex:1" type="button" data-act="seg" data-s="moveSeg" data-v="record">${IC.run.replace('<svg','<svg class="ico" style="stroke:#fff"')} Record</button><label class="btn soft" style="flex:1"><input type="file" id="gpxIn" accept=".gpx,.tcx,application/gpx+xml,application/xml,text/xml" hidden>Import GPX/TCX</label></div>
    <h2>Activities</h2>${acts.slice(0,30).map(actCard).join('')||`<div class="card"><p class="mut">No activities yet. Record a run or walk, or import a GPX/TCX file.</p></div>`}`;
  }
  if(S.moveSeg==='record'){
    const types=['Run','Walk','Ride','Hike','Treadmill','Bike machine','Row','Cross-trainer','Stair climber','HIIT'];
    if(S.recDone){const rd=S.recDone;b=`<div class="card"><h3>Save your ${esc(rd.type.toLowerCase())}</h3><p class="timer" style="font-size:56px;color:var(${TYPEK[rd.type]||'--stp'})">${hms(rd.secs)}</p>
      <form id="recForm" class="g2"><label class="f" style="grid-column:1/-1">Name<input name="name" value="${esc(defaultName(rd.type))}"></label><label class="f">Distance, km<input name="km" inputmode="decimal" placeholder="from the machine"></label><label class="f">Avg heart rate<input name="hr" inputmode="numeric" placeholder="optional"></label><label class="f">Max heart rate<input name="hrmax" inputmode="numeric" placeholder="optional"></label><label class="f">Elevation gain, m<input name="elev" inputmode="numeric" placeholder="optional"></label>
      <div class="row" style="grid-column:1/-1"><button class="btn ghost" type="button" data-act="discardRec" style="flex:1">Discard</button><button class="btn c" style="--k:var(--stp);flex:2">Save and view dashboard</button></div></form></div>`}
    else{const r=S.rec,type=r?.type||S.recType||'Run',k=TYPEK[type]||'--stp',gps=r?!!r.gps:OUTDOOR.includes(type),el=r?recEl():0;
      b=`<div class="chips" style="margin-top:12px">${types.map(t=>`<button class="chip${type===t?' on':''}" style="--k:var(${TYPEK[t]||'--stp'})" type="button" data-act="recType" data-v="${t}" ${r?'disabled':''}>${OUTDOOR.includes(t)?'<i></i>':''}${t}</button>`).join('')}</div>
      ${gps?`<div class="card" style="padding:0;overflow:hidden">${r?`<div id="liveMap" style="height:280px"></div>`:`<div style="height:150px;display:grid;place-items:center;background:var(--map);color:var(--mut)" class="sm">Live map starts when you tap Start</div>`}
        <div class="sgrid" id="recStats" style="padding:12px;grid-template-columns:repeat(3,minmax(0,1fr))">${r?recStatsHTML():''}</div><p class="xs mut" id="gpsNote" style="padding:0 12px 12px;margin:0">${r?(S.gpsErr||'Finding GPS…'):'Outdoor GPS · map · pace · splits'}</p></div>`
      :`<div class="card" style="text-align:center"><div style="width:220px;margin:auto" id="recRing">${oneRing((el%3600)/3600,k,hms(el),r?(r.paused?'paused':'recording'):'ready')}</div><p class="xs mut" style="margin:8px 0 0">Machine mode — enter the distance from the machine when you finish.</p>${r?`<div class="sgrid" id="recStats" style="margin-top:12px;grid-template-columns:repeat(3,minmax(0,1fr));text-align:left">${recStatsHTML()}</div>`:''}</div>`}
      ${r?`<button class="btn soft wide" type="button" data-act="pocket" style="margin-top:12px">Pocket mode — black screen, saves battery</button><div style="height:96px"></div>`:''}
      <div class="recbtns${r?' dock':''}">${!r?`<button type="button" data-act="recStart" style="--k:var(${k})">Start</button>`:`${r.paused?`<button type="button" data-act="recResume" style="--k:var(--stp)">Resume</button>`:`<button type="button" data-act="recPause" style="--k:var(--carb)">Pause</button>`}<button type="button" data-act="recLap" style="--k:var(--wat)">Lap</button><button type="button" data-act="recFinish" style="--k:var(--ink);color:var(--bg)">Finish</button>`}</div>
      ${r?.laps?.length?`<div class="card">${r.laps.map((l,i)=>`<div class="split" style="--k:var(--wat)"><span class="num">${i+1}</span><div class="bar" style="width:${pct(l,Math.max(...r.laps))}%"></div><b>${hms(l)}</b></div>`).join('')}</div>`:''}
      ${gps&&!r?`<div class="card" style="background:color-mix(in srgb,var(--wat) 12%,var(--card))"><h3>Before you head out</h3><p class="sm">Keep Forge open with the screen on — iPhone pauses GPS for web apps when the screen locks or you switch apps. Forge keeps the screen awake and calls out every kilometre.</p><div class="set" style="border:0;padding:4px 0 0"><span>Voice every km</span><input type="checkbox" class="sw" id="voiceSw" ${LS.get('voice')!==false?'checked':''} aria-label="Voice announcements"></div></div>`:''}`}
  }
  if(S.moveSeg==='sync'){const hl=LS.get('healthLast');
    b=`<div class="card conn" style="--k:var(--hr)"><span class="lg2">♥</span><div><h3>Apple Health · StepsApp</h3><p class="sm mut">StepsApp saves your steps to Apple Health. A free shortcut on your iPhone copies today's steps, resting heart rate, weight and sleep into Forge.</p>
      <div class="row"><button class="btn c" style="--k:var(--hr)" type="button" data-act="runShortcut">Run Forge Sync</button><button class="btn soft" type="button" data-act="pasteHealth">Paste data</button></div>
      <p class="xs mut" style="margin-top:8px">${hl?'Last sync '+esc(new Date(hl).toLocaleString('en-AU',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})):'Not synced yet.'}</p>${shortcutHelp()}</div></div>
    <div class="card conn" style="--k:var(--wat)"><span class="lg2">↑</span><div><h3>Import a GPX or TCX file</h3><p class="sm mut">From StepsApp, your watch app, Strava, Garmin Connect or a gym machine's export. You get the full run dashboard.</p>
      <label class="btn c" style="--k:var(--wat)"><input type="file" id="gpxIn" accept=".gpx,.tcx,application/gpx+xml,application/xml,text/xml" hidden>Choose file</label></div></div>
    <div class="card conn" style="--k:var(--pro)"><span class="lg2">⚙</span><div><h3>Gym machines</h3><p class="sm mut">iPhone web apps can't talk to Bluetooth machines. Use Record → Treadmill, Bike machine or Row, then type the distance from the console — or import the machine's file export.</p></div></div>`;
  }
  $('#v-move').innerHTML=`${head('Move','Runs, walks, rides and machines')}${seg('moveSeg',S.moveSeg,[['activities','Activities'],['record','Record'],['sync','Sync']])}${b}`;
  if(S.rec?.gps&&S.moveSeg==='record')initLiveMap();
}
const defaultName=t=>{const h=new Date().getHours();return `${h<12?'Morning':h<17?'Afternoon':'Evening'} ${t.toLowerCase()}`};
function actDetail(a){
  const k=TYPEK[a.type]||'--cal',pc=isPace(a.type),st=[['Moving time',hms(a.dur)],['Elapsed',hms(a.elapsed||a.dur)],[pc?'Avg speed':'Avg pace',pc?(a.dist?r1(a.dist/a.dur*3.6)+' km/h':'–'):(a.dist?pace(a.dur,a.dist)+' /km':'–')],['Elevation',a.elev?r0(a.elev)+' m':'–'],['Avg HR',a.hrAvg?r0(a.hrAvg)+' bpm':'–'],['Max HR',a.hrMax?r0(a.hrMax)+' bpm':'–'],['Calories',(a.kcal||estKcal(a))+' kcal'],[a.steps&&!a.stepsEst?'Steps':'Steps (est.)',a.steps?r0(a.steps).toLocaleString():(/run|walk|hike|tread/i.test(a.type)&&a.dist?r0(a.dist/(/run|tread/i.test(a.type)?1.1:.75)).toLocaleString():'–')],['Source',a.src==='strava'?'Strava':a.src==='file'?'File':'Recorded']];
  const sp=a.splits||[],fastest=Math.min(...sp.map(s=>s.sec).filter(Boolean),Infinity),slowest=Math.max(...sp.map(s=>s.sec),0);
  return `<div class="top"><button class="iconbtn" type="button" data-act="closeAct" aria-label="Back">${IC.back}</button><div style="flex:1"><p class="xs mut" style="font-weight:700"><span style="color:var(${k})">${esc(a.type)}</span> · ${esc(new Date(a.start).toLocaleString('en-AU',{weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}))}</p><h1 style="font-size:32px">${esc(a.name)}</h1></div></div>
  <div class="card" style="padding:0;overflow:hidden">${routeSVG(a.route,{w:600,h:360})}</div>
  <div class="card"><div class="bigstats">${actStats(a).map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join('')}</div></div>
  <div class="sgrid" style="margin-top:12px">${st.map(([l,v],i)=>`<div style="--k:var(${[k,'--ink','--wat','--stp','--hr','--hr','--cal','--stp','--ink'][i]})"><b>${esc(v)}</b><span>${l}</span></div>`).join('')}</div>
  ${a.loading?'<p class="sm mut" style="margin-top:10px"><span class="spin"></span> Loading detailed data from Strava…</p>':''}
  ${sp.length?`<div class="card"><h3>Splits</h3>${sp.map(s=>`<div class="split" style="--k:var(${s.sec===fastest?'--stp':k})"><span class="num" style="font-weight:800">${s.km}</span><div style="background:var(--card2);border-radius:8px"><div class="bar" style="width:${s.sec?Math.max(30,100-(s.sec-fastest)/Math.max(1,slowest-fastest)*60):0}%"></div></div><b>${pc?hms(s.sec):r1(1000/s.sec*3.6)+' km/h'}${s.part?' *':''}</b></div>`).join('')}<p class="xs mut">Longer bars are faster. Green is your fastest km.${sp.some(s=>s.part)?' * partial km':''}</p></div>`:''}
  ${a.series?.spd?.length>2?`<div class="card"><h3>${pc?'Pace':'Speed'}</h3><div class="fig" style="height:140px"><svg data-chart="spd"></svg></div></div>`:''}
  ${a.series?.hr?.filter(Boolean).length>2?`<div class="card"><h3>Heart rate</h3><div class="fig" style="height:140px"><svg data-chart="hr"></svg></div></div>`:''}
  ${a.series?.ele?.filter(v=>v!=null).length>2?`<div class="card"><h3>Elevation</h3><div class="fig" style="height:110px"><svg data-chart="ele"></svg></div></div>`:''}
  <div class="card"><h3>Coach's take</h3><p class="sm" id="actAi">${a.ai?esc(a.ai):'<span class="mut">Get a short read on this session and what to do next time.</span>'}</p><button class="btn c" style="--k:var(--slp)" type="button" data-act="actCoach">${S.actAiBusy?'<span class="spin"></span> Thinking':'Analyse session'}</button></div>
  <div class="row" style="margin-top:12px"><button class="btn ghost" type="button" data-act="delAct" data-v="${esc(a.id)}">Delete activity</button></div>`;
}
const estKcal=a=>{const h=num(a.dur)/3600,kmh=a.dur?num(a.dist)/a.dur*3.6:0;let met=MET[a.type]||7;if(/run|tread/i.test(a.type)&&kmh)met=Math.max(6,kmh*1.0);if(/walk/i.test(a.type)&&kmh)met=Math.max(2.8,Math.min(6,kmh*.75));return r0(met*S.profile.weight*h)};
const roC=new ResizeObserver(()=>drawActCharts());
function drawActCharts(){const a=S.acts['a-'+S.actOpen];if(!a?.series)return;const sr=a.series,pc=isPace(a.type);
  for(const svg of $$('[data-chart]')){roC.observe(svg);const W=svg.clientWidth,H=svg.clientHeight;if(!W||!H)continue;const kind=svg.dataset.chart;
    let ys=kind==='spd'?sr.spd.map(v=>v>0.3?(pc?1000/v/60:v*3.6):null):kind==='hr'?sr.hr:sr.ele;const xs=sr.d?.length===ys.length?sr.d:ys.map((_,i)=>i);const pts=ys.map((y,i)=>[xs[i],y]).filter(p=>p[1]!=null&&Number.isFinite(p[1]));if(pts.length<2)continue;
    let lo=Math.min(...pts.map(p=>p[1])),hi=Math.max(...pts.map(p=>p[1]));if(kind==='spd'&&pc){const s=pts.map(p=>p[1]).sort((a,b)=>a-b);lo=s[Math.floor(s.length*.03)];hi=s[Math.floor(s.length*.97)]}const rg=(hi-lo)||1,x0=pts[0][0],x1=pts[pts.length-1][0]||1,ml=36,mb=18;
    const X=v=>ml+(v-x0)/((x1-x0)||1)*(W-ml-6),Y=v=>{const f=(Math.min(hi,Math.max(lo,v))-lo)/rg;return 6+(kind==='spd'&&pc?f:1-f)*(H-mb-8)};
    const col=kind==='hr'?'--hr':kind==='ele'?'--stp':(TYPEK[a.type]||'--cal'),poly=pts.map(p=>`${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ');
    const fmt=v=>kind==='spd'&&pc?hms(v*60):r0(v);const lab=kind==='spd'?(pc?'/km':'km/h'):kind==='hr'?'bpm':'m';const id='ch'+kind;
    svg.innerHTML=`<defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(${col})" stop-opacity=".35"/><stop offset="1" stop-color="var(${col})" stop-opacity="0"/></linearGradient></defs>
    ${[lo,(lo+hi)/2,hi].map(v=>`<line x1="${ml}" x2="${W-6}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${ml-4}" y="${Y(v)+4}" font-size="11" text-anchor="end" fill="var(--mut)">${fmt(v)}</text>`).join('')}
    <polygon points="${X(x0)},${H-mb} ${poly} ${X(x1)},${H-mb}" fill="url(#${id})"/><polyline points="${poly}" fill="none" stroke="var(${col})" stroke-width="2.2" stroke-linejoin="round"/>
    <text x="${ml}" y="${H-3}" font-size="11" fill="var(--mut)">${sr.d?'0 km':'start'}</text><text x="${W-6}" y="${H-3}" font-size="11" text-anchor="end" fill="var(--mut)">${sr.d?r1(x1/1000)+' km':'end'} · ${lab}</text>`}}
/* recorder: live GPS for outdoor types, timer for machines */
const OUTDOOR=['Run','Walk','Ride','Hike'];
let watchId=null,wakeLock=null,liveMap=null,livePoly=null,liveDot=null,actMap=null;
const recEl=()=>{const r=S.rec;return r?((r.paused||Date.now())-r.start-r.pausedTotal)/1000:0};
function recSave(){LS.set('rec',S.rec)}
function tiles(m){window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap contributors'}).addTo(m);m.getContainer().classList.toggle('darkmap',isDark())}
function initLiveMap(){const el=$('#liveMap'),r=S.rec;if(!el||!window.L||!r)return;try{liveMap?.remove()}catch(e){}liveMap=window.L.map(el,{zoomControl:false});tiles(liveMap);const ll=r.pts.map(p=>[p.lat,p.lng]);livePoly=window.L.polyline(ll,{color:'#ff4a2e',weight:5}).addTo(liveMap);const last=ll[ll.length-1];liveDot=window.L.circleMarker(last||[0,0],{radius:8,color:'#fff',weight:3,fillColor:'#2272f5',fillOpacity:1}).addTo(liveMap);if(last)liveMap.setView(last,16);else liveMap.setView([0,0],2)}
async function keepAwake(){try{wakeLock=await navigator.wakeLock?.request('screen')}catch(e){}}
function startGPS(){if(!navigator.geolocation){S.gpsErr='GPS isn’t available in this browser.';return}if(watchId!=null)return;
  watchId=navigator.geolocation.watchPosition(onPos,e=>{S.gpsErr=e.code===1?'Location is blocked — Settings → Privacy & Security → Location Services → Safari Websites → While Using the App.':'Waiting for GPS signal…';recTick()},{enableHighAccuracy:true,maximumAge:0,timeout:30000});keepAwake()}
function stopGPS(){if(watchId!=null)navigator.geolocation.clearWatch(watchId);watchId=null;try{wakeLock?.release()}catch(e){}wakeLock=null}
function onPos(pos){const r=S.rec;if(!r)return;const c=pos.coords;S.gpsAcc=c.accuracy;S.gpsErr='';if(r.paused||c.accuracy>40){recTick();return}
  const p={t:pos.timestamp||Date.now(),lat:+c.latitude.toFixed(6),lng:+c.longitude.toFixed(6),ele:c.altitude!=null?r1(c.altitude):null},last=r.pts[r.pts.length-1];
  if(last&&!r.gap){const d=hav([last.lat,last.lng],[p.lat,p.lng]),dt=Math.max(.5,(p.t-last.t)/1000);if(d<3||d/dt>(r.type==='Ride'?30:12)){recTick();return}const before=r.dist;r.dist+=d;if(Math.floor(r.dist/1000)>Math.floor(before/1000))announce()}
  r.gap=false;r.pts.push(p);if(r.pts.length%5===0)recSave();if(livePoly&&liveMap){livePoly.addLatLng([p.lat,p.lng]);liveDot.setLatLng([p.lat,p.lng]);if(r.pts.length===1)liveMap.setView([p.lat,p.lng],16);else liveMap.panTo([p.lat,p.lng])}recTick()}
function announce(){const r=S.rec,km=Math.floor(r.dist/1000),secs=recEl(),pc=secs/(r.dist/1000);chime();try{navigator.vibrate?.([200,100,200])}catch(e){}if(LS.get('voice')===false)return;
  try{const u=new SpeechSynthesisUtterance(`${km} kilometre${km>1?'s':''}. Time ${Math.floor(secs/60)} minutes. ${isPace(r.type)?`Average pace ${Math.floor(pc/60)} minutes ${Math.round(pc%60)} seconds per kilometre`:`Average speed ${r1(r.dist/secs*3.6)} kilometres per hour`}.`);u.lang='en-AU';speechSynthesis.speak(u)}catch(e){}}
function curSpeed(){const r=S.rec;if(!r?.pts?.length)return 0;const P=r.pts,b=P[P.length-1];let i=P.length-1;while(i>0&&b.t-P[i-1].t<30000)i--;const a=P[i];if(a===b)return 0;let d=0;for(let j=i+1;j<P.length;j++)d+=hav([P[j-1].lat,P[j-1].lng],[P[j].lat,P[j].lng]);return d/((b.t-a.t)/1000)}
function recStatsHTML(){const r=S.rec,s=recEl(),pc=isPace(r.type),v=curSpeed(),st=recSteps(r),cad=cadence(r);return [[hms(s),'Time','--ink'],[r1((r.dist||0)/1000)+'<small>km</small>','Distance','--stp'],[st.n.toLocaleString(),st.est?'Steps (est.)':'Steps','--pro'],[pc?(r.dist>20?pace(s,r.dist):'–'):(s?r1(r.dist/s*3.6):'–'),pc?'Avg pace /km':'Avg km/h','--cal'],[pc?(v>.5?hms(1000/v):'–'):r1(v*3.6),pc?'Current /km':'Current km/h','--wat'],[cad?cad:'–','Steps / min','--slp']].map(([a,b,k])=>`<div style="--k:var(${k})"><b style="font-size:26px">${a}</b><span>${b}</span></div>`).join('')}
/* live steps from the phone's motion sensor (works while Forge is on screen) */
let motionOn=false;const stepSt={avg:9.81,above:false,last:0};
const NOSTEP=/ride|bike|row|swim/i;
function startMotion(){if(motionOn)return Promise.resolve(true);if(typeof DeviceMotionEvent==='undefined')return Promise.resolve(false);const on=()=>{window.addEventListener('devicemotion',onMotion);motionOn=true;return true};try{if(typeof DeviceMotionEvent.requestPermission==='function')return DeviceMotionEvent.requestPermission().then(r=>r==='granted'?on():false).catch(()=>false)}catch(e){return Promise.resolve(false)}return Promise.resolve(on())}
function stopMotion(){window.removeEventListener('devicemotion',onMotion);motionOn=false}
function onMotion(e){const r=S.rec;if(!r||r.paused||NOSTEP.test(r.type))return;const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;const m=Math.hypot(a.x,a.y,a.z),st=stepSt;st.avg=st.avg*.96+m*.04;const d=m-st.avg,now=performance.now(),run=/run|tread|hiit|skip/i.test(r.type);
  if(!st.above&&d>(run?2.4:1.2)&&now-st.last>(run?230:300)){st.above=true;st.last=now;r.steps=(r.steps||0)+1;r.motion=true;(r.stepT||(r.stepT=[])).push(Date.now());if(r.stepT.length>200)r.stepT.splice(0,r.stepT.length-200)}else if(st.above&&d<.2)st.above=false}
function recSteps(r){if(r.motion)return {n:r.steps||0,est:false};if(NOSTEP.test(r.type)||!r.dist)return {n:0,est:true};const stride=(S.profile.height/100)*(/run|tread/i.test(r.type)?.65:.415);return {n:Math.round(r.dist/stride),est:true}}
function cadence(r){const t=r.stepT||[];if(t.length<10)return 0;const now=Date.now(),recent=t.filter(x=>now-x<30000);return recent.length>=8?Math.round(recent.length*2):0}
function recTick(){const r=S.rec;if(!r)return;const st=$('#recStats');if(st)st.innerHTML=recStatsHTML();const g=$('#gpsNote');if(g)g.textContent=S.gpsErr||(S.gpsAcc?`GPS ±${r0(S.gpsAcc)} m${r.paused?' · paused':''}`:'Finding GPS…');const el=$('#recRing');if(el){const s=recEl();el.innerHTML=oneRing((s%3600)/3600,TYPEK[r.type]||'--stp',hms(s),r.paused?'paused':'recording')}}
function finishGPS(r){const secs=Math.round(recEl()),st=recSteps(r);stopGPS();stopMotion();
  if(r.pts.length>=2){const a=buildFromPoints(r.pts.map(p=>({...p})),{id:'g'+Date.now().toString(36),kind:'activity',src:'gps',type:r.type,name:defaultName(r.type)});if(a){a.elapsed=secs;a.dur=Math.min(a.dur||secs,secs);if(st.n){a.steps=st.n;a.stepsEst=st.est}a.kcal=estKcal(a);saveAct(a);S.rec=null;LS.del('rec');S.actOpen=a.id;S.moveSeg='activities';rMove();window.scrollTo(0,0);toast(`Saved — ${r1(a.dist/1000)} km in ${hms(a.dur)}.`);return}}
  S.recDone={type:r.type,secs,start:r.start,laps:r.laps,steps:r.motion?r.steps:0};S.rec=null;LS.del('rec');rMove();toast('Not enough GPS points for a map — add the distance by hand.')}
function pocketOn(){const o=document.createElement('div');o.id='pocket';o.innerHTML=`<div id="pocketStats"></div><p>Press and hold anywhere for 1 second to unlock</p>`;document.body.appendChild(o);keepAwake();let t=null;o.addEventListener('pointerdown',()=>{o.classList.add('hold');t=setTimeout(()=>{o.remove()},1000)});['pointerup','pointercancel','pointerleave'].forEach(ev=>o.addEventListener(ev,()=>{o.classList.remove('hold');clearTimeout(t)}));pocketTick()}
function pocketTick(){const el=$('#pocketStats'),r=S.rec;if(!el)return;if(!r){$('#pocket')?.remove();return}const st=recSteps(r);el.innerHTML=`<b>${hms(recEl())}</b><span>${r1((r.dist||0)/1000)} km</span><span>${st.n.toLocaleString()} steps</span>${isPace(r.type)&&r.dist>20?`<span>${pace(recEl(),r.dist)} /km</span>`:''}`}
document.addEventListener('visibilitychange',()=>{const r=S.rec;if(!r)return;if(document.visibilityState==='hidden'){S.hiddenAt=Date.now();return}const gone=S.hiddenAt?(Date.now()-S.hiddenAt)/1000:0;S.hiddenAt=0;if(gone>20&&!r.paused){if(!NOSTEP.test(r.type))startMotion();toast(`Forge was off-screen for ${Math.round(gone/60)||1} min — iPhone pauses GPS and step counting then. The timer kept going and the route gap is joined with a straight line.`)}});
function initActMap(a){if(!window.L||navigator.onLine===false||!(a?.route?.length>1))return;const el=$('#actMap');if(!el)return;try{actMap?.remove()}catch(e){}el.innerHTML='';actMap=window.L.map(el,{zoomControl:false});tiles(actMap);const line=window.L.polyline(a.route,{color:'#ff4a2e',weight:5}).addTo(actMap);window.L.circleMarker(a.route[0],{radius:7,color:'#fff',weight:2,fillColor:'#0aa896',fillOpacity:1}).addTo(actMap);window.L.circleMarker(a.route[a.route.length-1],{radius:7,color:'#fff',weight:2,fillColor:'#141416',fillOpacity:1}).addTo(actMap);actMap.fitBounds(line.getBounds(),{padding:[24,24]})}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return;if(S.rec?.gps&&!S.rec.paused)keepAwake();const aw=LS.get('awaitHealth');if(aw&&Date.now()-aw<600000){LS.del('awaitHealth');toast('Back from the Forge Sync shortcut.',{label:'Paste data',fn:()=>pasteHealth()})}});
/* activity building */
const hav=(a,b)=>{const R=6371e3,t=Math.PI/180,dl=(b[0]-a[0])*t,dn=(b[1]-a[1])*t,x=Math.sin(dl/2)**2+Math.cos(a[0]*t)*Math.cos(b[0]*t)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
function down(arr,n){if(arr.length<=n)return arr;const out=[],st=(arr.length-1)/(n-1);for(let i=0;i<n;i++)out.push(arr[Math.round(i*st)]);return out}
function buildFromPoints(pts,meta){
  pts=pts.filter(p=>p.t!=null).sort((a,b)=>a.t-b.t);if(pts.length<2)return null;let d=0;
  for(let i=0;i<pts.length;i++){if(pts[i].d==null){if(i&&pts[i].lat!=null&&pts[i-1].lat!=null)d+=hav([pts[i-1].lat,pts[i-1].lng],[pts[i].lat,pts[i].lng]);pts[i].d=d}else d=pts[i].d}
  const t0=pts[0].t;let moving=0,gain=0,lastE=null;
  for(let i=1;i<pts.length;i++){const dt=(pts[i].t-pts[i-1].t)/1000,dd=pts[i].d-pts[i-1].d;if(dt>0&&dt<30&&dd/dt>.4)moving+=dt;const e=pts[i].ele;if(e!=null){if(lastE==null)lastE=e;else if(e-lastE>2){gain+=e-lastE;lastE=e}else if(lastE-e>2)lastE=e}}
  const dist=pts[pts.length-1].d,elapsed=(pts[pts.length-1].t-t0)/1000;if(!moving)moving=elapsed;
  const splits=[];let next=1000,lastT=t0;for(const p of pts){while(p.d>=next){splits.push({km:next/1000,sec:Math.round((p.t-lastT)/1000)});lastT=p.t;next+=1000}}
  const rem=dist-(next-1000);if(rem>150)splits.push({km:r1(dist/1000),sec:Math.round((pts[pts.length-1].t-lastT)/1000/(rem/1000)),part:1});
  const hrs=pts.map(p=>p.hr).filter(Boolean),ds=down(pts,300);
  const spd=ds.map((p,i)=>{const a=ds[Math.max(0,i-2)],b=ds[Math.min(ds.length-1,i+2)],dt=(b.t-a.t)/1000;return dt>0?r1((b.d-a.d)/dt*10)/10:0});
  return {...meta,start:new Date(t0).toISOString(),dur:Math.round(moving),elapsed:Math.round(elapsed),dist:Math.round(dist),elev:Math.round(gain),hrAvg:hrs.length?r0(hrs.reduce((a,b)=>a+b,0)/hrs.length):meta.hrAvg||0,hrMax:hrs.length?Math.max(...hrs):meta.hrMax||0,
    route:down(pts.filter(p=>p.lat!=null),300).map(p=>[+p.lat.toFixed(5),+p.lng.toFixed(5)]),splits,series:{d:ds.map(p=>Math.round(p.d)),spd,hr:ds.map(p=>p.hr||null),ele:ds.map(p=>p.ele!=null?r1(p.ele):null)}};
}
function parseFile(text,name){
  const doc=new DOMParser().parseFromString(text,'application/xml');if(doc.querySelector('parsererror'))throw new Error('bad');
  const T_=(el,n)=>el.getElementsByTagNameNS('*',n)[0]?.textContent;let pts=[],type='Run',nm='';
  if(/\.tcx$/i.test(name)||doc.getElementsByTagNameNS('*','Trackpoint').length){
    const sport=doc.getElementsByTagNameNS('*','Activity')[0]?.getAttribute('Sport')||'';type=/bik/i.test(sport)?'Ride':/run/i.test(sport)?'Run':'Workout';
    for(const tp of doc.getElementsByTagNameNS('*','Trackpoint')){const lat=T_(tp,'LatitudeDegrees'),lng=T_(tp,'LongitudeDegrees'),hr=tp.getElementsByTagNameNS('*','HeartRateBpm')[0];pts.push({t:Date.parse(T_(tp,'Time')),lat:lat!=null?+lat:null,lng:lng!=null?+lng:null,ele:T_(tp,'AltitudeMeters')!=null?+T_(tp,'AltitudeMeters'):null,d:T_(tp,'DistanceMeters')!=null?+T_(tp,'DistanceMeters'):null,hr:hr?+T_(hr,'Value'):null})}
    if(pts.length&&pts.every(p=>p.lat==null)&&type==='Run')type='Treadmill';
  }else{
    nm=T_(doc,'name')||'';const tt=(T_(doc,'type')||'').toLowerCase();type=/bik|cycl|ride/.test(tt)?'Ride':/walk/.test(tt)?'Walk':/hik/.test(tt)?'Hike':'Run';
    for(const p of doc.getElementsByTagNameNS('*','trkpt')){const hr=p.getElementsByTagNameNS('*','hr')[0]?.textContent;pts.push({t:Date.parse(T_(p,'time')),lat:+p.getAttribute('lat'),lng:+p.getAttribute('lon'),ele:T_(p,'ele')!=null?+T_(p,'ele'):null,hr:hr?+hr:null})}
  }
  pts=pts.filter(p=>Number.isFinite(p.t));const a=buildFromPoints(pts,{id:'f'+Date.now().toString(36),kind:'activity',src:'file',type,name:nm||defaultName(type)});if(!a)throw new Error('empty');
  if(!/run|walk|hike/i.test(type)&&a.dist&&a.dur&&a.dist/a.dur*3.6>16&&type==='Run')a.type='Ride';return a;
}
async function actCoach(){const a=S.acts['a-'+S.actOpen];if(!a)return;S.actAiBusy=true;rMove();
  const sp=(a.splits||[]).map(s=>`${s.km}:${hms(s.sec)}`).join(', ');
  const prompt=`You are a running and fitness coach. Analyse this session for someone on a fat-loss plan (goal ${S.profile.goal} kg, now ${r1(S.profile.weight)} kg, age ${S.profile.age}, est. max HR ${hrMax()}). Type ${a.type}; distance ${r1(a.dist/1000)} km; moving time ${hms(a.dur)}; pace ${pace(a.dur,a.dist)} /km; elevation ${r0(a.elev)} m; avg HR ${a.hrAvg||'n/a'}; max HR ${a.hrMax||'n/a'}; splits ${sp||'n/a'}.
Reply in 3 short plain-text lines, no markdown: what went well, what the data says about effort or pacing, one specific target for next time.`;
  try{a.ai=await gemini(prompt);saveAct(a)}catch(e){toast(aiMsg(e?.code))}S.actAiBusy=false;if(S.tab==='move')rMove()}

/* ---------- YOU ---------- */
function smooth(P){let d=`M${P[0][0].toFixed(1)},${P[0][1].toFixed(1)}`;const n=P.length;for(let i=0;i<n;i++){const p0=P[(i-1+n)%n],p1=P[i],p2=P[(i+1)%n],p3=P[(i+2)%n];d+=`C${(p1[0]+(p2[0]-p0[0])/6).toFixed(1)},${(p1[1]+(p2[1]-p0[1])/6).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(1)},${(p2[1]-(p3[1]-p1[1])/6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`}return d+'Z'}
function body(bf,sex){const f=sex==='f',k=Math.max(0,Math.min(1,(bf-(f?.16:.08))/.24));const sw=f?42:54,cw=(f?36:41)+k*8,bw=(f?30:28)+k*30,ww=(f?26:27)+k*25,hw=(f?43:34)+k*12;
  const P=[[100-sw+8,76],[100-sw,90],[100-cw,122],[100-bw,160],[100-ww,186],[100-hw,218],[100-hw+2,250],[75-k*4,305],[78-k*3,338],[81,368],[79,384],[95,385],[93,366],[94,338],[93,305],[97,266],[100,258]];
  const R=P.slice(0,-1).reverse().map(([x,y])=>[200-x,y]);const A=[[100-sw+6,80],[100-sw-9,96],[100-sw-12-k*5,140],[100-sw-10-k*3,178],[100-sw-7,214],[100-sw-6,236],[100-sw+3,240],[100-sw+3,214],[100-sw+2,178],[100-sw+4,140],[100-sw+8,108]];
  const thr=f?.22:.15,o=Math.max(0,Math.min(1,(thr-bf)/.05));const abs=o>0?(f?'M100,140V200M84,176Q90,196 94,214M116,176Q110,196 106,214':'M100,126V206M86,142Q100,146 114,142M87,161Q100,164 113,161M88,180Q100,182 112,180M72,118Q86,130 100,123Q114,130 128,118M76,168Q82,194 91,214M124,168Q118,194 109,214'):'';
  return {t:smooth([...P,...R]),a1:smooth(A),a2:smooth(A.map(([x,y])=>[200-x,y])),abs,o}}
function weekState(w){const p=S.profile,t=T(),wt=Math.max(p.goal,p.weight-t.rate*w);return {wt,bf:bfAt(wt),dt:new Date(Date.now()+w*6048e5)}}
function cue(bf,sex){const b=bf*100-(sex==='f'?8:0);return b>27?'Softer midsection; change shows first in the face and waist':b>22?'Face and jawline sharpen, waist narrows, clothes fit looser':b>18?'Chest and shoulders look broader as the waist drops':b>15?'Upper-ab outline in good light, arms show more shape':b>12?'Abs visible, obliques and arm veins start to show':'Defined six-pack and clear muscle separation'}
function updateBody(w){const p=S.profile,s=weekState(w),b=body(s.bf,p.sex);$('#sT')?.setAttribute('d',b.t);$('#sA1')?.setAttribute('d',b.a1);$('#sA2')?.setAttribute('d',b.a2);const ab=$('#sAbs');if(ab){ab.setAttribute('d',b.abs||'M0,0');ab.style.opacity=b.o}
  const ro=$('#readout');if(ro)ro.innerHTML=`<div class="sm mut" style="font-weight:700">${w?`Week ${w} · ${esc(fmtD(s.dt))}`:'Today'}</div><div class="num" style="color:var(--cal)">${r1(s.wt)}<small>kg</small></div><div style="margin:8px 0">${oneBar(s.bf,p.sex)}</div><p class="sm">${w?esc(cue(s.bf,p.sex)):`Your starting point — ${r1(Math.max(0,p.weight-p.goal))} kg to go. Slide right to see where this plan takes you.`}</p>`}
function oneBar(bf,sex){const lo=sex==='f'?.14:.06,hi=sex==='f'?.42:.36,f=Math.max(0,Math.min(1,(bf-lo)/(hi-lo)));return `<div class="sm" style="font-weight:700">~${r0(bf*100)}% body fat</div><div style="height:10px;border-radius:5px;background:linear-gradient(90deg,var(--stp),var(--carb),var(--cal));position:relative;margin-top:4px"><span style="position:absolute;top:-4px;left:calc(${(f*100).toFixed(0)}% - 9px);width:18px;height:18px;border-radius:50%;background:var(--card);border:3px solid var(--ink)"></span></div>`}
function phases(){const p=S.profile,t=T(),wk=6048e5,start=parseKey(p.startDate),elapsed=Math.max(0,Math.floor((Date.now()-start)/wk)),total=Math.max(elapsed+1,elapsed+Math.ceil(t.weeks)),ph=[];
  const add=(name,from,to,k,kcal,focus)=>{if(to>=from)ph.push({name,from,to,k,kcal,focus})};
  if(total<=4){add('Cut',1,total,'--cal',t.kcal,'Hit calories and protein daily, train hard, walk a lot')}
  else{add('Kick-off',1,2,'--pro',t.kcal,'Log every meal, hit water and protein, learn portion sizes');const brk=total>12?Math.round(total/2):0;
    if(brk){add('Steady cut',3,brk-1,'--cal',t.kcal,'Keep the deficit, add weight to the bar, 8–10k steps');add('Diet break',brk,brk,'--stp',t.tdee,'Eat at maintenance for a week — refills energy and helps adherence (optional)');add('Steady cut',brk+1,total-2,'--cal',t.kcal,'Back to the deficit; progress photos every week')}
    else add('Steady cut',3,total-2,'--cal',t.kcal,'Keep the deficit, add weight to the bar, 8–10k steps');
    add('Final push',Math.max(3,total-1),total,'--hr',t.kcal,'Tighten sleep and steps, no new foods, stay consistent')}
  add('Maintain',total+1,total+3,'--wat',t.tdee,'Raise calories 100–150 a week to maintenance and keep training');return {ph,elapsed,total}}
function rYou(){
  const p=S.profile,t=T();let b='';
  if(S.youSeg==='future'){const maxW=Math.max(0,Math.ceil(t.weeks)),b0=body(bf0(),p.sex),ms=[];for(let w=4;w<maxW;w+=4)ms.push(w);if(maxW)ms.push(maxW);
    b=`<div class="card"><div class="figure"><svg id="body" viewBox="0 0 200 400" role="img" aria-label="Body outline: dashed is where you started, coloured is the projection for the chosen week"><defs><linearGradient id="bodyg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--cal)"/><stop offset="1" stop-color="var(--pro)"/></linearGradient></defs><g class="ghost"><path d="${b0.t}"/><path d="${b0.a1}"/><path d="${b0.a2}"/><circle cx="100" cy="40" r="21"/></g><g class="solid"><rect x="91" y="56" width="18" height="24" rx="6"/><circle cx="100" cy="40" r="21"/><path id="sT"/><path id="sA1" class="arm"/><path id="sA2" class="arm"/><path id="sAbs"/></g></svg><div class="readout" id="readout"></div></div>
      ${maxW?`<label class="f">Slide through your cut — week 0 to ${maxW}<input type="range" id="weekSlider" min="0" max="${maxW}" value="${maxW}"></label>`:'<p>You are at your goal weight.</p>'}
      <p class="xs mut">Dashed outline: you at the start. Assumes you hit calories, protein and training, so ~80% of weight lost is fat.</p></div>
    ${ms.length?`<h2>Milestones</h2><div class="card"><ul class="tl">${ms.map((w,i)=>{const s=weekState(w),k=['--pro','--carb','--stp','--wat','--slp','--cal'][i%6];return `<li style="--k:var(${k});grid-template-columns:62px minmax(0,1fr)"><span class="pill">Wk ${w}</span><span><span class="lb">${r1(s.wt)} kg · ~${r0(s.bf*100)}% · ${esc(fmtS(s.dt))}</span><br><span class="dt">${esc(cue(s.bf,p.sex))}</span></span></li>`}).join('')}</ul></div>`:''}
    <div class="card" style="background:linear-gradient(135deg,color-mix(in srgb,var(--cal) 16%,var(--card)),var(--card))"><h3>See it described for your body</h3><p class="sm mut">Add a current photo (optional) and Claude describes how you'll look halfway and at goal.</p>
      <label class="btn soft wide"><input type="file" id="futurePhoto" accept="image/*" hidden>${S.futureFile?'Photo added — change':'Add a current photo'}</label>
      <button class="btn c wide" type="button" data-act="future" style="margin-top:10px" ${S.future?.busy?'disabled':''}>${S.future?.busy?'<span class="spin"></span> Looking':'Describe future me'}</button><div class="ai" id="futureText">${S.future?.text?esc(S.future.text):''}</div></div>`}
  if(S.youSeg==='plan'){const {ph,elapsed,total}=phases(),all=total+3,pd=planDay(S.planDow),wake=toMin(p.wake),sl=toMin(p.sleep),sleep=sl>wake?sl:1439,iv=num(p.remind?.every,60),n=Math.max(1,Math.floor((sleep-60-wake)/iv)),per=Math.ceil(t.water/n/50)*50;
    b=`<div class="card"><div class="between"><h3>Weight-loss roadmap</h3><span class="sm mut">week ${elapsed+1} of ${total}</span></div>
      <div class="road">${ph.map(x=>`<i style="--k:var(${x.k});flex:${x.to-x.from+1}" title="${esc(x.name)}"></i>`).join('')}</div>
      <div class="roadmark"><span style="left:${((elapsed+.5)/all*100).toFixed(1)}%">▲ you</span></div>
      <div class="between xs mut"><span>${r1(p.startWeight)} kg · ${esc(fmtS(parseKey(p.startDate)))}</span><span>${p.goal} kg · ${esc(fmtS(t.proj))}</span></div>
      ${ph.map(x=>`<div class="phase" style="--k:var(${x.k})"><i></i><div><div class="between"><b>${esc(x.name)}</b><span class="xs mut">wk ${x.from}${x.to>x.from?'–'+x.to:''}</span></div><p class="sm mut" style="margin:0">${esc(x.focus)} · <b style="color:var(${x.k})">${x.kcal} kcal</b></p></div></div>`).join('')}
      <p class="xs mut" style="margin-top:10px">Maintenance ≈ ${t.tdee} kcal → ${t.tdee-t.kcal} kcal daily deficit ≈ ${r1(t.rate)} kg/week.${t.capped?` Your date needs ${r1(t.wanted)} kg/week, so the pace is capped at 1% of body weight a week to protect muscle.`:''}</p></div>
    <h2>Daily targets</h2><div class="tgrid">${[[t.kcal,'kcal','--cal'],[t.protein+'g','protein','--pro'],[t.carbs+'g','carbs','--carb'],[t.fat+'g','fat','--fat'],[L(t.water),'water','--wat'],[(t.steps/1000)+'k','steps','--stp'],[t.sleep+'h','sleep','--slp'],[p.trainDays.length+'×','training / wk','--hr']].map(([v,l,k])=>`<div style="--k:var(${k})"><b>${v}</b><span>${l}</span></div>`).join('')}</div>
    <h2>Your week</h2><div class="chips">${[1,2,3,4,5,6,0].map(i=>`<button class="chip${i===S.planDow?' on':''}" style="--k:var(${planDay(i)?.workout?'--cal':'--stp'})" type="button" data-act="pday" data-v="${i}"><i></i>${DOW[i]}</button>`).join('')}</div>
    <div class="card"><h3>${DOWL[S.planDow]}${pd?' · '+esc(pd.title):''}</h3><ul class="tl">${(pd?.items||[]).map(it=>`<li style="--k:var(${ITK[it.type]||'--mut'});grid-template-columns:62px minmax(0,1fr)"><span class="pill">${t12(it.t)}</span><span><span class="lb">${esc(it.label)}</span>${it.detail?`<br><span class="dt">${esc(it.detail)}</span>`:''}${it.type==='workout'&&pd.workout?`<div class="exs" style="margin-top:6px">${pd.workout.ex.map(e=>`<div class="exc" style="flex-basis:120px">${picto(picKey(e.n),isCardio(e.n)?'--stp':'--pro')}<b>${esc(e.n)}</b><span>${esc(e.s)}×${esc(e.r)}</span></div>`).join('')}</div>`:''}</span></li>`).join('')}</ul>
      <p class="sm" style="margin-top:8px"><b style="color:var(--wat)">Water:</b> ~${per} ml every ${iv} min from ${t12(p.wake)}.</p></div>
    <div class="card"><h3>Personalise with Claude</h3><p class="sm mut">Shifts, foods you love, injuries, equipment — Claude rebuilds all seven days.</p>
      <textarea id="planNote" placeholder="e.g. I work late Tuesdays, love dal bhat and momo, gym at 6 pm">${esc(S.planNote)}</textarea>
      <div class="row" style="margin-top:10px"><button class="btn c" type="button" data-act="aiPlan" ${S.planBusy?'disabled':''} style="flex:2">${S.planBusy?'<span class="spin"></span> Building your week':'Rebuild my week'}</button><button class="btn ghost" type="button" data-act="resetPlan" style="flex:1">Starter plan</button></div></div>`}
  if(S.youSeg==='progress'){const w0=S.photos[0],wl=S.photos[S.photos.length-1],lost=r1(p.startWeight-p.weight);
    b=`<div class="card"><div class="tgrid" style="grid-template-columns:repeat(3,minmax(0,1fr))">${[[r1(p.weight)+'kg','now','--ink'],[(lost>0?'−':'')+Math.abs(lost)+'kg','since start','--stp'],[r1(Math.max(0,p.weight-p.goal))+'kg','to go','--cal']].map(([v,l,k])=>`<div style="--k:var(${k})"><b>${v}</b><span>${l}</span></div>`).join('')}</div>
      <form id="wform" class="row" style="margin-top:12px"><input id="wIn" name="w" inputmode="decimal" placeholder="Today's weight, kg" style="flex:1" value="${day().weight??''}" aria-label="Today's weight in kg"><button class="btn c">Log</button></form>
      <div class="fig"><svg id="wchart" role="img" aria-label="Weight trend with projection to goal"></svg></div></div>
    <h2>Progress photos</h2><p class="sm mut">One a week, same light, same pose. Stored privately in your account.</p>
    <label class="btn wide"><input type="file" id="progPhoto" accept="image/*" capture="user" hidden>Add today's photo</label>
    ${S.photos.length>1?`<div class="cmp" style="margin-top:12px">${[w0,wl].map(ph=>`<figure style="margin:0"><img src="${safeImg(ph.img)}" alt="Progress photo ${esc(ph.date)}"><figcaption class="sm mut">${esc(fmtD(parseKey(ph.date)))}${S.days['d-'+ph.date]?.weight?` · ${r1(S.days['d-'+ph.date].weight)} kg`:''}</figcaption></figure>`).join('')}</div>`:''}
    <div class="photos">${S.photos.slice().reverse().map(ph=>`<figure><img src="${safeImg(ph.img)}" alt="Progress photo ${esc(ph.date)}"><figcaption>${esc(fmtS(parseKey(ph.date)))}</figcaption><button class="x" type="button" data-act="delPhoto" data-k="p-${esc(ph.date)}" aria-label="Delete photo">×</button></figure>`).join('')}</div>`}
  if(S.youSeg==='settings'){const rm=p.remind||{},alerts=LS.get('alertsOn'),th=themePref(),bl=LS.get('backupLast');
    b=`<h2>Appearance</h2><div class="themes">${[['system','System','linear-gradient(90deg,#f3f2ee 50%,#0b0b0e 50%)'],['light','Light','#f3f2ee'],['dark','Dark','#0b0b0e']].map(([v,l,bg])=>`<button type="button" class="${th===v?'on':''}" data-act="theme" data-v="${v}" aria-pressed="${th===v}"><span class="sw2" style="background:${bg}"><svg viewBox="-20 -20 40 40" width="40" height="40"><circle r="15" fill="none" stroke="#ff5a3c" stroke-width="5" stroke-dasharray="70 100" transform="rotate(-90)"/><circle r="8" fill="none" stroke="#4b8dff" stroke-width="5" stroke-dasharray="35 100" transform="rotate(-90)"/></svg></span>${l}</button>`).join('')}</div>
    ${standalone()?'':`<h2>Install on your iPhone</h2><div class="card" style="background:color-mix(in srgb,var(--stp) 14%,var(--card))"><p class="sm">In Safari tap <b>Share</b> → <b>Add to Home Screen</b>. Forge then opens full-screen like a normal app, works offline, and iPhone keeps its data safe.</p></div>`}
    <h2>Reminders</h2><div class="card">
      <div class="set"><span>Water</span><span class="row"><select data-rem="every" aria-label="Water reminder interval">${[45,60,90,120].map(v=>`<option value="${v}"${num(rm.every,60)===v?' selected':''}>every ${v} min</option>`).join('')}</select><input type="checkbox" class="sw" data-rem="water" ${rm.water!==false?'checked':''} aria-label="Water reminders"></span></div>
      <div class="set"><span>Protein checks</span><input type="checkbox" class="sw" data-rem="protein" ${rm.protein!==false?'checked':''} aria-label="Protein checks"></div>
      <div class="set"><span>Meals, workout and sleep times</span><input type="checkbox" class="sw" data-rem="plan" ${rm.plan!==false?'checked':''} aria-label="Routine reminders"></div>
      <div class="set" style="border:0"><span>Evening steps check</span><input type="checkbox" class="sw" data-rem="steps" ${rm.steps!==false?'checked':''} aria-label="Steps check"></div>
      <button class="btn c wide" type="button" data-act="ics" style="margin-top:8px">Add reminders to iPhone Calendar</button>
      <button class="btn soft wide" type="button" data-act="alerts" style="margin-top:8px">${alerts?'Test alert sound':'Turn on in-app alert sound'}</button>
      <p class="xs mut" style="margin-top:8px">Calendar reminders pop up even when Forge is closed. In-app nudges and sounds work while it's open.</p></div>
    <h2>AI features</h2><div class="card"><p class="sm">Food photos, the coach, the plan builder and session analysis use Google Gemini with your own free key. It's stored only on this phone.</p>
      <form id="keyForm" class="row"><input name="k" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${aiKey()?'Key saved — paste to replace':'Paste your Gemini API key'}" style="flex:1" aria-label="Gemini API key"><button class="btn c">Save</button></form>
      <div class="row" style="margin-top:8px"><a class="btn soft" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Get a free key</a>${aiKey()?'<button class="btn soft" type="button" data-act="testKey">Test</button><button class="btn ghost" type="button" data-act="clearKey">Remove</button>':''}</div>
      <p class="xs mut" style="margin-top:8px">${aiKey()?`Key saved${LS.get('gmodel')?' · '+esc(LS.get('gmodel')):''}.`:'No key yet — everything except AI works without one.'} On Google's free tier, what you send may be used to improve Google's products, so keep private details out of notes.</p></div>
    <h2>Your data</h2><div class="card"><p class="sm">Stored on this phone only — no account, no subscription. Removing Forge from your Home Screen deletes its data, so back up every week or two.</p>
      <div class="row"><button class="btn c" type="button" data-act="backup" style="flex:1">Back up now</button><label class="btn soft" style="flex:1"><input type="file" id="restoreIn" accept=".json,application/json" hidden>Restore</label></div>
      <p class="xs mut" style="margin-top:8px">${bl?'Last backup '+esc(new Date(bl).toLocaleDateString('en-AU',{day:'numeric',month:'short'})):'No backup yet.'}</p>
      <button class="btn ghost wide" type="button" data-act="importClaude" style="margin-top:6px">Import from the Claude version of Forge</button></div>
    <h2>Profile</h2><div class="card"><p><b>${esc(p.name)}</b> · ${p.age} y · ${p.height} cm · ${r1(p.weight)} → ${r1(p.goal)} kg by ${esc(fmtD(parseKey(p.targetDate)))}</p><p class="sm mut">Wake ${t12(p.wake)} · Train ${t12(p.gym)} · Sleep ${t12(p.sleep)} · ${p.trainDays.map(i=>DOW[i]).join(' ')}</p>
      <button class="btn" type="button" data-act="editProfile">Edit profile</button></div>`}
  $('#v-you').innerHTML=`${head('You',`${r1(p.weight)} kg → ${r1(p.goal)} kg`)}${seg('youSeg',S.youSeg,[['future','Future me'],['plan','Plan'],['progress','Progress'],['settings','Settings']])}${b}`;
  if(S.youSeg==='future')updateBody(Math.max(0,Math.ceil(t.weeks)));if(S.youSeg==='progress')drawWeight();
}
const safeImg=s=>/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(String(s||''))?s:'';
const roW=new ResizeObserver(()=>drawWeight());let roWEl=null;
function drawWeight(){const s=$('#wchart');if(!s)return;if(roWEl!==s){roW.disconnect();roW.observe(s);roWEl=s}const W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;const p=S.profile,t=T();
  const pts=[{x:parseKey(p.startDate).getTime(),y:p.startWeight}];for(const k of dayKeys()){const d=S.days[k];if(num(d.weight)>0)pts.push({x:parseKey(d.date).getTime(),y:num(d.weight)})}pts.sort((a,b)=>a.x-b.x);
  const last=pts[pts.length-1],proj={x:t.proj.getTime(),y:p.goal},x0=pts[0].x,x1=Math.max(proj.x,last.x+864e5),ys=[...pts.map(q=>q.y),p.goal],y0=Math.min(...ys)-1,y1=Math.max(...ys)+1;
  const ml=W<520?30:38,mr=12,mt=12,mb=24,X=v=>ml+(v-x0)/(x1-x0||1)*(W-ml-mr),Y=v=>mt+(y1-v)/(y1-y0||1)*(H-mt-mb);const ticks=[];const step=Math.max(1,Math.round((y1-y0)/4));for(let v=Math.ceil(y0);v<=y1;v+=step)ticks.push(v);
  s.innerHTML=`<defs><linearGradient id="wg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--cal)" stop-opacity=".3"/><stop offset="1" stop-color="var(--cal)" stop-opacity="0"/></linearGradient></defs>${ticks.map(v=>`<line x1="${ml}" x2="${W-mr}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${ml-6}" y="${Y(v)+4}" text-anchor="end" font-size="12" fill="var(--mut)">${v}</text>`).join('')}
  <polygon points="${X(pts[0].x)},${H-mb} ${pts.map(q=>`${X(q.x)},${Y(q.y)}`).join(' ')} ${X(last.x)},${H-mb}" fill="url(#wg)"/>
  <line x1="${X(last.x)}" y1="${Y(last.y)}" x2="${X(proj.x)}" y2="${Y(proj.y)}" stroke="var(--stp)" stroke-width="2.5" stroke-dasharray="5 5"/>
  <polyline points="${pts.map(q=>`${X(q.x)},${Y(q.y)}`).join(' ')}" fill="none" stroke="var(--cal)" stroke-width="3" stroke-linejoin="round"/>${pts.map(q=>`<circle cx="${X(q.x)}" cy="${Y(q.y)}" r="4" fill="var(--cal)" stroke="var(--card)" stroke-width="2"/>`).join('')}
  <circle cx="${X(proj.x)}" cy="${Y(proj.y)}" r="6" fill="var(--stp)"/><text x="${Math.min(X(proj.x),W-mr)}" y="${H-6}" text-anchor="end" font-size="12" font-weight="700" fill="var(--stp)">${p.goal} kg · ${esc(t.proj.toLocaleDateString('en-AU',{month:'short',year:'2-digit'}))}</text><text x="${ml}" y="${H-6}" font-size="12" fill="var(--mut)">${esc(fmtS(parseKey(p.startDate)))}</text>`}
function shrink(file,max=560){return new Promise((res,rej)=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const k=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.72))};img.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('img'))};img.src=u})}
async function addProgress(file){try{const img=await shrink(file);const date=dkey(),doc={kind:'photo',date,img};S.photos=S.photos.filter(x=>x.date!==date).concat(doc).sort((a,b)=>a.date<b.date?-1:1);save('p-'+date,doc);toast('Progress photo saved.');rYou()}catch(e){toast('That photo could not be read. Try a JPG or PNG.')}}
async function future(){const p=S.profile,t=T(),half=(p.weight+p.goal)/2;S.future={busy:true,text:''};rYou();
  const prompt=`I'm on a fat-loss plan and want a realistic picture of where it leads. Stats: ${p.sex==='f'?'female':'male'}, ${p.age} years, ${p.height} cm, now ${r1(p.weight)} kg (about ${r0(bfAt(p.weight)*100)}% body fat, estimated), goal ${p.goal} kg (about ${r0(bfAt(p.goal)*100)}%) around ${fmtD(t.proj)}. Training: resistance training plus cardio ${p.trainDays.length} days a week, ${t.protein} g protein a day.${S.futureFile?' The attached photo is my current physique.':''}
Describe how my body will likely look at the halfway point (${r1(half)} kg) and at the goal. Plain text only: a line "Halfway" then 3 lines starting with "- ", a line "At goal" then 4 lines starting with "- ", then one line on what decides how good the result looks. Be specific about face, chest, shoulders, arms, waist, abs and back. Honest and encouraging, no exaggeration, no medical claims.`;
  try{S.future.text=await gemini(prompt,{images:S.futureFile?[S.futureFile]:[]})}catch(e){S.future.text=aiMsg(e?.code)}S.future.busy=false;if(S.tab==='you')rYou()}
async function coach(){const p=S.profile,t=T(),d=day(),s=tot(d),pd=planDay(),ta=actList().filter(a=>actDay(a)===dkey());if(!aiKey()){S.coach={busy:false,text:ruleCoach()};rToday();return}S.coach={busy:true,text:''};rToday();
  const prompt=`You are a direct, warm fat-loss coach. It is ${fromMin(nowMin())}; they sleep at ${p.sleep}. Today: ${r0(s.kcal)}/${t.kcal} kcal, protein ${r0(s.p)}/${t.protein} g, carbs ${r0(s.c)}/${t.carbs} g, fat ${r0(s.f)}/${t.fat} g, water ${d.water}/${t.water} ml, steps ${num(d.steps)}/${t.steps}, last night's sleep ${d.sleep?r1(d.sleep.h)+' h':'not logged'}. Workouts: ${[...d.workouts.map(w=>`${w.title} ${w.mins} min`),...ta.map(a=>`${a.type} ${r1(a.dist/1000)} km`)].join('; ')||'none'}${pd?.workout?` (planned: ${pd.workout.title})`:' (rest day)'}. Foods: ${d.foods.map(f=>f.name).join(', ')||'none yet'}. Goal ${r1(p.weight)} → ${p.goal} kg.
Reply in exactly 3 short lines of plain text, no markdown or numbering: what's going well; the biggest gap right now; one specific next action with numbers.`;
  try{S.coach.text=await gemini(prompt)}catch(e){S.coach.text=ruleCoach()+(e?.code==='offline'?'':'\n('+aiMsg(e?.code)+')')}S.coach.busy=false;if(S.tab==='today')rToday()}
function normPlan(r){const ds=Array.isArray(r?.days)?r.days:null;if(!ds||ds.length<7)return null;const out=[],stamp=Date.now().toString(36);
  for(let i=0;i<7;i++){const d=ds.find(x=>+x?.dow===i)||ds[i];if(!d)return null;const items=(Array.isArray(d.items)?d.items:[]).filter(x=>/^\d{1,2}:\d{2}$/.test(String(x?.t||''))).slice(0,16).map((x,j)=>({id:`${stamp}-${i}-${j}`,t:fromMin(toMin(x.t)),type:['wake','meal','workout','habit','sleep'].includes(x.type)?x.type:'habit',label:String(x.label||'').slice(0,70),detail:String(x.detail||'').slice(0,180)})).sort((a,b)=>toMin(a.t)-toMin(b.t));
    const w=d.workout&&Array.isArray(d.workout.ex)&&d.workout.ex.length?{title:String(d.workout.title||'Workout').slice(0,60),mins:r0(d.workout.mins)||60,ex:d.workout.ex.slice(0,12).map(e=>({n:String(e?.n||'').slice(0,60),s:String(e?.s??'').slice(0,8),r:String(e?.r??'').slice(0,18)}))}:null;if(!items.length)return null;out.push({dow:i,title:String(d.title||'').slice(0,50),workout:w,items})}return out}
async function aiPlan(){const p=S.profile,t=T(),note=($('#planNote')?.value||'').trim();S.planNote=note;S.planBusy=true;rYou();
  const prompt=`Build a 7-day fat-loss routine for one person. Reply with only JSON.
Person: ${p.sex==='f'?'female':'male'}, ${p.age} years, ${p.height} cm, ${p.weight} kg, goal ${p.goal} kg by ${p.targetDate}. Wakes ${p.wake}, sleeps ${p.sleep}, usually trains at ${p.gym}. Training days: ${p.trainDays.map(i=>DOWL[i]).join(', ')||'none'}. Step goal ${t.steps}.
Daily targets: ${t.kcal} kcal, ${t.protein} g protein, ${t.carbs} g carbs, ${t.fat} g fat, ${t.water} ml water.
Their notes: ${note||'none'}
Rules: resistance training on training days with a short cardio finisher; use common exercise names such as ${EX.slice(0,40).map(e=>e.n).join(', ')}. Rest days get walking and mobility. 3–5 meals a day with protein spread evenly (30 g or more each) and concrete meal ideas that suit their notes. Include wake, meals, workout, one or two habits and sleep. Times in 24-hour HH:MM within waking hours.
Shape: {"days":[{"dow":0,"title":"short theme","workout":{"title":"","mins":60,"ex":[{"n":"exercise","s":"4","r":"8-10"}]},"items":[{"t":"06:30","type":"wake|meal|workout|habit|sleep","label":"short","detail":"one line"}]}]} — dow 0 is Sunday through 6 Saturday, all 7 days, workout null on rest days.`;
  try{const r=await gemini(prompt,{json:true});const days=normPlan(r);if(!days)throw{code:'invalid_json'};S.plan={source:'ai',created:dkey(),days};save('plan',S.plan);toast('Your new week is ready.')}catch(e){toast(aiMsg(e?.code))}S.planBusy=false;if(S.tab==='you')rYou()}

/* ---------- profile sheet ---------- */
function openProfile(){const p=S.profile||{name:'',sex:'m',activity:'mid',wake:'06:00',sleep:'22:30',gym:'17:30',trainDays:[1,2,3,4,5],targetDate:dkey(new Date(Date.now()+112*864e5))},first=!S.profile;S.sheet='profile';
  $('#sheetIn').innerHTML=`<h1>${first?'Set up Forge':'Your profile'}</h1><p class="mut">${first?'Two minutes now and every target, routine and reminder is built for you.':'Targets and reminders update as soon as you save.'}</p>
  <form id="pform" class="g2" style="margin-top:14px" novalidate>
    <label class="f">Name<input name="name" value="${esc(p.name||'')}" autocomplete="given-name"></label>
    <label class="f">Sex (for calorie maths)<select name="sex"><option value="m"${p.sex!=='f'?' selected':''}>Male</option><option value="f"${p.sex==='f'?' selected':''}>Female</option></select></label>
    <label class="f">Age<input name="age" inputmode="numeric" value="${p.age??''}" required></label><label class="f">Height, cm<input name="height" inputmode="decimal" value="${p.height??''}" required></label>
    <label class="f">Current weight, kg<input name="weight" inputmode="decimal" value="${p.weight??''}" required></label><label class="f">Goal weight, kg<input name="goal" inputmode="decimal" value="${p.goal??''}" required></label>
    <label class="f">Reach it by<input type="date" name="targetDate" value="${esc(p.targetDate||'')}" required></label><label class="f">Body fat % (if known)<input name="bf" inputmode="decimal" value="${p.bf??''}" placeholder="Leave blank to estimate"></label>
    <label class="f" style="grid-column:1/-1">Day-to-day activity outside workouts<select name="activity">${[['low','Mostly sitting'],['mid','On my feet some of the day'],['high','On my feet most of the day'],['athlete','Physical job + hard training']].map(([v,l])=>`<option value="${v}"${p.activity===v?' selected':''}>${l}</option>`).join('')}</select></label>
    <label class="f">Wake up<input type="time" name="wake" value="${esc(p.wake)}" required></label><label class="f">Lights out<input type="time" name="sleep" value="${esc(p.sleep)}" required></label>
    <label class="f">Usual workout time<input type="time" name="gym" value="${esc(p.gym)}" required></label>
    <div class="f" style="grid-column:1/-1">Training days<div class="days" style="margin-top:4px">${[1,2,3,4,5,6,0].map(i=>`<label><input type="checkbox" name="td" value="${i}"${p.trainDays.includes(i)?' checked':''}><span>${DOW[i]}</span></label>`).join('')}</div></div>
    <p class="err" id="perr" style="grid-column:1/-1"></p>
    <div class="row" style="grid-column:1/-1">${first?'':'<button class="btn ghost" type="button" data-act="closeSheet" style="flex:1">Cancel</button>'}<button class="btn c" style="flex:2">${first?'Build my plan':'Save'}</button></div></form>`;
  $('#sheet').hidden=false;$('#splash').hidden=true}
function submitProfile(f){const g=n=>f.elements[n].value.trim(),err=$('#perr');
  const np={...(S.profile||{}),name:g('name')||'You',sex:g('sex'),age:num(g('age')),height:num(g('height')),weight:num(g('weight')),goal:num(g('goal')),targetDate:g('targetDate'),bf:g('bf')?num(g('bf')):'',activity:g('activity'),wake:g('wake')||'06:00',sleep:g('sleep')||'22:30',gym:g('gym')||'17:30',trainDays:$$('[name=td]:checked',f).map(x=>+x.value)};
  const minW=np.height*np.height/1e4*18.5;const bad=np.age<14||np.age>90?'Enter an age between 14 and 90.':np.height<120||np.height>230?'Enter your height in centimetres.':np.weight<35||np.weight>300?'Enter your weight in kilograms.':np.goal<35||np.goal<minW?`A goal under ${r1(minW)} kg would be underweight for your height — pick a higher goal.`:!np.targetDate||parseKey(np.targetDate)<=new Date()?'Pick a target date in the future.':'';
  if(bad){err.textContent=bad;return}const first=!S.profile;if(first){np.startWeight=np.weight;np.startDate=dkey();np.remind={water:true,every:60,protein:true,plan:true,steps:true};np.stepGoal=10000;np.sleepGoal=8;np.theme=LS.get('theme')||'system'}
  const old=S.profile,sched=!old||['wake','sleep','gym'].some(k=>old[k]!==np[k])||String(old.trainDays)!==String(np.trainDays);if(!old||old.weight!==np.weight){day().weight=np.weight;saveDay()}
  S.profile=np;save('profile',np);if(!S.plan||(sched&&S.plan.source!=='claude')){S.plan=defaultPlan(np);save('plan',S.plan)}else if(sched)toast('Schedule changed — tap "Rebuild my week" under You → Plan.');
  $('#sheet').hidden=true;S.sheet=null;if(first){S.tab='today';toast('Your plan is ready. Turn on alerts in You → Settings.')}render()}

/* ---------- events ---------- */
const ACT={
  seg:b=>{S[b.dataset.s]=b.dataset.v;S.actOpen=null;render()},
  goTab:b=>go(b.dataset.v),
  goMove:b=>{S.moveSeg=b.dataset.v;S.actOpen=null;go('move')},
  goYou:b=>{S.youSeg=b.dataset.v;go('you')},
  toggleTheme:()=>setTheme(isDark()?'light':'dark'),
  theme:b=>setTheme(b.dataset.v),
  snapNow:()=>{go('food');$('#snapIn')?.click()},
  dismiss:()=>{S.nudge=null;rToday()},
  hideInstall:()=>{LS.set('installHide',true);rToday()},
  water:b=>{const d=day(),t=T(),before=d.water;d.water=Math.max(0,d.water+num(b.dataset.ml));saveDay();if(before<t.water&&d.water>=t.water)toast('Water goal hit for today.');else toast(`Water: ${L(d.water)} of ${L(t.water)}`,{label:'Undo',fn:()=>{d.water=before;saveDay();if(S.tab==='today')rToday()}});rToday()},
  tick:b=>{const d=day(),id=b.dataset.id,i=d.done.indexOf(id);if(i<0)d.done.push(id);else d.done.splice(i,1);saveDay();rToday()},
  health:b=>openHealth(b.dataset.v),
  closeSheet:()=>{stopScanner();$('#sheet').hidden=true;S.sheet=null;render()},
  healthMenu:()=>openHealth('import'),runShortcut:()=>runShortcut(),pasteHealth:()=>pasteHealth(),ics:()=>exportICS(),
  shareICS:async()=>{try{await navigator.share({files:[S.icsFile],title:'Forge reminders'})}catch(e){}},
  backup:()=>exportBackup(),
  importClaude:()=>openSheetHTML(`<div class="between"><h1>Import data</h1>${closeX}</div><p class="sm">In the Claude version of Forge, go to You → Settings → <b>Copy my data</b>, then paste it here.</p><form id="claudeForm"><textarea name="t" style="min-height:140px" placeholder="Paste here"></textarea><button class="btn c wide" style="margin-top:10px">Import</button></form>`),
  testKey:async b=>{b.disabled=true;try{await gemini('Reply with only the word OK.');toast('Your Gemini key works.');rYou()}catch(e){toast(aiMsg(e?.code))}b.disabled=false},
  clearKey:()=>{LS.del('gkey');LS.del('gmodel');toast('Key removed.');rYou()},
  scan:()=>openScanner(),
  offPick:b=>{const it=S.off?.list?.[+b.dataset.i];if(it)openProduct(it)},
  addSteps:b=>{const d=day();d.steps=num(d.steps)+num(b.dataset.v);saveDay();rHealth()},
  stepGoal:b=>{S.profile.stepGoal=num(b.dataset.v);save('profile',S.profile);rHealth()},
  sleepGoal:b=>{S.profile.sleepGoal=num(b.dataset.v);save('profile',S.profile);rHealth()},
  sleepQ:b=>{const f=$('#sleepForm');f.elements.q.value=b.dataset.v;$$('.qual button').forEach(x=>x.classList.toggle('on',x===b))},
  coach:()=>coach(),analyse:()=>analyse(),
  aiDel:b=>{S.ai.items.splice(+b.dataset.i,1);if(!S.ai.items.length)S.ai=null;rFood()},
  aiAdd:()=>{const a=S.ai;addFoods(a.items.map(i=>({...i,kcal:i.kcal*i.mult,protein:i.protein*i.mult,carbs:i.carbs*i.mult,fat:i.fat*i.mult,portion:(i.mult!==1?i.mult+' × ':'')+i.portion})),$('#aiSlot')?.value||a.slot);S.ai=null;S.snap=null;if(S.snapUrl)URL.revokeObjectURL(S.snapUrl);S.snapUrl='';S.foodNote='';toast('Added to today.');rFood()},
  readd:b=>{const f=recent()[+b.dataset.i];if(f){addFoods([f],slotNow());toast(`Added ${f.name}.`);rFood()}},
  delFood:b=>{const d=day(),i=+b.dataset.i,[f]=d.foods.splice(i,1);saveDay();rFood();toast(`Deleted ${f.name}.`,{label:'Undo',fn:()=>{d.foods.splice(i,0,f);saveDay();if(S.tab==='food')rFood()}})},
  logType:b=>{S.log.type=b.dataset.v;rTrain()},
  addRow:()=>{S.log.rows.push({n:'',s:'3',r:'10',kg:''});rTrain();const ins=$$('#logger .exrow input[aria-label=Exercise]');ins[ins.length-1]?.focus()},
  rmRow:b=>{S.log.rows.splice(+b.dataset.i,1);if(!S.log.rows.length)S.log.rows.push({n:'',s:'3',r:'10',kg:''});rTrain()},
  startPlan:()=>{const w=planDay()?.workout;if(!w)return;S.log={...newLog(),title:w.title,mins:String(w.mins),rows:w.ex.map(e=>({n:e.n,s:e.s,r:e.r,kg:''}))};rTrain();$('#logger')?.scrollIntoView({behavior:'smooth'})},
  addEx:b=>{const e=EX.find(x=>x.n===b.dataset.v);if(!e)return;const [s,r]=e.sr.split('×').map(x=>x.trim());S.log.type='strength';const rows=S.log.rows.filter(x=>String(x.n).trim());rows.push({n:e.n,s:s||'3',r:r||'10',kg:''});S.log.rows=rows;toast(`${e.n} added to your workout.`,{label:'View',fn:()=>{S.trainSeg='workout';rTrain();$('#logger')?.scrollIntoView({behavior:'smooth'})}})},
  muscle:b=>{S.muscle=b.dataset.v;rTrain()},
  saveWo:()=>saveWorkout(),rest:b=>startRest(+b.dataset.s),pocket:()=>pocketOn(),
  openAct:b=>{S.actOpen=b.dataset.v;S.tab='move';if(location.hash!=='#move')location.hash='move';render();window.scrollTo(0,0)},
  closeAct:()=>{S.actOpen=null;rMove()},
  delAct:b=>{const k='a-'+b.dataset.v,a=S.acts[k];delete S.acts[k];remove(k);S.actOpen=null;rMove();if(a)toast('Activity deleted.',{label:'Undo',fn:()=>{saveAct(a);if(S.tab==='move')rMove()}})},
  actCoach:()=>actCoach(),
  recType:b=>{S.recType=b.dataset.v;rMove()},
  recStart:()=>{unlockAudio();const type=S.recType||'Run',gps=OUTDOOR.includes(type);const mp=NOSTEP.test(type)?Promise.resolve(false):startMotion();mp.then(ok=>{if(!ok&&!NOSTEP.test(type))toast('Motion access is off, so steps are estimated from distance. Allow Motion & Orientation for Forge to count real steps.')});S.gpsErr='';S.gpsAcc=0;S.rec={type,start:Date.now(),pausedTotal:0,paused:null,laps:[],lapAt:Date.now(),gps,pts:[],dist:0};if(gps)startGPS();else keepAwake();recSave();chime();rMove()},
  recPause:()=>{S.rec.paused=Date.now();recSave();rMove()},
  recResume:()=>{const r=S.rec;if(!NOSTEP.test(r.type))startMotion();r.pausedTotal+=Date.now()-r.paused;r.lapAt+=Date.now()-r.paused;r.paused=null;r.gap=true;recSave();if(r.gps){startGPS();keepAwake()}rMove()},
  recLap:()=>{const r=S.rec,now=r.paused||Date.now();r.laps.push(Math.round((now-r.lapAt)/1000));r.lapAt=now;recSave();chime();rMove()},
  recFinish:()=>{if(S.rec?.gps){finishGPS(S.rec);return}try{wakeLock?.release()}catch(e){}stopMotion();const r=S.rec,secs=((r.paused||Date.now())-r.start-r.pausedTotal)/1000;S.recDone={type:r.type,secs:Math.round(secs),start:r.start,laps:r.laps,steps:r.motion?r.steps:0};S.rec=null;LS.del('rec');rMove()},
  discardRec:()=>{S.recDone=null;rMove()},
  pday:b=>{S.planDow=+b.dataset.v;rYou()},
  aiPlan:()=>aiPlan(),
  resetPlan:()=>{const prev=S.plan;S.plan=defaultPlan(S.profile);save('plan',S.plan);rYou();toast('Starter routine restored.',{label:'Undo',fn:()=>{S.plan=prev;save('plan',prev);if(S.tab==='you')rYou()}})},
  future:()=>future(),
  delPhoto:b=>{const k=b.dataset.k,ph=S.photos.find(x=>'p-'+x.date===k);S.photos=S.photos.filter(x=>'p-'+x.date!==k);remove(k);rYou();if(ph)toast('Photo deleted.',{label:'Undo',fn:()=>{S.photos=S.photos.concat(ph).sort((a,b)=>a.date<b.date?-1:1);save(k,ph);if(S.tab==='you')rYou()}})},
  alerts:()=>enableAlerts(),
  editProfile:()=>openProfile(),
  copyData0:async()=>{try{await navigator.clipboard.writeText(JSON.stringify({profile:S.profile,plan:S.plan,days:S.days,activities:S.acts},null,1));toast('Your data is copied to the clipboard.')}catch(e){toast('Copy was blocked by the browser.')}}
};
document.addEventListener('click',e=>{const tb=e.target.closest('.tabs button');if(tb){S.actOpen=null;go(tb.dataset.tab);return}const b=e.target.closest('[data-act]');if(b&&ACT[b.dataset.act]&&!b.disabled){e.preventDefault();ACT[b.dataset.act](b,e)}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('g[role=button]')){e.preventDefault();ACT[e.target.dataset.act]?.(e.target,e)}if(e.key==='Escape'&&!$('#sheet').hidden&&S.profile)ACT.closeSheet()});
document.addEventListener('pointerdown',unlockAudio,{once:true});
document.addEventListener('input',e=>{const el=e.target;if(el.dataset.log){const ks=el.dataset.log.split('.');let o=S.log;for(let i=0;i<ks.length-1;i++)o=o[ks[i]];if(o)o[ks[ks.length-1]]=el.value}
  if(el.id==='foodNote')S.foodNote=el.value;if(el.id==='planNote')S.planNote=el.value;if(el.id==='weekSlider')updateBody(+el.value);if(el.closest?.('#prodForm'))updProd()});
document.addEventListener('change',e=>{const el=e.target;
  if(el.id==='snapIn'&&el.files?.[0])pickSnap(el.files[0]);
  if(el.id==='futurePhoto'&&el.files?.[0]){S.futureFile=el.files[0];rYou()}
  if(el.id==='progPhoto'&&el.files?.[0])addProgress(el.files[0]);
  if(el.id==='voiceSw')LS.set('voice',el.checked);
  if(el.id==='restoreIn'&&el.files?.[0])el.files[0].text().then(t=>{const n=importData(JSON.parse(t));toast(`Restored ${n} items.`);render()}).catch(()=>toast('That isn’t a Forge backup file.'));
  if(el.id==='gpxIn'&&el.files?.[0]){const f=el.files[0];if(f.size>25e6){toast('That file is too large (25 MB max).');return}f.text().then(txt=>{const a=parseFile(txt,f.name);saveAct(a);S.actOpen=a.id;S.moveSeg='activities';render();window.scrollTo(0,0);toast(`Imported ${r1(a.dist/1000)} km ${a.type.toLowerCase()}.`)}).catch(()=>toast('Couldn’t read that file. Use a .gpx or .tcx export.'))}
  if(el.dataset.mult!==undefined&&S.ai?.items){S.ai.items[+el.dataset.mult].mult=num(el.value,1);updateAiTotal()}
  if(el.dataset.rem){const rm={...(S.profile.remind||{})};rm[el.dataset.rem]=el.type==='checkbox'?el.checked:num(el.value,60);S.profile.remind=rm;save('profile',S.profile)}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,g=n=>f.elements[n]?.value??'';
  if(f.id==='pform')submitProfile(f);
  if(f.id==='keyForm'){let k=g('k').replace(/\s+/g,'').replace(/^["'“”‘’`]+|["'“”‘’`]+$/g,'').replace(/^.*?key=/i,'');if(k.length<20){toast('That key looks too short — copy the whole key from Google AI Studio.');return}LS.set('gkey',k);LS.del('gmodel');toast('Key saved — checking it with Google…');rYou();gemini('Reply with only the word OK.').then(()=>toast('Your Gemini key works. AI features are on.')).catch(e=>toast(aiMsg(e?.code)+(e?.message?' ('+String(e.message).slice(0,90)+')':'')))}
  if(f.id==='healthForm')applyHealth(g('t'));
  if(f.id==='claudeForm'){try{const n=importData(JSON.parse(g('t')));$('#sheet').hidden=true;S.sheet=null;if(S.profile&&!S.plan){S.plan=defaultPlan(S.profile);save('plan',S.plan)}toast(`Imported ${n} items.`);render()}catch(e){toast('Couldn’t read that — paste the full text from Copy my data.')}}
  if(f.id==='codeForm'){stopScanner();offBarcode(g('c'))}
  if(f.id==='offForm'){const q=g('q').trim();if(q.length>1)offSearch(q)}
  if(f.id==='prodForm'){const it=S.prod,k=num(g('g'))/100;if(!it||!k){toast('Enter the amount in grams.');return}addFoods([{name:it.name,portion:r0(k*100)+' g',kcal:it.kcal*k,protein:it.protein*k,carbs:it.carbs*k,fat:it.fat*k}],g('slot'));$('#sheet').hidden=true;S.sheet=null;toast(`Added ${it.name}.`);render()}
  if(f.id==='manForm'){if(!g('name').trim()||!num(g('kcal'))){toast('Add a name and calories.');return}addFoods([{name:g('name').trim().slice(0,60),kcal:num(g('kcal')),protein:num(g('protein')),carbs:num(g('carbs')),fat:num(g('fat'))}],g('slot'));toast('Added.');rFood()}
  if(f.id==='wform'){const w=num(f.elements.w.value);if(w<35||w>300){toast('Enter your weight in kg.');return}day().weight=w;saveDay();S.profile.weight=w;save('profile',S.profile);const lost=r1(S.profile.startWeight-w);toast(lost>0?`Logged ${w} kg — ${lost} kg down since you started.`:`Logged ${w} kg.`);rYou()}
  if(f.id==='stepForm'){const v=r0(g('s'));if(v<0||v>100000){toast('Enter a step count.');return}day().steps=v;saveDay();toast(v>=T().steps?'Step goal hit!':`${v.toLocaleString()} steps logged.`);rHealth()}
  if(f.id==='sleepForm'){let m=toMin(g('wake'))-toMin(g('bed'));if(m<=0)m+=1440;const h=r1(m/60*10)/10;if(h<1||h>16){toast('Check the bed and wake times.');return}day().sleep={bed:g('bed'),wake:g('wake'),q:num(g('q'),3),h:Math.round(m/6)/10};saveDay();toast(`${Math.floor(m/60)} h ${m%60} m of sleep logged.`);rHealth()}
  if(f.id==='rhrForm'){const v=r0(g('r'));if(v<30||v>130){toast('Enter resting heart rate in bpm.');return}day().rhr=v;saveDay();toast(`Resting HR ${v} bpm logged.`);rHealth()}
  if(f.id==='recForm'){const rd=S.recDone,km=num(g('km')),dist=Math.round(km*1000),type=rd.type;const a={id:'m'+Date.now().toString(36),kind:'activity',src:'manual',type,name:(g('name').trim()||defaultName(type)).slice(0,80),start:new Date(rd.start).toISOString(),dur:rd.secs,elapsed:rd.secs,dist,elev:num(g('elev')),hrAvg:num(g('hr')),hrMax:num(g('hrmax')),route:[]};if(rd.steps){a.steps=rd.steps;a.stepsEst=false}else if(dist&&!NOSTEP.test(type)){a.steps=Math.round(dist/((S.profile.height/100)*(/run|tread/i.test(type)?.65:.415)));a.stepsEst=true}
    if(dist>0){const per=rd.secs/(dist/1000);a.splits=[...Array(Math.floor(km))].map((_,i)=>({km:i+1,sec:Math.round(per)}));if(km%1>.15)a.splits.push({km:r1(km),sec:Math.round(per),part:1})}a.kcal=estKcal(a);saveAct(a);S.recDone=null;S.actOpen=a.id;S.moveSeg='activities';rMove();window.scrollTo(0,0);toast('Activity saved.')}});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(TABS.includes(h)&&h!==S.tab){S.tab=h;S.actOpen=null;render()}});
$('#sheet').addEventListener('click',e=>{if(e.target.id==='sheet'&&S.profile)ACT.closeSheet()});
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if(themePref()==='system')render()});

/* ---------- boot ---------- */
let curDay=dkey();
setInterval(()=>{checkReminders();if(dkey()!==curDay){curDay=dkey();S.nudge=null;S.coach=null;render()}else if(S.tab==='today'&&$('#sheet').hidden&&!document.activeElement?.matches('input,textarea,select')&&S.profile&&!S.coach?.busy)rToday()},30000);
setInterval(()=>{if(S.rec&&S.tab==='move'&&S.moveSeg==='record'&&!S.actOpen)recTick();pocketTick()},500);
async function boot(){
  const h=location.hash.slice(1);if(TABS.includes(h))S.tab=h;applyTheme();
  await IDB.open();try{navigator.storage?.persist?.()}catch(e){}
  const all=await IDB.all();S.profile=all.profile||null;S.plan=all.plan||null;
  for(const [k,v] of Object.entries(all)){if(!v)continue;if(k.startsWith('d-'))S.days[k]=v;else if(k.startsWith('a-'))S.acts[k]=v;else if(k.startsWith('p-'))S.photos.push(v)}
  S.photos.sort((a,b)=>a.date<b.date?-1:1);S.rec=LS.get('rec');
  if(S.profile&&!S.plan){S.plan=defaultPlan(S.profile);save('plan',S.plan)}
  applyTheme();if(S.profile){render();checkReminders();if(S.rec?.gps&&!S.rec.paused)startGPS()}else openProfile();
  if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
boot();
}
