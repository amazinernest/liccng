import { CHURCH, LATEST_MESSAGE, SERVICES } from './content';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import SEED from '@/data/youtube-seed.json';

export type Video = { id: string; title: string; published: string; description: string };

const CH = CHURCH.youtube.channelId;
const UPLOADS = `UULF${CH.slice(2)}`; // uploaded videos only (no livestreams, no Shorts)
const STREAMS = `UULV${CH.slice(2)}`; // livestreams only

function decode(s: string) {
  return s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
}

function parseFeed(xml: string): Video[] {
  const videos: Video[] = [];
  for (const m of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
      const e = m[1];
      const id = e.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
      const link = e.match(/<link[^>]*href="([^"]+)"/)?.[1] ?? '';
      if (!id || link.includes('/shorts/')) continue;
      videos.push({
        id,
        title: decode(e.match(/<title>([^<]*)<\/title>/)?.[1] ?? 'Sermon'),
        published: e.match(/<published>([^<]+)<\/published>/)?.[1] ?? '',
        description: decode(e.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1] ?? '').trim(),
      });
    }
  return videos.sort((a, b) => b.published.localeCompare(a.published));
}

/**
 * Latest uploaded sermon videos from the church's YouTube channel, newest first, via YouTube's public
 * feed of the channel's uploads (no API key needed). Livestream recordings and Shorts are excluded.
 * Refreshed every 15 minutes. Falls back to LATEST_MESSAGE if YouTube can't be reached.
 */
// Last good sermon list: kept in memory and on disk, so a busy or failing YouTube never empties the page.
const STORE = path.join(process.cwd(), '.next', 'cache', 'yt-uploads.json');
let memory: { at: number; videos: Video[] } | null = null;

async function lastGood(): Promise<Video[]> {
  if (memory?.videos.length) return memory.videos;
  try {
    const saved = JSON.parse(await readFile(STORE, 'utf8')) as Video[];
    if (saved.length) return saved;
  } catch { /* nothing saved yet */ }
  return SEED as Video[];
}

async function fetchFeed(url: string, tries = 3, revalidate = 900): Promise<string> {
  let last: unknown;
  for (let i = 0; i < tries; i++) {
    if (i) await new Promise((r) => setTimeout(r, i * 2500));
    try {
      // Retries add a harmless extra parameter so a cached "busy" answer isn't reused.
      const res = await fetch(i ? `${url}&try=${i}` : url, { next: { revalidate }, headers: UA });
      if (res.ok) return await res.text();
      last = new Error(`feed ${res.status}`);
    } catch (err) { last = err; }
  }
  throw last;
}

/**
 * Latest uploaded sermon videos from the church's YouTube channel, newest first, via YouTube's public
 * feed of the channel's uploads (no API key needed). Livestream recordings and Shorts are excluded.
 * Fetched at most every 15 minutes; if YouTube is busy it retries, then shows the last good list.
 */
export async function getVideos(limit = 15): Promise<Video[]> {
  if (memory && Date.now() - memory.at < 15 * 60_000) return memory.videos.slice(0, limit);
  try {
    const videos = parseFeed(await fetchFeed(`https://www.youtube.com/feeds/videos.xml?playlist_id=${UPLOADS}`));
    if (!videos.length) throw new Error('empty feed');
    memory = { at: Date.now(), videos };
    writeFile(STORE, JSON.stringify(videos)).catch(() => {});
    return videos.slice(0, limit);
  } catch (err) {
    console.error('[youtube] feed failed, showing last good list', err);
    const videos = await lastGood();
    // Try YouTube again in 5 minutes rather than on every visit.
    memory = { at: Date.now() - 10 * 60_000, videos };
    return videos.slice(0, limit);
  }
}

