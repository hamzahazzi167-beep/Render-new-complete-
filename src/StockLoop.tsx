import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  random,
} from 'remotion';

type Props = {
  template?: string;
  icon?: string;
  headline?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor?: string;
  style?: string;
  durationInSeconds?: number;
  sceneId?: string;
  seed?: string | number;
  variant?: number;
};

const TAU = Math.PI * 2;

const TEMPLATES = [
  'particles', 'waves', 'network', 'chart',
  'icon', 'text', 'wipe', 'rings',
  'bokeh', 'lightleak', 'grid', 'confetti',
  'ribbons', 'topography', 'circuit', 'datastream',
  'halftone', 'glass', 'portal', 'progress',
  'equalizer', 'geometric', 'mesh', 'hud',
];

const ICONS: Record<string, string> = {
  shield: 'M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z',
  lock: 'M6 10V8a6 6 0 0 1 12 0v2h1v12H5V10zm2 0h8V8a4 4 0 0 0-8 0z',
  check: 'M9 16 4 12l-1 2 6 6L22 7l-2-2z',
  calendar: 'M3 5h18v17H3zm2 5v10h14V10zM7 2h2v6H7zm8 0h2v6h-2z',
  coin: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 4v2c2 0 3 1 3 3h-2c0-1-1-1-2-1s-2 0-2 1 1 1 3 2c2 0 3 1 3 3s-2 3-3 3v2h-2v-2c-2 0-4-2-4-4h2c0 2 1 2 3 2s2-1 2-2-1-1-3-2c-2 0-3-1-3-3s2-3 3-3V6z',
  leaf: 'M20 3C8 3 3 10 5 17c5 6 15-1 15-14z',
  bolt: 'M13 1 4 14h7l-1 9 10-14h-7z',
  cloud: 'M6 19a5 5 0 0 1-1-10 8 8 0 0 1 15 1 5 5 0 0 1-1 9z',
  gear: 'M9 2h6l1 4 4 1 2 5-3 3 1 4-5 3-3-3-4 2-5-4 2-4-3-3 2-5 4-1zm3 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  star: 'M12 2 15 9l7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z',
  file: 'M5 2h9l6 6v14H5zm9 2v6h5z',
  medical: 'M9 2h6v7h7v6h-7v7H9v-7H2V9h7z',
  chart: 'M3 21V12h4v9zm7 0V7h4v14zm7 0V2h4v19z',
  globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 2c-3 4-3 12 0 16h2c3-4 3-12 0-16z',
  heart: 'M12 22C8 18 2 14 2 8c0-6 7-8 10-2 3-6 10-4 10 2 0 6-6 10-10 14z',
  gift: 'M2 8h20v5H2zm2 6h16v8H4zm7-6C2 8 6-1 11 4l1 2c2-7 11-2 5 2z',
  battery: 'M8 2h8v3h3v17H5V5h3zm1 7v9h6V9z',
  user: 'M12 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM3 22v-3c0-8 18-8 18 0v3z',
};

const ALIASES: Record<string, string> = {
  orbit: 'rings',
  bars: 'chart',
  dots: 'particles',
  light: 'lightleak',
  typography: 'text',
  cybersecurity: 'icon',
  security: 'icon',
  finance: 'chart',
  financial: 'chart',
  technology: 'network',
  medical: 'icon',
  digital: 'datastream',
  futuristic: 'hud',
  luxury: 'glass',
  abstract: 'geometric',
  nature: 'topography',
  science: 'mesh',
  shield: 'icon',
  lock: 'icon',
  energy: 'circuit',
  data: 'datastream',
  background: 'particles',
};

const hash = (s: string): number => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  }
  return h >>> 0;
};

const hex = (
  value: string | undefined,
  fallback: string
): string => {
  return value && /^#[0-9a-f]{6}$/i.test(value)
    ? value
    : fallback;
};

