(()=>{'use strict';
function reveal(hash){if(!hash||hash==='#')return;let id;try{id=decodeURIComponent(hash.slice(1));}catch{return;}const target=document.getElementById(id);if(!target)return;for(let el=target;el;el=el.parentElement){if(el.tagName==='DETAILS')el.open=true;}const fold=target.querySelector(':scope > details.plan-fold');if(fold)fold.open=true;target.scrollIntoView({block:'start'});}
window.addEventListener('hashchange',()=>reveal(location.hash));document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a)reveal(a.getAttribute('href'));});if(location.hash)requestAnimationFrame(()=>reveal(location.hash));
})();
