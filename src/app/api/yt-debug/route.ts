import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
const CH = 'UC2nwIkhtaaSfz01LTQ_F5yA';
const S = CH.slice(2);
async function probe(url: string, headers: Record<string, string> = {}) {
  try {
    const r = await fetch(url, { cache: 'no-store', headers });
    const t = await r.text();
    return {
      url, status: r.status, final: r.url, len: t.length,
      canonical: t.match(/<link rel="canonical" href="([^"]+)"/)?.[1],
      isLiveNow: t.match(/"isLiveNow":\s*(true|false)/)?.[1],
      isLive: /"isLive":true/.test(t),
      liveBadge: /BADGE_STYLE_TYPE_LIVE_NOW|"style":"LIVE"/.test(t),
      entries: (t.match(/<entry>/g) ?? []).length,
      firstTitles: [...t.matchAll(/<entry>[\s\S]*?<title>([^<]*)<\/title>/g)].slice(0, 4).map((m) => m[1]),
      head: t.slice(0, 160),
    };
  } catch (e) { return { url, error: String(e) }; }
}
export async function GET() {
  const ua = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36', 'accept-language': 'en-US,en;q=0.9', cookie: 'CONSENT=YES+1; SOCS=CAI' };
  const f = await (await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=UULV${S}`, { cache: 'no-store' })).text();
  const ids = [...f.matchAll(/<yt:videoId>([^<]+)</g)].slice(0, 2).map((m) => m[1]);
  return NextResponse.json(await Promise.all([
    ...ids.map((id) => probe(`https://www.youtube.com/watch?v=${id}`, ua)),
    probe(`https://www.youtube.com/channel/${CH}/live`),
    probe(`https://www.youtube.com/channel/${CH}/live`, ua),
    probe(`https://www.youtube.com/embed/live_stream?channel=${CH}`, ua),
    probe(`https://www.youtube.com/feeds/videos.xml?playlist_id=UULF${S}`),
    probe(`https://www.youtube.com/feeds/videos.xml?playlist_id=UULV${S}`),
  ]));
}
