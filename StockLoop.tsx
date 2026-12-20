import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, random} from 'remotion';

type Props = {
  template?: string;
  icon?: string;
  headline?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor?: string;
  style?: string;
  durationInSeconds?: number;
};

const ICONS: Record<string, string> = {
  shield: 'M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z',
  lock: 'M6 10V8a6 6 0 0 1 12 0v2h1v12H5V10zm2 0h8V8a4 4 0 0 0-8 0z',
  check: 'M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z',
  calendar: 'M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2zM5 10h14v10H5z',
  coin: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-1.2c-1.3-.2-2.2-.9-2.4-2h2c.1.5.6.8 1.4.8s1.3-.3 1.3-.8-.4-.7-1.6-1c-1.800-.4-2.800-1-2.800-2.400 0-1 .8-1.800 2.100-2V7h2v1.200c1.200.2 2 .9 2.200 1.900h-2c-.1-.4-.5-.7-1.200-.7s-1.200.3-1.200.8c0 .5.4.7 1.600 1 1.800.4 2.800 1 2.800 2.400 0 1.100-.8 1.800-2 2.100z',
  leaf: 'M17 8C8 10 5.900 16.900 3.800 21l1.900.9C6.700 19.900 7.600 18.200 9 17c3 1 8 0 10-4s1-9 1-9-4 2-3 4z',
  bolt: 'M7 2v11h3v9l7-12h-4l4-8z',
  cloud: 'M19.400 10A7.500 7.500 0 0 0 5 8.500 5.500 5.500 0 0 0 6 19.500h13a4.700 4.700 0 0 0 .4-9.500z',
  gear: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm9 5v-2l-2.200-.7a7 7 0 0 0-.7-1.700l1-2-1.400-1.400-2 1a7 7 0 0 0-1.700-.7L13 2h-2l-.7 2.500a7 7 0 0 0-1.700.7l-2-1L5.200 5.600l1 2a7 7 0 0 0-.7 1.700L3 11v2l2.500.7c.2.600.4 1.200.7 1.700l-1 2 1.400 1.400 2-1c.5.300 1.100.5 1.700.7L11 22h2l.7-2.500c.6-.2 1.200-.4 1.700-.7l2 1 1.400-1.400-1-2c.3-.5.5-1.100.7-1.700z',
  star: 'M12 2l3 6.500 7 .9-5.200 4.800 1.400 7L12 17.800 5.800 21.200l1.400-7L2 9.400l7-.9z',
  file: 'M6 2h8l6 6v14H6zm7 1.500V9h5.500z',
  medical: 'M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z',
  chart: 'M4 20V10h3v10zm6 0V4h3v16zm6 0v-7h3v7z',
  globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2c1.400 1.700 2.300 3.700 2.500 6h-5C9.700 7.700 10.600 5.700 12 4zM4.300 10h3.200c0 1.300 0 2.700 0 4H4.300a8 8 0 0 1 0-4zm5.200 6h5c-.3 2.300-1.100 4.300-2.500 6-1.400-1.700-2.200-3.700-2.500-6z',
  heart: 'M12 21s-8-5.400-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 10c0 5.600-8 11-8 11z',
  gift: 'M3 8h18v4H3zm1 5h7v9H4zm9 0h7v9h-7zM11 8h2v14h-2zM12 8C9 8 7 4 9.500 3.500S12 8 12 8zm0 0c3 0 5-4 2.500-4.500S12 8 12 8z',
  battery: 'M16 4h-2V2h-4v2H8a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1zm-1 9h-6V6h6z',
  user: 'M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4 0-8 2-8 5v3h16v-3c0-3-4-5-8-5z',
};

const TEMPLATES = ['particles', 'waves', 'network', 'chart', 'icon', 'text', 'wipe', 'rings', 'bokeh', 'lightleak', 'grid', 'confetti'];
const TAU = Math.PI * 2;

