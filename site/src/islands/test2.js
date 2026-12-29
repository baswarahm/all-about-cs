import { questions, written } from '../data/test2.js';

function app(){
  const $=id=>document.getElementById(id);
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const key='cca101-test2-v1';
  let state,timer;
  try { state=JSON.parse(localStorage.getItem(key)); } catch { $('storage-warning').hidden=false; }
  function save(){
    try {localStorage.setItem(key,JSON.stringify(state));} catch { $('storage-warning').hidden=false; }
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
  function submit(){
    if(confirm(`Submit paper ${state.v+1}? ${20-Object.keys(state.answers).length} MCQs unanswered. Your answers will be locked.`)) finish();
  }
  $('finish').onclick=$('end').onclick=submit;
  $('start').onclick=()=>{
    state={v:Number($('variant').value),deadline:Date.now()+3600000,done:false,answers:{},drafts:{},marks:{}};
    save();
    render();
    window.scrollTo(0,0);
  };
  const topics=['Pointers','2D arrays','Functions and arrays'];
  const group=i=>i<10?0:i<18?1:2;
  function render(){
    const {v,done,answers,drafts,marks}=state;
    const qs=questions(v), tasks=written(v);
    $('intro').hidden=true;
    $('exam').hidden=false;
    $('summary').hidden=!done;
    $('finish').hidden=$('end').hidden=done;
    const results=[0,0,0];
    $('mcqs').innerHTML=qs.map(({prompt,code,choices,correct,why},i)=>{
      const hit=choices[answers[i]]===correct;
      if(hit)results[group(i)]++;
      return `<article id="mc${i}">
        <h3 id="label${i}">${i+1}. ${esc(prompt)}</h3>
        <pre>${esc(code)}</pre>
        <div role="radiogroup" aria-labelledby="label${i}" class="options">${choices.map((s,j)=>`<label class="choice"><input type="radio" value="${j}" name="q${i}" ${answers[i]===j?'checked':''} ${done?'disabled':''}>${'ABCD'[j]} <code>${esc(s)}</code></label>`).join('')}</div>
        ${done?`<p class="feedback"><b class="${hit?'right':'wrong'}">${hit?'Correct':answers[i]===undefined?'Unanswered':'Incorrect'} · ${'ABCD'[choices.indexOf(correct)]}</b> <code>${esc(correct)}</code><br>${esc(why)}</p>`:''}
      </article>`;
    }).join('');
    $('written').innerHTML=tasks.map(({title,parts},i)=>`<h3>${i+1}. ${title} · 15 marks</h3>`+parts.map(([prompt,model,rubric],j)=>{
      const id=`${i+1}${'ab'[j]}`;
      return `<article>
        <label for="${id}"><b class="points">${id} · ${7+j} marks</b></label>
        <p>${esc(prompt.split('\n')[0])}</p>${prompt.includes('\n')?`<pre>${esc(prompt.slice(prompt.indexOf('\n')+1))}</pre>`:''}
        <textarea rows="8" id="${id}" spellcheck="false" placeholder="Write C++ here or work on paper" ${done?'readonly':''}></textarea>
        ${done?`<h4>One possible solution</h4><pre>${esc(model)}</pre><div class="rubric">${rubric.map((line,t)=>{
          const k=id+t, value=t===0&&!j?1:2;
          return `<label><input type="checkbox" value="${value}" id="${k}" ${marks[k]?'checked':''}> ${line} (+${value})</label>`;
        }).join('')}</div>`:''}
      </article>`;
    }).join('')).join('');
    document.querySelectorAll('#written textarea').forEach(el=>el.value=drafts[el.id]||'');
    const score=results.reduce((a,b)=>a+b,0);
    function update(){
      const b=Object.values(marks).reduce((a,b)=>a+b,0);
      $('count').textContent=done?`A ${score}/20 · B ${b}/30`:`Paper ${v+1} · ${Object.keys(answers).length}/20 MCQs`;
      if(done)$('clock').textContent=`${score+b}/50`;
    }
    $('exam').oninput=e=>{
      const el=e.target;
      if(done){
        if(el.type==='checkbox')marks[el.id]=el.checked?Number(el.value):0;
      }else{
        if(Date.now()>=state.deadline){finish();return;}
        if(el.type==='radio')answers[el.name.slice(1)]=Number(el.value);
        if(el.tagName==='TEXTAREA')drafts[el.id]=el.value;
      }
      save();
      update();
    };
    update();
    if(!done){
      timer=setInterval(tick,1000);
      tick();
      return;
    }
    $('summary').innerHTML=`<h2>Paper ${v+1} · review</h2>
      <p>${topics.map((topic,i)=>`${topic} ${results[i]}/${[10,8,2][i]}`).join(' · ')}</p>
      <p>Part B starts at zero. <a href="#part-b">Mark your code</a> by ticking each criterion you met. Equivalent solutions count. The total above includes your self-assessment.</p>
      <button id="again">Choose another paper</button>`;
    $('again').onclick=()=>{
      $('variant').value=String((v+1)%6);
      $('intro').hidden=false;
      $('exam').hidden=true;
      $('start').textContent='Start 60 minutes and replace last result';
      window.scrollTo(0,0);
    };
  }
  if(state)render();
}
app();
