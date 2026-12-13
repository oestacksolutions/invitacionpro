import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import * as XLSX from 'xlsx';
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  let invitados = [];
  if (supabaseAdmin) {
    const { data } = await supabaseAdmin.from('invitados').select('*').order('created_at', { ascending: false });
    invitados = data || [];
  } else {
    const raw = searchParams.get('data');
    if (raw) { try { invitados = JSON.parse(raw); } catch { invitados = []; } }
  }
  const filas = invitados.map((inv) => ({ Nombre: inv.nombre_completo, Tipo: inv.es_titular ? 'Titular' : 'Acompanante', Asistencia: inv.asiste ? 'Confirma' : 'No asiste', Menu: inv.menu_especial || 'Ninguno', Canciones: inv.cancion_sugerida || '-' }));
  const ws = XLSX.utils.json_to_sheet(filas);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Invitados');
  const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
  return new NextResponse(buf, { headers: { 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'Content-Disposition': 'attachment; filename=invitados-xv.xlsx' } });
}