const rgba = (color: string, alpha: number): string => {
  const n = parseInt(color.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
};

export const StockLoop: React.FC<Props> = (props) => {
  const frame = useCurrentFrame();

  const {
    durationInFrames,
    width: W,
    height: H,
  } = useVideoConfig();

  const p = hex(props.primaryColor, '#38A9FF');
  const s = hex(props.secondaryColor, '#0B0F1A');
  const a = hex(props.accentColor, '#FFFFFF');

  const requested = String(
    props.template || props.style || ''
  ).trim().toLowerCase().replace(/[\s_-]+/g, '');

  const headline = String(props.headline || '');
  const iconName = String(props.icon || '').toLowerCase();

  // Resolve known templates and descriptive names.
  const resolved = ALIASES[requested] || requested;

  const resolveTemplate = (): string => {
    if (TEMPLATES.includes(resolved)) return resolved;

    const words = `${requested} ${headline}`.toLowerCase();

    if (/security|shield|lock|privacy/.test(words)) return 'icon';
    if (/finance|stock|market|growth|money/.test(words)) return 'chart';
    if (/network|connection|internet|node/.test(words)) return 'network';
    if (/medical|health|hospital/.test(words)) return 'icon';
    if (/circuit|chip|processor/.test(words)) return 'circuit';
    if (/data|stream|digital/.test(words)) return 'datastream';
    if (/wave|ocean|water/.test(words)) return 'waves';
    if (/gold|luxury|glass/.test(words)) return 'glass';
    if (/hologram|interface|futuristic/.test(words)) return 'hud';
    if (/portal|tunnel/.test(words)) return 'portal';
    if (/sound|audio|music/.test(words)) return 'equalizer';
    if (/terrain|nature|map/.test(words)) return 'topography';
    if (/ribbon|silk/.test(words)) return 'ribbons';
    if (/light|glow|sun/.test(words)) return 'lightleak';
    if (/circle|orbit|ring/.test(words)) return 'rings';
    if (/celebration|confetti/.test(words)) return 'confetti';
    if (/bokeh|blur/.test(words)) return 'bokeh';
    if (/geometric|abstract/.test(words)) return 'geometric';

    // Deterministic fallback, rather than always particles.
    return TEMPLATES[
      hash(`${requested}|${headline}|${props.sceneId || ''}`) %
      TEMPLATES.length
    ];
  };

  const tpl = resolveTemplate();

  // Include scene, headline, template and explicit seed.
  const seed = hash(
    [
      props.sceneId ?? '',
      props.seed ?? '',
      headline,
      requested,
      iconName,
    ].join('|')
  );

  const variant = Number.isFinite(props.variant)
    ? Math.abs(Math.floor(props.variant!)) % 12
    : seed % 12;

  const rnd = (i: number, k: number = 0): number =>
    random(`${seed}:${i}:${k}`);

  const m = Math.min(W, H);
  const unit = m / 100;

  const progress = frame / Math.max(1, durationInFrames);
  const t = TAU * progress;

  const sin = Math.sin;
  const cos = Math.cos;

  // Integer frequencies preserve the seamless loop.
  const speed = 1 + (variant % 3);
  const motion = t * speed;

  const cx = W * (0.38 + 0.24 * rnd(1));
  const cy = H * (0.40 + 0.20 * rnd(2));

  const angle = 90 + variant * 17;

  const bg = `
    radial-gradient(
      ellipse at ${30 + variant * 4}% 35%,
      ${rgba(p, 0.24)} 0%,
      transparent 62%
    ),
    linear-gradient(
      ${angle}deg,
      ${s} 0%,
      ${s} 38%,
      ${rgba(p, 0.42)} 100%
    ),
    ${s}
  `;

  const svg = (children: React.ReactNode) => (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
      }}
    >
      {children}
    </svg>
  );

  let body: React.ReactNode = null;

  // =========================================
  // 01. PARTICLES / BOKEH
  // =========================================

  if (tpl === 'particles' || tpl === 'bokeh') {
    const soft = tpl === 'bokeh';
    const count = soft ? 38 : 90 + variant * 5;

    body = svg(
      <>
        <defs>
          <radialGradient id="slGlow">
            <stop offset="0%" stopColor={a} stopOpacity="0.95" />
            <stop offset="30%" stopColor={p} stopOpacity="0.6" />
            <stop offset="100%" stopColor={p} stopOpacity="0" />
          </radialGradient>
        </defs>

        {Array.from({ length: count }, (_, i) => {
          const phase = rnd(i, 0) * TAU;
          const x = W * rnd(i, 1);
          const y = H * rnd(i, 2);

          const r = unit * (
            soft
              ? 2 + 6 * rnd(i, 3)
              : 0.2 + 1.1 * rnd(i, 3)
          );

          const dx = unit * (3 + 5 * rnd(i, 4)) *
            sin(motion + phase);

          const dy = unit * (4 + 5 * rnd(i, 5)) *
            cos(t + phase);

          return (
            <circle
              key={i}
              cx={x + dx}
              cy={y + dy}
              r={r * (1 + 0.15 * sin(t + phase))}
              fill={soft ? 'url(#slGlow)' : i % 4 ? p : a}
              opacity={0.3 + 0.55 * rnd(i, 6)}
            />
          );
        })}
      </>
    );
  }

  // =========================================
  // 02. WAVES / MESH / RIBBONS
  // =========================================

  else if (
    tpl === 'waves' ||
    tpl === 'mesh' ||
    tpl === 'ribbons'
  ) {
    const ribbon = tpl === 'ribbons';
    const mesh = tpl === 'mesh';
    const count = ribbon ? 10 : mesh ? 24 : 12;

    body = svg(
      <>
        {Array.from({ length: count }, (_, i) => {
          const phase = rnd(i, 1) * TAU;
          const baseY = H * (i + 1) / (count + 1);

          const points = Array.from(
            { length: 121 },
            (_, j) => {
              const x = W * j / 120;
              const wave =
                sin(
                  j / 120 * TAU *
                  (1 + variant * 0.16) +
                  motion + i * 0.32
                );

              const y = baseY +
                m * (ribbon ? 0.13 : 0.07) * wave +
                m * 0.025 * cos(j * 0.06 + t + phase);

              return `${j ? 'L' : 'M'} ${x} ${y}`;
            }
          ).join(' ');

          return (
            <path
              key={i}
              d={points}
              fill="none"
              stroke={i % 4 === 0 ? a : p}
              strokeWidth={
                m * (ribbon ? 0.025 : mesh ? 0.0018 : 0.004)
              }
              strokeLinecap="round"
              opacity={ribbon ? 0.24 : 0.65}
            />
          );
        })}
      </>
    );
  }

  // =========================================
  // 03. NETWORK
  // =========================================

  else if (tpl === 'network') {
    const count = 25 + variant * 2;

    const nodes = Array.from({ length: count }, (_, i) => {
      const phase = rnd(i, 0) * TAU;

      return {
        x: W * (0.06 + 0.88 * rnd(i, 1)) +
          unit * 3 * sin(t + phase),
        y: H * (0.06 + 0.88 * rnd(i, 2)) +
          unit * 3 * cos(t + phase),
      };
    });

    const edges: React.ReactNode[] = [];

    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const q = nodes[i];
        const r = nodes[j];

        const d = Math.hypot(q.x - r.x, q.y - r.y);

        if (d > m * 0.28) continue;

        const f = (
          1 + sin(motion + rnd(i, j) * TAU)
        ) / 2;

        edges.push(
          <g key={`${i}-${j}`}>
            <line
              x1={q.x}
              y1={q.y}
              x2={r.x}
              y2={r.y}
              stroke={p}
              strokeWidth={unit * 0.22}
              opacity={0.5}
            />

            <circle
              cx={q.x + (r.x - q.x) * f}
              cy={q.y + (r.y - q.y) * f}
              r={unit * 0.5}
              fill={a}
            />
          </g>
        );
      }
    }

    body = svg(
      <>
        {edges}

        {nodes.map((q, i) => (
          <circle
            key={i}
            cx={q.x}
            cy={q.y}
            r={unit * (0.6 + rnd(i, 4))}
            fill={i % 5 ? p : a}
          />
        ))}
      </>
    );
  }

  // =========================================
  // 04. FINANCIAL CHART
  // =========================================

  else if (tpl === 'chart') {
    const count = 10 + variant * 2;
    const bw = W * 0.76 / count;

    const bars = Array.from({ length: count }, (_, i) => {
      const f = (i + 1) / count;

      const h = H * (
        0.12 + 0.38 * f +
        0.05 * rnd(i, 3)
      ) * (
        0.92 + 0.08 * sin(motion + i * 0.5)
      );

      return {
        x: W * 0.12 + i * bw,
        h,
      };
    });

    body = svg(
      <>
        <defs>
          <linearGradient
            id="slBar"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor={a} />
            <stop offset="35%" stopColor={p} />
            <stop offset="100%" stopColor={p} stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {Array.from({ length: 6 }, (_, i) => (
          <line
            key={i}
            x1={W * 0.1}
            x2={W * 0.9}
            y1={H * (0.25 + i * 0.11)}
            y2={H * (0.25 + i * 0.11)}
            stroke={a}
            opacity={0.12}
          />
        ))}

        {bars.map((b, i) => (
          <rect
            key={i}
            x={b.x}
            y={H * 0.82 - b.h}
            width={bw * 0.68}
            height={b.h}
            rx={unit * 0.5}
            fill="url(#slBar)"
          />
        ))}

        <polyline
          points={bars.map(b =>
            `${b.x + bw * 0.34},${H * 0.82 - b.h - unit * 2}`
          ).join(' ')}
          fill="none"
          stroke={a}
          strokeWidth={unit * 0.45}
          strokeLinejoin="round"
        />
      </>
    );
  }

  // =========================================
  // 05. ICON / SYMBOL
  // =========================================

  else if (tpl === 'icon') {
    const iconKey = iconName ||
      (ICONS[requested] ? requested : 'star');

    const path = ICONS[iconKey] || ICONS.star;

    const sc = unit * (18 + variant * 0.7) / 24;

    body = svg(
      <>
        <defs>
          <radialGradient id="slIconGlow">
            <stop offset="0%" stopColor={p} stopOpacity="0.45" />
            <stop offset="100%" stopColor={p} stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle
          cx={cx}
          cy={cy}
          r={unit * 35}
          fill="url(#slIconGlow)"
        />

        {Array.from({ length: 5 }, (_, i) => {
          const f = (1 + sin(motion + i * 1.2)) / 2;

          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={unit * (23 + i * 4 + f * 2)}
              fill="none"
              stroke={i % 2 ? p : a}
              strokeWidth={unit * 0.3}
              opacity={0.2 + 0.4 * f}
            />
          );
        })}

        <g
          transform={`
            translate(${cx} ${cy})
            scale(${sc * (1 + 0.025 * sin(t))})
            translate(-12 -12)
          `}
        >
          <path
            d={path}
            fill={a}
            fillRule="evenodd"
          />
        </g>
      </>
    );
  }

  // =========================================
  // 06. TYPOGRAPHY
  // =========================================

  else if (tpl === 'text') {
    body = (
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: unit * 8,
        }}
      >
        <div
          style={{
            fontFamily: 'Arial, sans-serif',
            fontWeight: 700,
            fontSize: unit * Math.min(
              10,
              180 / Math.max(12, headline.length)
            ),
            color: a,
            textAlign: 'center',
            transform: `scale(${1 + 0.025 * sin(t)})`,
          }}
        >
          {headline}
        </div>
      </AbsoluteFill>
    );
  }

  // =========================================
  // 07. RINGS / PORTAL / HUD
  // =========================================

  else if (
    tpl === 'rings' ||
    tpl === 'portal' ||
    tpl === 'hud'
  ) {
    const hud = tpl === 'hud';
    const portal = tpl === 'portal';

    body = svg(
      <>
        {Array.from({ length: 12 }, (_, i) => {
          const r = unit * (7 + i * 3.5);
          const rotation = progress * 360 *
            (i % 2 ? 1 : -1) *
            (1 + variant % 3);

          return (
            <g
              key={i}
              transform={`rotate(${rotation + i * 19} ${cx} ${cy})`}
            >
              <ellipse
                cx={cx}
                cy={cy}
                rx={r}
                ry={tpl === 'rings' ? r * 0.78 : r}
                fill="none"
                stroke={i % 3 ? p : a}
                strokeWidth={unit * (hud ? 0.3 : 0.55)}
                strokeDasharray={
                  hud
                    ? `${r * 0.12} ${r * 0.08}`
                    : portal
                    ? `${r * 2} ${r * 4}`
                    : undefined
                }
                opacity={0.8 - i * 0.035}
              />

              {hud && (
                <circle
                  cx={cx + r}
                  cy={cy}
                  r={unit * 0.65}
                  fill={a}
                />
              )}
            </g>
          );
        })}
      </>
    );
  }

  // =========================================
  // 08. CIRCUIT / DATA STREAM
  // =========================================

  else if (tpl === 'circuit' || tpl === 'datastream') {
    const count = 20 + variant;

    body = svg(
      <>
        {Array.from({ length: count }, (_, i) => {
          const y = H * (i + 0.5) / count;
          const bend = W * (0.15 + 0.5 * rnd(i, 1));
          const dy = H * 0.045 * (i % 2 ? 1 : -1);

          const path = `
            M 0 ${y}
            H ${bend}
            L ${bend + W * 0.07} ${y + dy}
            H ${W}
          `;

          const f = (
            1 + sin(motion + i * 0.6)
          ) / 2;

          return (
            <g key={i}>
              <path
                d={path}
                fill="none"
                stroke={p}
                strokeWidth={unit * 0.24}
                opacity={0.5}
              />

              <circle
                cx={bend}
                cy={y}
                r={unit * 0.6}
                fill={a}
              />

              <circle
                cx={W * (0.04 + 0.92 * f)}
                cy={tpl === 'circuit' ? y : y + dy}
                r={unit * 0.65}
                fill={a}
                opacity={0.8}
              />
            </g>
          );
        })}
      </>
    );
  }

  // =========================================
  // 09. GRID / HALFTONE
  // =========================================

  else if (tpl === 'grid' || tpl === 'halftone') {
    const cols = 20 + variant * 2;
    const rows = Math.max(1, Math.ceil(cols * H / W));

    body = svg(
      <>
        {Array.from({ length: cols * rows }, (_, i) => {
          const x = (i % cols + 0.5) * W / cols;
          const y = (Math.floor(i / cols) + 0.5) * H / rows;

          const f = (
            1 + sin(
              x / W * TAU * 2 +
              y / H * TAU -
              motion
            )
          ) / 2;

          const r = tpl === 'halftone'
            ? W / cols * (0.06 + 0.35 * f)
            : unit * (0.2 + 0.55 * f);

          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill={i % 6 ? p : a}
              opacity={0.25 + 0.65 * f}
            />
          );
        })}
      </>
    );
  }

  // =========================================
  // 10. GLASS / GEOMETRIC
  // =========================================

    } else if (tpl === 'glass' || tpl === 'geometric') {
    const glass = tpl === 'glass';

    body = svg(
      <>
        <defs>
          <linearGradient
            id="slGlass"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor={a} stopOpacity="0.65" />
            <stop offset="35%" stopColor={p} stopOpacity="0.4" />
            <stop offset="100%" stopColor={s} stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {Array.from({ length: 18 }, (_, i) => {
          const x = W * (0.05 + 0.9 * rnd(i, 1));

          const y =
            H * (0.05 + 0.9 * rnd(i, 2)) +
            unit * 3 * Math.sin(t + i);

          const r = unit * (3 + 8 * rnd(i, 3));

          const rotation =
            i * 29 + 20 * Math.sin(t + i);

          const sides = 3 + ((i + variant) % 4);

          const pts = Array.from(
            { length: sides },
            (_, j) => {
              const q =
                (j / sides) * TAU - Math.PI / 2;

              return `${r * Math.cos(q)},${r * Math.sin(q)}`;
            }
          ).join(' ');

          return (
            <g
              key={i}
              transform={`translate(${x} ${y}) rotate(${rotation})`}
            >
              <polygon
                points={pts}
                fill={glass ? 'url(#slGlass)' : p}
                fillOpacity={glass ? 0.7 : 0.65}
                stroke={a}
                strokeOpacity={0.55}
                strokeWidth={unit * 0.25}
              />

              {glass && (
                <polygon
                  points={pts}
                  fill="none"
                  stroke={a}
                  strokeOpacity={0.25}
                  strokeWidth={unit * 0.5}
                  transform="scale(0.85)"
                />
              )}
            </g>
          );
        })}
      </>
    );
  } else if (tpl === 'wipe') {
    const period = W / (5 + variant);

    body = svg(
      <>
        {Array.from({ length: 18 }, (_, i) => {
          const x = (i - 5) * period + unit * 8 * u;

          return (
            <polygon
              key={i}
              points={`${x},${H} ${x + period * 0.45},${H} ${x + period * 0.45 + H * 0.5},0 ${x + H * 0.5},0`}
              fill={i % 2 ? p : a}
              opacity={i % 2 ? 0.6 : 0.2}
            />
          );
        })}
      </>
    );
  } else if (tpl === 'rings') {
    body = svg(
      <>
        {Array.from({ length: 9 }, (_, i) => {
          const r = unit * (9 + i * 4.5);

          return (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx={r}
              ry={r * (0.65 + 0.1 * Math.sin(t + i))}
              fill="none"
              stroke={i % 3 === 0 ? a : p}
              strokeWidth={unit * 0.45}
              opacity={0.8 - i * 0.055}
              transform={`rotate(${variant * 20 + 30 * u + i * 15} ${cx} ${cy})`}
            />
          );
        })}
      </>
    );
  } else if (tpl === 'lightleak') {
    body = (
      <AbsoluteFill style={{ background: s }}>
        {[0, 1, 2].map(i => (
          <AbsoluteFill
            key={i}
            style={{
              background: `radial-gradient(circle at ${50 + 35 * Math.sin(t + i * 2.1)}% ${50 + 30 * Math.cos(t + i * 1.3)}%, ${[p, a, s][i]}aa 0%, transparent 48%)`,
              mixBlendMode: 'screen',
              opacity: 0.75,
            }}
          />
        ))}
      </AbsoluteFill>
    );
  } else if (tpl === 'grid') {
    const cols = 12 + variant * 4;
    const rows = Math.max(1, Math.ceil(cols * H / W));

    body = svg(
      <>
        {Array.from({ length: cols * rows }, (_, i) => {
          const x = (i % cols + 0.5) * W / cols;
          const y = (Math.floor(i / cols) + 0.5) * H / rows;
          const glow = (1 + Math.sin(t + x / W * TAU * 2 + y / H * TAU)) / 2;

          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={unit * (0.25 + 0.45 * glow)}
              fill={glow > 0.8 ? a : p}
              opacity={0.25 + 0.65 * glow}
            />
          );
        })}
      </>
    );
  } else if (tpl === 'ribbons') {
    body = svg(
      <>
        {Array.from({ length: 9 }, (_, i) => {
          const y = H * (i / 8);
          const d = m * 0.09 * Math.sin(t + i * 0.5);

          return (
            <path
              key={i}
              d={`M ${-m * 0.1} ${y + d} C ${W * 0.25} ${y - m * 0.25 + d}, ${W * 0.65} ${y + m * 0.25 - d}, ${W + m * 0.1} ${y - d}`}
              fill="none"
              stroke={i % 3 ? p : a}
              strokeWidth={m * (0.018 + i * 0.002)}
              opacity={0.15 + i * 0.035}
              strokeLinecap="round"
            />
          );
        })}
      </>
    );
  } else if (tpl === 'topography') {
    body = svg(
      <>
        {Array.from({ length: 22 }, (_, i) => {
          const pts = Array.from({ length: 121 }, (_, j) => {
            const q = j / 120 * TAU;
            const r = m * (0.07 + i * 0.023) *
              (1 + 0.12 * Math.sin(3 * q + t + i * 0.12) +
                0.07 * Math.cos(5 * q - t));

            return `${cx + r * Math.cos(q) * 1.35},${cy + r * Math.sin(q)}`;
          });

          return (
            <polygon
              key={i}
              points={pts.join(' ')}
              fill="none"
              stroke={i % 5 === 0 ? a : p}
              strokeWidth={m * 0.002}
              opacity={0.65 - i * 0.018}
            />
          );
        })}
      </>
    );
  } else if (tpl === 'circuit' || tpl === 'datastream') {
    const stream = tpl === 'datastream';

    body = svg(
      <>
        {Array.from({ length: 16 }, (_, i) => {
          const y = H * (i + 0.5) / 16;
          const bend = W * (0.18 + 0.45 * rnd(i, 8));
          const dy = (i % 2 ? 1 : -1) * H * 0.06;
          const path = `M 0 ${y} H ${bend} L ${bend + W * 0.07} ${y + dy} H ${W}`;
          const f = (1 + Math.sin(t * (1 + i % 3) + i)) / 2;

          return (
            <g key={i}>
              <path
                d={path}
                fill="none"
                stroke={p}
                strokeWidth={m * 0.002}
                opacity={0.35}
              />
              <circle
                cx={bend}
                cy={y}
                r={m * 0.005}
                fill={a}
                opacity={0.7}
              />
              <circle
                cx={W * (0.08 + 0.84 * f)}
                cy={stream ? y : y + dy}
                r={m * (stream ? 0.004 : 0.007)}
                fill={a}
                opacity={0.7}
              />
            </g>
          );
        })}
      </>
    );
  } else if (tpl === 'halftone') {
    const cols = 32;
    const rows = Math.max(1, Math.ceil(cols * H / W));

    body = svg(
      <>
        {Array.from({ length: cols * rows }, (_, i) => {
          const x = (i % cols + 0.5) * W / cols;
          const y = (Math.floor(i / cols) + 0.5) * H / rows;
          const f = (1 + Math.sin(x / W * TAU * 1.5 + y / H * TAU - t)) / 2;

          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={W / cols * (0.08 + 0.35 * f)}
              fill={i % 7 ? a : p}
              opacity={0.25 + 0.55 * f}
            />
          );
        })}
      </>
    );
  } else if (tpl === 'glass' || tpl === 'geometric') {
    const glass = tpl === 'glass';

    body = svg(
      <>
        {Array.from({ length: 12 }, (_, i) => {
          const x = W * (0.08 + 0.84 * rnd(i, 5));
          const y = H * (0.1 + 0.8 * rnd(i, 6)) +
            m * 0.035 * Math.sin(t + i);
          const r = m * (0.035 + 0.075 * rnd(i, 7));

          return (
            <g
              key={i}
              transform={`translate(${x} ${y}) rotate(${i * 29 + 25 * Math.sin(t + i)})`}
            >
              <polygon
                points={`0,${-r} ${r * 0.86},${r * 0.5} ${-r * 0.86},${r * 0.5}`}
                fill={p}
                fillOpacity={glass ? 0.18 : 0.65}
                stroke={a}
                strokeOpacity={0.55}
                strokeWidth={m * 0.002}
              />
              {glass && (
                <path
                  d={`M 0 ${-r} L 0 0 L ${r * 0.86} ${r * 0.5} M 0 0 L ${-r * 0.86} ${r * 0.5}`}
                  fill="none"
                  stroke={a}
                  opacity={0.5}
                />
              )}
            </g>
          );
        })}
      </>
    );
  } else if (tpl === 'portal' || tpl === 'hud') {
    const hud = tpl === 'hud';

    body = svg(
      <>
        {Array.from({ length: 8 }, (_, i) => {
          const r = m * (0.10 + i * 0.037);
          const angle =
            360 * (frame / Math.max(1, durationInFrames)) *
            (i % 2 ? 1 : -1);

          return (
            <g key={i} transform={`rotate(${angle + i * 17} ${cx} ${cy})`}>
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke={i % 3 ? p : a}
                strokeWidth={m * (hud ? 0.003 : 0.007)}
                strokeDasharray={
                  hud ? `${r * 0.18} ${r * 0.10}` : `${r * 2.4} ${r * 4}`
                }
                opacity={0.6 - i * 0.045}
              />
            </g>
          );
        })}
      </>
    );
  } else if (tpl === 'progress' || tpl === 'equalizer') {
    const eq = tpl === 'equalizer';
    const n = eq ? 36 : 12;
    const bw = W * 0.72 / n;

    body = svg(
      <>
        {Array.from({ length: n }, (_, i) => {
          const f = (1 + Math.sin(t * (1 + i % 3) + i * 0.55)) / 2;
          const h = H * (
            eq
              ? 0.08 + 0.42 * f
              : 0.08 + 0.42 * (i + 1) / n * (0.7 + 0.3 * f)
          );

          return (
            <rect
              key={i}
              x={W * 0.14 + i * bw}
              y={cy - h / 2}
              width={bw * 0.68}
              height={h}
              rx={m * 0.004}
              fill={i % 5 ? p : a}
              opacity={0.75}
            />
          );
        })}
      </>
    );
  } else if (tpl === 'mesh') {
    const rows = 14;
    const cols = 24;

    body = svg(
      <>
        {Array.from({ length: rows }, (_, i) => {
          const d = Array.from({ length: cols + 1 }, (_, j) => {
            const x = W * j / cols;
            const y = H * (i + 1) / (rows + 1) +
              m * 0.06 * Math.sin(j * 0.35 + i * 0.4 + t);

            return `${j ? 'L' : 'M'}${x} ${y}`;
          }).join(' ');

          return (
            <path
              key={i}
              d={d}
              fill="none"
              stroke={i % 3 ? p : a}
              strokeWidth={m * 0.0025}
              opacity={0.5}
            />
          );
        })}
      </>
    );
  } else if (tpl === 'confetti') {
    body = svg(
      <>
        {Array.from({ length: 90 }, (_, i) => {
          const x = rnd(i, 1) * W + unit * 4 * Math.sin(t + i);
          const y = rnd(i, 2) * H + unit * 6 * Math.cos(t + i);
          const w = unit * (0.6 + 1.3 * rnd(i, 3));

          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={w}
              height={w * 0.5}
              fill={i % 3 ? a : p}
              opacity={0.8}
              transform={`rotate(${i * 30 + 360 * Math.sin(t + i)} ${x} ${y})`}
            />
          );
        })}
      </>
    );
  }

  return (
    <AbsoluteFill style={{ background: bg }}>
      {body}
    </AbsoluteFill>
  );
};
