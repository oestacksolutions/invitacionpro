'use client';
import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { UserPlus, Trash2, CheckCircle2 } from 'lucide-react';
import SeccionMusica from './SeccionMusica';
import PanelAdminPlanilla from './PanelAdminPlanilla';
const MENUS = ['Ninguno', 'Celíaco / Sin TACC', 'Vegano', 'Vegetariano', 'Menú infantil'];
export default function SeccionRsvpYPlanilla({ adminAbierto, setAdminAbierto }) {
  const [invitados, setInvitados] = useState([]);
  const [autenticado, setAutenticado] = useState(false);
  const [titular, setTitular] = useState({ nombre_completo: '', asiste: true, menu_especial: 'Ninguno', canciones_sugeridas: [] });
  const [acompanantes, setAcompanantes] = useState([]);
  const [enviando, setEnviando] = useState(false);
  const [confirmadoMsg, setConfirmadoMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  useEffect(() => { fetch('/api/rsvp').then((r) => r.json()).then((d) => { if (d.invitados) setInvitados(d.invitados); }).catch(() => {}); }, []);
  const agregarExtra = () => { if (acompanantes.length >= 5) return; setAcompanantes([...acompanantes, { nombre_completo: '', asiste: true, menu_especial: 'Ninguno' }]); };
  const quitarExtra = (idx) => setAcompanantes(acompanantes.filter((_, i) => i !== idx));
  const actualizarExtra = (idx, campo, val) => setAcompanantes(acompanantes.map((a, i) => (i === idx ? { ...a, [campo]: val } : a)));
  const handleSubmit = async (e) => {
    e.preventDefault(); setErrorMsg(''); setConfirmadoMsg('');
    if (titular.nombre_completo.trim().length < 3) { setErrorMsg('Ingresá tu nombre y apellido.'); return; }
    setEnviando(true);
    try {
      const payloadTitular = { ...titular, cancion_sugerida: Array.isArray(titular.canciones_sugeridas) && titular.canciones_sugeridas.length > 0 ? titular.canciones_sugeridas.join(' · ') : null };
      const res = await fetch('/api/rsvp', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ titular: payloadTitular, acompanantes }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error');
      setInvitados((prev) => [...(data.invitados || []), ...prev]);
      setTitular({ nombre_completo: '', asiste: true, menu_especial: 'Ninguno', canciones_sugeridas: [] });
      setAcompanantes([]); setConfirmadoMsg('¡Confirmación registrada!');
      confetti({ particleCount: 70, spread: 65, origin: { y: 0.7 } });
    } catch (err) { setErrorMsg(err.message); } finally { setEnviando(false); }
  };
  return (
    <>
      <section className='max-w-xl mx-auto px-4 py-12'>
        <div className='bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-[#C5A059]/25'>
          <p className='text-center uppercase tracking-[0.25em] text-xs text-slate-500 mb-1'>Confirmación</p>
          <h2 className='font-script-title text-4xl sm:text-5xl text-center text-[#1E293B] mb-6'>¿Venís a festejar?</h2>
          <form onSubmit={handleSubmit} className='space-y-4'>
            <div><label className='block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1'>Nombre y Apellido *</label><input type='text' required value={titular.nombre_completo} onChange={(e) => setTitular({ ...titular, nombre_completo: e.target.value })} placeholder='Ej. Martín Pérez' className='w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#C5A059]' /></div>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
              <div><label className='block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1'>Asistencia</label><select value={titular.asiste ? 'si' : 'no'} onChange={(e) => setTitular({ ...titular, asiste: e.target.value === 'si' })} className='w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl'><option value='si'>¡Sí, confirmo!</option><option value='no'>No podré asistir</option></select></div>
              <div><label className='block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1'>Menú / Alimentación</label><select value={titular.menu_especial} onChange={(e) => setTitular({ ...titular, menu_especial: e.target.value })} className='w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl'>{MENUS.map((m) => <option key={m} value={m}>{m}</option>)}</select></div>
            </div>
            {acompanantes.map((ac, idx) => (<div key={idx} className='p-4 rounded-xl bg-[#FAF7F2] border border-[#C5A059]/40 space-y-3'><div className='flex items-center justify-between'><span className='text-xs font-bold uppercase tracking-wider text-[#1E293B]'>Acompañante #{idx + 1}</span><button type='button' onClick={() => quitarExtra(idx)} className='text-rose-600 hover:text-rose-800 p-1 cursor-pointer'><Trash2 className='w-4 h-4' /></button></div><input type='text' required value={ac.nombre_completo} onChange={(e) => actualizarExtra(idx, 'nombre_completo', e.target.value)} placeholder='Nombre y apellido del acompañante' className='w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg' /><div className='grid grid-cols-2 gap-2'><select value={ac.asiste ? 'si' : 'no'} onChange={(e) => actualizarExtra(idx, 'asiste', e.target.value === 'si')} className='px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg'><option value='si'>Confirma</option><option value='no'>No asiste</option></select><select value={ac.menu_especial} onChange={(e) => actualizarExtra(idx, 'menu_especial', e.target.value)} className='px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg'>{MENUS.map((m) => <option key={m} value={m}>{m}</option>)}</select></div></div>))}
            <button type='button' onClick={agregarExtra} className='w-full py-2.5 border border-dashed border-[#C5A059] text-[#1E293B] rounded-xl text-xs font-semibold uppercase tracking-wider hover:bg-[#FAF7F2] flex items-center justify-center gap-2 transition cursor-pointer'><UserPlus className='w-4 h-4 text-[#C5A059]' /> + Agregar acompañante</button>
            <SeccionMusica value={titular.canciones_sugeridas} onChange={(val) => setTitular({ ...titular, canciones_sugeridas: val })} />
            {errorMsg && <p className='text-xs text-rose-600 font-medium'>{errorMsg}</p>}
            {confirmadoMsg && <p className='text-xs text-emerald-700 font-semibold flex items-center gap-1.5'><CheckCircle2 className='w-4 h-4' /> {confirmadoMsg}</p>}
            <button type='submit' disabled={enviando} className='w-full py-3.5 rounded-xl bg-[#1E293B] text-white font-semibold text-sm uppercase tracking-wider hover:bg-slate-800 disabled:opacity-60 transition cursor-pointer'>{enviando ? 'Guardando...' : 'Confirmar asistencia'}</button>
          </form>
        </div>
      </section>
      <PanelAdminPlanilla invitados={invitados} abierto={adminAbierto} onCerrar={() => setAdminAbierto(false)} autenticado={autenticado} onAutenticar={setAutenticado} />
    </>
  );
}
