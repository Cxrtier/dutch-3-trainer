// Play section. makeGame gets the app's content and storage, and returns views and controls.
const SFX=(()=>{let c,on=true;try{on=localStorage.getItem('dutch3-sound')!=='off'}catch{}
  const ctx=()=>{if(!on)return null;try{c=c||new (window.AudioContext||window.webkitAudioContext)();if(c.state!=='running')c.resume();return c}catch{return null}};
  const tone=(f,t,d,v,type='sine',to)=>{const x=ctx();if(!x)return;const o=x.createOscillator(),g=x.createGain(),s=x.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(g).connect(x.destination);o.start(s);o.stop(s+d+.02)};
  const tap=(f,v,d=.03)=>{const x=ctx();if(!x)return;const n=x.sampleRate*d|0,b=x.createBuffer(1,n,x.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n)**3;const s=x.createBufferSource(),q=x.createBiquadFilter(),g=x.createGain();s.buffer=b;q.type='bandpass';q.frequency.value=f;q.Q.value=1.2;g.gain.value=v;s.connect(q).connect(g).connect(x.destination);s.start()};
  const buzz=p=>{if(on)try{navigator.vibrate?.(p)}catch{}},SC=[0,2,4,7,9,12,14,16,19,21,24];
  return{get on(){return on},toggle(){on=!on;try{localStorage.setItem('dutch3-sound',on?'on':'off')}catch{}if(on)this.place()},
    lift(){tap(2600,.25,.015)},place(){tap(1500,1.1);tone(210,0,.09,.5,'sine',95);buzz(12)},
    right(n=0){const f=523*2**(SC[Math.min(n,10)]/12);tone(f,.03,.16,.16,'triangle');tone(f*1.5,.09,.22,.11,'triangle')},
    wrong(){tap(500,.7,.05);tone(150,0,.2,.35,'triangle',85);buzz([20,40,20])},
    tick(){tap(3200,.35,.012)},win(){[0,4,7,12,16].forEach((s,i)=>tone(392*2**(s/12),i*.09,.3,.15,'triangle'))},end(){[7,4,0].forEach((s,i)=>tone(330*2**(s/12),i*.12,.3,.13,'triangle'))}}})();

// Move a tile from where it is into the slot, like setting a piece on its square.
function placeTile(b,slot,text,done){
  slot.textContent=text;slot.classList.add('sizing');const a=b.getBoundingClientRect(),s=slot.getBoundingClientRect(),m=/translate\(([-\d.]+)px, ([-\d.]+)px\)/.exec(b.style.transform),x0=m?+m[1]:0,y0=m?+m[2]:0;
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;b.classList.add('fly');
  b.style.transform=`translate(${x0+s.left+s.width/2-a.left-a.width/2}px, ${y0+s.top+s.height/2-a.top-a.height/2}px) scale(.96)`;
  setTimeout(()=>{slot.classList.remove('sizing');slot.classList.add('full');b.style.visibility='hidden';SFX.place();done()},calm?0:150)}

