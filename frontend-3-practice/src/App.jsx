import { useState } from 'react';
import { TODAY, localSlots, shiftMonth, formatDate } from './data/date.js';
import { Header, Footer, Heading, VisitCard, Calendar, TimeSlots, BottomBar } from './components/Booking.jsx';
export default function App(){
 const [year,setYear]=useState(TODAY.year),[month,setMonth]=useState(TODAY.month),[day,setDay]=useState(TODAY.day),[time,setTime]=useState(null),[result,setResult]=useState('');
 const date=day?{day,month,year}:null;
 function chooseDay(d){setDay(d);setTime(null);setResult('');}
 function move(delta){const next=shiftMonth(year,month,delta);setYear(next.year);setMonth(next.month);setDay(null);setTime(null);setResult('');}
 return <><Header/><main className="shell"><Heading/><div className="booking-layout"><VisitCard/><section className="calendar-card" aria-label="Выбор даты и времени"><div className="calendar-content"><Calendar year={year} month={month} day={day} today={TODAY} onDay={chooseDay} onMove={move}/><TimeSlots date={date} slots={day?localSlots(day):[]} time={time} onTime={t=>{setTime(t);setResult('');}}/></div><BottomBar date={date} time={time} ready={Boolean(time)} onNext={()=>setResult('Вы выбрали: '+formatDate(date)+' в '+time+'. На следующем шаге можно указать контакты.')}/></section></div>{result&&<p className="notice result" role="status">{result}</p>}</main><Footer/></>;
}
