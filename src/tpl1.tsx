import React from 'react';
import {AbsoluteFill, random, interpolate} from 'remotion';
import {Ctx, range, FONT} from './common';

/* 1. Particles: glowing dots drifting over a moving gradient */
export const Particles: React.FC<Ctx> = ({t, w, h, s, c1, c2, c3, seed}) => {
  const angle = 135 + Math.sin(t) * 45;
  return (
    <AbsoluteFill style={{background: `linear-gradient(${angle}deg, ${c2}, ${c1}55, ${c2})`}}>
      {range(90).map((i) => {
        const x0 = random(seed + 'x' + i) * w;
        const y0 = random(seed + 'y' + i) * h;
        const r = (2 + random(seed + 'r' + i) * 7) * s;
        const ph = random(seed + 'p' + i) * Math.PI * 2;
        const x = x0 + Math.cos(t + ph) * 60 * s;
        const y = y0 + Math.sin(t + ph) * 60 * s;
        const o = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 2 + ph));
        const col = i % 4 === 0 ? c3 : c1;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: r * 2, height: r * 2, borderRadius: '50%', background: col, opacity: o, boxShadow: `0 0 ${r * 4}px ${col}`}} />
        );
      })}
    </AbsoluteFill>
  );
};

/* 2. Waves: layered flowing gradient waves */
export const Waves: React.FC<Ctx> = ({t, w, h, c1, c2, c3}) => {
  const layers = 5;
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${c2}, ${c1}33)`}}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        {range(layers).map((i) => {
          const base = h * (0.38 + i * 0.11);
          const amp = h * (0.05 + 0.02 * i);
          const k = 1 + (i % 3);
          let d = `M 0 ${h}`;
          for (let x = 0; x <= w; x += w / 60) {
            const y = base + amp * Math.sin((x / w) * Math.PI * 2 * (1.2 + i * 0.3) + t * k + i);
            d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
          }
          d += ` L ${w} ${h} Z`;
          return <path key={i} d={d} fill={i % 2 === 0 ? c1 : c3} opacity={0.18 + i * 0.13} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

/* 3. Network: connected nodes with data packets travelling along the links */
export const Network: React.FC<Ctx> = ({p, t, w, h, s, c1, c2, c3, seed}) => {
  const n = 30;
  const base = range(n).map((i) => ({x: (0.06 + random(seed + 'nx' + i) * 0.88) * w, y: (0.08 + random(seed + 'ny' + i) * 0.84) * h, ph: random(seed + 'np' + i) * Math.PI * 2}));
  const pos = base.map((b) => ({x: b.x + Math.cos(t + b.ph) * 25 * s, y: b.y + Math.sin(t + b.ph) * 25 * s}));
  const edges: Array<[number, number]> = [];
  for (let a = 0; a < n; a++) {
    for (let b = a + 1; b < n; b++) {
      const dx = base[a].x - base[b].x;
      const dy = base[a].y - base[b].y;
      if (Math.sqrt(dx * dx + dy * dy) < w * 0.17) edges.push([a, b]);
    }
  }
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, ${c1}22, ${c2} 70%)`}}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        {edges.map(([a, b], i) => (
          <line key={'e' + i} x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y} stroke={c1} strokeOpacity={0.35} strokeWidth={2 * s} />
        ))}
        {edges.filter((_, i) => i % 2 === 0).map(([a, b], i) => {
          const q = (p * 2 + random(seed + 'pk' + i)) % 1;
          const x = pos[a].x + (pos[b].x - pos[a].x) * q;
          const y = pos[a].y + (pos[b].y - pos[a].y) * q;
          return <circle key={'p' + i} cx={x} cy={y} r={5 * s} fill={c3} style={{filter: `drop-shadow(0 0 ${8 * s}px ${c3})`}} />;
        })}
        {pos.map((q, i) => (
          <circle key={'n' + i} cx={q.x} cy={q.y} r={(7 + 4 * Math.sin(t * 2 + base[i].ph)) * s} fill={c1} style={{filter: `drop-shadow(0 0 ${10 * s}px ${c1})`}} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

