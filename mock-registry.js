/* Lightweight single source of truth for known assessment IDs and revisions.
   Backup validation does not need to load the reading texts. */
const MockRegistry=(()=>{'use strict';
 const entries=Object.freeze([
  {id:'mock-001',revisions:[1,2]}, {id:'mock-002',revisions:[1,2]},
  {id:'mock-003',revisions:[1]}, {id:'mock-004',revisions:[1,2]}, {id:'mock-005',revisions:[1]}, {id:'mock-006',revisions:[1]}, {id:'mock-007',revisions:[1,2,3]}
 ].map(x=>Object.freeze({...x,revisions:Object.freeze(x.revisions)})));
 const supports=(id,revision)=>entries.some(x=>x.id===id&&x.revisions.includes(revision));
 const choices=()=>[...entries.map(x=>({id:x.id,revision:Math.max(...x.revisions),historical:false})),...entries.flatMap(x=>x.revisions.filter(r=>r!==Math.max(...x.revisions)).map(revision=>({id:x.id,revision,historical:true})))];
 const value=(id,revision)=>id+(revision===1?'':':r'+revision);
 return {entries,supports,choices,value};
})();if(typeof module!=='undefined'&&module.exports)module.exports=MockRegistry;
