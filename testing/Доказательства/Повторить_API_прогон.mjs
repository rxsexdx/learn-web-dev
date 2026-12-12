import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const base='http://127.0.0.1:3005';
const results=[];
async function check(id,name,method,url,body,expectedStatuses){
 const response=await fetch(base+url,{method,headers:body!==undefined?{'Content-Type':'application/json'}:{},body:body===undefined?undefined:typeof body==='string'?body:JSON.stringify(body)});
 const raw=await response.text();let data;try{data=JSON.parse(raw);}catch{data=raw;}
 const result={id,name,mode:'API',method,url,request:body??null,expected:expectedStatuses.join('/'),actualStatus:response.status,response:data,status:expectedStatuses.includes(response.status)?'PASS':'FAIL'};
 results.push(result);return data;
}
const categories=await fetch(base+'/api/categories').then(r=>r.json());
const services=await fetch(base+'/api/categories/'+categories[0].id+'/services').then(r=>r.json());
const payload={serviceId:services[0].id,date:{day:17,month:9,year:2026},time:'10:00',name:'Иван',phone:'+7 (999) 000-00-00',comment:'Учебный прогон QA'};
await check('TC-14','Корректный запрос создания записи','POST','/api/booking',payload,[200,201]);
await check('TC-15','Пустое имя запрещено','POST','/api/booking',{...payload,name:''},[400,422]);
await check('TC-16','Латиница в имени запрещена','POST','/api/booking',{...payload,name:'Ivan'},[400,422]);
await check('TC-17','Имя длиной 1 запрещено','POST','/api/booking',{...payload,name:'Я'},[400,422]);
await check('TC-18','Имя длиной 2 допустимо','POST','/api/booking',{...payload,name:'Яя'},[200,201]);
await check('TC-19','Имя длиной 40 допустимо','POST','/api/booking',{...payload,name:'А'.repeat(40)},[200,201]);
await check('TC-20','Имя длиной 41 запрещено','POST','/api/booking',{...payload,name:'А'.repeat(41)},[400,422]);
await check('TC-21','Телефон с 10 цифрами запрещён','POST','/api/booking',{...payload,phone:'+7 (999) 000-00-0'},[400,422]);
await check('TC-22','Телефон с 12 цифрами запрещён','POST','/api/booking',{...payload,phone:'+7 (999) 000-00-000'},[400,422]);
await check('TC-23','Префикс 8 вместо +7 запрещён','POST','/api/booking',{...payload,phone:'8 (999) 000-00-00'},[400,422]);
await check('TC-24','Повреждённый JSON отклоняется','POST','/api/booking','{',[400]);
await check('TC-25','Неизвестная категория возвращает 404','GET','/api/categories/999/services',undefined,[404]);
await check('TC-26','Неполная дата отклоняется','GET',`/api/services/${services[0].id}/slots?day=18&month=0`,undefined,[400]);
const january=await check('TC-27','API отдаёт актуальные слоты января','GET',`/api/services/${services[0].id}/slots?day=18&month=0&year=2027`,undefined,[200]);
const januaryCase=results.find(r=>r.id==='TC-27');
januaryCase.expected='200; date=18.01.2027, слот12:00 занят';
if(january.date?.month!==0||january.date?.year!==2027||january.date?.day!==18||january.slots?.find(s=>s.time==='12:00')?.available!==false)januaryCase.status='FAIL';
await check('TC-28','Пустые имя и телефон запрещены','POST','/api/booking',{...payload,name:'',phone:''},[400,422]);
await check('TC-29','Корректный телефон из 11 цифр принимается','POST','/api/booking',payload,[200,201]);
await check('TC-30','Буквы Ёё в имени принимаются','POST','/api/booking',{...payload,name:'Алёна'},[200,201]);
await fs.writeFile(path.join(root,'qa-api-results.json'),JSON.stringify({date:'2026-12-12',target:'frontend-4-complete',commit:'77573f078e57dcb5dd4ab92fcc1e6a2bd09d2b89',categories,service:services[0],cases:results},null,2));
console.log(JSON.stringify({total:results.length,passed:results.filter(r=>r.status==='PASS').length,failed:results.filter(r=>r.status==='FAIL').length,results:results.map(({id,status,actualStatus})=>({id,status,actualStatus}))},null,2));