export const StockLoop: React.FC<Props> = (props) => {
  const frame = useCurrentFrame();
  const {durationInFrames, width: W, height: H} = useVideoConfig();
  const p = props.primaryColor || '#1E90FF';
  const s = props.secondaryColor || '#0B0F1A';
  const a = props.accentColor || '#FFFFFF';
  const requested = String(props.template || props.style || '').toLowerCase();
  const tpl = TEMPLATES.includes(requested) ? requested : 'particles';
  // t goes 0..2PI once per video, so every motion that uses an integer multiple of t loops seamlessly.
  const t = (frame / durationInFrames) * TAU;
  const u = frame / durationInFrames; // 0..1
  const unit = Math.min(W, H) / 100;
  const bg = `linear-gradient(135deg, ${s} 0%, ${s} 45%, ${p}33 100%)`;
  const rnd = (seed: string) => random(seed);

  const svg = (children: React.ReactNode) => (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
      {children}
    </svg>
  );

  let body: React.ReactNode = null;

  if (tpl === 'particles') {
    body = svg(
      <>
        <defs>
          <filter id="gl"><feGaussianBlur stdDeviation={unit * 0.6} /></filter>
        </defs>
        {Array.from({length: 110}).map((_, i) => {
          const x = rnd('x' + i) * W + Math.sin(t * (1 + (i % 3)) + i) * unit * 6;
          const y = rnd('y' + i) * H + Math.cos(t * (1 + (i % 2)) + i * 2) * unit * 8;
          const r = (0.4 + rnd('r' + i) * 1.6) * unit * (1 + 0.3 * Math.sin(t * 2 + i));
          return <circle key={i} cx={x} cy={y} r={r} fill={i % 4 === 0 ? a : p} opacity={0.35 + 0.45 * Math.abs(Math.sin(t + i))} filter="url(#gl)" />;
        })}
      </>,
    );
  } else if (tpl === 'waves') {
    body = svg(
      <>
        {Array.from({length: 6}).map((_, k) => {
          const pts: string[] = [];
          for (let x = 0; x <= W; x += W / 80) {
            const y = H * (0.45 + k * 0.08) + Math.sin((x / W) * TAU * (1 + k * 0.4) + t * (1 + (k % 2))) * unit * (4 + k * 1.5);
            pts.push(`${x},${y}`);
          }
          return <polygon key={k} points={`0,${H} ${pts.join(' ')} ${W},${H}`} fill={k % 2 ? p : a} opacity={0.12 + k * 0.05} />;
        })}
      </>,
    );
  } else if (tpl === 'network') {
    const N = 26;
    const pos = Array.from({length: N}).map((_, i) => ({
      x: rnd('nx' + i) * W * 0.9 + W * 0.05 + Math.sin(t + i) * unit * 3,
      y: rnd('ny' + i) * H * 0.9 + H * 0.05 + Math.cos(t * 2 + i) * unit * 3,
    }));
    const edges: [number, number][] = [];
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const d = Math.hypot(pos[i].x - pos[j].x, pos[i].y - pos[j].y);
      if (d < Math.min(W, H) * 0.3) edges.push([i, j]);
    }
    body = svg(
      <>
        {edges.map(([i, j], k) => {
          const ph = (u * (1 + (k % 3)) + rnd('e' + k)) % 1;
          return (
            <g key={k}>
              <line x1={pos[i].x} y1={pos[i].y} x2={pos[j].x} y2={pos[j].y} stroke={p} strokeWidth={unit * 0.15} opacity={0.5} />
              <circle cx={pos[i].x + (pos[j].x - pos[i].x) * ph} cy={pos[i].y + (pos[j].y - pos[i].y) * ph} r={unit * 0.5} fill={a} />
            </g>
          );
        })}
        {pos.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={unit * (1 + 0.3 * Math.sin(t * 2 + i))} fill={p} />)}
      </>,
    );
  } else if (tpl === 'chart') {
    const n = 12;
    const bw = (W * 0.7) / n;
    const pts: string[] = [];
    body = svg(
      <>
        {Array.from({length: n}).map((_, i) => {
          const h = H * (0.15 + 0.5 * ((i + 1) / n) * (0.7 + 0.3 * Math.sin(t + i * 0.6)));
          const x = W * 0.15 + i * bw;
          pts.push(`${x + bw * 0.4},${H * 0.85 - h - unit * 2}`);
          return <rect key={i} x={x} y={H * 0.85 - h} width={bw * 0.8} height={h} rx={unit * 0.5} fill={p} opacity={0.75} />;
        })}
        <polyline points={pts.join(' ')} fill="none" stroke={a} strokeWidth={unit * 0.5} strokeLinejoin="round" />
        <line x1={W * 0.12} y1={H * 0.85} x2={W * 0.88} y2={H * 0.85} stroke={a} opacity={0.4} strokeWidth={unit * 0.2} />
      </>,
    );
  } else if (tpl === 'icon') {
    const path = ICONS[String(props.icon || '').toLowerCase()] || ICONS.star;
    const sc = (unit * 22 / 24) * (1 + 0.04 * Math.sin(t * 2));
    body = svg(
      <>
        {[0, 1, 2, 3].map((k) => {
          const ph = (u * 2 + k / 4) % 1;
          return <circle key={k} cx={W / 2} cy={H / 2} r={unit * (14 + ph * 34)} fill="none" stroke={p} strokeWidth={unit * 0.4} opacity={1 - ph} />;
        })}
        <g transform={`translate(${W / 2 - 12 * sc} ${H / 2 - 12 * sc}) scale(${sc})`}>
          <path d={path} fill={a} />
        </g>
      </>,
    );
  } else if (tpl === 'text') {
    const sc = 1 + 0.03 * Math.sin(t);
    body = (
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: 'Arial, Helvetica, sans-serif', fontWeight: 800, fontSize: unit * 9, color: a, letterSpacing: unit * 0.4, textAlign: 'center', transform: `scale(${sc})`, textShadow: `0 0 ${unit * 4}px ${p}`, opacity: 0.85 + 0.15 * Math.sin(t * 2), padding: unit * 6}}>
          {props.headline || ''}
        </div>
      </AbsoluteFill>
    );
  } else if (tpl === 'wipe') {
    const period = W / 6;
    body = svg(
      <g transform={`translate(${-period * 2 + u * period * 2} 0)`}>
        {Array.from({length: 14}).map((_, i) => (
          <polygon key={i} points={`${i * period},${H} ${i * period + period * 0.45},${H} ${i * period + period * 0.45 + H * 0.6},0 ${i * period + H * 0.6},0`} fill={i % 2 ? p : a} opacity={i % 2 ? 0.7 : 0.25} />
        ))}
      </g>,
    );
  } else if (tpl === 'rings') {
    body = svg(
      <>
        {Array.from({length: 9}).map((_, i) => (
          <ellipse key={i} cx={W / 2} cy={H / 2} rx={unit * (10 + i * 5)} ry={unit * (10 + i * 5) * (0.35 + 0.3 * Math.abs(Math.sin(t + i * 0.5)))} fill="none" stroke={i % 3 === 0 ? a : p} strokeWidth={unit * 0.5} opacity={0.8 - i * 0.06} transform={`rotate(${(u * 360) * (i % 2 ? 1 : -1) + i * 20} ${W / 2} ${H / 2})`} />
        ))}
      </>,
    );
  } else if (tpl === 'bokeh') {
    body = svg(
      <>
        <defs><filter id="bk"><feGaussianBlur stdDeviation={unit * 1.2} /></filter></defs>
        {Array.from({length: 32}).map((_, i) => (
          <circle key={i} cx={rnd('bx' + i) * W + Math.sin(t + i) * unit * 4} cy={rnd('by' + i) * H + Math.cos(t + i * 1.7) * unit * 4} r={unit * (3 + rnd('br' + i) * 8)} fill={i % 3 === 0 ? a : p} opacity={0.15 + 0.25 * Math.abs(Math.sin(t + i))} filter="url(#bk)" />
        ))}
      </>,
    );
  } else if (tpl === 'lightleak') {
    body = (
      <AbsoluteFill style={{background: '#000'}}>
        {[0, 1, 2].map((k) => {
          const cx = 50 + 40 * Math.sin(t + k * 2.1);
          const cy = 50 + 30 * Math.cos(t * 1 + k * 1.3);
          return <AbsoluteFill key={k} style={{background: `radial-gradient(circle at ${cx}% ${cy}%, ${[p, a, s][k]}cc 0%, transparent 45%)`, mixBlendMode: 'screen', opacity: 0.8}} />;
        })}
      </AbsoluteFill>
    );
  } else if (tpl === 'grid') {
    const cols = 40;
    const rows = Math.round(cols * H / W);
    const gx = W / cols;
    const sweep = (u * 2 % 2) * (W + H) - H;
    body = svg(
      <>
        {Array.from({length: cols * rows}).map((_, i) => {
          const x = (i % cols) * gx + gx / 2;
          const y = Math.floor(i / cols) * gx + gx / 2;
          const d = Math.abs(x + y * 0.6 - sweep) / (unit * 20);
          const glow = Math.max(0, 1 - d);
          return <circle key={i} cx={x} cy={y} r={unit * (0.25 + glow * 0.5)} fill={glow > 0.2 ? a : p} opacity={0.25 + glow * 0.75} />;
        })}
      </>,
    );
  } else {
    body = svg(
      <>
        {Array.from({length: 120}).map((_, i) => {
          const speed = 1 + (i % 3);
          const y = ((rnd('cy' + i) + u * speed) % 1) * (H + unit * 10) - unit * 5;
          const x = rnd('cx' + i) * W + Math.sin(t * speed + i) * unit * 3;
          const w = unit * (0.8 + rnd('cw' + i) * 1.2);
          return <rect key={i} x={x} y={y} width={w} height={w * 0.5} fill={[p, a, s + 'ff', p][i % 4] === s + 'ff' ? a : [p, a, p, a][i % 4]} opacity={0.85} transform={`rotate(${u * 360 * speed + i * 30} ${x} ${y})`} />;
        })}
      </>,
    );
  }

  return <AbsoluteFill style={{background: bg}}>{body}</AbsoluteFill>;
};
