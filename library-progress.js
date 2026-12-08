/* Practice-only analytics; distinct question latest attempts, no band estimation. */
const LibraryProgress=(()=>{
 const key='ielts_original_library_v1';
 const types=['mc','tfng','ynng','info','headings','features','endings','fill','summary','diagram','short'];
 const family=t=>({multi:'mc',note:'summary',table:'summary',flow:'summary',bank:'summary'}[t]||t);
 const labels={mc:'Multiple Choice',tfng:'True / False / Not Given',ynng:'Yes / No / Not Given',info:'Matching Information',headings:'Matching Headings',features:'Matching Features',endings:'Matching Sentence Endings',fill:'Sentence Completion',summary:'Summary / Note / Table / Flow-chart',diagram:'Diagram Label Completion',short:'Short-answer Questions'};
 function analyze(data,records){
  const rows=types.map(type=>({type,label:labels[type],available:0,seen:0,correct:0,wrong:0,rate:null})),byType=new Map(rows.map(r=>[r.type,r])),latest=new Map();
  for(const p of data.passages){const questions=new Map(p.questions.map(q=>[q.id,q]));for(const q of questions.values())byType.get(family(q.type)).available++;
   for(const [recordKey,r] of Object.entries(records&&typeof records==='object'?records:{})){if(recordKey!==p.id&&!recordKey.startsWith(p.id+':'))continue;
    if(!r||r.revision!==p.revision||!Array.isArray(r.items)||!Number.isFinite(Date.parse(r.date)))continue;
    const scope=recordKey===p.id?p.questions:p.questions.filter(q=>q.type===recordKey.slice(p.id.length+1));
    const valid=new Set(scope.map(q=>q.id));
    if(!scope.length||r.total!==scope.length||r.items.length!==scope.length||new Set(r.items.map(i=>i?.id)).size!==scope.length||!r.items.every(i=>i&&valid.has(i.id)&&typeof i.correct==='boolean')||r.items.filter(i=>i.correct).length!==r.correct)continue;
    const date=Date.parse(r.date);
    for(const item of r.items){const id=p.id+':'+item.id,prev=latest.get(id);if(!prev||date>prev.date||(date===prev.date&&recordKey!==p.id))latest.set(id,{date,type:family(questions.get(item.id).type),correct:item.correct});}
   }
  }
  for(const i of latest.values()){const r=byType.get(i.type);r.seen++;if(i.correct)r.correct++;else r.wrong++;}
  for(const r of rows)if(r.seen)r.rate=r.correct/r.seen;
  const priority=rows.filter(r=>r.seen>=5&&r.wrong>0).sort((a,b)=>b.wrong-a.wrong||a.rate-b.rate||types.indexOf(a.type)-types.indexOf(b.type));
  return {rows,priority,seen:latest.size,seenIds:[...latest.keys()]};
 }
 // Breadth is measured separately from weakness. "Unseen" means no valid stored result,
 // not proof that the learner has never read the passage.
 function mockCoverage(tests){
  const counts=new Map(types.map(t=>[t,0]));
  for(const test of tests)for(const p of test.passages)for(const q of p.questions){const t=family(q.type);if(!counts.has(t))throw Error("Unknown mock question type");counts.set(t,counts.get(t)+1);}
  return types.map(type=>({type,label:labels[type],count:counts.get(type)}));
 }
 function nextCoverage(analysis){
  const rows=analysis.rows.filter(r=>r.available>r.seen);
  const weak=analysis.priority.find(r=>r.available>r.seen);
  const pick=weak||rows.sort((a,b)=>a.seen/a.available-b.seen/b.available||a.available-b.available||types.indexOf(a.type)-types.indexOf(b.type))[0];
  if(!pick)return null;
  return {type:pick.type,label:pick.label,seen:pick.seen,available:pick.available,remaining:pick.available-pick.seen,reason:weak?'weak':'coverage',href:'library.html?skill='+encodeURIComponent(pick.type)+'&fresh=1'};
 }
 function store(records,id,next){const out={...records},old=out[id];if(old&&old.revision!==next.revision){const archive=id+"@r"+old.revision;let k=archive,i=2;while(Object.hasOwn(out,k))k=archive+"-"+i++;out[k]=old;}out[id]=next;return out;}
 return {key,types,family,labels,analyze,mockCoverage,nextCoverage,store};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=LibraryProgress;
