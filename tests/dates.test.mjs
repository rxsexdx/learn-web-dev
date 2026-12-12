import test from 'node:test';
import assert from 'node:assert/strict';
import {makeMonthGrid,shiftMonth,isSelectable,sameDate,localSlots} from '../frontend-3-practice/src/data/date.js';
test('февраль високосного года и понедельник в начале недели',()=>{const a=makeMonthGrid(2028,1);assert.equal(a.filter(Boolean).length,29);assert.equal(a[1],1);assert.equal(a.length%7,0);});
test('декабрь переходит в январь следующего года и обратно',()=>{assert.deepEqual(shiftMonth(2026,11,1),{year:2027,month:0});assert.deepEqual(shiftMonth(2027,0,-1),{year:2026,month:11});});
test('сегодня и будущее доступны, прошлое недоступно',()=>{const t={day:17,month:11,year:2026};assert.ok(isSelectable(t,t));assert.ok(!isSelectable({...t,day:16},t));assert.ok(isSelectable({day:1,month:0,year:2027},t));});
test('сравнение даты учитывает месяц и год',()=>{assert.ok(sameDate({day:1,month:0,year:2027},{day:1,month:0,year:2027}));assert.ok(!sameDate({day:1,month:0,year:2027},{day:1,month:1,year:2027}));});
test('наборы свободных слотов зависят от дня',()=>{assert.notDeepEqual(localSlots(17),localSlots(18));assert.ok(localSlots(17).some(s=>!s.available));});
