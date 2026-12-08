/* Pure planning rules; scores are self-reported, not certified. */
(function(root){
'use strict';
const sources={bc:'British Council — Academic Reading',ielts:'IELTS.org — đề đủ 40 câu',cambridge:'Cambridge IELTS Academic — bản sở hữu hợp pháp',other:'Nguồn khác / chưa xác minh'};
const levels=[
 {max:22,name:'Xây nền',weights:[15,45,30,10],focus:'Đọc câu dài, xác định chủ ngữ/động từ, từ vựng theo ngữ cảnh. Chưa ép tốc độ.'},
 {max:29,name:'Củng cố kỹ năng',weights:[25,40,25,10],focus:'Tìm bằng chứng, phân biệt NOT GIVEN, luyện paraphrase và dạng câu yếu.'},
 {max:32,name:'Bứt phá band 7',weights:[35,40,15,10],focus:'Giảm lỗi suy luận, luyện passage có giờ và phân tích phương án nhiễu.'},
 {max:34,name:'Ổn định mục tiêu 7.5',weights:[40,40,15,5],focus:'Chữa lỗi nhỏ, kiểm tra giới hạn từ, quản lý thời gian và độ chính xác.'},
 {max:40,name:'Duy trì mức mục tiêu',weights:[40,35,20,5],focus:'Dùng đề mới để xác nhận độ ổn định; không học thuộc đáp án.'}
];
const norm=s=>String(s??'').normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
function valid(r){return r&&typeof r.id==='string'&&Object.hasOwn(sources,r.source)&&typeof r.title==='string'&&r.title.trim().length>0&&r.title.length<=120&&Number.isInteger(r.score)&&r.score>=0&&r.score<=40&&Number.isInteger(r.minutes)&&r.minutes>=1&&r.minutes<=180&&typeof r.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&!isNaN(Date.parse(r.date))&&typeof r.first==='boolean'&&typeof r.complete==='boolean'&&typeof r.independent==='boolean';}
function key(r){return r.source+'|'+norm(r.title);}
function eligible(r){return valid(r)&&r.source!=='other'&&r.minutes<=60&&r.first&&r.complete&&r.independent;}
function analyze(records){const all=Array.isArray(records)?records.filter(valid).slice():[]; all.sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id));const seen=new Set(),qualified=[];for(const r of all){if(!eligible(r)||seen.has(key(r)))continue;seen.add(key(r));qualified.push(r);}const last=qualified.slice(-5),scores=last.map(r=>r.score).sort((a,b)=>a-b);const n=scores.length;const median=n?(scores[(n-1)>>1]+scores[n>>1])/2:null;return {qualified,last,median,level:median===null?null:levels.find(l=>median<=l.max),ready:n===5&&last.every(r=>r.score>=35)};}
function allocation(level,minutes){const weights=(level||levels[0]).weights;const raw=weights.map(w=>minutes*w/100),out=raw.map(Math.floor);let remain=minutes-out.reduce((a,b)=>a+b,0);const order=raw.map((v,i)=>({i,f:v-out[i]})).sort((a,b)=>b.f-a.f);for(let j=0;j<remain;j++)out[order[j].i]++;return out;}
const api={sources,levels,valid,key,eligible,analyze,allocation};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.StudyPlan=api;
})(typeof globalThis!=='undefined'?globalThis:this);
