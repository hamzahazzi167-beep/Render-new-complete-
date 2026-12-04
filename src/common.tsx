import React from 'react';

export type Props = {
  template?: string;
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  style?: string;
  headline?: string;
  icon?: string;
  seed?: string;
  durationInSeconds?: number;
};

export type Ctx = {
  p: number; // 0..1 progress through the clip
  t: number; // 0..2PI, used for seamless loops
  w: number;
  h: number;
  s: number; // scale factor relative to 1920 wide
  c1: string;
  c2: string;
  c3: string;
  headline: string;
  icon: string;
  seed: string;
};

export const range = (n: number) => Array.from({length: n}, (_, i) => i);
export const FONT = 'Inter, "DejaVu Sans", Helvetica, Arial, sans-serif';
export const isColor = (v: unknown) => typeof v === 'string' && /^(#[0-9a-fA-F]{3,8}|rgba?\(.+\)|hsla?\(.+\))$/.test(v.trim());

