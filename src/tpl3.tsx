import React from 'react';
import {AbsoluteFill, random, interpolate} from 'remotion';
import {Ctx, range, FONT} from './common';

/* 6. Text: generic headline reveal on soft shapes, or an empty title card */
export const Text: React.FC<Ctx> = ({p, t, w, h, s, c1, c2, c3, headline}) => {
  const letters = (headline || '').toUpperCase().slice(0, 32).split('');
  const fadeOut = interpolate(p, [0.85, 1], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const bar = interpolate(p, [0.05, 0.3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: `linear-gradient(${120 + Math.sin(t) * 20}deg, ${c2}, ${c1}55)`, alignItems: 'center', justifyContent: 'center'}}>
      {range(6).map((i) => {
        const r = (260 + i * 90) * s;
        return <div key={i} style={{position: 'absolute', left: w * (0.15 + 0.14 * i) - r / 2 + Math.sin(t + i) * 40 * s, top: h * (i % 2 ? 0.2 : 0.65) - r / 2 + Math.cos(t + i) * 40 * s, width: r, height: r, borderRadius: '50%', background: `radial-gradient(circle, ${i % 2 ? c3 : c1}55, transparent 70%)`}} />;
      })}
      <div style={{display: 'flex', opacity: fadeOut}}>
        {letters.map((ch, i) => {
          const start = 0.08 + i * 0.012;
          const o = interpolate(p, [start, start + 0.08], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const y = interpolate(p, [start, start + 0.08], [60 * s, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return <span key={i} style={{fontFamily: FONT, fontWeight: 800, fontSize: 150 * s, color: '#FFFFFF', opacity: o, transform: `translateY(${y}px)`, whiteSpace: 'pre', letterSpacing: 6 * s, textShadow: `0 0 ${30 * s}px ${c1}`}}>{ch}</span>;
        })}
      </div>
      <div style={{position: 'absolute', top: h / 2 + (letters.length ? 120 : 0) * s, width: w * 0.5 * bar, height: 10 * s, borderRadius: 10 * s, background: c3, opacity: fadeOut}} />
    </AbsoluteFill>
  );
};

/* 7. Wipe: diagonal geometric transition that covers and then reveals the frame */
export const Wipe: React.FC<Ctx> = ({p, w, h, c1, c2, c3}) => {
  const n = 7;
  const stripeW = (w * 1.8) / n;
  return (
    <AbsoluteFill style={{background: c2, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: -w * 0.4, top: -h * 0.6, width: w * 1.8, height: h * 2.2, transform: 'rotate(-20deg)'}}>
        {range(n).map((i) => {
          const d = i * 0.035;
          const inX = interpolate(p, [0.1 + d, 0.42 + d], [-1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const outX = interpolate(p, [0.55 + d, 0.85 + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const x = (inX + outX) * w * 2;
          const col = [c1, c3, '#FFFFFF'][i % 3];
          return <div key={i} style={{position: 'absolute', left: i * stripeW + x, top: 0, width: stripeW + 2, height: '100%', background: col, opacity: col === '#FFFFFF' ? 0.9 : 1}} />;
        })}
      </div>
    </AbsoluteFill>
  );
};

/* 8. Rings: abstract 3D rings rotating around an empty product space */
export const Rings: React.FC<Ctx> = ({t, w, h, s, c1, c2, c3}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 60%, ${c1}44, ${c2} 70%)`, perspective: 1600 * s}}>
    {range(5).map((i) => {
      const r = (300 + i * 110) * s;
      const tiltX = 68 + Math.sin(t + i) * 8;
      const rotZ = (t * 180) / Math.PI * (i % 2 ? 1 : -1) + i * 30;
      return <div key={i} style={{position: 'absolute', left: w / 2 - r, top: h / 2 - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `${(14 - i * 2) * s}px solid ${i % 2 ? c3 : c1}`, opacity: 0.85 - i * 0.12, transform: `rotateX(${tiltX}deg) rotateZ(${rotZ}deg)`, boxShadow: `0 0 ${30 * s}px ${i % 2 ? c3 : c1}`}} />;
    })}
    <div style={{position: 'absolute', left: w / 2 - 260 * s, top: h * 0.72, width: 520 * s, height: 70 * s, borderRadius: '50%', background: `radial-gradient(ellipse, ${c3}66, transparent 70%)`}} />
  </AbsoluteFill>
);

