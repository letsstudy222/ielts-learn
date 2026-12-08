/* Shared answer rules. Only explicit, reviewed alternatives are accepted. */
const ReadingRules = (() => {
 const changedSets = new Set(['cam19-t2','cam16-t1','cam17-t2','cam10-t2','cam19-t4','cam10-t4','cam19-t1','cam18-t1','cam15-t1','cam18-t3']);
 const normalize = value => String(value??'').normalize('NFC').trim().toLowerCase().replace(/[’‘]/g,"'").replace(/[‐‑]/g,'-').replace(/\s+/g,' ');
 const isCorrect = (value,item,type) => {
  const input=normalize(value); if(!input)return false;
  return [item.answer,...(type==='fill'?(item.acceptedAnswers||[]):[])].some(a=>normalize(a)===input);
 };
 const isOld = (record,id) => !!record && changedSets.has(id) && !(record.scoringVersion>=3);
 return {normalize,isCorrect,isOld};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=ReadingRules;
