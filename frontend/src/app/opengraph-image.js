import { ImageResponse } from 'next/og';
export const alt = 'TechJaguar Academy — Coding, AI & Cybersecurity in Rewa';
export const size = {
  width: 1200,
  height: 630
};
export const contentType = 'image/png';
export default function Image() {
  return new ImageResponse(<div style={{
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: '80px',
    background: '#102f35',
    color: '#ffffff',
    fontFamily: 'sans-serif'
  }}><div style={{
      display: 'flex',
      fontSize: 30,
      color: '#edc985',
      marginBottom: 35
    }}>techjaguar / academy of technology</div><div style={{
      display: 'flex',
      fontSize: 84,
      fontWeight: 800,
      letterSpacing: -4
    }}>Big dreams. Real skills.</div><div style={{
      display: 'flex',
      fontSize: 84,
      fontWeight: 800,
      letterSpacing: -4,
      color: '#edc985'
    }}>Your tech future.</div><div style={{
      display: 'flex',
      fontSize: 25,
      marginTop: 40
    }}>Coding · AI · Cybersecurity | Rewa, Madhya Pradesh 486001</div></div>, size);
}
