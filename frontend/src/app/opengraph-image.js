import { ImageResponse } from 'next/og';
import { site } from '@/lib/preview-data';

export const alt = 'TechJaguar Academy | Coding, AI & Cybersecurity in Rewa';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', padding: '64px 68px', background: '#102f35', color: '#ffffff', fontFamily: 'sans-serif', borderTop: '10px solid #edc985' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, color: '#edc985', fontSize: 26, marginBottom: 34 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 58, height: 58, border: '2px solid #edc985', borderRadius: 12, fontSize: 30, fontWeight: 700 }}>{'</>'}</div>
        Coding · AI · Cybersecurity
      </div>
      <div style={{ display: 'flex', fontSize: 88, fontWeight: 800, letterSpacing: -4, lineHeight: 1.15, whiteSpace: 'nowrap' }}>{site.name}</div>
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 25, lineHeight: 1.25 }}>
        <div style={{ display: 'flex', fontSize: 46, fontWeight: 600, color: '#d6e5df' }}>Big dreams. Real skills.</div>
        <div style={{ display: 'flex', fontSize: 50, fontWeight: 700, color: '#edc985', marginTop: 7 }}>Your tech future.</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #617d72', paddingTop: 25, marginTop: 'auto', fontSize: 25 }}>
        <div style={{ display: 'flex', color: '#edc985' }}>Rewa, Madhya Pradesh 486001</div>
        <div style={{ display: 'flex', color: '#d6e5df' }}>Learn. Build. Grow.</div>
      </div>
    </div>, size,
  );
}
