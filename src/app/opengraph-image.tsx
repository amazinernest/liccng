import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { CHURCH, IMG } from '@/lib/content';

export const alt = 'Lighthouse International Christian Centre — Where grace lifts';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const revalidate = 86400;

export default async function OgImage() {
  let photo: string | null = null;
  try {
    const file = await readFile(path.join(process.cwd(), 'public', IMG.hero));
    photo = `data:image/jpeg;base64,${file.toString('base64')}`;
  } catch { /* fall back to plain background */ }
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#15110c', color: '#fff', fontFamily: 'sans-serif' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {photo && <img src={photo} alt="" width={1200} height={630} style={{ position: 'absolute', inset: 0, objectFit: 'cover', opacity: 0.55 }} />}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', background: 'linear-gradient(90deg, rgba(21,17,12,0.95) 0%, rgba(21,17,12,0.55) 60%, rgba(21,17,12,0.2) 100%)' }} />
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 72, gap: 18 }}>
          <div style={{ fontSize: 22, letterSpacing: 4, color: '#f2a93b' }}>LIGHTHOUSE INTERNATIONAL CHRISTIAN CENTRE</div>
          <div style={{ fontSize: 92, lineHeight: 1, letterSpacing: -3 }}>Where grace lifts.</div>
          <div style={{ fontSize: 28, color: '#e4dccd', maxWidth: 820 }}>{`${CHURCH.venue}, Samonda, Ibadan · Sundays 7:30 AM & 8:30 AM`}</div>
        </div>
      </div>
    ),
    size,
  );
}
