/* Read-only recommendations based on self-tagged, currently due notebook cards. */
const StudyRecommendations=(()=>{'use strict';
 const order=['logic','grammar','paraphrase','vocabulary','evidence','instruction','time','careless','other'];
 const family=t=>({multi:'mc',note:'summary',table:'summary',flow:'summary',bank:'summary'}[t]||t);
 const supported=['mc','tfng','ynng','info','headings','features','endings','fill','summary','diagram','short'];
 const routes={
 logic:['Logic Lab','logic.html','Phân biệt điều văn bản khẳng định, phủ định và không đủ căn cứ.'],
 grammar:['Intensive Reading','deep.html?mode=study','Tách chủ ngữ, động từ chính và mệnh đề bổ nghĩa trước khi dịch.'],
 paraphrase:['Paraphrase Lab','deep.html?mode=fresh','Thử giữ nguyên phạm vi, mức chắc chắn và quan hệ giữa các ý. Nếu đã luyện hết, chuyển sang ôn câu sai hoặc chế độ toàn bộ.'],
 vocabulary:['Vocabulary SRS','context-vocab.html','Tự nhớ nghĩa trong ngữ cảnh trước khi mở đáp án.'],
 evidence:['Practice Library','library.html','Tìm đoạn chứa bằng chứng và giải thích vì sao đoạn khác không phù hợp.'],
 instruction:['Practice Library','library.html','Đọc giới hạn từ, số đáp án và yêu cầu dùng từ nguyên văn trước khi làm.'],
 time:['Lịch học 7 ngày','plan.html#week','Luyện một passage có giới hạn thời gian rồi chữa kỹ; không dùng lần làm lại để đo band.'],
 careless:['Sổ câu sai','notebook.html','Kiểm tra chính tả, dạng số ít/số nhiều và việc điền đủ câu trước khi nộp.'],
 other:['Sổ câu sai','notebook.html','Đọc lại ghi chú, tự mô tả lỗi cụ thể rồi chọn cách khắc phục.']};
 function analyze(cards){const counts=new Map(),unseen=new Set();let unclassified=0,total=0;for(const c of Array.isArray(cards)?cards:[]){if(!c||typeof c.id!=='string'||unseen.has(c.id)||!c.r)continue;unseen.add(c.id);total++;const reason=c.r.reason;if(!order.includes(reason)){unclassified++;continue;}if(!counts.has(reason))counts.set(reason,{reason,count:0,types:{}});const x=counts.get(reason);x.count++;const t=family(c.q?.type);if(supported.includes(t))x.types[t]=(x.types[t]||0)+1;}
 const priorities=[...counts.values()].sort((a,b)=>b.count-a.count||order.indexOf(a.reason)-order.indexOf(b.reason)).slice(0,3).map(x=>{const [label,base,action]=routes[x.reason];const type=Object.keys(x.types).sort((a,b)=>x.types[b]-x.types[a]||supported.indexOf(a)-supported.indexOf(b))[0];return {reason:x.reason,count:x.count,label,href:base==='library.html'&&type?base+'?skill='+type:base,action,tentative:x.count<3};});return {total,unclassified,priorities};}
 return {analyze};
})();if(typeof module!=='undefined'&&module.exports)module.exports=StudyRecommendations;
