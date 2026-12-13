'use client';
import { useEffect, useState } from 'react';
import { CalendarPlus } from 'lucide-react';
export default function CuentaRegresiva({ fechaObjetivo }) {
  const [tiempo, setTiempo] = useState({ dias: 0, horas: 0, minutos: 0, segundos: 0 });
  useEffect(() => {
    const target = new Date(fechaObjetivo).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setTiempo({ dias: Math.floor(diff / 86400000), horas: Math.floor((diff / 3600000) % 24), minutos: Math.floor((diff / 60000) % 60), segundos: Math.floor((diff / 1000) % 60) });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [fechaObjetivo]);
  const bloques = [{ label: 'Días', val: tiempo.dias }, { label: 'Horas', val: tiempo.horas }, { label: 'Min', val: tiempo.minutos }, { label: 'Seg', val: tiempo.segundos }];
  const calUrl = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('XV Años de Camila') + '&dates=20270320T210000/20270321T050000&location=' + encodeURIComponent('Quinta Los Aromos, Buenos Aires');
  return (
    <div className='text-center'>
      <p className='uppercase tracking-[0.25em] text-xs text-slate-500 mb-2'>Falta muy poco</p>
      <h2 className='font-script-title text-4xl sm:text-5xl text-[#1E293B] mb-6'>La cuenta regresiva</h2>
      <div className='grid grid-cols-4 gap-2.5 sm:gap-4 max-w-sm mx-auto mb-8'>
        {bloques.map((b) => (<div key={b.label} className='bg-white rounded-xl py-3 px-2 shadow-sm border border-[#C5A059]/25'><div className='font-serif-title text-2xl sm:text-3xl font-semibold text-[#1E293B]'>{String(b.val).padStart(2, '0')}</div><div className='text-[11px] uppercase tracking-wider text-slate-500 mt-1'>{b.label}</div></div>))}
      </div>
      <a href={calUrl} target='_blank' rel='noreferrer' className='inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1E293B] text-white text-xs font-medium tracking-wider uppercase hover:bg-slate-800 transition'><CalendarPlus className='w-4 h-4 text-[#C5A059]' /> Agendar en Google Calendar</a>
    </div>
  );
}
