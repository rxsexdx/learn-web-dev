export const TODAY = { day: 17, month: 11, year: 2026 };
export const MONTHS = ['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
export const WEEKDAYS = ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
export function stamp(date) { return Date.UTC(date.year,date.month,date.day); }
export function sameDate(a,b) { return Boolean(a && b && stamp(a)===stamp(b)); }
export function isSelectable(date,today) { return stamp(date)>=stamp(today); }
export function makeMonthGrid(year,month) {
  const first=(new Date(Date.UTC(year,month,1)).getUTCDay()+6)%7;
  const count=new Date(Date.UTC(year,month+1,0)).getUTCDate();
  const size=Math.ceil((first+count)/7)*7;
  return Array.from({length:size},(_,i)=>i>=first && i<first+count ? i-first+1 : null);
}
export function shiftMonth(year,month,delta) { const d=new Date(Date.UTC(year,month+delta,1)); return {year:d.getUTCFullYear(),month:d.getUTCMonth()}; }
export function formatDate(date) { return new Intl.DateTimeFormat('ru-RU',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(stamp(date))); }
export function localSlots(day) { return ['09:00','10:00','10:30','11:30','12:00','13:00','14:30','15:00','16:00','17:30','18:00','19:00'].map((time,i)=>({time,available:(i+day)%5!==0})); }
