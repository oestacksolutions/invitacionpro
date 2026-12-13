'use client';
import { useState, useEffect } from 'react';
import { Music, Search, Check, PenLine, Plus, X } from 'lucide-react';
export default function SeccionMusica({ value, onChange }) {
  const canciones = Array.isArray(value) ? value : (value ? [value] : []);
  const [modoManual, setModoManual] = useState(false);
  const [query, setQuery] = useState('');
  const [resultados, setResultados] = useState([]);
  const [indiceActivo, setIndiceActivo] = useState(0);
  const [aviso, setAviso] = useState('');
  const [buscando, setBuscando] = useState(false);
  const [temaManual, setTemaManual] = useState('');
  const [artistaManual, setArtistaManual] = useState('');
  useEffect(() => {
    if (modoManual || query.trim().length < 3) { setResultados([]); setIndiceActivo(0); setAviso(''); return; }
    const t = setTimeout(async () => {
      setBuscando(true); setAviso('');
      try {
        const res = await fetch('/api/musica/buscar?q=' + encodeURIComponent(query));
        const data = await res.json();
        const lista = data.resultados || [];
        setResultados(lista); setIndiceActivo(0);
        if (data.aviso) setAviso(data.aviso);
        else if (data.error) setAviso(data.error);
        else if (lista.length === 0) setAviso('Sin coincidencias.');
      } catch { setResultados([]); setAviso('No se pudo consultar el buscador.'); } finally { setBuscando(false); }
    }, 400);
    return () => clearTimeout(t);
  }, [query, modoManual]);
  const agregarCancion = (titulo) => {
    const limpio = (titulo || '').trim();
    if (!limpio || canciones.includes(limpio)) return;
    onChange([...canciones, limpio]);
  };
  const quitarCancion = (idx) => { onChange(canciones.filter((_, i) => i !== idx)); };
  const handleAgregarManual = () => {
    const limpio = artistaManual.trim() ? artistaManual.trim() + ' - ' + temaManual.trim() : temaManual.trim();
    if (!limpio.trim()) return;
    agregarCancion(limpio);
    setTemaManual(''); setArtistaManual('');
  };
  const handleKeyDownBusqueda = (e) => {
    if (resultados.length === 0) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setIndiceActivo((prev) => (prev + 1) % resultados.length); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setIndiceActivo((prev) => (prev - 1 + resultados.length) % resultados.length); }
    else if (e.key === 'Enter') { e.preventDefault(); const elegido = resultados[indiceActivo] || resultados[0]; if (elegido) { agregarCancion(elegido.titulo); setResultados([]); setQuery(''); setAviso(''); } }
    else if (e.key === 'Escape') { e.preventDefault(); setResultados([]); }
  };
  const handleKeyDownManual = (e) => { if (e.key === 'Enter') { e.preventDefault(); handleAgregarManual(); } };
  return (
    <div className='bg-[#FAF7F2] rounded-xl p-4 border border-[#C5A059]/30'>
      <div className='flex items-center justify-between mb-2'>
        <label className='flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700'><Music className='w-4 h-4 text-[#C5A059]' /> Sugerí canciones (opcional)</label>
        <button type='button' onClick={() => setModoManual(!modoManual)} className='text-xs text-[#1E293B] underline flex items-center gap-1 cursor-pointer'><PenLine className='w-3 h-3' /> {modoManual ? 'Buscar canción' : 'Cargar manual'}</button>
      </div>
      {canciones.length > 0 && (<div className='mb-3 space-y-1.5'>{canciones.map((c, idx) => (<div key={c + '-' + idx} className='flex items-center justify-between bg-emerald-50 border border-emerald-200 text-emerald-900 px-3 py-1.5 rounded-lg text-xs'><span className='flex items-center gap-1.5 font-medium'><Check className='w-3.5 h-3.5 text-emerald-600 shrink-0' /> {c}</span><button type='button' aria-label='Quitar canción' onClick={() => quitarCancion(idx)} className='text-emerald-700 hover:text-rose-600 p-0.5 cursor-pointer'><X className='w-3.5 h-3.5' /></button></div>))}</div>)}
      {!modoManual ? (
        <div className='relative'>
          <div className='relative'><Search className='w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2' /><input type='text' value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={handleKeyDownBusqueda} placeholder='Buscá, usá ↑/↓ y Enter para sumar...' className='w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#C5A059]' /></div>
          {buscando && <p className='text-xs text-slate-500 mt-1.5'>Buscando temas...</p>}
          {!buscando && aviso && <p className='text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 mt-1.5'>{aviso}</p>}
          {resultados.length > 0 && (<ul role='listbox' className='mt-2 bg-white border border-slate-200 rounded-lg divide-y divide-slate-100 max-h-48 overflow-y-auto shadow-sm'>{resultados.map((item, idx) => (<li key={(item.id || 'track') + '-' + idx} role='option' aria-selected={idx === indiceActivo}><button type='button' onMouseEnter={() => setIndiceActivo(idx)} onClick={() => { agregarCancion(item.titulo); setResultados([]); setQuery(''); setAviso(''); }} className={'w-full text-left px-3 py-2 transition cursor-pointer flex items-center justify-between gap-2 ' + (idx === indiceActivo ? 'bg-[#FAF7F2]' : 'hover:bg-[#FAF7F2]/60')}><div><p className='text-xs font-medium text-slate-800 line-clamp-1'>{item.titulo}</p><p className='text-[11px] text-slate-500'>{item.canal}</p></div><Plus className='w-4 h-4 text-[#C5A059] shrink-0' /></button></li>))}</ul>)}
        </div>
      ) : (
        <div className='space-y-2' onKeyDown={handleKeyDownManual}><div className='grid grid-cols-1 sm:grid-cols-2 gap-2'><input type='text' value={temaManual} onChange={(e) => setTemaManual(e.target.value)} placeholder='Nombre del tema' className='px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#C5A059]' /><input type='text' value={artistaManual} onChange={(e) => setArtistaManual(e.target.value)} placeholder='Artista / Banda' className='px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#C5A059]' /></div><button type='button' onClick={handleAgregarManual} className='w-full py-2 rounded-lg bg-[#1E293B] text-white text-xs font-semibold uppercase tracking-wider hover:bg-slate-800 flex items-center justify-center gap-1.5 cursor-pointer'><Plus className='w-3.5 h-3.5 text-[#C5A059]' /> Agregar canción a la lista</button></div>
      )}
    </div>
  );
}
