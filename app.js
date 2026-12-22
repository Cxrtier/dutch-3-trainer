{
const app=document.getElementById('app'),D=[7,8,9,10],$=s=>app.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const DAY=864e5,today=()=>{const d=new Date;return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY)};

// ---- progress: flat map key -> [time, value]; newest entry wins when two copies meet
const OFF=!!window.OFFLINE;let P={},store=null,busy=false,again=false,dirty=false,timer,where=window.PWA?'Saved on this phone. Works without internet.':OFF?'Offline copy. Progress is saved in this browser.':'Saved on this device.';
try{P=JSON.parse(localStorage.getItem('dutch3')||'{}')}catch{}
const get=k=>P[k]?.[1];
const note=t=>{where=t;const n=document.getElementById('saved');if(n)n.textContent=t};
const put=(k,v)=>{P[k]=[Date.now(),v];dirty=true;keep();clearTimeout(timer);timer=setTimeout(push,1500)};
const keep=()=>{try{localStorage.setItem('dutch3',JSON.stringify(P))}catch{}};
const merge=o=>{if(!o||typeof o!=='object')return false;let n=false;for(const k in o)if(Array.isArray(o[k])&&(!P[k]||o[k][0]>P[k][0])){P[k]=o[k];n=true}return n};
async function push(){if(!store)return;if(busy){again=true;return}busy=true;dirty=false;try{await store.set({j:JSON.stringify(P)});note('Saved to your account.')}catch(e){dirty=true;note('Saved on this device. It goes to your account when you are back online.')}busy=false;if(again){again=false;push()}}
async function pull(){if(!store)return connect();try{const s=await store.get();if(s.exists&&merge(JSON.parse(s.data().j))){keep();if(!S&&!game.active()&&document.activeElement?.tagName!=='INPUT')render()}}catch(e){}if(dirty)push()}
document.addEventListener('visibilitychange',()=>{clearTimeout(timer);if(document.hidden){if(dirty)push()}else pull()});
addEventListener('pagehide',()=>{if(dirty)push()});addEventListener('online',()=>pull());
let linking=false;
async function connect(){if(OFF||store||linking)return;linking=true;try{await link()}finally{linking=false}}
async function link(){try{
  const [db,user]=await Promise.all([window.claude?.use('db'),window.claude?.use('user')]);if(!db||!user)return;
  const id=await user.id();if(!id)return;const doc=db.doc('data/users/'+id+'/progress'),s=await doc.get();
  if(s.metadata?.fromCache&&!s.exists)return;
  let changed=false;if(s.exists)try{changed=merge(JSON.parse(s.data().j))}catch{}
  store=doc;keep();if(changed&&!S&&!game.active())render();push();
}catch(e){}}

// ---- content
merge(window.SEED);keep();
let dl=null;if(!OFF)window.claude?.use('downloads').then(d=>{dl=d;if(d&&!S&&!game.active())render()}).catch(()=>{});
const cards=[];for(const l in WORDS)WORDS[l].split('\n').forEach(x=>{const [nl,en]=x.split(' = ');cards.push({l,d:+l.split('.')[0],nl,en,k:'c:'+l+':'+nl})});
const setOf={};SETS.forEach(s=>{setOf[s.id]=s;s.items=s.i.trim().split('\n').map((r,i)=>{const [q,a,x='']=r.split('|').map(t=>t.trim()),o={k:s.k,q,x,n:s.n,key:'m:'+s.id+':'+i,d:s.d,t:s.t};
  if(s.k==='in')o.a=a.split(' / ');
  if(s.k==='ch'){o.o=a.split(' ; ').map(t=>t.trim());o.a=[o.o.find(t=>t[0]==='*').slice(1)];o.o=o.o.map(t=>t.replace(/^\*/,''))}
  if(s.k==='or'){o.o=a.split(' + ');o.a=[o.o.join(' '),...x.split(' / ').filter(Boolean)];o.x=''}
  return o})});
