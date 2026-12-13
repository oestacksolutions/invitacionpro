import { NextResponse } from 'next/server';
const cache = new Map();
function limpiarTitulo(t) { return (t || '').replace(/&quot;/g, '').replace(/&#39;/g, '').replace(/&amp;/g, '&').replace(/\(Official\s*(Music\s*)?Video\)/gi, '').replace(/\[Official\s*(Music\s*)?Video\]/gi, '').replace(/\(Audio\)/gi, '').replace(/\(Lyrics\)/gi, '').trim(); }
async function buscarEnItunes(q) {
  const url = 'https://itunes.apple.com/search?media=music&entity=song&limit=5&term=' + encodeURIComponent(q);
  const res = await fetch(url);
  if (!res.ok) return [];
  const data = await res.json();
  return (data.results || []).map((item, idx) => ({ id: String(item.trackId || idx), titulo: (item.artistName ? item.artistName + ' - ' : '') + (item.trackName || ''), canal: item.collectionName || 'iTunes' }));
}
export async function GET(req) {
  const q = (new URL(req.url).searchParams.get('q') || '').trim();
  if (q.length < 3) return NextResponse.json({ resultados: [] });
  const key = q.toLowerCase();
  if (cache.has(key)) return NextResponse.json({ resultados: cache.get(key) });
  const apiKey = (process.env.YOUTUBE_API_KEY || '').trim();
  try {
    if (apiKey && apiKey !== 'tu_api_key_de_youtube') {
      const ytUrl = 'https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoCategoryId=10&maxResults=5&q=' + encodeURIComponent(q) + '&key=' + encodeURIComponent(apiKey);
      const ytRes = await fetch(ytUrl);
      if (ytRes.ok) {
        const ytData = await ytRes.json();
        const ytList = (ytData.items || []).map((item) => ({ id: item.id.videoId, titulo: limpiarTitulo(item.snippet.title), canal: (item.snippet.channelTitle || '').replace(' - Topic', '').trim() }));
        if (ytList.length > 0) { cache.set(key, ytList); return NextResponse.json({ resultados: ytList, fuente: 'youtube' }); }
      }
    }
    const fallbackList = await buscarEnItunes(q);
    cache.set(key, fallbackList);
    return NextResponse.json({ resultados: fallbackList, fuente: 'itunes' });
  } catch {
    try { const fallbackList = await buscarEnItunes(q); return NextResponse.json({ resultados: fallbackList, fuente: 'itunes' }); } catch { return NextResponse.json({ resultados: [] }); }
  }
}
