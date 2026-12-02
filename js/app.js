(()=>{
const KEY='ddd2026',Y=2026,M=11,MIL=[7,14,21,25,31];
const MSG=["Day 1. Welcome to Hell Mode. Your hands have been officially reassigned to the Ministry of Nothing.", "Day 2. Your right hand just posted a missing-person notice. Ignore it.", "Day 3. The demons are requesting a meeting. Agenda: your weakest moments.", "Day 4. A tissue box somewhere is questioning its entire career.", "Day 5. Your browser history is not your enemy. Your decisions are.", "Day 6. Satan checked your file. He wrote 'unexpectedly stubborn'.", "Day 7. Boss Battle: the Week One Warden. Your hand has filed for unemployment.", "Day 8. Week two begins. The urge has hired a lawyer.", "Day 9. That ad was built to ruin you. Scroll like a professional.", "Day 10. Double digits. Even your strongest urges are questioning your authority.", "Day 11. Your imagination is freelancing again. Fire it. Take a cold shower instead of a bad decision.", "Day 12. The cold shower sent a fruit basket. You are its favourite customer.", "Day 13. Unlucky number, lucky streak. Do not get cocky, champion.", "Day 14. Boss Battle: the Fortnight Fiend. Your palms have started a support group.", "Day 15. Halfway through. You've come this far. Don't come this far.", "Day 16. Past the midpoint. The only way out is through, and absolutely not through that.", "Day 17. Santa is making a list. Both columns are suspiciously clean.", "Day 18. Your thumb is forgetting its muscle memory. Keep it amnesiac.", "Day 19. 3 a.m. thoughts are just bad interns. Fire them all.", "Day 20. Twenty days. Your imagination needs a vacation and a restraining order.", "Day 21. Boss Battle: three weeks. Science says habit. Your hands say hostage situation.", "Day 22. Nine days left. Your self-control just got its own LinkedIn page.", "Day 23. Mistletoe is a trap. Eyes forward, hands in pockets, nobody gets hurt.", "Day 24. Christmas Eve. Santa sees you when you're sleeping, so behave in bed.", "Day 25. Merry Christmas. Give yourself the gift of self-control. Hell is sulking.", "Day 26. Christmas is over. Don't unwrap the wrong present.", "Day 27. Leftover turkey, leftover willpower. Reheat both and keep going.", "Day 28. Four weeks. You have outlasted most New Year's resolutions and every excuse.", "Day 29. Horror movie rule: do NOT go into the basement. Do not.", "Day 30. Thirty days down. Do not let one stupid decision ruin the season finale.", "Day 31. VICTORY. December is conquered. Your hands are officially on annual leave."];
const LV=[["The Curious One",0],["Fighting Demons",400],["Discipline Apprentice",1200],["Urge Negotiator",2500],["Master of Self-Control",4000],["December Legend",6000]];
const AC=[["first","First Blood","Survive day one","†"],["three","Three-Peat","3-day Survival Streak","▲"],["week","The First Week","7-day Survival Streak","⚔"],["iron","Iron Will","14-day Survival Streak","⛓"],["half","Halfway Hero","Win December 16","☾"],["xmas","Christmas Miracle","Win December 25","❄"],["d30","Almost Folded","Win day 30","☠"],["final","The Final Boss","Win December 31","♛"],["unb","Unbreakable","31 Victories, zero Defeats","◆"]];
const WIN=["Victory. The demons are filing complaints.","Your hands send their regards. Hell sends a strongly worded letter.","Temptation: 0. You: 1. Humiliating for the devil.","Another day survived. Satan is updating his spreadsheet."];
const BOSS={7:["WEEK ONE WARDEN","Seven days. The first gatekeeper falls. Your hand has been demoted."],14:["THE FORTNIGHT FIEND","Two weeks of discipline. The demon is annoyed. Your palms are not."],21:["THE TEMPTRESS","Three weeks. Even the devil is checking his notes."],25:["CHRISTMAS DAY: THE YULE DEMON","Santa put you on the Nice List. Hell filed a formal complaint. Unwrap nothing."],31:["VICTORY","December is conquered. Hell is furious. Your hands are officially on annual leave."]};
function bossScr(d,g){const b=BOSS[d],e=$("#boss");e.className="overlay boss b"+d;e.innerHTML=`<div class="bcard"><small>${d===31?"CAMPAIGN COMPLETE":d===25?"SPECIAL BOSS BATTLE":"BOSS BATTLE WON"}</small><h2>${b[0]}</h2><p>${b[1]}</p><div class="dp">+${g} DISCIPLINE POINTS</div><button class="btn" data-act="bclose">${d===31?"CLAIM VICTORY":"CONTINUE CAMPAIGN"}</button></div>`}
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fresh=()=>({started:false,days:{},xp:{},ach:{},sound:true});
function clean(o){if(!o||typeof o!=='object'||Array.isArray(o))return null;const r=fresh();r.started=!!o.started;r.sound=o.sound!==false;
for(let d=1;d<=31;d++){const e=o.days&&o.days[d];if(e&&(e.s==='S'||e.s==='F'))r.days[d]={s:e.s,note:String(e.note||'').slice(0,200)}}
if(o.xp&&typeof o.xp==='object')for(const k in o.xp)if(typeof o.xp[k]==='number'&&isFinite(o.xp[k]))r.xp[k]=o.xp[k];
if(o.ach&&typeof o.ach==='object')for(const k in o.ach)if(AC.some(a=>a[0]===k))r.ach[k]=1;return r}
let S;try{S=clean(JSON.parse(localStorage.getItem(KEY)))||fresh()}catch(e){S=fresh()}
let mod=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const cur=()=>{const n=new Date();return n<new Date(Y,M,1)?0:n>new Date(Y,M,31,23,59,59)?32:n.getDate()};
const xpT=()=>Object.values(S.xp).reduce((a,b)=>a+b,0);
const lvl=()=>{let i=0;LV.forEach((l,j)=>{if(xpT()>=l[1])i=j});return i};
const dl=d=>new Date(Y,M,d).toLocaleDateString(undefined,{weekday:'short',month:'long',day:'numeric'});
const stOf=d=>S.days[d]?S.days[d].s:d>cur()?'U':'O';
function calc(){let run=0,best=0,s=0,f=0;const rr=[];
for(let d=1;d<=31;d++){const e=S.days[d];if(e&&e.s==='S'){s++;run++;best=Math.max(best,run)}else{run=0;if(e)f++}rr.push(run)}
let d=Math.min(cur(),31);if(d>0&&!S.days[d])d--;let cs=0;while(d>0&&S.days[d]&&S.days[d].s==='S'){cs++;d--}
return{s,f,best,cs,rr}}
function aw(k,a){if(S.xp[k]===undefined){S.xp[k]=a;return a}return 0}
function mark(d,st,note){S.days[d]={s:st,note};let g=0;
if(st==='S'){g+=aw('d'+d,100);const c=calc();[[3,150],[7,300],[14,500],[21,750]].forEach(([m,x])=>{if(c.best>=m)g+=aw('s'+m,x)});if(d===31)g+=aw('done',2000)}
return g}
function checkAch(){const c=calc(),n=[],D=S.days,ok={first:D[1]&&D[1].s==='S',three:c.best>=3,week:c.best>=7,iron:c.best>=14,half:D[16]&&D[16].s==='S',xmas:D[25]&&D[25].s==='S',d30:D[30]&&D[30].s==='S',final:D[31]&&D[31].s==='S',unb:c.s===31};
AC.forEach(a=>{if(ok[a[0]]&&!S.ach[a[0]]){S.ach[a[0]]=1;n.push(a)}});return n}
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;$('#toasts').appendChild(e);setTimeout(()=>e.remove(),3200)}
function confetti(){for(let i=0;i<60;i++){const s=document.createElement('span');s.className='cf';s.style.cssText=`left:${Math.random()*100}vw;background:hsl(${Math.random()*50},95%,${45+Math.random()*20}%);animation-delay:${Math.random()*.6}s`;document.body.appendChild(s);setTimeout(()=>s.remove(),3000)}}
let AX;function sfx(ok){if(!S.sound)return;try{AX=AX||new(window.AudioContext||window.webkitAudioContext)();const o=AX.createOscillator(),g=AX.createGain();o.type=ok?'triangle':'sawtooth';o.frequency.value=ok?660:150;o.connect(g);g.connect(AX.destination);g.gain.setValueAtTime(.15,AX.currentTime);g.gain.exponentialRampToValueAtTime(.001,AX.currentTime+.4);o.start();o.stop(AX.currentTime+.4)}catch(e){}}
function render(){const c=calc(),cd=cur(),x=xpT(),li=lvl(),L=LV[li],nx=LV[li+1],pct=Math.round(c.s/31*100),md=Math.min(Math.max(cd,1),31),pr=nx?Math.round((x-L[1])/(nx[1]-L[1])*100):100,rem=cd===0?31:Math.max(0,31-cd);
const T=(v,l,i)=>`<div class="tile"><b>${v}</b><span>${i} ${l}</span></div>`;
$('#home').innerHTML=`<div class="hero"><svg class="crest" viewBox="0 0 120 70"><path d="M22 64C6 42 8 14 32 4c-6 14-2 26 12 34M98 64c16-22 14-50-10-60 6 14 2 26-12 34" fill="none" stroke="#e11d2e" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="44" r="17" fill="#0b070d" stroke="#8b2cf5" stroke-width="3"/><text x="60" y="50" font-size="15" font-weight="800" text-anchor="middle" fill="#fff" font-family="Georgia,serif">DDD</text></svg><h1>DON'T DIDDLE DECEMBER <em>2026</em></h1><p class="tag">31 DAYS. ZERO EXCUSES. ONE VERY LONG DECEMBER.</p><div class="cd" id="cd"></div><p id="cdl" class="mut"></p></div>
<div class="card msg"><small>${cd>31?'FINAL VERDICT':cd===0?'COMING SOON':'DAY '+md+' · BRIEFING'}</small><p>"${MSG[md-1]}"</p>${cd>=1&&cd<=31?`<button class="btn" data-open="${cd}">Enter Today's Battle</button>`:''}</div>
${cd>31?`<div class="card"><h3>Campaign Report</h3><p>Victories ${c.s}/31 · Defeats ${c.f} · Best Survival Streak ${c.best}. ${c.s===31?'VICTORY. Hell has been informed.':'The campaign is over. Hell remembers. Return next December.'}</p></div>`:''}
<div class="tiles">${T(cd>=1?Math.min(cd,31):'—','Campaign Day','◈')}${T(rem,'Days Remaining','⌛')}${T(c.cs,'Survival Streak','▲')}${T(c.best,'Best Streak','♛')}${T(c.s,'Victories','⚔')}${T(x,'Discipline Points','◆')}${T(li+1,'Rank','♜')}${T(pct+'%','Campaign Complete','◉')}</div>
<div class="card"><div class="row"><b>Rank ${li+1} · ${L[0]}</b><span>${x} DP</span></div><div class="bar"><i style="width:${pr}%"></i></div><small>${nx?(nx[1]-x)+' DP to '+nx[0]:'Max level reached'}</small></div>
<div class="card"><div class="row"><b>Campaign progress</b><span>${pct}%</span></div><div class="bar"><i style="width:${pct}%"></i></div></div>`;
const off=new Date(Y,M,1).getDay();let g='<div class="grid7">'+'SMTWTFS'.split('').map(w=>`<div class="wd">${w}</div>`).join('')+'<div></div>'.repeat(off);
for(let d=1;d<=31;d++){const s=stOf(d);g+=`<button class="day ${s} ${MIL.includes(d)?'mil':''} ${d===cd?'today':''}" data-open="${d}">${d}<small>${s==='S'?'✔':s==='F'?'☠':MIL.includes(d)?'⚔':''}</small></button>`}
$('#cal').innerHTML=`<h2>Campaign Map</h2><div class="card">${g}</div></div><div class="legend"><span class="lg g">Victory</span><span class="lg r">Defeat</span><span class="lg">Unclaimed</span><span class="lg b">Boss Battle</span></div>`;
$('#badges').innerHTML=`<h2>Trophies</h2><p class="mut">${Object.keys(S.ach).length}/${AC.length} unlocked</p><div class="ach">${AC.map(a=>`<div class="ac ${S.ach[a[0]]?'on':''}"><div class="ic">${S.ach[a[0]]?a[3]:'◇'}</div><b>${a[1]}</b><br><small>${a[2]}</small></div>`).join('')}</div>`;
const marked=c.s+c.f,rate=marked?Math.round(c.s/marked*100):0,mx=Math.max(1,...c.rr);
let hm='<div class="heat">'+'<i style="visibility:hidden"></i>'.repeat(off);for(let d=1;d<=31;d++)hm+=`<i class="${stOf(d)}" title="Dec ${d}"></i>`;hm+='</div>';
$('#stats').innerHTML=`<h2>Statistics</h2><div class="card"><div class="ring" style="background:conic-gradient(var(--g) ${rate*3.6}deg,#24243a 0)"><b>${rate}%</b></div><p class="mut" style="text-align:center;margin-top:8px">Survival rate</p></div>
<div class="tiles">${T(c.s,'Victories','⚔')}${T(c.f,'Defeats','☠')}${T(c.best,'Best Streak','♛')}${T(c.cs,'Survival Streak','▲')}${T(xpT(),'DP Earned','◆')}</div>
<div class="card"><b>Victories vs Defeats</b><div class="bar" style="margin:10px 0"><i style="width:${c.s/31*100}%"></i></div><small>${c.s} victories · ${c.f} defeats · ${31-marked} unclaimed</small></div>
<div class="card"><b>Survival Streak by day</b><div class="chart" style="margin-top:10px">${c.rr.map((v,i)=>`<i class="${stOf(i+1)}" style="height:${Math.max(4,v/mx*100)}%" title="Day ${i+1}: ${v}"></i>`).join('')}</div></div>
<div class="card"><b>Battle heatmap</b><div style="margin-top:10px">${hm}</div></div>`;
$('#set').innerHTML=`<h2>Settings</h2><div class="setl"><button class="btn" data-act="exp">Export Save File (JSON)</button><button class="btn alt" data-act="imp">Import Save File</button><button class="btn alt" data-act="notes">Clear Battle Notes</button><button class="btn alt" data-act="snd">Sound Effects: ${S.sound?'ON':'OFF'}</button><button class="btn danger" data-act="reset">Reset Campaign</button></div><p class="mut" style="margin-top:14px">Everything is saved in your browser only. Dark theme is the only theme. Obviously.</p>`;
tick()}
function tick(){const e=$('#cd');if(!e)return;const n=new Date(),st=new Date(Y,M,1),en=new Date(Y,M,31,23,59,59);let ms=(n<st?st:en)-n,lab=n<st?'until the campaign begins':'until the campaign ends';if(ms<0){ms=0;lab='Campaign complete'}
const v=[Math.floor(ms/864e5),Math.floor(ms/36e5)%24,Math.floor(ms/6e4)%60,Math.floor(ms/1e3)%60];
e.innerHTML=['Days','Hours','Mins','Secs'].map((l,i)=>`<div><b>${String(v[i]).padStart(2,'0')}</b><span>${l}</span></div>`).join('');$('#cdl').textContent=lab}
function openM(d){mod=d;const e=S.days[d]||{},fut=d>cur(),c=calc();
$('#modal').innerHTML=`<div class="mcard"><button class="x" data-act="close">✕</button><small>DAY ${d} · ${dl(d)}${MIL.includes(d)?' · BOSS BATTLE':''}</small><p class="mm">"${MSG[d-1]}"</p><div class="mut">Survival Streak: ${c.cs}</div>${fut?'<p class="warn">Locked. You cannot fight a battle that has not spawned.</p>':''}<textarea id="note" rows="2" maxlength="200" placeholder="Optional note to future you..."></textarea><div class="two"><button class="btn ok ${e.s==='S'?'sel':''}" data-act="S" ${fut?'disabled':''}>I SURVIVED</button><button class="btn no ${e.s==='F'?'sel':''}" data-act="F" ${fut?'disabled':''}>I WAS DEFEATED</button></div><div id="res"></div></div>`;
$('#note').value=e.note||'';$('#modal').classList.remove('hidden')}
document.addEventListener('click',e=>{const t=e.target.closest('[data-v],[data-open],[data-act]');if(!t)return;
if(t.dataset.v){$$('.view').forEach(v=>v.classList.toggle('on',v.id===t.dataset.v));$$('nav button').forEach(b=>b.classList.toggle('on',b===t));window.scrollTo(0,0);return}
if(t.dataset.open)return openM(+t.dataset.open);
const a=t.dataset.act;
if(a==='close')return $('#modal').classList.add('hidden');
if(a==='bclose')return $('#boss').classList.add('hidden');
if(a==='S'||a==='F'){if(!mod||mod>cur())return;const d=mod,g=mark(d,a,$('#note').value.trim()),n=checkAch();save();render();
$$('#modal .two .btn').forEach(b=>b.classList.toggle('sel',b.dataset.act===a));const c=calc();
if(a==='S'){confetti();sfx(1);if(g&&BOSS[d])setTimeout(()=>bossScr(d,g),800);$('#res').textContent=WIN[Math.floor(Math.random()*WIN.length)]+(g?` +${g} DP`:' (Already counted. No double Discipline Points.)');toast(g?`+${g} DP · Survival Streak ${c.cs}`:'Battle report updated')}
else{sfx(0);$('#res').textContent="Defeat logged. Well... December got a little more interesting. Respawn. The comeback starts now.";toast('Survival Streak reset. Respawn ready.')}
n.forEach(x=>setTimeout(()=>{toast('Trophy unlocked: '+x[1]);confetti()},600));return}
if(a==='exp'){const b=new Blob([JSON.stringify(S,null,2)],{type:'application/json'}),l=document.createElement('a');l.href=URL.createObjectURL(b);l.download='ddd-2026-progress.json';l.click();toast('Progress exported')}
if(a==='imp')$('#imp').click();
if(a==='notes'){for(const d in S.days)S.days[d].note='';save();toast('Notes cleared')}
if(a==='snd'){S.sound=!S.sound;save();render()}
if(a==='reset'&&confirm('Reset the whole campaign? All progress, Discipline Points and trophies will be deleted.')){S=fresh();save();render();$('#welcome').classList.remove('hidden')}});
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')e.target.classList.add('hidden')});
$('#imp').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=clean(JSON.parse(r.result));if(!o)throw 0;S=o;S.started=true;checkAch();save();render();$('#welcome').classList.add('hidden');toast('Save file loaded')}catch(x){toast('Corrupt save file')}};r.readAsText(f);e.target.value=''});
$('#startBtn').addEventListener('click',()=>{S.started=true;save();$('#welcome').classList.add('hidden');confetti();sfx(1)});
const c0=cur();$('#wsub').textContent=c0===0?'The campaign opens December 1, 2026. Prepare your hands.':c0>31?'The campaign has ended. Read the report.':'Day '+c0+' is live. Your hands are watching.';
if(S.started)$('#welcome').classList.add('hidden');
$('.crest-w').innerHTML=$('.crest-w').innerHTML||'';for(let i=0;i<22;i++){const s=document.createElement('i');s.className='ember';s.style.cssText=`left:${Math.random()*100}vw;animation-duration:${8+Math.random()*10}s;animation-delay:-${Math.random()*14}s;width:${2+Math.random()*3}px;height:${2+Math.random()*3}px`;document.body.appendChild(s)}
render();setInterval(tick,1000);
})();
