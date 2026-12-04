import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {Props, Ctx, isColor} from './common';
import {Particles, Waves, Network} from './tpl1';
import {Chart, Icon} from './tpl2';
import {Text, Wipe, Rings} from './tpl3';
import {Bokeh, LightLeak, Grid, Confetti} from './tpl4';

const TEMPLATES: Record<string, React.FC<Ctx>> = {
  particles: Particles,
  waves: Waves,
  network: Network,
  chart: Chart,
  icon: Icon,
  text: Text,
  wipe: Wipe,
  rings: Rings,
  bokeh: Bokeh,
  lightleak: LightLeak,
  grid: Grid,
  confetti: Confetti,
};

const pickTemplate = (v?: string) => {
  const k = String(v || '').toLowerCase().replace(/[^a-z]/g, '');
  return TEMPLATES[k] ? k : '';
};

export const StockLoop: React.FC<Props> = (props) => {
  const frame = useCurrentFrame();
  const {durationInFrames, width, height} = useVideoConfig();
  const p = frame / durationInFrames;
  const c1 = isColor(props.primaryColor) ? String(props.primaryColor) : '#1E90FF';
  const c2 = isColor(props.secondaryColor) ? String(props.secondaryColor) : '#0B0F1A';
  const c3 = isColor(props.accentColor) ? String(props.accentColor) : '#FFFFFF';
  const key = pickTemplate(props.template) || pickTemplate(props.style) || 'particles';
  const Comp = TEMPLATES[key];
  const ctx: Ctx = {
    p,
    t: p * Math.PI * 2,
    w: width,
    h: height,
    s: width / 1920,
    c1,
    c2,
    c3,
    headline: String(props.headline || '').trim(),
    icon: String(props.icon || '').toLowerCase().trim(),
    seed: String(props.seed || c1 + c2 + (props.headline || '')),
  };
  return (
    <AbsoluteFill style={{backgroundColor: c2, overflow: 'hidden'}}>
      <Comp {...ctx} />
    </AbsoluteFill>
  );
};
