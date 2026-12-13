'use client';
import { useState, useEffect } from 'react';
import { Download, FileText, Users, Utensils, Lock, X } from 'lucide-react';
export default function PanelAdminPlanilla({ invitados, abierto, onCerrar, autenticado, onAutenticar }) {
  const [clave, setClave] = useState('');
  const [errorClave, setErrorClave] = useState('');
  useEffect(() => {
    if (!abierto) return;
    const alPresionarTecla = (e) => { if (e.key === 'Escape') onCerrar(); };
    window.addEventListener('keydown', alPresionarTecla);
    return () => window.removeEventListener('keydown', alPresionarTecla);
  }, [abierto, onCerrar]);
  if (!abierto) return null;
  const claveCorrecta = 'camila15';
  const handleLogin = (e) => {
    e.preventDefault();
    if (clave.trim() === claveCorrecta) { setErrorClave(''); setClave(''); onAutenticar(true); } else { setErrorClave('Clave incorrecta.'); }
  };
  const confirmadosCount = invitados.filter((i) => i.asiste).length;
  const menusEspecialesCount = invitados.filter((i) => i.asiste && i.menu_especial && i.menu_especial !== 'Ninguno').length;
  const excelHref = '/api/export-excel?data=' + encodeURIComponent(JSON.stringify(invitados));
  const descargarPdf = async () => {
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('Planilla de Invitados - Mis XV Camila', 40, 50);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text('Confirmados: ' + confirmadosCount + '  |  Registros: ' + invitados.length + '  |  Menu especial: ' + menusEspecialesCount, 40, 72);
    let y = 104;
    doc.setFont('helvetica', 'bold');
    doc.text('Invitado', 40, y); doc.text('Estado', 220, y); doc.text('Menu', 300, y); doc.text('Canciones', 400, y);
    doc.line(40, y + 6, 555, y + 6);
    y += 22;
    doc.setFont('helvetica', 'normal');
    invitados.forEach((inv) => {
      if (y > 760) { doc.addPage(); y = 50; }
      const estado = inv.asiste ? 'Confirma' : 'No asiste';
      const menu = inv.menu_especial || 'Ninguno';
      const cancion = inv.cancion_sugerida || '-';
      doc.text(String(inv.nombre_completo || '').slice(0, 28), 40, y);
      doc.text(estado, 220, y);
      doc.text(String(menu).slice(0, 16), 300, y);
      doc.text(String(cancion).slice(0, 24), 400, y);
      y += 20;
    });
    doc.save('invitados-xv-camila.pdf');
  };
  return (
    <div className='fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs overflow-y-auto px-4 py-8'>
      <div className='max-w-3xl mx-auto bg-[#0F172A] text-white rounded-2xl border border-[#C5A059]/35 shadow-2xl p-6 sm:p-8 relative'>
        <button type='button' aria-label='Cerrar panel' onClick={onCerrar} className='absolute top-4 right-4 text-slate-400 hover:text-white p-1.5 cursor-pointer'><X className='w-5 h-5' /></button>
        {!autenticado ? (
          <form onSubmit={handleLogin} className='max-w-sm mx-auto py-8 text-center space-y-4'>
            <div className='w-12 h-12 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/40 flex items-center justify-center mx-auto'><Lock className='w-5 h-5 text-[#E5C785]' /></div>
            <h3 className='font-serif-title text-xl text-white'>Panel de Administración</h3>
            <p className='text-xs text-slate-400'>Ingresá la clave para ver la planilla en tiempo real.</p>
            <input type='password' autoFocus value={clave} onChange={(e) => setClave(e.target.value)} placeholder='Clave de acceso' className='w-full px-3.5 py-2.5 text-sm bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-[#C5A059]' />
            {errorClave && <p className='text-xs text-rose-400'>{errorClave}</p>}
            <button type='submit' className='w-full py-3 rounded-xl bg-[#C5A059] text-slate-950 font-semibold text-xs uppercase tracking-wider hover:bg-[#DFC07A] transition cursor-pointer'>Ingresar</button>
          </form>
        ) : (
          <div>
            <p className='text-center uppercase tracking-[0.25em] text-[11px] text-[#E5C785] mb-1'>Registro en tiempo real</p>
            <h3 className='font-script-title text-4xl text-center text-white mb-6'>Tu planilla</h3>
            <div className='grid grid-cols-3 gap-3 mb-6 text-center'>
              <div className='bg-slate-900 border border-slate-800 rounded-xl p-3'><Users className='w-4 h-4 text-emerald-400 mx-auto mb-1' /><div className='text-xl font-bold'>{confirmadosCount}</div><div className='text-[11px] text-slate-400'>Confirmados</div></div>
              <div className='bg-slate-900 border border-slate-800 rounded-xl p-3'><Users className='w-4 h-4 text-sky-400 mx-auto mb-1' /><div className='text-xl font-bold'>{invitados.length}</div><div className='text-[11px] text-slate-400'>Registros</div></div>
              <div className='bg-slate-900 border border-slate-800 rounded-xl p-3'><Utensils className='w-4 h-4 text-[#E5C785] mx-auto mb-1' /><div className='text-xl font-bold'>{menusEspecialesCount}</div><div className='text-[11px] text-slate-400'>Menú especial</div></div>
            </div>
            <div className='overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/70 mb-6'>
              <table className='w-full text-left text-xs'>
                <thead className='bg-slate-900 text-slate-300 uppercase tracking-wider border-b border-slate-800'><tr><th className='py-3 px-4'>Invitado</th><th className='py-3 px-4'>Estado</th><th className='py-3 px-4'>Menú</th><th className='py-3 px-4'>Canciones</th></tr></thead>
                <tbody className='divide-y divide-slate-800/80'>{invitados.map((inv) => (<tr key={inv.id} className='hover:bg-slate-800/40'><td className='py-2.5 px-4 font-medium'>{inv.nombre_completo} {!inv.es_titular && <span className='ml-1 text-[10px] text-[#E5C785]'>(Extra)</span>}</td><td className='py-2.5 px-4'>{inv.asiste ? <span className='text-emerald-400'>Confirma</span> : <span className='text-rose-400'>No asiste</span>}</td><td className='py-2.5 px-4 text-slate-300'>{inv.menu_especial || 'Ninguno'}</td><td className='py-2.5 px-4 text-slate-400'>{inv.cancion_sugerida || '-'}</td></tr>))}</tbody>
              </table>
            </div>
            <div className='flex flex-wrap items-center justify-center gap-3'>
              <a href={excelHref} className='inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#C5A059] text-slate-950 font-semibold text-xs uppercase tracking-wider hover:bg-[#DFC07A] transition'><Download className='w-4 h-4' /> Descargar planilla Excel (.xlsx)</a>
              <button type='button' onClick={descargarPdf} className='inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-800 text-white border border-[#C5A059]/40 font-semibold text-xs uppercase tracking-wider hover:bg-slate-700 transition cursor-pointer'><FileText className='w-4 h-4 text-[#E5C785]' /> Descargar PDF</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
