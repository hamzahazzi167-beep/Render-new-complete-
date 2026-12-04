import React from 'react';
import {AbsoluteFill, random, interpolate} from 'remotion';
import {Ctx, range, FONT} from './common';

/* 4. Chart: animated bar chart with a trend line, for finance and business topics */
export const Chart: React.FC<Ctx> = ({t, w, h, s, c1, c2, c3, seed}) => {
  const bars = 9;
  const left = w * 0.14;
  const right = w * 0.86;
  const bottom = h * 0.8;
  const top = h * 0.2;
  const bw = ((right - left) / bars) * 0.6;
  const vals = range(bars).map((i) => {
    const trend = 0.3 + (i / bars) * 0.55;
    return Math.min(1, trend * (0.85 + 0.15 * Math.sin(t + i * 0.7 + random(seed + 'b' + i) * 3)));
  });
  const pts = vals.map((v, i) => {
    const x = left + ((right - left) / bars) * (i + 0.5);
    return `${x.toFixed(1)},${(bottom - (bottom - top) * v - 30 * s).toFixed(1)}`;
  });
  return (
    <AbsoluteFill style={{background: `linear-gradient(160deg, ${c2}, ${c2} 60%, ${c1}33)`}}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        {range(5).map((i) => {
          const y = bottom - ((bottom - top) / 4) * i;
          return <line key={'g' + i} x1={left} x2={right} y1={y} y2={y} stroke={c3} strokeOpacity={0.15} strokeWidth={2 * s} />;
        })}
        {vals.map((v, i) => {
          const x = left + ((right - left) / bars) * (i + 0.5) - bw / 2;
          const bh = (bottom - top) * v;
          return <rect key={'r' + i} x={x} y={bottom - bh} width={bw} height={bh} rx={8 * s} fill={i % 3 === 2 ? c3 : c1} opacity={0.85} />;
        })}
        <polyline points={pts.join(' ')} fill="none" stroke={c3} strokeWidth={6 * s} strokeLinejoin="round" strokeLinecap="round" style={{filter: `drop-shadow(0 0 ${10 * s}px ${c3})`}} />
        {pts.map((pt, i) => {
          const [x, y] = pt.split(',').map(Number);
          return <circle key={'c' + i} cx={x} cy={y} r={9 * s} fill={c2} stroke={c3} strokeWidth={4 * s} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

/* Simple generic icons drawn in a 100x100 box */
const ICONS: Record<string, React.ReactNode> = {
  shield: <path d="M50 8 L86 22 V48 C86 72 68 86 50 94 C32 86 14 72 14 48 V22 Z" />,
  lock: (
    <g>
      <rect x="22" y="44" width="56" height="44" rx="6" />
      <path d="M34 44 V32 A16 16 0 0 1 66 32 V44" />
    </g>
  ),
  check: <path d="M20 52 L42 74 L82 28" />,
  calendar: (
    <g>
      <rect x="14" y="20" width="72" height="68" rx="6" />
      <path d="M14 38 H86 M32 12 V28 M68 12 V28 M30 54 H40 M46 54 H56 M62 54 H72 M30 70 H40 M46 70 H56" />
    </g>
  ),
  coin: (
    <g>
      <circle cx="50" cy="50" r="38" />
      <path d="M50 24 V76 M62 34 H45 A8 8 0 0 0 45 50 H55 A8 8 0 0 1 55 66 H37" />
    </g>
  ),
  leaf: <path d="M18 82 C18 42 48 16 84 16 C84 52 58 82 18 82 Z M18 82 L60 40" />,
  bolt: <path d="M56 8 L22 56 H48 L42 92 L78 40 H52 Z" />,
  cloud: <path d="M28 74 H72 A16 16 0 0 0 72 42 A22 22 0 0 0 30 38 A18 18 0 0 0 28 74 Z" />,
  gear: (
    <g>
      <circle cx="50" cy="50" r="13" />
      <circle cx="50" cy="50" r="28" />
      <path d="M50 10 V22 M50 78 V90 M10 50 H22 M78 50 H90 M22 22 L30 30 M70 70 L78 78 M78 22 L70 30 M22 78 L30 70" />
    </g>
  ),
  star: <path d="M50 10 L61 38 L91 39 L67 58 L76 88 L50 70 L24 88 L33 58 L9 39 L39 38 Z" />,
  file: <path d="M26 10 H60 L76 26 V90 H26 Z M60 10 V26 H76 M36 46 H66 M36 60 H66 M36 74 H56" />,
  medical: <path d="M40 14 H60 V40 H86 V60 H60 V86 H40 V60 H14 V40 H40 Z" />,
  chart: <path d="M12 88 H88 M24 78 V58 M42 78 V40 M60 78 V50 M78 78 V22" />,
  globe: (
    <g>
      <circle cx="50" cy="50" r="38" />
      <ellipse cx="50" cy="50" rx="16" ry="38" />
      <path d="M12 50 H88 M18 30 H82 M18 70 H82" />
    </g>
  ),
  heart: <path d="M50 86 C20 64 10 48 10 34 A20 20 0 0 1 50 26 A20 20 0 0 1 90 34 C90 48 80 64 50 86 Z" />,
  gift: (
    <g>
      <rect x="16" y="40" width="68" height="48" rx="4" />
      <rect x="10" y="28" width="80" height="14" rx="3" />
      <path d="M50 28 V88 M50 28 C40 10 24 16 30 28 M50 28 C60 10 76 16 70 28" />
    </g>
  ),
  battery: (
    <g>
      <rect x="10" y="30" width="72" height="40" rx="6" />
      <path d="M82 42 H90 V58 H82 M22 42 V58 M34 42 V58 M46 42 V58" />
    </g>
  ),
  user: (
    <g>
      <circle cx="50" cy="34" r="16" />
      <path d="M18 88 C18 64 32 56 50 56 C68 56 82 64 82 88" />
    </g>
  ),
};

/* 5. Icon: a generic icon with pulsing rings and orbiting dots */
export const Icon: React.FC<Ctx> = ({p, t, w, h, s, c1, c2, c3, icon}) => {
  const glyph = ICONS[icon] || ICONS.shield;
  const size = 420 * s;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, ${c1}44, ${c2} 65%)`, alignItems: 'center', justifyContent: 'center'}}>
      {range(4).map((k) => {
        const q = (p * 2 + k / 4) % 1;
        const r = size * 0.6 + q * w * 0.35;
        return <div key={k} style={{position: 'absolute', left: w / 2 - r, top: h / 2 - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `${4 * s}px solid ${c1}`, opacity: (1 - q) * 0.7}} />;
      })}
      {range(10).map((k) => {
        const a = t + (k / 10) * Math.PI * 2;
        const R = size * 0.85;
        return <div key={'o' + k} style={{position: 'absolute', left: w / 2 + Math.cos(a) * R - 8 * s, top: h / 2 + Math.sin(a) * R - 8 * s, width: 16 * s, height: 16 * s, borderRadius: '50%', background: c3, boxShadow: `0 0 ${16 * s}px ${c3}`}} />;
      })}
      <svg width={size} height={size} viewBox="0 0 100 100" style={{transform: `scale(${1 + 0.05 * Math.sin(t * 2)})`, filter: `drop-shadow(0 0 ${20 * s}px ${c3})`}}>
        <g fill="none" stroke={c3} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
          {glyph}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

