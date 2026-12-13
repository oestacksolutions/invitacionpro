'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Shirt, Gift, Copy, Check } from 'lucide-react';
import SobreHero from '@/components/SobreHero';
import CuentaRegresiva from '@/components/CuentaRegresiva';
import SeccionRsvpYPlanilla from '@/components/SeccionRsvpYPlanilla';
const CRONOGRAMA = [{ hora: '21:00', evento: 'Recepción y bienvenida' }, { hora: '22:15', evento: 'Cena e ingreso de Camila' }, { hora: '23:30', evento: 'Vals y brindis' }, { hora: '00:15', evento: '¡Abre la pista y fiesta!' }, { hora: '05:00', evento: 'Cierre del evento' }];
const PALETA = ['#1E293B', '#94A3B8', '#E2E8F0', '#C5A059', '#64748B'];
export default function HomePage() {
  const [copiado, setCopiado] = useState(false);
  const [adminAbierto, setAdminAbierto] = useState(false);
  const aliasDemo = 'CAMILA.QUINCE.OESTACK';
  const copiarAlias = () => { navigator.clipboard.writeText(aliasDemo); setCopiado(true); setTimeout(() => setCopiado(false), 2000); };
  return (
    <main className='min-h-screen bg-[#FAF7F2] text-slate-800'>
      <SobreHero onAbrir={() => {}} />
      <section className='max-w-xl mx-auto px-4 py-12 border-t border-[#C5A059]/20'><CuentaRegresiva fechaObjetivo='2027-03-20T21:00:00' /></section>
      <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className='max-w-xl mx-auto px-4 py-12 text-center'>
        <p className='uppercase tracking-[0.25em] text-xs text-slate-500 mb-1'>Sábado 20 de Marzo · 21:00 hs</p>
        <h2 className='font-script-title text-4xl sm:text-5xl text-[#1E293B] mb-3'>Guardá la fecha</h2>
        <p className='text-sm text-slate-600 max-w-md mx-auto'>Acompañame a celebrar este día tan especial rodeada de familia y amigos.</p>
      </motion.section>
      <section className='bg-[#EEF2F7] py-12 px-4'>
        <div className='max-w-xl mx-auto text-center'>
          <MapPin className='w-6 h-6 text-[#1E293B] mx-auto mb-2' />
          <p className='uppercase tracking-[0.25em] text-xs text-slate-500 mb-1'>El lugar</p>
          <h2 className='font-script-title text-4xl sm:text-5xl text-[#1E293B] mb-2'>Quinta Los Aromos</h2>
          <p className='text-sm text-slate-600 mb-6'>Av. Libertador 1450, Zona Oeste · Buenos Aires</p>
          <a href='https://maps.google.com/?q=Quinta+Los+Aromos+Buenos+Aires' target='_blank' rel='noreferrer' className='inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1E293B] text-white text-xs font-semibold uppercase tracking-wider hover:bg-slate-800 transition'>Ver ubicación en Google Maps</a>
        </div>
      </section>
      <section className='max-w-xl mx-auto px-4 py-12'>
        <div className='text-center mb-8'><Clock className='w-6 h-6 text-[#C5A059] mx-auto mb-2' /><h2 className='font-script-title text-4xl sm:text-5xl text-[#1E293B]'>Cronograma</h2></div>
        <div className='space-y-3'>{CRONOGRAMA.map((c) => (<div key={c.hora} className='flex items-center gap-4 bg-white rounded-xl px-5 py-3.5 shadow-sm border border-[#C5A059]/20'><span className='font-serif-title font-bold text-[#1E293B] text-base'>{c.hora}</span><span className='text-sm text-slate-700'>{c.evento}</span></div>))}</div>
      </section>
      <section className='max-w-xl mx-auto px-4 py-12 text-center border-t border-[#C5A059]/20'>
        <Shirt className='w-6 h-6 text-[#1E293B] mx-auto mb-2' />
        <h2 className='font-script-title text-4xl sm:text-5xl text-[#1E293B] mb-2'>Código de vestimenta</h2>
        <p className='text-sm text-slate-600 mb-5'>Elegante · Evitar tono blanco o celeste pastel</p>
        <div className='flex items-center justify-center gap-3'>{PALETA.map((hex) => (<span key={hex} className='w-8 h-8 rounded-full border-2 border-white shadow' style={{ backgroundColor: hex }} />))}</div>
      </section>
      <section className='max-w-xl mx-auto px-4 py-12'>
        <div className='bg-white rounded-2xl p-6 sm:p-8 text-center shadow-md border border-[#C5A059]/30'>
          <Gift className='w-6 h-6 text-[#C5A059] mx-auto mb-2' />
          <h2 className='font-script-title text-4xl sm:text-5xl text-[#1E293B] mb-2'>Regalo en dinero</h2>
          <p className='text-sm text-slate-600 mb-5'>Si deseás hacerme un regalo, podés transferir directo sin comisiones a:</p>
          <div className='inline-flex items-center gap-3 bg-[#FAF7F2] border border-[#C5A059]/40 rounded-xl px-4 py-2.5 mb-4'><span className='font-mono text-sm font-semibold text-[#1E293B]'>{aliasDemo}</span><button type='button' onClick={copiarAlias} className='inline-flex items-center gap-1 text-xs font-semibold text-[#1E293B] bg-white px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer'>{copiado ? <><Check className='w-3.5 h-3.5 text-emerald-600' /> Copiado</> : <><Copy className='w-3.5 h-3.5 text-[#C5A059]' /> Copiar</>}</button></div>
          <p className='text-xs text-slate-500'>Titular: Camila Carabajal · Banco Provincia</p>
        </div>
      </section>
      <SeccionRsvpYPlanilla adminAbierto={adminAbierto} setAdminAbierto={setAdminAbierto} />
      <footer className='bg-[#0F172A] text-slate-400 text-center py-6 px-4 text-xs border-t border-slate-800 flex flex-col sm:flex-row items-center justify-center gap-3'><span>Modelo Plan a Medida · Desarrollado por <a href='https://oestack.com' target='_blank' rel='noreferrer' className='text-[#E5C785] underline'>Oestack</a></span><button type='button' onClick={() => setAdminAbierto(true)} className='text-slate-400 hover:text-[#E5C785] underline cursor-pointer'>Administrar</button></footer>
    </main>
  );
}
