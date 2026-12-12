(() => {
"use strict";

const TODAY = { day: 17, month: 11, year: 2026 };
const MONTHS = ['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
const WEEKDAYS = ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
function stamp(date) { return Date.UTC(date.year,date.month,date.day); }
function sameDate(a,b) { return Boolean(a && b && stamp(a)===stamp(b)); }
function isSelectable(date,today) { return stamp(date)>=stamp(today); }
function makeMonthGrid(year,month) {
  const first=(new Date(Date.UTC(year,month,1)).getUTCDay()+6)%7;
  const count=new Date(Date.UTC(year,month+1,0)).getUTCDate();
  const size=Math.ceil((first+count)/7)*7;
  return Array.from({length:size},(_,i)=>i>=first && i<first+count ? i-first+1 : null);
}
function shiftMonth(year,month,delta) { const d=new Date(Date.UTC(year,month+delta,1)); return {year:d.getUTCFullYear(),month:d.getUTCMonth()}; }
function formatDate(date) { return new Intl.DateTimeFormat('ru-RU',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(stamp(date))); }
function localSlots(day) { return ['09:00','10:00','10:30','11:30','12:00','13:00','14:30','15:00','16:00','17:30','18:00','19:00'].map((time,i)=>({time,available:(i+day)%5!==0})); }

const state={year:TODAY.year,month:TODAY.month,day:TODAY.day,time:null};
const $=id=>document.getElementById(id);
function render(){
  $('month-title').textContent=MONTHS[state.month]+' '+state.year;
  const date=state.day?{day:state.day,month:state.month,year:state.year}:null;
  $('days').replaceChildren(...makeMonthGrid(state.year,state.month).map(day=>{
    const el=document.createElement(day?'button':'span');
    if(!day){el.className='blank';el.setAttribute('aria-hidden','true');return el;}
    const d={day,month:state.month,year:state.year};
    el.className='day'+(day===state.day?' selected':'')+(sameDate(d,TODAY)?' today':'');
    el.textContent=day;el.disabled=!isSelectable(d,TODAY);
    el.setAttribute('aria-label',formatDate(d));el.setAttribute('aria-pressed',String(day===state.day));
    el.addEventListener('click',()=>{state.day=day;state.time=null;$('result').hidden=true;render();});return el;
  }));
  $('slot-date').textContent=date?formatDate(date):'Выберите день в календаре';
  $('slots').replaceChildren(...(date?localSlots(date.day):[]).map(slot=>{
    const el=document.createElement('button');el.className='slot'+(state.time===slot.time?' selected':'');el.textContent=slot.time;
    el.disabled=!slot.available;el.setAttribute('aria-label',slot.time+(slot.available?' — свободно':' — занято'));el.setAttribute('aria-pressed',String(state.time===slot.time));
    el.addEventListener('click',()=>{state.time=slot.time;$('result').hidden=true;render();});return el;
  }));
  $('summary').textContent=date?formatDate(date)+(state.time?' · '+state.time:' · выберите время'):'Выберите дату и время';
  $('continue').disabled=!state.time;
}
function move(delta){Object.assign(state,shiftMonth(state.year,state.month,delta),{day:null,time:null});$('result').hidden=true;render();}
$('prev-month').addEventListener('click',()=>move(-1));$('next-month').addEventListener('click',()=>move(1));
$('continue').addEventListener('click',()=>{if(!state.time)return;$('result').textContent='Вы выбрали: '+formatDate({day:state.day,month:state.month,year:state.year})+' в '+state.time+'. На следующем шаге можно указать контакты.';$('result').hidden=false;});
render();
})();