const UA = { 'accept-language': 'en-US,en;q=0.9', 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36' };

/** YouTube marks a stream that is broadcasting right now with "isLive":true in the page's video details. */
const isLivePage = (html: string) => /"isLive":true|"isLiveNow":true/.test(html);

/**
 * The full archive of uploaded sermons (newest first) for the year/month filter on the Sermons page.
 * With a YouTube Data API key in the YOUTUBE_API_KEY environment variable it reads the channel's whole
 * uploads list (livestreams and Shorts excluded); without one it falls back to the latest uploads feed.
 */
export async function getArchive(): Promise<Video[]> {
  const key = process.env.YOUTUBE_API_KEY;
  if (key) {
    try {
      const all: Video[] = [];
      let pageToken = '';
      for (let page = 0; page < 40; page++) {
        const url = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails,status&maxResults=50&playlistId=${UPLOADS}&key=${key}${pageToken ? `&pageToken=${pageToken}` : ''}`;
        const res = await fetch(url, { next: { revalidate: 3600 } });
        if (!res.ok) throw new Error(`YouTube API ${res.status}`);
        const data = (await res.json()) as {
          nextPageToken?: string;
          items?: { snippet?: { title?: string; description?: string; publishedAt?: string }; contentDetails?: { videoId?: string; videoPublishedAt?: string }; status?: { privacyStatus?: string } }[];
        };
        for (const it of data.items ?? []) {
          const id = it.contentDetails?.videoId;
          if (!id || (it.status?.privacyStatus && it.status.privacyStatus !== 'public')) continue;
          all.push({ id, title: it.snippet?.title ?? 'Sermon', published: it.contentDetails?.videoPublishedAt ?? it.snippet?.publishedAt ?? '', description: it.snippet?.description ?? '' });
        }
        if (!data.nextPageToken) break;
        pageToken = data.nextPageToken;
      }
      if (all.length) return all.sort((a, b) => b.published.localeCompare(a.published));
    } catch (err) {
      console.error('[youtube] archive via API failed, using feed', err);
    }
  }
  return getVideos(50);
}

export type LiveStatus = { live: boolean; source: 'youtube' | 'schedule' | 'none'; videoId?: string; title?: string; service?: string; href: string };

/** Is a service time happening right now in Ibadan (Africa/Lagos, UTC+1)? Each service window is ~2.5 hours. */
export function serviceNow(now = new Date()): string | undefined {
  const lagos = new Date(now.getTime() + 60 * 60 * 1000); // UTC+1, no daylight saving
  const day = lagos.getUTCDay();
  const mins = lagos.getUTCHours() * 60 + lagos.getUTCMinutes();
  const lastDayOfMonth = new Date(Date.UTC(lagos.getUTCFullYear(), lagos.getUTCMonth() + 1, 0)).getUTCDate() === lagos.getUTCDate();
  const windows: { name: string; on: boolean; start: number; end: number }[] = [
    { name: SERVICES[0]?.name ?? 'Sunday service', on: day === 0, start: 7 * 60 + 15, end: 12 * 60 },
    { name: 'Ezra Project', on: day === 2, start: 17 * 60 + 15, end: 20 * 60 },
    { name: 'Moriah Prayer', on: day === 3, start: 11 * 60 + 45, end: 14 * 60 },
    { name: 'Covenant Renewal', on: lastDayOfMonth, start: 17 * 60 + 15, end: 20 * 60 + 30 },
  ];
  const w = windows.find((x) => x.on && mins >= x.start && mins < x.end);
  return w?.name === SERVICES[0]?.name ? 'Sunday service' : w?.name;
}

/**
 * Live status: first asks YouTube whether the channel is streaming right now; if YouTube can't
 * tell us, falls back to the service timetable so the "Live now" link still shows during services.
 */
let liveMemo: { at: number; status: LiveStatus } | null = null;

export async function getLiveStatus(): Promise<LiveStatus> {
  // Ask YouTube at most once every 2 minutes, however many visitors are on the site.
  if (liveMemo && Date.now() - liveMemo.at < 120_000) return liveMemo.status;
  const status = await checkLive();
  liveMemo = { at: Date.now(), status };
  return status;
}

async function checkLive(): Promise<LiveStatus> {
  const service = serviceNow();
  try {
    const res = await fetch(`https://www.youtube.com/channel/${CH}/live`, { cache: 'no-store', headers: UA });
    const html = await res.text();
    const videoId = html.match(/"videoDetails":\{"videoId":"([\w-]{11})"/)?.[1];
    if (videoId && isLivePage(html)) {
      const title = decode(html.match(/<meta name="title" content="([^"]*)"/)?.[1] ?? 'Live service');
      return { live: true, source: 'youtube', videoId, title, service, href: `https://www.youtube.com/watch?v=${videoId}` };
    }
    // The channel page doesn't always flag a stream, so also check livestreams started in the last 6 hours.
    const recent = parseFeed(await fetchFeed(`https://www.youtube.com/feeds/videos.xml?playlist_id=${STREAMS}`, 1, 60))
      .filter((v) => Date.now() - Date.parse(v.published) < 6 * 3600_000)
      .slice(0, 2);
    for (const v of recent) {
      const page = await (await fetch(`https://www.youtube.com/watch?v=${v.id}`, { cache: 'no-store', headers: UA })).text();
      if (isLivePage(page)) return { live: true, source: 'youtube', videoId: v.id, title: v.title, service, href: `https://www.youtube.com/watch?v=${v.id}` };
    }
  } catch (err) {
    console.error('[youtube] live check failed', err);
  }
  if (service) return { live: true, source: 'schedule', service, href: CHURCH.live };
  return { live: false, source: 'none', href: CHURCH.live };
}
