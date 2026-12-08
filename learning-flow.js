/* Read-only next-action selector. Null means unavailable, never zero. */
const LearningFlow=(()=>{'use strict';
 function choose({mistakes,vocabDue,vocabNew,coverage}){
  if(mistakes>0)return {kind:'mistakes',label:'Ôn câu sai đến hạn',href:'notebook.html',detail:`${mistakes} câu cần tự trả lời lại và ghi nguyên nhân sai.`};
  if(vocabDue>0)return {kind:'vocabDue',label:'Ôn từ đã học đến hạn',href:'context-vocab.html?mode=review',detail:`${vocabDue} thẻ đến hạn; không thêm từ mới vào phiên này.`};
  if(mistakes===null||vocabDue===null||coverage===undefined)return {kind:'unknown',label:'Kiểm tra dữ liệu học',href:'backup.html',detail:'Một phần dữ liệu không đọc được. Chưa thể xác định hàng đợi đã hết; hãy kiểm tra dữ liệu hoặc sao lưu trước khi khôi phục.'};
  if(coverage)return {kind:'practice',label:'Luyện tiếp: '+coverage.label,href:coverage.href,detail:`${coverage.remaining} câu chưa có kết quả trong nhóm. ${coverage.reason==='weak'?'Ưu tiên nhóm có lỗi sai.':'Mở rộng độ phủ dạng bài.'} Có thể gặp lại câu cũ trong nhóm.`};
  if(vocabNew>0)return {kind:'vocabNew',label:'Học từ mới theo ngữ cảnh',href:'context-vocab.html?mode=new',detail:`${vocabNew} thẻ chưa có lịch ôn; chọn một bài hoặc một nhóm nhỏ.`};
  return {kind:'mock',label:'Luyện đề hoặc tiếp tục bài thi',href:'mock.html',detail:'Không còn câu Practice chưa có kết quả hay thẻ đến hạn. Chọn đề chưa xem nếu có; điểm luyện không thay thế đề xác thực.'};
 }
 return {choose};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=LearningFlow;
