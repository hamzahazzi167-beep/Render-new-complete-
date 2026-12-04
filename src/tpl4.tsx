import React from 'react';
import {AbsoluteFill, random, interpolate} from 'remotion';
import {Ctx, range, FONT} from './common';

/* 9. Bokeh: soft out-of-focus lights with a calm centre for copy space */
export const Bokeh: React.FC<Ctx> = ({t, w, h, s, c1, c2, c3, seed}) => (
  <AbsoluteFill style={{background: c2}}>
    {range(40).map((i) => {
      const r = (60 + random(seed + 'br' + i) * 220) * s;
      const x = random(seed + 'bx' + i) * w + Math.sin(t + i) * 80 * s;
      const y = random(seed + 'by' + i) * h + Math.cos(t + i * 0.5) * 60 * s;
      const col = i % 3 === 0 ? c3 : c1;
      const o = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 2 + i));
      return <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, ${col}cc 0%, ${col}55 45%, transparent 70%)`, opacity: o}} />;
    })}
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, ${c2}dd 0%, ${c2}88 35%, transparent 65%)`}} />
  </AbsoluteFill>
);

/* 10. Light leak: warm moving light blobs on black, usable as an overlay */
export const LightLeak: React.FC<Ctx> = ({t, w, h, c1, c3}) => (
  <AbsoluteFill style={{background: '#000000'}}>
    {range(4).map((i) => {
      const x = w * (0.5 + 0.45 * Math.sin(t * (i % 2 ? 1 : -1) + i * 1.7));
      const y = h * (0.5 + 0.35 * Math.cos(t + i * 2.1));
      const r = w * (0.35 + 0.1 * i);
      const col = [c1, c3, '#FFD9A0', '#FF8A5C'][i];
      return <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, ${col}aa 0%, ${col}33 40%, transparent 70%)`, mixBlendMode: 'screen'}} />;
    })}
  </AbsoluteFill>
);

/* 11. Grid: dotted grid with a slow diagonal light sweep */
export const Grid: React.FC<Ctx> = ({p, w, h, s, c1, c2, c3}) => {
  const gap = 48 * s;
  const sweep = -0.5 + p * 2;
  return (
    <AbsoluteFill style={{background: c2}}>
      <AbsoluteFill style={{backgroundImage: `radial-gradient(circle, ${c1}88 ${3 * s}px, transparent ${3.5 * s}px)`, backgroundSize: `${gap}px ${gap}px`}} />
      <AbsoluteFill style={{background: `linear-gradient(115deg, transparent ${(sweep - 0.15) * 100}%, ${c3}55 ${sweep * 100}%, transparent ${(sweep + 0.15) * 100}%)`}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, transparent 40%, ${c2} 95%)`}} />
    </AbsoluteFill>
  );
};

/* 12. Confetti: celebration pieces falling, with optional generic headline */
export const Confetti: React.FC<Ctx> = ({p, t, w, h, s, c1, c2, c3, seed, headline}) => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, ${c1}55, ${c2} 70%)`, alignItems: 'center', justifyContent: 'center'}}>
    {range(140).map((i) => {
      const speed = 1 + Math.floor(random(seed + 'cs' + i) * 2);
      const y = ((random(seed + 'cy' + i) + p * speed) % 1) * (h + 200 * s) - 100 * s;
      const x = random(seed + 'cx' + i) * w + Math.sin(t * speed + i) * 40 * s;
      const col = [c1, c3, '#FFFFFF', '#FFD34D'][i % 4];
      const rot = (t * speed * 180) / Math.PI + i * 37;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: 14 * s, height: 26 * s, background: col, borderRadius: 3 * s, transform: `rotate(${rot}deg) rotateX(${rot}deg)`}} />;
    })}
    {headline ? <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 170 * s, color: '#FFFFFF', textShadow: `0 0 ${40 * s}px ${c3}`, transform: `scale(${1 + 0.03 * Math.sin(t * 2)})`}}>{headline.slice(0, 24)}</div> : null}
  </AbsoluteFill>
);

