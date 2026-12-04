import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, random} from 'remotion';

type Props = {primaryColor: string; secondaryColor: string; style?: string; headline?: string; durationInSeconds?: number};

export const StockLoop: React.FC<Props> = ({primaryColor, secondaryColor}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, width, height} = useVideoConfig();
  const t = (frame / durationInFrames) * Math.PI * 2; // seamless loop
  const angle = 135 + Math.sin(t) * 45;
  const dots = new Array(60).fill(0).map((_, i) => {
    const x0 = random('x' + i) * width;
    const y0 = random('y' + i) * height;
    const r = 2 + random('r' + i) * 6;
    const p = random('p' + i) * Math.PI * 2;
    const x = x0 + Math.cos(t + p) * 40;
    const y = y0 + Math.sin(t + p) * 40;
    const o = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 2 + p));
    return (
      <div key={i} style={{position: 'absolute', left: x, top: y, width: r * 2, height: r * 2, borderRadius: '50%',
        background: primaryColor, opacity: o, boxShadow: `0 0 ${r * 4}px ${primaryColor}`}} />
    );
  });
  return (
    <AbsoluteFill style={{background: `linear-gradient(${angle}deg, ${secondaryColor}, ${primaryColor}55, ${secondaryColor})`}}>
      {dots}
    </AbsoluteFill>
  );
};
