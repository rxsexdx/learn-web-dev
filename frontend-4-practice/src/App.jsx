import { useEffect, useState } from 'react';
import { fetchToday, fetchSlots } from './api.js';
import { sameDate, shiftMonth, formatDate } from './data/date.js';
import { Header, Footer, Heading, VisitCard, Calendar, TimeSlots, BottomBar } from './components/Booking.jsx';
export default function App(){
 const [today,setToday]=useState(null),[initialError,setInitialError]=useState(null),[initialRetry,setInitialRetry]=useState(0);
 const [year,setYear]=useState(null),[month,setMonth]=useState(null),[day,setDay]=useState(null),[time,setTime]=useState(null);
 const [slots,setSlots]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(null),[retry,setRetry]=useState(0),[result,setResult]=useState('');
 useEffect(()=>{
   let active=true;
   async function load(){try{const data=await fetchToday();if(!active)return;setToday(data);setYear(data.year);setMonth(data.month);setDay(data.day);setInitialError(null);}catch(e){if(active)setInitialError(e.message);}}
   load();return()=>{active=false;};
 },[initialRetry]);
 useEffect(()=>{
   if(day===null||month===null||year===null)return;
   let active=true;const requested={day,month,year};
   async function load(){setLoading(true);setError(null);try{const response=await fetchSlots(requested);if(!active)return;if(!sameDate(response.date,requested))throw new Error('Сервер вернул другую дату.');setSlots(response.slots);}catch(e){if(active){setError(e.message);setSlots([]);}}finally{if(active)setLoading(false);}}
   load();return()=>{active=false;};
 },[day,month,year,retry]);
 const date=day===null?null:{day,month,year};
 function chooseDay(d){if(d===day)return;setDay(d);setTime(null);setResult('');setError(null);setLoading(true);}
 function move(delta){const next=shiftMonth(year,month,delta);setYear(next.year);setMonth(next.month);setDay(null);setTime(null);setSlots([]);setError(null);setLoading(false);setResult('');}
 const ready=Boolean(date&&time&&!loading&&!error&&slots.some(s=>s.time===time&&s.available));
 return <><Header/><main className="shell"><Heading/>{!today?(initialError?<div className="notice error" role="alert">Не удалось открыть календарь. {initialError}<p><button className="secondary" onClick={()=>{setInitialError(null);setInitialRetry(n=>n+1);}}>Попробовать снова</button></p></div>:<p className="notice" role="status">Загрузка…</p>):<><div className="booking-layout"><VisitCard/><section className="calendar-card" aria-label="Выбор даты и времени"><div className="calendar-content"><Calendar year={year} month={month} day={day} today={today} onDay={chooseDay} onMove={move}/><TimeSlots date={date} slots={slots} time={time} onTime={t=>{setTime(t);setResult('');}} loading={Boolean(date&&loading)} error={error} onRetry={()=>{setLoading(true);setRetry(n=>n+1);}}/></div><BottomBar date={date} time={time} ready={ready} onNext={()=>setResult('Вы выбрали: '+formatDate(date)+' в '+time+'. На следующем шаге можно указать контакты.')}/></section></div>{result&&<p className="notice result" role="status">{result}</p>}</>}</main><Footer/></>;
}
