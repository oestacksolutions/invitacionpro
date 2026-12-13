import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { randomUUID } from 'crypto';
const DEMO = [{ id: '1', grupo_id: 'g1', es_titular: true, nombre_completo: 'Valentina Gomez', asiste: true, menu_especial: 'Ninguno', cancion_sugerida: 'Rafaga - Una Cerveza', created_at: new Date().toISOString() }];
function normalizarCancion(t) { if (Array.isArray(t.canciones_sugeridas) && t.canciones_sugeridas.length > 0) return t.canciones_sugeridas.join(' · '); return t.cancion_sugerida || null; }
export async function GET() {
  if (!supabaseAdmin) return NextResponse.json({ invitados: DEMO, modoDemoLocal: true });
  const { data, error } = await supabaseAdmin.from('invitados').select('*').order('created_at', { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ invitados: data || [] });
}
export async function POST(req) {
  try {
    const { titular, acompanantes = [] } = await req.json();
    if (!titular || !titular.nombre_completo || titular.nombre_completo.trim().length < 3) return NextResponse.json({ error: 'Nombre obligatorio' }, { status: 400 });
    const grupoId = randomUUID();
    const now = new Date().toISOString();
    const extras = acompanantes.filter((a) => a && a.nombre_completo && a.nombre_completo.trim().length >= 2).map((a) => ({ grupo_id: grupoId, es_titular: false, nombre_completo: a.nombre_completo.trim(), asiste: Boolean(a.asiste), menu_especial: a.menu_especial || 'Ninguno', cancion_sugerida: null, created_at: now }));
    const filas = [{ grupo_id: grupoId, es_titular: true, nombre_completo: titular.nombre_completo.trim(), asiste: Boolean(titular.asiste), menu_especial: titular.menu_especial || 'Ninguno', cancion_sugerida: normalizarCancion(titular), created_at: now }, ...extras];
    if (!supabaseAdmin) return NextResponse.json({ ok: true, invitados: filas.map((r, i) => ({ ...r, id: grupoId + '-' + i })), modoDemoLocal: true });
    const { data, error } = await supabaseAdmin.from('invitados').insert(filas).select();
    if (error) throw error;
    return NextResponse.json({ ok: true, invitados: data });
  } catch { return NextResponse.json({ error: 'Error al guardar' }, { status: 500 }); }
}
