export const paperKey='cca101-test2-v1';
export const historyKey='cca101-test2-history-v1';
export const parts=['1a','1b','2a','2b'];

export function readPaper(){
  const p=JSON.parse(localStorage.getItem(paperKey));
  if(!p)return null;
  if(!Number.isInteger(p.v)||p.v<0||p.v>5||!Number.isFinite(p.deadline)||typeof p.done!=='boolean')throw Error('Invalid paper');
  const answers={},drafts={},marks={},flags={},hand={};
  for(let i=0;i<20;i++){
    const n=p.answers?.[i];
    if(Number.isInteger(n)&&n>=0&&n<4)answers[i]=n;
    if(p.flags?.[i]===true)flags[i]=true;
  }
  for(const id of parts){
    if(typeof p.drafts?.[id]==='string')drafts[id]=p.drafts[id];
    if(p.hand?.[id]===true)hand[id]=true;
    for(let i=0;i<4;i++){
      const value=id.endsWith('a')&&i===0?1:2;
      if(p.marks?.[id+i]===value)marks[id+i]=value;
    }
  }
  return {v:p.v,deadline:p.deadline,done:p.done,answers,drafts,marks,flags,hand,
    mixed:p.mixed===true,untimed:p.untimed===true,marked:p.marked===true,queued:p.queued===true,
    score:Number.isInteger(p.score)&&p.score>=0&&p.score<=20?p.score:null};
}

export function historyRows(){
  try{
    const data=JSON.parse(localStorage.getItem(historyKey));
    if(Array.isArray(data))return data.filter(r=>r&&Number.isInteger(r.v)&&r.v>=0&&r.v<6&&Number.isFinite(r.id)&&
      Number.isInteger(r.a)&&r.a>=0&&r.a<=20&&Number.isInteger(r.b)&&r.b>=0&&r.b<=30).slice(0,6);
  }catch{}
  return [];
}
