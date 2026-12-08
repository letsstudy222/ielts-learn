(()=>{'use strict';const box=document.getElementById('learningFlow');if(!box)return;
 const n=(tag,text)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;return e;};
 const read=(key,parse)=>{try{return parse(localStorage.getItem(key));}catch{return null;}};
 const obj=(raw,valid)=>{const v=raw===null?{}:JSON.parse(raw);if(!v||typeof v!=='object'||Array.isArray(v)||!Object.values(v).every(valid))throw Error('invalid');return v;};
 function render(){const day=ErrorNotebook.today(),data={passages:[...DashboardData.library.passages,...MockCatalog.passages]};
  const nr=read(ErrorNotebook.key,ErrorNotebook.read),vr=read('ielts_context_vocab_v1',r=>obj(r,ContextSRS.valid)),pr=read(LibraryProgress.key,r=>obj(r,v=>v&&Number.isInteger(v.revision)&&Number.isInteger(v.correct)&&Number.isInteger(v.total)&&v.correct>=0&&v.correct<=v.total&&Number.isFinite(v.seconds)&&v.seconds>=0));
  const cards=DashboardData.cards,mistakes=nr===null?null:ErrorNotebook.queue(data,nr,day).length,vocabDue=vr===null?null:ContextSRS.queue(cards,vr,day,'','review').length,vocabNew=vr===null?null:ContextSRS.queue(cards,vr,day,'','new').length,coverage=pr===null?undefined:LibraryProgress.nextCoverage(LibraryProgress.analyze(DashboardData.library,pr));
  const action=LearningFlow.choose({mistakes,vocabDue,vocabNew,coverage});box.replaceChildren();
  const lead=n('div');lead.className='flow-lead';lead.append(n('strong','Gợi ý ưu tiên: '+action.label),n('p',action.detail));const a=n('a','Mở hoạt động →');a.href=action.href;lead.append(a);box.append(lead);
  const stats=n('div');stats.className='stats';stats.id='tasks';for(const [label,count,href] of [['Câu sai đến hạn',mistakes,'notebook.html'],['Từ đã học đến hạn',vocabDue,'context-vocab.html?mode=review'],['Từ mới chưa học',vocabNew,'context-vocab.html?mode=new']]){const cell=n('div'),link=n('a',label);link.href=href;cell.append(link,n('strong',count===null?'Không đọc được':String(count)));stats.append(cell);}box.append(stats);
  const note=n('p','Ưu tiên ôn trước khi mở bài mới; đây là gợi ý, không phải hạn mức bắt buộc. Nếu đang làm Mock, hãy hoàn thành bài trước. Dữ liệu chỉ đọc, không tự đổi lịch hoặc điểm.');note.className='muted';box.append(note);
 }
 render();window.addEventListener('pageshow',render);window.addEventListener('storage',e=>{if(e.key===null||[ErrorNotebook.key,LibraryProgress.key,'ielts_context_vocab_v1'].includes(e.key))render();});document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});
})();
