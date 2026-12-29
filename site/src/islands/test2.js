import { questions, written } from '../data/test2.js';

import {paperKey,historyKey,parts,readPaper,historyRows} from './paper-state.js';
import {rate, confidence, queue} from './review';
import {u} from '../lib/site';

function app(){
  const $=id=>document.getElementById(id);
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const topics=['Pointers','2D arrays','Functions and arrays'];
  const group=i=>i<10?0:i<18?1:2;
  const path=u('pop/test-2/');
  const concepts=['Address of a variable','Write through a pointer','Address offsets','Array offsets','Postfix operators','Valid pointer operations','Pointer parameters','Equivalent expressions','Pointer distance','Dynamic arrays','Matrix dimensions','Last cell','Diagonal sum','Row or column sum','Matrix parameters','Partial initialization','Border cells','Column maximum','Update array elements','Floating-point mean'];
  function reviewItem(i,v,mixed){
    const concept=questions(v,mixed)[i].concept;
    return {id:(concept?'pop:test2:theory:':'pop:test2:')+i,course:'pop',topic:topics[group(i)],
      title:concept||concepts[i],kind:'quiz',url:path+'?retry='+i+'&v='+v+(concept?'&theory=1':'')};
  }
  let state,timer;
  function drawHistory(){
    const list=$('history').querySelector('ol');
    list.replaceChildren();
    for(const r of historyRows()){
      const li=document.createElement('li');
      li.textContent='Paper '+(r.v+1)+' · '+(r.a+r.b)+'/50 · A '+r.a+'/20 · B '+r.b+'/30';
      list.append(li);
    }
    if(!list.children.length)list.textContent='No fully marked papers yet.';
  }
  drawHistory();
  $('clear-paper').onclick=()=>{
    if(!confirm('Clear the current mock, its drafts and all mock scores on this device? Scheduled review items are kept.'))return;
    try{localStorage.removeItem(paperKey);localStorage.removeItem(historyKey);location.replace(path)}
    catch{$('storage-warning').hidden=false}
  };
  try {state=readPaper()} catch { $('storage-warning').hidden=false; }
  const params=new URLSearchParams(location.search);
  const index=Number(params.get('retry')),variant=Number(params.get('v'));
  if(params.has('retry')&&Number.isInteger(index)&&index>=0&&index<20&&Number.isInteger(variant)&&variant>=0&&variant<6&&(!state||state.done)){
    $('intro').hidden=true;
    const panel=$('retry');
    panel.hidden=false;
    const mixed=params.get('theory')==='1';
    const q=questions(variant,mixed)[index];
    panel.classList.toggle('theory',!!q.concept);
    panel.innerHTML='<h2>'+(q.concept||concepts[index])+'</h2><p>'+esc(q.prompt)+'</p>'+(q.code?'<pre>'+esc(q.code)+'</pre>':'')+'<div class="options"></div><p role="status"></p><div class="conf-host"></div><a href="'+u('review/')+'">Back to review</a> · <a href="'+path+'">Mock papers</a>';
    for(const choice of q.choices){
      const button=document.createElement('button');
      button.textContent=choice;
      panel.querySelector('.options').append(button);
      button.onclick=()=>{
        panel.querySelectorAll('.options button').forEach(b=>b.disabled=true);
        const hit=choice===q.correct;
        panel.querySelector('[role=status]').textContent=(hit?'Correct. ':'Answer: '+q.correct+'. ')+q.why;
        const next=reviewItem(index,(variant+1)%6,mixed);
        if(hit)confidence(panel.querySelector('.conf-host'),o=>rate(next,o));
        else rate(next,'wrong');
      };
    }
    return;
  }
  function save(){
    try {localStorage.setItem(paperKey,JSON.stringify(state));} catch { $('storage-warning').hidden=false; }
  }
  function finish(){
    if(state.done)return;
    state.done=true;
    clearInterval(timer);
    save();
    render();
    window.scrollTo(0,0);
  }
  function tick(){
    const left=Math.ceil((state.deadline-Date.now())/1000);
    if(left<=0){finish();return;}
    $('clock').textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;
  }
  function attempted(id){return state.hand[id]||state.drafts[id]?.trim()}
  function submit(){
    const missing=parts.filter(id=>!attempted(id));
    const msg=[(20-Object.keys(state.answers).length)+' MCQs unanswered',
      missing.length?'Written parts without an attempt: '+missing.join(', '):'All written parts attempted',
      Object.values(state.flags).filter(Boolean).length+' flagged'].join(' · ');
    if(confirm('Submit paper '+(state.v+1)+'? '+msg+'. Answers will be locked.'))finish();
  }
  $('finish').onclick=$('end').onclick=submit;
  function start(untimed){
    if(state&&!confirm('Replace the last attempt and its drafts? Fully marked scores stay in recent results.'))return;
    state={v:Number($('variant').value),deadline:Date.now()+3600000,mixed:true,untimed,done:false,answers:{},drafts:{},marks:{},flags:{},hand:{}};
    save();
    render();
    window.scrollTo(0,0);
  }
  $('start').onclick=()=>start(false);
  $('untimed').onclick=()=>start(true);
  function toggleMap(open){
    $('map').hidden=!open;
    $('jump').setAttribute('aria-expanded',String(open));
  }
  $('jump').onclick=()=>toggleMap($('map').hidden);
  $('map').onclick=e=>{
    if(e.target.tagName==='A'){
      toggleMap(false);
      document.getElementById(e.target.hash.slice(1))?.focus({preventScroll:true});
    }
  };
  function render(){
    const {v,done,answers,drafts,marks}=state;
    const qs=questions(v,state.mixed), tasks=written(v);
    $('intro').hidden=true;
    $('exam').hidden=false;
    $('summary').hidden=!done;
    $('finish').hidden=$('end').hidden=done;
    toggleMap(false);
    $('mark-done').hidden=!done;
    $('marked-status').textContent='';
    const results=[0,0,0],misses=[];
    $('map').innerHTML='<p>✓ Attempted · ★ Flagged</p>'+[...Array.from({length:20},(_,i)=>'mc'+i),...parts.map(id=>'part'+id)].map(id=>'<a href="#'+id+'"></a>').join('')+'<button id="unanswered">Next unanswered</button>';
    $('unanswered').onclick=()=>$('map').querySelector('a:not(.answered)')?.click();
    $('mcqs').innerHTML=qs.map(({prompt,code,choices,correct,why,concept},i)=>{
      const hit=choices[answers[i]]===correct;
      if(hit)results[group(i)]++;else misses.push(i);
      return `<article tabindex="-1" id="mc${i}" class="${concept?'theory':''}">
        ${done?'':`<button class="flag" data-flag="${i}" aria-label="Flag question ${i+1}" aria-pressed="${!!state.flags[i]}">${state.flags[i]?'★ Flagged':'☆ Flag'}</button>`}
        ${concept?'<p class="meta">Theory · '+esc(concept)+'</p>':''}
        <h3 id="label${i}">${i+1}. ${esc(prompt)}</h3>
        ${code?'<pre>'+esc(code)+'</pre>':''}
        <div role="radiogroup" aria-labelledby="label${i}" class="options">${choices.map((s,j)=>`<label class="choice"><input type="radio" value="${j}" name="q${i}" ${answers[i]===j?'checked':''} ${done?'disabled':''}>${'ABCD'[j]} ${concept?'<span>'+esc(s)+'</span>':'<code>'+esc(s)+'</code>'}</label>`).join('')}</div>
        ${done?`<p class="feedback"><b class="${hit?'right':'wrong'}">${hit?'Correct':answers[i]===undefined?'Unanswered':'Incorrect'} · ${'ABCD'[choices.indexOf(correct)]}</b> <code>${esc(correct)}</code><br>${esc(why)}</p>`:''}
      </article>`;
    }).join('');
    $('written').innerHTML=tasks.map(({title,parts},i)=>`<h3>${i+1}. ${title} · 15 marks</h3>`+parts.map(([prompt,model,rubric],j)=>{
      const id=`${i+1}${'ab'[j]}`;
      return `<article tabindex="-1" id="part${id}">
        <label for="${id}"><b class="points">${id} · ${7+j} marks</b></label>
        <p>${esc(prompt.split('\n')[0])}</p>${prompt.includes('\n')?`<pre>${esc(prompt.slice(prompt.indexOf('\n')+1))}</pre>`:''}
        <textarea rows="8" id="${id}" spellcheck="false" placeholder="Write C++ here or work on paper" ${done?'readonly':''}></textarea>
        ${done?'':`<label class="hand"><input type="checkbox" data-hand="${id}" ${state.hand[id]?'checked':''}> Answered on paper</label>`}
        ${done?`<h4>One possible solution</h4><pre>${esc(model)}</pre><div class="rubric">${rubric.map((line,t)=>{
          const k=id+t, value=t===0&&!j?1:2;
          return `<label><input type="checkbox" value="${value}" id="${k}" ${marks[k]?'checked':''}> ${line} (+${value})</label>`;
        }).join('')}</div>`:''}
      </article>`;
    }).join('')).join('');
    document.querySelectorAll('#written textarea').forEach(el=>el.value=drafts[el.id]||'');
    const score=results.reduce((a,b)=>a+b,0);
    const writtenScore=()=>Object.values(marks).reduce((a,b)=>a+b,0);
    function update(){
      const b=writtenScore();
      $('count').textContent=done?(state.marked?'A '+score+'/20 · B '+b+'/30':'Part A '+score+'/20 · Part B pending'):'Paper '+(v+1)+' · '+Object.keys(answers).length+'/20 MCQs';
      if(done){
        $('clock').textContent=state.marked?(score+b)+'/50':'Review';
        $('mark-done').textContent=state.marked?'Edit marking':'Confirm Part B · '+b+'/30';
        $('marked-status').textContent=state.marked?'Final practice score '+(score+b)+'/50 including self-assessment.':'Check all four parts before confirming your total.';
        document.querySelectorAll('.rubric input').forEach(el=>el.disabled=!!state.marked);
      }
      $('map').querySelectorAll('a').forEach((a,i)=>{
        const has=i<20?answers[i]!==undefined:attempted(parts[i-20]);
        const flag=state.flags[i];
        a.className=(has?'answered ':'')+(flag?'flagged':'');
        a.textContent=(flag?'★':has?'✓ ':'')+(i<20?i+1:parts[i-20]);
        a.setAttribute('aria-label','Question '+(i<20?i+1:parts[i-20])+(has?', attempted':', unanswered')+(flag?', flagged':''));
      });
      $('unanswered').hidden=done||!$('map').querySelector('a:not(.answered)');
    }
    $('mcqs').onclick=e=>{
      const btn=e.target.closest('[data-flag]');
      if(done||!btn)return;
      const i=btn.dataset.flag;
      state.flags[i]=!state.flags[i];
      btn.setAttribute('aria-pressed',String(state.flags[i]));
      btn.textContent=state.flags[i]?'★ Flagged':'☆ Flag';
      save();update();
    };
    $('exam').oninput=e=>{
      const el=e.target;
      if(done){
        if(!state.marked&&el.closest('.rubric'))marks[el.id]=el.checked?Number(el.value):0;
      }else{
        if(!state.untimed&&Date.now()>=state.deadline){finish();return;}
        if(el.type==='radio')answers[el.name.slice(1)]=Number(el.value);
        if(el.tagName==='TEXTAREA')drafts[el.id]=el.value;
        if(el.dataset.hand)state.hand[el.dataset.hand]=el.checked;
      }
      save();update();
    };
    update();
    if(!done){
      if(state.untimed)$('clock').textContent='Untimed';
      else{timer=setInterval(tick,1000);tick()}
      return;
    }
    state.score=score;
    save();
    $('mark-done').onclick=()=>{
      const b=writtenScore();
      if(!state.marked&&!confirm('Finish marking all four parts with '+b+'/30?'))return;
      state.marked=!state.marked;
      const rows=historyRows().filter(row=>row.id!==state.deadline);
      if(state.marked)rows.unshift({id:state.deadline,v,a:score,b});
      try{localStorage.setItem(historyKey,JSON.stringify(rows.slice(0,6)))}catch{$('storage-warning').hidden=false}
      save();update();drawHistory();
    };
    const theoryScore=qs.filter((q,i)=>q.concept&&!misses.includes(i)).length;
    $('summary').innerHTML=`<h2>Paper ${v+1} · review</h2>
      ${state.mixed?`<p><b>Theory ${theoryScore}/6</b> · Code and calculations ${score-theoryScore}/14</p>`:''}
      <p>${topics.map((topic,i)=>topic+' '+results[i]+'/'+[10,8,2][i]).join(' · ')}</p>
      <p><a href="#part-b">Check Part B</a> against the solutions. The total includes your self-assessment once you confirm all four parts.</p>
      ${misses.length?'<p>Review missed questions · '+misses.map(i=>'<a href="#mc'+i+'">'+(i+1)+'</a>').join(' · ')+'</p><button id="schedule">Add missed questions to review</button>':''}
      <button id="again">Choose another paper</button>`;
    if(misses.length){
      const schedule=$('schedule');
      const saved=()=>{schedule.textContent='Added to review';schedule.disabled=true};
      if(state.queued)saved();
      schedule.onclick=()=>{
        const items=misses.map(i=>reviewItem(i,(v+1)%6,state.mixed));
        items.forEach(item=>rate(item,'wrong'));
        if(items.every(item=>queue().some(r=>r.id===item.id))){
          state.queued=true;save();saved();
        }else $('storage-warning').hidden=false;
      };
    }
    $('again').onclick=()=>{
      $('variant').value=String((v+1)%6);
      $('intro').hidden=false;
      $('exam').hidden=true;

      window.scrollTo(0,0);
    };
  }
  if(state){
    render();
    if(location.hash==='#part-b')$('part-b').scrollIntoView();
  }
}
app();