const wb={};D.forEach(d=>wb[d]=WB[d].split('\n').map(r=>{const [u,n,p,opt,t,s]=r.split(';');return{d,u,n,p,opt,t,s:s.split(','),k:'b:'+d+':'+u+':'+n,les:/^\d/.test(u)?+u[0]:0}}));
const BOTH=['vergeten','genezen','lopen','rijden','vliegen','springen'];
const verbItems=ds=>VERBS.filter(v=>ds.includes(v.d)).flatMap(v=>{const alt=v.v.replace(/^heeft|^is/,m=>m==='is'?'heeft':'is'),b={k:'in',n:'Geef de juiste vorm.',d:v.d,t:'Irregular verbs',x:[v.i,v.s,v.p,v.v].join(', ')};
  return[{...b,q:`${v.i} (${v.e}): hij … in het imperfectum`,a:[v.s,'hij '+v.s],key:'m:v:'+v.i+':1'},{...b,q:`${v.i} (${v.e}): hij … in het perfectum, met heeft of is`,a:BOTH.includes(v.i)?[v.v,alt]:[v.v],key:'m:v:'+v.i+':2'}]});
const artItems=ds=>cards.filter(c=>ds.includes(c.d)&&/^(de|het) /.test(c.nl)).map(c=>{const [a,...w]=c.nl.replace(/ \(.*/,'').split(' ');return{k:'ch',n:'De of het?',q:'___ '+w.join(' '),o:['de','het'],a:[a],x:c.en,key:'m:a:'+c.nl,d:c.d,t:'de or het'}});
const allItems=()=>[...SETS.flatMap(s=>s.items),...verbItems(D),...artItems(D)];
const mistakes=()=>{const seen={};return allItems().filter(i=>get(i.key)===1&&!seen[i.key]&&(seen[i.key]=1))};
const isDue=c=>{const g=get(c.k);return !!g&&g[1]<=today()};
const lesDone=l=>{const [d,n]=l.split('.').map(Number),cs=cards.filter(c=>c.l===l),b=wb[d].filter(w=>w.les===n);
  return ((get('t:'+l)?1:0)+cs.filter(c=>get(c.k)?.[0]>0).length/cs.length+b.filter(w=>get(w.k)).length/b.length)/3};
const LES=D.flatMap(d=>THEORY[d].les.map((x,i)=>({l:d+'.'+(i+1),d,n:i+1,...x})));

// ---- speech (only when the device has a Dutch voice)
let voice=null;const ss=window.speechSynthesis,pick=()=>{const v=ss?.getVoices()||[];voice=v.find(x=>/nl[-_]BE/i.test(x.lang))||v.find(x=>/^nl/i.test(x.lang))||null};
pick();ss?.addEventListener?.('voiceschanged',pick);
const say=t=>{if(!voice)return;const u=new SpeechSynthesisUtterance(t.replace(/\(.*?\)/g,''));u.voice=voice;u.lang=voice.lang;u.rate=.9;ss.cancel();ss.speak(u)};

const game=makeGame({cards,sets:SETS,verbs:VERBS,arts:artItems(D),get,put,today,esc,shuffle,app,redraw:()=>{render();scrollTo(0,0)}});

// ---- view state
let ui={deck:'words',ds:[...D],les:'',dir:'nl',ex:'book',exd:7,th:7,exn:20,exds:[...D],find:''},S=null;
const seg=(name,opts,on)=>`<div class="seg" role="group">${opts.map(([v,t])=>`<button data-seg="${name}" data-v="${v}" aria-pressed="${on(v)}">${t}</button>`).join('')}</div>`;
const deels=D.map(d=>[d,'Deel '+d]);

const views={
play:()=>game.lobby(),
today(){
  const date=get('date')||'2027-01-08',[y,m,dd]=date.split('-').map(Number),left=Math.round(Date.UTC(y,m-1,dd)/DAY)-today();
  const todo=LES.filter(x=>lesDone(x.l)<.6),next=todo[0],due=cards.filter(isDue).length,bad=mistakes().length,per=Math.ceil(todo.length/Math.max(1,left-3));
  const last=get('exam');
  return `<section class="hero"><div class="wrap"><div><div class="big">${left>0?left:left===0?'0':'–'}</div><h1>${left>0?(left===1?'day':'days')+' to your Dutch 3 exam':left===0?'It is today. Veel succes!':'The exam date has passed'}</h1>
  <label class="small">Exam date <input type="date" id="date" value="${esc(date)}"></label></div>
  <div class="map">${D.map(d=>`<span>Deel ${d}</span>`+THEORY[d].les.map((x,i)=>{const p=Math.round(lesDone(d+'.'+(i+1))*100);return `<a class="${(d+i)%2?'d':''}" href="#les-${d}-${i+1}" title="Deel ${d}, les ${i+1}: ${esc(x.t)} (${p}%)" aria-label="Deel ${d}, les ${i+1}, ${p}% done"><i style="height:${p}%"></i></a>`}).join('')).join('')}</div></div></section>
  <div class="wrap"><h2>What to do today</h2><ul class="list">
  <li><div class="grow"><b>Play a 3-minute game</b><div class="mute small">Rating ${game.rating()}, ${game.streak()} ${game.streak()===1?'day':'days'} in a row</div></div><button class="btn main" data-play="blitz">Play</button></li>
  ${next?`<li><div class="grow"><b>Deel ${next.d}, les ${next.n}: ${esc(next.t)}</b><div class="mute small">${left>3?`About ${per} ${per===1?'lesson':'lessons'} a day leaves three days for mock exams.`:'Your next unfinished lesson.'}</div></div><a class="btn" href="#les-${next.d}-${next.n}">Study</a></li>`:`<li><div class="grow"><b>All lessons are well under way</b><div class="mute small">Time for mock exams.</div></div><a class="btn main" href="#exam">Start</a></li>`}
  <li><div class="grow"><b>Flashcards</b><div class="mute small">${due?due+' due for review':'Nothing due. Learn some new words.'}</div></div><button class="btn" data-go="cards">Review</button></li>
  <li><div class="grow"><b>Your mistakes</b><div class="mute small">${bad?bad+' to try again':'None yet. Wrong answers collect here.'}</div></div><button class="btn" data-go="mistakes" ${bad?'':'disabled'}>Retry</button></li>
  <li><div class="grow"><b>Mock exam</b><div class="mute small">${last?`Last score ${last[0]}/20`:'Mixed questions, marked out of 20'}</div></div><a class="btn" href="#exam">Open</a></li></ul>
  <p class="mute small" style="margin-top:18px">Each square is a lesson. It fills up as you read the theory, learn its words and tick off its workbook exercises.</p>
  <h2>${OFF?'Your progress':'On your phone'}</h2><p id="saved" class="mute">${where}</p>
  ${dl?'<p>Keep a copy that works without internet. It starts with the progress you have now.</p><button class="btn main" data-save>Save offline copy</button>':''}
  <p style="margin-top:18px"><label for="paste">Using more than one version of this app? Copy your progress in one and paste it into the other.</label></p>
  <button class="btn" data-copy>Copy my progress</button><textarea class="srch" id="paste" rows="2" style="resize:vertical;margin-top:14px" placeholder="Paste progress here"></textarea><button class="btn" data-paste>Add progress</button>
  <p id="msg" class="small" aria-live="polite" style="margin-top:12px"></p></div>`},
theory(){const d=ui.th,t=THEORY[d];
  return `<div class="wrap"><h1>Theory</h1>${seg('th',deels,v=>v==d)}<p class="mute">${t.name} ${t.theme}.</p>
  <h2>Quick points for the exam</h2><ul class="quick">${t.quick.map(q=>`<li>${q}</li>`).join('')}</ul>
  <h2>Lessons</h2><ul class="list">${t.les.map((x,i)=>`<li><div class="grow"><b>Les ${i+1}: ${esc(x.t)}</b><div class="mute small">${x.p.map(p=>p[0]).join(', ')}</div></div>${get('t:'+d+'.'+(i+1))?'<span class="pg good">Read</span>':''}<a class="btn" href="#les-${d}-${i+1}">Open</a></li>`).join('')}</ul></div>`},
les(d,n){const x=THEORY[d]?.les[n-1];if(!x)return views.today();const l=d+'.'+n,cs=cards.filter(c=>c.l===l),b=wb[d].filter(w=>w.les===n),i=LES.findIndex(z=>z.l===l),nx=LES[i+1];
  return `<div class="wrap"><a class="link" href="#theory">Deel ${d}</a><h1>Les ${n}: ${esc(x.t)}</h1>
  <div class="row"><button class="btn main" data-les="${l}">${cs.length} words</button><a class="btn" href="#les-${d}-${n}" data-jump="wb">${b.length} workbook exercises</a></div>
  ${x.p.map(p=>`<h3>${p[0]}</h3>${p[1]}${p[2]?`<div class="row">${p[2].split(',').map(s=>`<button class="link" data-set="${s}">Practise: ${esc(setOf[s].t)}</button>`).join('')}</div>`:''}`).join('')}
  <label class="row" style="margin:32px 0 0"><span class="hit"><input class="check" type="checkbox" id="read" data-tick="t:${l}" ${get('t:'+l)?'checked':''}></span><b>I know this theory</b></label>
  <h2 id="wb">Workbook, les ${n}</h2>${bookList(b)}${nx?`<p style="margin-top:28px"><a class="btn" href="#les-${nx.d}-${nx.n}">Next: deel ${nx.d}, les ${nx.n}</a></p>`:''}</div>`},
cards(){
  const pool=cards.filter(c=>ui.ds.includes(c.d)&&(!ui.les||c.l===ui.les)),due=pool.filter(isDue).length,fresh=pool.filter(c=>!get(c.k)).length,known=pool.filter(c=>get(c.k)?.[0]>=3).length;
  const f=ui.find.toLowerCase();
  return `<div class="wrap"><h1>Flashcards</h1>${seg('deck',[['words','Words'],['art','de or het'],['verbs','Irregular verbs'],['list','Word list']],v=>v===ui.deck)}${seg('ds',deels,v=>ui.ds.includes(+v))}
  ${ui.deck==='words'?`<div class="row"><select class="btn" id="les" aria-label="Lesson"><option value="">All lessons</option>${LES.filter(x=>ui.ds.includes(x.d)).map(x=>`<option value="${x.l}" ${x.l===ui.les?'selected':''}>Deel ${x.d}, les ${x.n}</option>`).join('')}</select>
    <select class="btn" id="dir" aria-label="Direction"><option value="nl">Dutch to English</option><option value="en" ${ui.dir==='en'?'selected':''}>English to Dutch</option></select></div>
    <p style="margin:22px 0">${pool.length} cards: ${due} due, ${fresh} new, ${known} well known.</p><button class="btn main" data-go="cards">Start 20 cards</button>`:''}
  ${ui.deck==='art'?`<p>Choose the right article. ${artItems(ui.ds).length} nouns, 20 at a time.</p><button class="btn main" data-go="art">Start</button>`:''}
  ${ui.deck==='verbs'?`<p>Type the imperfectum and the perfectum, 20 at a time.</p><button class="btn main" data-go="verbs">Start</button><div class="scroll" style="margin-top:26px"><table><thead><tr><th>Infinitive</th><th>Imperfectum</th><th>Perfectum</th><th>English</th></tr></thead><tbody>${VERBS.filter(v=>ui.ds.includes(v.d)).map(v=>`<tr><td><b>${v.i}</b></td><td>${v.s}, ${v.p}</td><td>${v.v}</td><td>${v.e}</td></tr>`).join('')}</tbody></table></div>`:''}
  ${ui.deck==='list'?`<input class="srch" id="find" type="search" placeholder="Search in Dutch or English" aria-label="Search words" value="${esc(ui.find)}"><table id="wl"><tbody>${cards.filter(c=>ui.ds.includes(c.d)).map(c=>`<tr ${f&&!(c.nl+c.en).toLowerCase().includes(f)?'hidden':''}><td><b lang="nl">${esc(c.nl)}</b></td><td>${esc(c.en)}</td><td class="pg">${c.l}</td></tr>`).join('')}</tbody></table>`:''}</div>`},
exercises(){const d=ui.exd,all=wb[d],done=all.filter(w=>get(w.k)).length;
  const groups=[['Start',all.filter(w=>w.u==='Start')],...THEORY[d].les.map((x,i)=>[`Les ${i+1}: ${esc(x.t)}`,all.filter(w=>w.les===i+1)]),['Herhaling (revision)',all.filter(w=>w.u==='Herhaling')]];
  return `<div class="wrap"><h1>Exercises</h1>${seg('exd',deels,v=>v==d)}${seg('ex',[['book','By workbook exercise'],['sets','By topic']],v=>v===ui.ex)}
  ${ui.ex==='book'?`<p>${done} of ${all.length} done. Do the exercise in your workbook and tick it off, or press Practise for new questions on the same skill.</p>${groups.map(g=>`<h2>${g[0]}</h2>${bookList(g[1])}`).join('')}`
  :`<ul class="list">${SETS.filter(s=>s.d===d).map(s=>{const b=get('s:'+s.id);return `<li><div class="grow"><b>${esc(s.t)}</b><div class="mute small">Les ${s.u==='H'?'herhaling':s.u}, ${s.items.length} questions</div></div>${b!=null?`<span class="pg">${b}%</span>`:''}<button class="btn" data-set="${s.id}">Practise</button></li>`}).join('')}</ul>`}</div>`},
exam(){const h=get('exams')||[];
  return `<div class="wrap"><h1>Mock exam</h1><p>Mixed questions without help. You see your score out of 20 and every correction at the end.</p>
  <h3>Which parts?</h3>${seg('exds',deels,v=>ui.exds.includes(+v))}<h3>How long?</h3>${seg('exn',[[20,'20 questions'],[40,'40 questions'],[60,'60 questions']],v=>v==ui.exn)}
  <button class="btn main" data-go="exam">Start the exam</button>
  ${h.length?`<h2>Your scores</h2><ul class="list">${[...h].reverse().map(e=>`<li><span class="grow">${esc(e[1])}, ${e[2]} questions, deel ${esc(e[3])}</span><b>${e[0]}/20</b></li>`).join('')}</ul>`:''}
  <h2>What to expect</h2><p>The question types follow your June 2026 Dutch 2 exam outline: put verbs in the right tense, put words in order, choose between similar words, fill in a word from its first letter, rewrite a sentence. The Dutch 3 outline may differ, so check it when your teacher shares one.</p></div>`}
};
const bookList=b=>`<ul class="list">${b.map(w=>`<li><label class="hit"><input class="check" type="checkbox" data-tick="${esc(w.k)}" aria-label="Done: ${w.u} exercise ${w.n}" ${get(w.k)?'checked':''}></label><div class="grow"><b>${w.u==='Start'?'Video':w.u==='Herhaling'?'Oef. '+w.n:w.u+(w.n==='-'?'':', oef. '+w.n)}</b> <span class="pg">p. ${w.p}${w.opt?', optional':''}</span><div class="small">${w.t}</div></div>${w.s[0]==='b'?'<span class="pg">In the book</span>':w.s[0]==='c'?(w.les?`<button class="btn" data-les="${w.d}.${w.les}">Words</button>`:`<button class="btn" data-deel="${w.d}">Words</button>`):`<button class="btn" data-set="${w.s[0]}" data-more="${w.s.slice(1).join(',')}">Practise</button>`}</li>`).join('')}</ul>`;

// ---- sessions
const norm=s=>s.toLowerCase().replace(/[’‘`´]/g,"'").replace(/…|\.\.\./g,' ').replace(/[.,!?;:"]/g,' ').replace(/\s+/g,' ').trim();
const right=(it,v)=>it.a.some(a=>norm(a)===norm(v));
const start=(title,items,o={})=>{if(!items.length)return;S={title,back:location.hash||'#today',i:0,res:[],items:items.map(it=>({...it,o:it.o&&it.k!=='x'?shuffle(it.o):it.o})),typed:'',line:[],...o};render();scrollTo(0,0)};
const startSet=(ids)=>{const ss=ids.map(i=>setOf[i]);start(ss.map(s=>s.t).join(' and '),ss.flatMap(s=>shuffle(s.items)),{sets:ids})};
const startCards=pool=>{const due=shuffle(pool.filter(isDue)),fresh=pool.filter(c=>!get(c.k)),rest=shuffle(pool.filter(c=>get(c.k)&&!isDue(c)));
  const q=[...due,...fresh,...rest].slice(0,20);if(q.length)S={cards:q,i:0,n:q.length,flip:false,ok:0,title:'Flashcards',dir:ui.dir,back:location.hash||'#cards'},render(),scrollTo(0,0)};
const top_=(t,i,n)=>`<div class="row"><b class="grow">${esc(t)}</b><span class="pg">${Math.min(i+1,n)} / ${n}</span><button class="link" data-quit>Stop</button></div><div class="bar"><i style="width:${i/n*100}%"></i></div>`;
function runCards(){const c=S.cards[S.i];
  if(!c)return `<div class="wrap"><h1>Done</h1><p>${S.n} cards, ${S.ok} known straight away.</p><div class="row"><button class="btn main" data-go="cards">20 more</button><button class="btn" data-quit>Back</button></div></div>`;
  const a=S.dir==='nl'?c.nl:c.en,b=S.dir==='nl'?c.en:c.nl;
  return `<div class="wrap">${top_('Flashcards, deel '+c.l.replace('.',', les '),S.i,S.cards.length)}<button class="card" data-flip aria-live="polite"><span>${esc(a)}</span>${S.flip?`<span style="font-weight:400">${esc(b)}</span>`:'<small>Tap to turn</small>'}</button>
  <div class="row" style="margin-top:18px">${S.flip?'<button class="btn grow" data-rate="0">Again</button><button class="btn main grow" data-rate="1">I knew it</button>':'<button class="btn main grow" data-flip>Show answer</button>'}${voice?'<button class="btn" data-say>Listen</button>':''}</div><p class="mute small" style="margin-top:14px">Keys: space to turn, 1 for again, 2 for known.</p></div>`}
function runQ(){const n=S.items.length,it=S.items[S.i];if(!it)return result();
  const r=S.res[S.i],show=r&&!S.exam;let body='';
  if(it.k==='in')body=`<input class="in" id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="nl" aria-label="Your answer" value="${esc(show?r.v:S.typed)}" ${show?'readonly':''}>`;
  if(it.k==='ch')body=`<div class="opts">${it.o.map((o,j)=>`<button data-opt="${j}" ${show?'disabled':''} class="${show?(right(it,o)?'ok':o===r.v?'no':''):''}">${esc(o)}</button>`).join('')}</div>`;
  if(it.k==='or'){const L=show?[]:S.line;body=`<div class="line" aria-label="Your sentence">${show?`<span>${esc(r.v)}</span>`:L.map((x,j)=>`<button class="tok" data-un="${j}">${esc(it.o[x])}</button>`).join('')}</div>${show?'':`<div class="row">${it.o.map((o,j)=>L.includes(j)?'':`<button class="tok" data-tok="${j}">${esc(o)}</button>`).join('')}</div>`}`}
  return `<div class="wrap">${top_(S.title,S.i,n)}<div class="mute small">${esc(it.k==='or'?'Zet de woorden in de juiste volgorde.':it.n)}</div><p class="q" ${it.k==='or'?'':'lang="nl"'}>${it.k==='ch'?esc(/___/.test(it.q)?it.q:it.q+' ___').replace('___',`<span class="slot ${show?'full '+(r.ok?'ok':'no'):''}" id="slot">${show?esc(r.v||it.a[0]):''}</span>`):esc(it.q)}</p>${body}
  <div class="fb" aria-live="polite">${show?`<b class="${r.ok?'good':'bad'}">${r.ok?'Juist!':'Niet juist'}</b>${r.ok&&it.k!=='in'?'':`<span lang="nl">${esc(it.a.join(' / '))}</span>`}${it.x?`<div class="mute">${esc(it.x)}</div>`:''}`:''}</div>
  <div class="row">${show?'<button class="btn main" data-next>Next</button>':it.k==='ch'?'':'<button class="btn main" data-check>'+(S.exam?'Next':'Check')+'</button>'}${show&&voice?'<button class="btn" data-say>Listen</button>':''}${show?'':`<button class="link" data-skip>${S.exam?'Skip':'I do not know'}</button>`}</div></div>`}
function answer(v){const it=S.items[S.i];if(!it||(S.res[S.i]&&!S.exam))return;const ok=right(it,v);S.res[S.i]={v,ok};
  if(ok){if(get(it.key)===1)put(it.key,0)}else put(it.key,1);
  if(S.exam)next();else{if(it.k!=='ch')SFX.place();ok?SFX.right(S.run=(S.run??-1)+1):(S.run=-1,v?SFX.wrong():0);render();$('[data-next]')?.focus({preventScroll:true})}}
function next(){S.i++;S.typed='';S.line=[];if(S.i>=S.items.length)finish();render();scrollTo(0,0)}
function finish(){const g=S.res.filter(r=>r.ok).length,n=S.items.length,p=Math.round(g/n*100);
  if(S.sets?.length===1){const k='s:'+S.sets[0];put(k,Math.max(p,get(k)||0))}
  game.mark();if(S.exam){S.mark=Math.round(g/n*20);const h=[...(get('exams')||[]),[S.mark,new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short'}),n,S.exam.join(', ')]].slice(-12);put('exams',h);put('exam',[S.mark])}}
function result(){const g=S.res.filter(r=>r.ok).length,n=S.items.length,bad=S.items.map((it,i)=>[it,S.res[i]]).filter(x=>!x[1].ok);
  const by=S.exam?S.exam.map(d=>{const a=S.items.map((it,i)=>[it.d,S.res[i].ok]).filter(x=>x[0]===d);return a.length?`Deel ${d}: ${a.filter(x=>x[1]).length} of ${a.length}`:''}).filter(Boolean).join('. ')+'.':'';
  return `<div class="wrap"><div class="score">${S.exam?S.mark+'/20':g+'/'+n}</div><p style="margin-top:12px">${S.exam?`${g} of ${n} right. ${by}`:g===n?'Everything right. Heel goed!':'Your mistakes are saved on the Today page, so you can try them again.'}</p>
  <div class="row">${bad.length?'<button class="btn main" data-retry>Retry the mistakes</button>':''}<button class="btn ${bad.length?'':'main'}" data-quit>Back</button></div>
  ${bad.length?`<h2>Corrections</h2><ul class="list">${bad.map(([it,r])=>`<li><div class="grow"><div>${esc(it.q)}</div><div class="bad small">${r.v?esc(r.v):'No answer'}</div><b class="good" lang="nl">${esc(it.a[0])}</b><div class="mute small">${esc(it.x||it.t)}</div></div></li>`).join('')}</ul>`:''}</div>`}
const makeExam=()=>{const ds=ui.exds,per=Math.ceil(ui.exn/ds.length);let q=[];ds.forEach(d=>{const s=shuffle(SETS.filter(x=>x.d===d).flatMap(x=>shuffle(x.items).slice(0,Math.ceil(per/8)+1)));q.push(...s.slice(0,per-2),...shuffle(verbItems([d])).slice(0,2))});
  q=shuffle(q).slice(0,ui.exn);const ord={ch:0,in:1,or:2};q.sort((a,b)=>ord[a.k]-ord[b.k]);start('Mock exam',q,{exam:[...ds]})};

// ---- render and events
function render(){const h=(location.hash||'#today').slice(1),[v,a,b]=h.split('-'),view=views[v]?v:'today';
  document.querySelectorAll('nav a').forEach(l=>l.hash==='#'+(view==='les'?'theory':view)?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current'));
  if(view==='les'){ui.th=+a||7}
  app.innerHTML=S?(S.cards?runCards():runQ()):views[view](+a,+b);
  if(S&&!S.cards&&!S.res[S.i])$('#ans')?.focus({preventScroll:true})}
const quit=()=>{const b=S?.back;S=null;if(b&&b!==location.hash)location.hash=b;else render();scrollTo(0,0)};
addEventListener('hashchange',()=>{game.stop();S=null;render();scrollTo(0,0)});
document.querySelector('nav').addEventListener('click',e=>{const l=e.target.closest('a');if(l&&S&&l.hash===(location.hash||'#today')){S=null;render()}});
const toggle=(arr,v)=>{const n=arr.includes(v)?arr.filter(x=>x!==v):[...arr,v].sort((a,b)=>a-b);return n.length?n:arr};
const rate=k=>{k?SFX.right(Math.min(S.ok,6)):SFX.lift();const c=S.cards[S.i],b=get(c.k)?.[0]||0;if(k){const nb=Math.min(b+1,5);if(!c.again)S.ok++;put(c.k,[nb,today()+[0,1,2,4,7,14][nb]])}else{put(c.k,[0,today()]);S.cards.push({...c,again:1})}S.i++;S.flip=false;render()};
document.addEventListener('pointerdown',e=>{if(e.target.closest('.btn,.seg button,.start,.map a,nav a,.opts button'))SFX.lift()});
app.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const x=b.dataset;
  const msg=t=>{const m=$('#msg');if(m)m.textContent=t};
  if('save'in x){b.disabled=true;msg('Preparing the file.');(async()=>{try{const t=await(await fetch('offline.txt')).text(),seed=JSON.stringify(P).replace(/</g,'\\u003c');
    await dl.save({filename:'dutch-3-offline.html',data:t.replace('/*SEED*/null',()=>seed)});msg('Saved. Open dutch-3-offline.html in your browser.')}catch(e){msg('The file was not saved. Try again, or open this page in your phone browser.')}b.disabled=false})();return}
  if('copy'in x){const t=JSON.stringify(P);navigator.clipboard?.writeText(t).then(()=>msg('Copied.'),()=>show(t));if(!navigator.clipboard)show(t);function show(t){const a=document.createElement('textarea');a.className='srch';a.rows=3;a.readOnly=true;a.value=t;a.setAttribute('aria-label','Your progress');$('#msg').replaceChildren('Select and copy this text:',a);a.select()}return}
  if('paste'in x){try{const n=merge(JSON.parse($('#paste').value));dirty=true;keep();push();render();$('#msg').textContent=n?'Progress added.':'Nothing newer in there.'}catch(e){msg('That is not a progress text. Copy it again from the other version.')}return}
  if('jump'in x){e.preventDefault();document.getElementById(x.jump)?.scrollIntoView();return}
  if(x.seg){const v=/^\d+$/.test(x.v)?+x.v:x.v;if(x.seg==='ds'){ui.ds=toggle(ui.ds,v);ui.les=''}else if(x.seg==='exds')ui.exds=toggle(ui.exds,v);else ui[x.seg]=v;render();$(`[data-seg="${x.seg}"][data-v="${x.v}"]`)?.focus({preventScroll:true});return}
  if(x.les){ui.les=x.les;startCards(cards.filter(c=>c.l===x.les));return}
  if(x.deel){startCards(cards.filter(c=>c.d===+x.deel));return}
  if(x.set){startSet([x.set,...(x.more||'').split(',').filter(Boolean)]);return}
  if(x.go){if(x.go==='cards'){const home=(location.hash||'#today')==='#today';if(S?.cards&&S.cards[0]){const l=S.cards[0].l,one=S.cards.every(c=>c.l===l),bk=S.back;startCards(cards.filter(c=>one?c.l===l:ui.ds.includes(c.d)));if(S)S.back=bk}else startCards(cards.filter(c=>home||ui.ds.includes(c.d)&&(!ui.les||c.l===ui.les)))}
    if(x.go==='mistakes')start('Your mistakes',shuffle(mistakes()).slice(0,20));if(x.go==='art')start('de or het',shuffle(artItems(ui.ds)).slice(0,20));if(x.go==='verbs')start('Irregular verbs',shuffle(verbItems(ui.ds)).slice(0,20));if(x.go==='exam')makeExam();return}
  if('flip'in x){SFX.place();S.flip=true;render();$('[data-rate="1"]')?.focus({preventScroll:true});return}
  if(x.rate)return rate(+x.rate);
  if('say'in x)return say(S.cards?S.cards[S.i].nl:S.items[S.i].k==='ch'&&S.items[S.i].q.includes('___')?S.items[S.i].q.replace('___',S.items[S.i].a[0]):S.items[S.i].a[0]);
  if(x.opt){if(S.lock)return;S.lock=1;const v=S.items[S.i].o[x.opt];return placeTile(b,$('#slot'),v,()=>{if(!S)return;S.lock=0;answer(v)})}
  if(x.tok){SFX.place();S.line.push(+x.tok);render();return}if(x.un){SFX.lift();S.line.splice(+x.un,1);render();return}
  if('check'in x){const it=S.items[S.i],v=it.k==='in'?$('#ans').value:S.line.map(j=>it.o[j]).join(' ');if(v.trim())answer(v);return}
  if('skip'in x)return answer('');if('next'in x)return next();if('quit'in x)return quit();
  if('retry'in x){const q=S.items.filter((_,i)=>!S.res[i].ok),bk=S.back;start('Retry',shuffle(q));S.back=bk}});
app.addEventListener('change',e=>{const t=e.target;if(t.dataset.tick){SFX.place();put(t.dataset.tick,t.checked?1:0)}if(t.id==='date'&&t.value){put('date',t.value);render()}if(t.id==='les'){ui.les=t.value;render()}if(t.id==='dir')ui.dir=t.value});
app.addEventListener('input',e=>{if(e.target.id==='ans'&&S)S.typed=e.target.value;if(e.target.id==='find'){ui.find=e.target.value;const f=ui.find.toLowerCase();app.querySelectorAll('#wl tr').forEach(r=>r.hidden=!!f&&!r.textContent.toLowerCase().includes(f))}});
addEventListener('keydown',e=>{if(!S||e.ctrlKey||e.metaKey||e.altKey)return;
  if(S.cards){if(!S.cards[S.i])return;if(!S.flip&&(e.key===' '||e.key==='Enter')&&!e.target.closest('[data-quit],[data-say]')){e.preventDefault();S.flip=true;render()}else if(S.flip&&(e.key==='1'||e.key==='2')){rate(+e.key-1)}return}
  if(e.key==='Enter'&&e.target.id==='ans'){e.preventDefault();S.res[S.i]&&!S.exam?next():$('[data-check]')?.click()}
  else if(/^[1-4]$/.test(e.key)&&S.items[S.i]?.k==='ch')$(`[data-opt="${e.key-1}"]:not([disabled])`)?.click()});
const boot=d=>{if(d?.ui)ui={...ui,...d.ui};if(d?.S&&!d.S.lock)S=d.S;render();connect()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({ui,S}));hot?.ready?hot.ready(boot):boot(hot?.data);
}
