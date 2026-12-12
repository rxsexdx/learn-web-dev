import test from 'node:test';
import assert from 'node:assert/strict';
import {fetchToday,fetchSlots} from '../frontend-4-practice/src/api.js';
async function usingFetch(mock,run){const original=globalThis.fetch;globalThis.fetch=mock;try{await run();}finally{globalThis.fetch=original;}}
test('today приходит от API',async()=>usingFetch(async url=>{assert.equal(url,'/api/booking/today');return Response.json({day:17,month:11,year:2026});},async()=>assert.deepEqual(await fetchToday(),{day:17,month:11,year:2026})));
test('январь отправляется как month=0',async()=>usingFetch(async url=>{assert.equal(url,'/api/slots?day=1&month=0&year=2027');return Response.json({date:{day:1,month:0,year:2027},slots:[]});},async()=>assert.equal((await fetchSlots({day:1,month:0,year:2027})).date.month,0)));
test('ошибка JSON-сервера передаётся вызывающему коду',async()=>usingFetch(async()=>Response.json({error:'Временно недоступно'},{status:500}),async()=>assert.rejects(fetchToday(),/Временно недоступно/)));
test('не-JSON ошибка не превращается в успех или вечную загрузку',async()=>usingFetch(async()=>new Response('Unavailable',{status:503}),async()=>assert.rejects(fetchToday(),/HTTP error 503/)));