function makeGame(A){
  const {cards,sets,verbs,arts,get,put,today,esc,shuffle,app,redraw}=A,$=s=>app.querySelector(s),rnd=a=>a[Math.random()*a.length|0];
  const MODES={blitz:{n:'Blitz',t:180,lives:3,d:'3 minutes, 3 lives, everything mixed'},bullet:{n:'Bullet',t:60,lives:0,d:'1 minute of de or het. A mistake costs 5 seconds'},survival:{n:'Survival',t:0,lives:3,d:'No clock, 3 lives, harder and harder'},daily:{n:'Puzzle of the day',t:0,lives:0,d:'5 questions, the same all day'}};
  const TITLES=[[0,'Starter'],[900,'Toerist'],[1000,'Student'],[1100,'Kotgenoot'],[1200,'Leuvenaar'],[1350,'Spreker'],[1500,'Meester']];
  const title=r=>TITLES.filter(t=>r>=t[0]).pop()[1],nextT=r=>TITLES.find(t=>r<t[0]);
  const rating=()=>get('g:rating')||800,quest=()=>get('q:'+today())||{g:0,c:0,r:0};
  const played=d=>!!get('gd:'+d),mark=()=>put('gd:'+today(),(get('gd:'+today())||0)+1);
  function streak(){let d=today(),n=0,used=null;if(!played(d))d--;for(;;d--){if(played(d))n++;else if((used===null||used-d>=7)&&played(d-1))used=d;else return n}}
  // ---- questions: {q (with ___), o, a, r (difficulty), x, key, card}
  const long=['7l','8n','9n','10o','10d','10j'],pool=sets.filter(s=>s.k==='ch'&&!long.includes(s.id)).flatMap(s=>s.items.map(i=>({q:/___/.test(i.q)?i.q:i.q+' ___',o:i.o,a:i.a[0],x:i.x,key:i.key,r:1080+(i.d-7)*50})));
  const word=(c,rev)=>{const same=shuffle(cards.filter(z=>z!==c&&z.en!==c.en&&z.nl!==c.nl&&/^(de|het) /.test(z.nl)===/^(de|het) /.test(c.nl)&&/^to /.test(z.en)===/^to /.test(c.en))),pick=[];
    for(const z of same){if(!pick.some(p=>p.en===z.en||p.nl===z.nl))pick.push(z);if(pick.length===3)break}
    return rev?{q:c.en+' = ___',o:[c,...pick].map(z=>z.nl),a:c.nl,r:1030,key:null,card:c,x:c.nl+' = '+c.en}:{q:c.nl+' = ___',o:[c,...pick].map(z=>z.en),a:c.en,r:860,key:null,card:c,x:c.nl+' = '+c.en}};
  const verb=v=>{const o=[...new Set([v.s,v.p,v.v.split(' ')[1]])];while(o.length<3){const z=rnd(verbs).s;if(!o.includes(z))o.push(z)}return{q:`${v.i}: gisteren ___ hij`,o,a:v.s,r:1130,key:'m:v:'+v.i+':1',x:`${v.i}, ${v.s}, ${v.p}, ${v.v}`}};
  const art=i=>({q:i.q,o:['de','het'],a:i.a[0],x:i.a[0]+i.q.slice(3)+' = '+i.x,key:i.key,r:900,keep:1});
  function make(mode,n,seen){const r=G?.r??rating();let q;
    for(let k=0;k<40;k++){
      if(mode==='bullet')q=art(rnd(arts));
      else{const lvl=r+(mode==='survival'?n*18:n*6)+(Math.random()-.5)*260,z=Math.random();
        const due=cards.filter(c=>{const g=get(c.k);return g&&g[1]<=today()});
        if(z<.22&&due.length)q=word(rnd(due),Math.random()<.4);
        else if(z<.36){const bad=pool.filter(p=>get(p.key)===1);q=bad.length?rnd(bad):rnd(pool)}
        else{const s=lvl<900?'w':lvl<1010?rnd(['w','a','w']):lvl<1090?rnd(['e','p','a','v']):rnd(['p','p','v','e']);q=s==='w'?word(rnd(cards)):s==='e'?word(rnd(cards),1):s==='a'?art(rnd(arts)):s==='v'?verb(rnd(verbs)):rnd(pool)}}
      if(!seen.has(q.q))break}
    seen.add(q.q);return{...q,o:q.keep?q.o:shuffle(q.o)}}
  function dailySet(){let h=today()*2654435761>>>0;const rand=()=>{h^=h<<13;h>>>=0;h^=h>>>17;h^=h<<5;h>>>=0;return h/4294967296},out=[];
    while(out.length<5){const p=pool[rand()*pool.length|0];if(!out.includes(p))out.push(p)}return out.map(p=>({...p,o:shuffle(p.o)}))}

  // ---- lobby
  const wk=()=>{const t=today();return[6,5,4,3,2,1,0].map(i=>{const d=t-i;return`<li class="${played(d)?'on':''} ${i?'':'now'}"><i></i>${['do','vr','za','zo','ma','di','wo'][d%7]}</li>`}).join('')};
  const goal=(t,v,m)=>`<li><div class="grow"><div class="row"><span class="grow">${t}</span><span class="pg">${Math.min(v,m)}/${m}</span></div><div class="meter"><i style="width:${Math.min(1,v/m)*100}%"></i></div></div></li>`;
  function lobby(){const r=rating(),q=quest(),s=streak(),nt=nextT(r),b=get('g:best:blitz'),log=get('g:log')||[],dn=get('g:daily'),dd=dn&&dn[0]===today(),done=q.g>=2&&q.c>=8&&q.r>=40;
    return `<section class="hero play"><div class="wrap"><div><div class="big">${r}</div><h1>${title(r)}</h1><p>${nt?`${nt[0]-r} points to ${nt[1]}`:'The highest title. Hou het vol!'}</p></div>
    <div><button class="start" data-play="blitz"><b>Play blitz</b><span>3 min${b?`, best ${b[0]}`:''}</span></button><ul class="week" aria-label="Last seven days">${wk()}</ul><p><b>${s}</b> ${s===1?'day':'days'} in a row. One missed day a week is forgiven.</p></div></div></section>
    <div class="wrap"><ul class="list" style="margin-top:28px">${['daily','bullet','survival'].map(m=>{const best=get('g:best:'+m);return`<li><div class="grow"><b>${MODES[m].n}</b><div class="mute small">${MODES[m].d}</div></div>${m==='daily'?(dd?`<span class="pg">${dn[1]}/5 today</span>`:''):best?`<span class="pg">Best ${best[0]}</span>`:''}<button class="btn" data-play="${m}" ${m==='daily'&&dd?'disabled':''}>${m==='daily'&&dd?'Done':'Play'}</button></li>`}).join('')}</ul>
    <h2>Today's goals</h2><ul class="list">${goal('Finish 2 games',q.g,2)}${goal('Get 8 right in a row',q.c,8)}${goal('Answer 40 questions right',q.r,40)}</ul>${done?'<p class="note" style="margin-top:14px"><b>All goals reached.</b> That is a full day of practice. See you tomorrow.</p>':''}
    ${log.length?`<h2>Recent games</h2><ul class="list">${[...log].reverse().slice(0,6).map(g=>`<li><span class="grow">${MODES[g[1]].n}, ${g[2]} right</span><b class="${g[3]<0?'bad':'good'}">${g[3]>0?'+':''}${g[3]}</b><span class="pg">${g[4]}</span></li>`).join('')}</ul>`:''}
    <button class="link" data-sound>Sound ${SFX.on?'on':'off'}</button></div>`}

  // ---- the game
  let G=null,loop;
  const clock=ms=>{const s=Math.ceil(ms/1000);return(s/60|0)+':'+String(s%60).padStart(2,'0')};
  function start(mode){const m=MODES[mode];G={mode,m,left:m.t*1000,lives:m.lives,n:0,ok:0,combo:0,top:0,r:rating(),r0:rating(),hits:[],bad:[],seen:new Set,used:0,last:performance.now(),lock:false,pause:false,set:mode==='daily'?dailySet():null,best:get('g:best:'+mode)};
    document.body.classList.add('gaming');
    app.innerHTML=`<div class="arena"><div class="hud"><button class="link" data-leave>Stop</button><b id="clk" class="clk">${m.t?clock(G.left):''}</b><span id="hp" class="hp" aria-label="Lives"></span></div><div class="race" id="race"></div><div class="board" id="board" aria-live="polite"></div><div class="tiles" id="tiles"></div><div class="combo" id="combo"></div></div>`;
    scrollTo(0,0);SFX.place();next();cancelAnimationFrame(loop);loop=requestAnimationFrame(tick)}
  function tick(now){if(!G)return;const dt=Math.min(now-G.last,1000);G.last=now;if(!G.pause&&!document.hidden){G.used+=dt;if(G.m.t){const was=Math.ceil(G.left/1000);G.left-=dt;const s=Math.ceil(G.left/1000);
      if(s!==was){const c=$('#clk');c.textContent=clock(Math.max(0,G.left));c.classList.toggle('low',s<=10);if(s<=10&&s>0)SFX.tick();race()}
      if(G.left<=0&&!G.lock)return over()}}loop=requestAnimationFrame(tick)}
  function race(){const e=$('#race');if(!e)return;if(G.mode==='daily'){e.innerHTML=`<div class="meter"><i style="width:${G.n/5*100}%"></i></div>`;return}
    const b=G.best,gh=b?b[1].filter(t=>t<=G.used).length:0,max=Math.max(b?b[0]:12,G.ok,1);e.innerHTML=`<div><span>You</span><div class="meter"><i style="width:${G.ok/max*100}%"></i></div><b>${G.ok}</b></div>${b?`<div class="mute"><span>Your best</span><div class="meter ghost"><i style="width:${gh/max*100}%"></i></div><b>${gh}</b></div>`:''}`}
  function next(){if(G.set&&G.n>=5||G.m.lives&&G.lives<=0||G.m.t&&G.left<=0)return over();
    G.it=G.set?G.set[G.n]:make(G.mode,G.n,G.seen);G.lock=G.pause=false;const it=G.it,[a,b]=[it.q.split('___')[0],it.q.split('___').slice(1).join('___')];
    $('#board').className='board deal';void $('#board').offsetWidth;$('#board').innerHTML=`<p>${esc(a)}<span class="slot" id="slot"></span>${esc(b)}</p><div class="why" id="why"></div>`;
    $('#tiles').className='tiles'+(it.o.some(o=>o.length>16)?' one':'');$('#tiles').innerHTML=it.o.map((o,j)=>`<button class="tile" data-tile="${j}">${esc(o)}</button>`).join('');
    $('#hp').innerHTML=G.m.lives?[0,1,2].map(i=>`<i class="${i<G.lives?'':'off'}"></i>`).join(''):'';race()}
  function play(b){if(!G||G.lock||!b)return;G.lock=true;const it=G.it,v=it.o[+b.dataset.tile],ok=v===it.a,e=1/(1+10**((it.r-G.r)/400)),K=(get('g:games')||0)<6?14:8;
    placeTile(b,$('#slot'),v,()=>{if(!G)return;G.n++;G.r=Math.max(100,G.r+K*((ok?1:0)-e));learn(it,ok);
      if(ok){G.ok++;G.combo++;G.top=Math.max(G.top,G.combo);G.hits.push(Math.round(G.used));$('#slot').classList.add('ok');SFX.right(G.combo-1);const c=$('#combo');c.textContent=G.combo>1?G.combo+' in a row':'';c.className='combo pop'+(G.combo>=5?' hot':'');void c.offsetWidth;race();setTimeout(()=>G&&next(),260)}
      else{G.combo=0;G.pause=true;G.bad.push([it,v]);if(G.m.lives)G.lives--;if(G.mode==='bullet')G.left-=5000;$('#combo').textContent='';$('#slot').classList.add('no');SFX.wrong();
        b.style.visibility='';b.classList.add('miss');b.style.transform='';app.querySelectorAll('.tile').forEach(t=>{if(it.o[+t.dataset.tile]===it.a)t.classList.add('hint')});
        $('#hp').innerHTML=G.m.lives?[0,1,2].map(i=>`<i class="${i<G.lives?'':'off'}"></i>`).join(''):'';
        $('#why').innerHTML=`<b>${esc(it.a)}</b>${it.x&&!it.card?`<span>${esc(it.x)}</span>`:''}<button class="btn main" data-on>Continue</button>`;$('[data-on]').focus({preventScroll:true})}})}
  function learn(it,ok){if(it.key){if(!ok)put(it.key,1);else if(get(it.key)===1)put(it.key,0)}
    if(it.card){const g=get(it.card.k);if(!ok)put(it.card.k,[0,today()]);else if(!g||g[1]<=today()){const n=Math.min((g?.[0]||0)+1,5);put(it.card.k,[n,today()+[0,1,2,4,7,14][n]])}}}
  function over(quit){cancelAnimationFrame(loop);document.body.classList.remove('gaming');const g=G;G=null;if(!g)return;if(quit&&g.n<3){redraw();return}
    const r=Math.round(g.r),d=r-g.r0,q=quest(),old=g.best?g.best[0]:0,best=g.mode!=='daily'&&!quit&&g.ok>old;
    put('g:rating',r);put('g:games',(get('g:games')||0)+1);put('q:'+today(),{g:q.g+(quit?0:1),c:Math.max(q.c,g.top),r:q.r+g.ok});if(!quit)mark();
    if(best)put('g:best:'+g.mode,[g.ok,g.hits]);if(g.mode==='daily')put('g:daily',[today(),g.ok]);put('g:log',[...(get('g:log')||[]),[today(),g.mode,g.ok,d,r]].slice(-20));
    best?SFX.win():SFX.end();const s=streak();
    app.innerHTML=`<section class="hero play ${best?'won':''}"><div class="wrap"><div><div class="big" id="rt">${g.r0}</div><h1>${title(r)} <span class="delta">${d>0?'+':''}${d}</span></h1><p>${title(r)!==title(g.r0)&&d>0?'New title!':best?(old?`New best: ${g.ok}, was ${old}.`:'Your first score is set. Beat it.'):old&&g.mode!=='daily'?`${g.ok} right. Your best is ${old}.`:''}</p></div>
    <dl><div><dt>Right</dt><dd>${g.ok}</dd></div><div><dt>Accuracy</dt><dd>${g.n?Math.round(g.ok/g.n*100):0}%</dd></div><div><dt>Longest run</dt><dd>${g.top}</dd></div><div><dt>Days in a row</dt><dd>${s}</dd></div></dl></div></section>
    <div class="wrap" style="padding-top:26px"><div class="row">${g.mode==='daily'?'<button class="btn main" data-play="blitz">Play blitz</button>':`<button class="btn main wide" data-play="${g.mode}">Play again</button>`}<button class="btn" data-lobby>Back</button></div>
    ${g.bad.length?`<h2>Learn from these</h2><ul class="list">${g.bad.map(([it,v])=>`<li><div class="grow"><div lang="nl">${esc(it.q.replace('___','…'))}</div><div class="small"><span class="bad">${esc(v)}</span>, should be <b class="good">${esc(it.a)}</b></div>${it.x&&!it.card?`<div class="mute small">${esc(it.x)}</div>`:''}</div></li>`).join('')}</ul>`:'<p style="margin-top:22px">No mistakes at all. Schitterend!</p>'}</div>`;
    scrollTo(0,0);const t0=performance.now(),e=$('#rt');(function up(t){const k=Math.min(1,Math.max(0,(t-t0)/900));if(!e.isConnected)return;e.textContent=Math.round(g.r0+d*(1-(1-k)**3));if(k<1)requestAnimationFrame(up)})(t0)}
  // ---- tap or drag a tile
  let drag=null;
  app.addEventListener('pointerdown',e=>{const b=e.target.closest('.tile');if(!b||!G||G.lock||e.button)return;drag={b,x:e.clientX,y:e.clientY,on:false};b.classList.add('up');SFX.lift();try{b.setPointerCapture(e.pointerId)}catch{}});
  app.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.on&&Math.hypot(dx,dy)<8)return;drag.on=true;drag.b.style.transform=`translate(${dx}px, ${dy}px)`;$('#slot')?.classList.toggle('near',e.clientY<$('#tiles').getBoundingClientRect().top)});
  const drop=(e,go)=>{if(!drag)return;const {b,on}=drag;drag=null;b.classList.remove('up');$('#slot')?.classList.remove('near');if(!G||G.lock)return;
    if(go&&(!on||e.clientY<$('#tiles').getBoundingClientRect().top))play(b);else{b.classList.add('fly');b.style.transform='';setTimeout(()=>b.classList.remove('fly'),160)}};
  app.addEventListener('pointerup',e=>drop(e,true));app.addEventListener('pointercancel',e=>drop(e,false));
  app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const x=b.dataset;
    if(x.play)start(x.play);else if('on'in x)next();else if('leave'in x)over(true);else if('lobby'in x)redraw();else if('sound'in x){SFX.toggle();b.textContent='Sound '+(SFX.on?'on':'off')}
    else if(x.tile&&e.detail===0)play(b)});
  addEventListener('keydown',e=>{if(!G||e.repeat)return;if(/^[1-4]$/.test(e.key))play($(`[data-tile="${e.key-1}"]`))});
  return{lobby,streak,rating,mark,quest,active:()=>!!G,stop(){if(G){cancelAnimationFrame(loop);G=null;document.body.classList.remove('gaming')}}}
}
