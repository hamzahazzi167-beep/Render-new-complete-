
import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  random,
} from 'remotion';

export type StockLoopProps = {
  template?: string;
  style?: string;
  icon?: string;
  headline?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor?: string;
  durationInSeconds?: number;
  sceneId?: string;
  seed?: string | number;
  variant?: number;
};

export const StockLoop: React.FC<StockLoopProps> = (props) => {
  const frame = useCurrentFrame();
  const { width: W, height: H, fps, durationInFrames } =
    useVideoConfig();

  const p = props.primaryColor || '#1E90FF';
  const s = props.secondaryColor || '#0B0F1A';
  const a = props.accentColor || '#FFFFFF';

  const unit = Math.min(W, H) / 100;
  const cx = W / 2;
  const cy = H / 2;
  const TAU = Math.PI * 2;

  const total = Math.max(1, durationInFrames);
  const u = frame / total;
  const t = u * TAU;
  const motion = t;

  const variant = Math.abs(
    Math.floor(props.variant ?? 0)
  ) % 8;

  const seed = String(
    props.seed ?? props.sceneId ?? 'stock-loop'
  );

  const rnd = (i: number, n: number = 0) =>
    random(`${seed}-${i}-${n}`);

  const sin = Math.sin;
  const cos = Math.cos;

  const aliases: Record<string, string> = {
    orbit: 'rings',
    bars: 'chart',
    dots: 'particles',
    light: 'lightleak',
    typography: 'text',
  };

  const raw = (
    props.template || props.style || 'particles'
  ).toLowerCase().trim();

  const tpl = aliases[raw] || raw;

  const svg = (children: React.ReactNode) => (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{
        position: 'absolute',
        inset: 0,
      }}
    >
      {children}
    </svg>
  );

  const gradient = (
    id: string,
    c1: string,
    c2: string
  ) => (
    <linearGradient
      id={id}
      x1="0%"
      y1="0%"
      x2="100%"
      y2="100%"
    >
      <stop offset="0%" stopColor={c1} />
      <stop offset="100%" stopColor={c2} />
    </linearGradient>
  );

  let body: React.ReactNode = null;

  // 01 PARTICLES

  if (tpl === 'particles') {
    body = svg(
      <>
        <defs>
          <radialGradient id="particleGlow">
            <stop offset="0%" stopColor={a} />
            <stop
              offset="100%"
              stopColor={p}
              stopOpacity="0"
            />
          </radialGradient>
        </defs>

        {Array.from({ length: 90 }, (_, i) => {
          const x =
            W * rnd(i, 1) +
            unit * 4 * sin(t + i);

          const y =
            H * rnd(i, 2) +
            unit * 5 * cos(t + i);

          const r = unit * (0.3 + rnd(i, 3) * 1.5);

          return (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r={r * 4}
                fill="url(#particleGlow)"
                opacity={0.5}
              />
              <circle
                cx={x}
                cy={y}
                r={r}
                fill={i % 3 ? p : a}
                opacity={0.8}
              />
            </g>
          );
        })}
      </>
    );
  }

  // 02 WAVES

  else if (tpl === 'waves') {
    body = svg(
      <>
        {Array.from({ length: 12 }, (_, i) => {
          const points = Array.from(
            { length: 101 },
            (_, j) => {
              const x = W * j / 100;
              const y =
                H * (0.25 + i * 0.045) +
                unit * 4 *
                sin(j / 100 * TAU + t + i * 0.3);

              return `${x},${y}`;
            }
          ).join(' ');

          return (
            <polyline
              key={i}
              points={points}
              fill="none"
              stroke={i % 3 ? p : a}
              strokeWidth={unit * 0.3}
              opacity={0.8 - i * 0.035}
            />
          );
        })}
      </>
    );
  }

  // 03 NETWORK

  else if (tpl === 'network') {
    const nodes = Array.from(
      { length: 32 },
      (_, i) => ({
        x: W * rnd(i, 1) +
          unit * 2 * sin(t + i),
        y: H * rnd(i, 2) +
          unit * 2 * cos(t + i),
      })
    );

    body = svg(
      <>
        {nodes.map((n, i) =>
          nodes.slice(i + 1).map((m, j) => {
            const d = Math.hypot(
              n.x - m.x,
              n.y - m.y
            );

            if (d > unit * 25) return null;

            return (
              <line
                key={`${i}-${j}`}
                x1={n.x}
                y1={n.y}
                x2={m.x}
                y2={m.y}
                stroke={p}
                strokeWidth={unit * 0.12}
                opacity={0.5}
              />
            );
          })
        )}

        {nodes.map((n, i) => (
          <circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={unit * 0.65}
            fill={a}
          />
        ))}
      </>
    );
  }

  // 04 CHART

  else if (tpl === 'chart') {
    const count = 16;
    const gap = W * 0.7 / count;

    body = svg(
      <>
        {Array.from({ length: count }, (_, i) => {
          const h = H * (
            0.12 +
            0.25 * rnd(i, 1) +
            0.08 * sin(t + i * 0.5)
          );

          return (
            <rect
              key={i}
              x={W * 0.15 + i * gap}
              y={H * 0.75 - h}
              width={gap * 0.7}
              height={h}
              rx={unit * 0.5}
              fill={i % 3 ? p : a}
              opacity={0.85}
            />
          );
        })}
      </>
    );
  }

  // 05 ICON

  else if (tpl === 'icon') {
    body = svg(
      <>
        <circle
          cx={cx}
          cy={cy}
          r={unit * (18 + sin(t) * 1.5)}
          fill={p}
          opacity={0.18}
          stroke={a}
          strokeWidth={unit * 0.4}
        />

        <text
          x={cx}
          y={cy}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={unit * 15}
          fill={a}
        >
          {props.icon || '✦'}
        </text>
      </>
    );
  }

  // 06 TEXT

  else if (tpl === 'text') {
    body = svg(
      <>
        <text
          x={cx}
          y={cy}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="Arial, sans-serif"
          fontWeight="bold"
          fontSize={unit * 6}
          fill={a}
          opacity={0.8 + 0.2 * sin(t)}
        >
          {props.headline || ''}
        </text>
      </>
    );
  }

  // 07 GLASS AND GEOMETRIC

  else if (
    tpl === 'glass' ||
    tpl === 'geometric'
  ) {
    const glass = tpl === 'glass';

    body = svg(
      <>
        <defs>
          {gradient('slGlass', a, s)}
        </defs>

        {Array.from({ length: 18 }, (_, i) => {
          const x =
            W * (0.05 + 0.9 * rnd(i, 1));

          const y =
            H * (0.05 + 0.9 * rnd(i, 2)) +
            unit * 3 * sin(t + i);

          const r =
            unit * (3 + 8 * rnd(i, 3));

          const rotation =
            i * 29 + 20 * sin(t + i);

          const sides = 3 + (i + variant) % 4;

          const pts = Array.from(
            { length: sides },
            (_, j) => {
              const q =
                j / sides * TAU - Math.PI / 2;

              return `${r * cos(q)},${r * sin(q)}`;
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
                fillOpacity={0.55}
                stroke={a}
                strokeWidth={unit * 0.15}
              />

              {glass && (
                <polygon
                  points={pts}
                  fill="none"
                  stroke={a}
                  strokeWidth={unit * 0.08}
                  opacity={0.5}
                  transform="scale(0.85)"
                />
              )}
            </g>
          );
        })}
      </>
    );
  }

  // 08 WIPE

  else if (tpl === 'wipe') {
    const period = W / (5 + variant);

    body = svg(
      <>
        {Array.from({ length: 24 }, (_, i) => {
          const x =
            (i - 8) * period +
            unit * 8 * sin(t);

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
  }

  // 09 RINGS

  else if (tpl === 'rings') {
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
              ry={r * (0.65 + 0.1 * sin(t + i))}
              fill="none"
              stroke={i % 3 === 0 ? a : p}
              strokeWidth={unit * 0.45}
              opacity={0.8 - i * 0.055}
              transform={`rotate(${variant * 20 + 30 * sin(t) + i * 15} ${cx} ${cy})`}
            />
          );
        })}
      </>
    );
  }

  // 10 LIGHTLEAK

  else if (tpl === 'lightleak') {
    body = (
      <AbsoluteFill style={{ background: s }}>
        {[0, 1, 2].map((i) => (
          <AbsoluteFill
            key={i}
            style={{
              background: `radial-gradient(circle at ${50 + 35 * sin(t + i * 2.1)}% ${50 + 30 * cos(t + i * 1.3)}%, ${[p, a, s][i]}aa 0%, transparent 48%)`,
              mixBlendMode: 'screen',
              opacity: 0.75,
            }}
          />
        ))}
      </AbsoluteFill>
    );
  }

  // 11 GRID

  else if (tpl === 'grid') {
    const step = unit * 5;

    body = svg(
      <>
        {Array.from({ length: 45 }, (_, i) => (
          <line
            key={`v${i}`}
            x1={i * step}
            y1={0}
            x2={i * step}
            y2={H}
            stroke={p}
            strokeWidth={unit * 0.1}
            opacity={0.5}
          />
        ))}

        {Array.from({ length: 45 }, (_, i) => (
          <line
            key={`h${i}`}
            x1={0}
            y1={i * step}
            x2={W}
            y2={i * step}
            stroke={p}
            strokeWidth={unit * 0.1}
            opacity={0.5}
          />
        ))}

        <circle
          cx={cx + unit * 20 * sin(t)}
          cy={cy + unit * 15 * cos(t)}
          r={unit * 3}
          fill={a}
        />
      </>
    );
  }

  // 12 CONFETTI

  else if (tpl === 'confetti') {
    body = svg(
      <>
        {Array.from({ length: 70 }, (_, i) => {
          const x = W * rnd(i, 1);
          const y =
            H * rnd(i, 2) +
            unit * 8 * sin(t + i);

          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={unit * 1.2}
              height={unit * 2.5}
              fill={i % 3 ? p : a}
              opacity={0.8}
              transform={`rotate(${i * 23 + 90 * sin(t + i)} ${x} ${y})`}
            />
          );
        })}
      </>
    );
  }

  // 13 RIBBONS

  else if (tpl === 'ribbons') {
    body = svg(
      <>
        {Array.from({ length: 8 }, (_, i) => {
          const y = H * (0.2 + i * 0.08);

          return (
            <path
              key={i}
              d={`M 0 ${y} C ${W * 0.3} ${y + unit * 15 * sin(t + i)}, ${W * 0.7} ${y - unit * 15 * cos(t + i)}, ${W} ${y}`}
              fill="none"
              stroke={i % 2 ? p : a}
              strokeWidth={unit * 1.5}
              opacity={0.35}
            />
          );
        })}
      </>
    );
  }

  // 14 TOPOGRAPHY

  else if (tpl === 'topography') {
    body = svg(
      <>
        {Array.from({ length: 20 }, (_, i) => {
          const r = unit * (4 + i * 3);

          const points = Array.from(
            { length: 121 },
            (_, j) => {
              const q = j / 120 * TAU;
              const rr =
                r * (1 + 0.12 * sin(q * 4 + t));

              return `${cx + rr * cos(q)},${cy + rr * sin(q)}`;
            }
          ).join(' ');

          return (
            <polygon
              key={i}
              points={points}
              fill="none"
              stroke={i % 4 ? p : a}
              strokeWidth={unit * 0.2}
              opacity={0.7}
            />
          );
        })}
      </>
    );
  }

  // 15 CIRCUIT

  else if (tpl === 'circuit') {
    body = svg(
      <>
        {Array.from({ length: 30 }, (_, i) => {
          const x = W * rnd(i, 1);
          const y = H * rnd(i, 2);
          const dx = unit * (5 + 10 * rnd(i, 3));

          return (
            <g key={i}>
              <path
                d={`M ${x} ${y} h ${dx} l ${unit * 3} ${unit * 3} h ${unit * 5}`}
                stroke={p}
                strokeWidth={unit * 0.3}
                fill="none"
                opacity={0.7}
              />

              <circle
                cx={x}
                cy={y}
                r={unit * 0.65}
                fill={a}
                opacity={0.5 + 0.4 * sin(t + i)}
              />
            </g>
          );
        })}
      </>
    );
  }

  // 16 DATASTREAM

  else if (tpl === 'datastream') {
    body = svg(
      <>
        {Array.from({ length: 70 }, (_, i) => {
          const x = W * rnd(i, 1);
          const y =
            H * rnd(i, 2) +
            unit * 10 * sin(t + i);

          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={unit * (0.5 + rnd(i, 3) * 3)}
              height={unit * 0.3}
              fill={i % 3 ? p : a}
              opacity={0.75}
            />
          );
        })}
      </>
    );
  }

  // 17 HALFTONE

  else if (tpl === 'halftone') {
    body = svg(
      <>
        {Array.from({ length: 600 }, (_, i) => {
          const col = i % 30;
          const row = Math.floor(i / 30);

          const x = W * col / 29;
          const y = H * row / 19;

          const r = unit * (
            0.3 + 0.9 *
            Math.abs(sin(col * 0.15 + row * 0.1 + t))
          );

          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill={i % 4 ? p : a}
              opacity={0.65}
            />
          );
        })}
      </>
    );
  }

  // 18 PORTAL

  else if (tpl === 'portal') {
    body = svg(
      <>
        {Array.from({ length: 14 }, (_, i) => {
          const r = unit * (5 + i * 3);

          return (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx={r}
              ry={r * 0.8}
              fill="none"
              stroke={i % 3 ? p : a}
              strokeWidth={unit * 0.6}
              opacity={0.9 - i * 0.045}
              transform={`rotate(${i * 12 + 20 * sin(t)} ${cx} ${cy})`}
            />
          );
        })}
      </>
    );
  }

  // 19 PROGRESS

  else if (tpl === 'progress') {
    const bw = W * 0.7;
    const bh = unit * 3;
    const progress = (1 - cos(t)) / 2;

    body = svg(
      <>
        <rect
          x={cx - bw / 2}
          y={cy - bh / 2}
          width={bw}
          height={bh}
          rx={bh / 2}
          fill={p}
          opacity={0.2}
        />

        <rect
          x={cx - bw / 2}
          y={cy - bh / 2}
          width={bw * progress}
          height={bh}
          rx={bh / 2}
          fill={a}
        />
      </>
    );
  }

  // 20 EQUALIZER

  else if (tpl === 'equalizer') {
    body = svg(
      <>
        {Array.from({ length: 40 }, (_, i) => {
          const bw = W * 0.8 / 40;
          const h = unit * (
            4 + 20 * Math.abs(sin(t * 2 + i * 0.3))
          );

          return (
            <rect
              key={i}
              x={W * 0.1 + i * bw}
              y={cy - h / 2}
              width={bw * 0.65}
              height={h}
              rx={unit * 0.4}
              fill={i % 4 ? p : a}
              opacity={0.85}
            />
          );
        })}
      </>
    );
  }

  // 21 MESH

  else if (tpl === 'mesh') {
    body = svg(
      <>
        {Array.from({ length: 18 }, (_, i) => {
          const points = Array.from(
            { length: 81 },
            (_, j) => {
              const x = W * j / 80;
              const y =
                H * (0.15 + i * 0.04) +
                unit * 4 *
                sin(j * 0.09 + t + i * 0.3);

              return `${x},${y}`;
            }
          ).join(' ');

          return (
            <polyline
              key={i}
              points={points}
              fill="none"
              stroke={i % 3 ? p : a}
              strokeWidth={unit * 0.2}
              opacity={0.65}
            />
          );
        })}
      </>
    );
  }

  // 22 HUD

  else if (tpl === 'hud') {
    body = svg(
      <>
        {Array.from({ length: 6 }, (_, i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={unit * (8 + i * 5)}
            fill="none"
            stroke={i % 2 ? p : a}
            strokeWidth={unit * 0.25}
            strokeDasharray={`${unit * 3} ${unit * 1.5}`}
            transform={`rotate(${i * 30 + 45 * sin(t)} ${cx} ${cy})`}
            opacity={0.7}
          />
        ))}

        <circle
          cx={cx}
          cy={cy}
          r={unit * 1.2}
          fill={a}
        />
      </>
    );
  }

  // 23 GRADIENT

  else if (tpl === 'gradient') {
    body = svg(
      <>
        <defs>
          {gradient('mainGradient', p, s)}
        </defs>

        <rect
          width={W}
          height={H}
          fill="url(#mainGradient)"
        />

        <ellipse
          cx={cx + unit * 15 * sin(t)}
          cy={cy + unit * 10 * cos(t)}
          rx={unit * 25}
          ry={unit * 15}
          fill={a}
          opacity={0.12}
        />
      </>
    );
  }

  // 24 BOKEH

  else if (tpl === 'bokeh') {
    body = svg(
      <>
        <defs>
          <radialGradient id="bokehGlow">
            <stop
              offset="0%"
              stopColor={a}
              stopOpacity="0.8"
            />
            <stop
              offset="100%"
              stopColor={p}
              stopOpacity="0"
            />
          </radialGradient>
        </defs>

        {Array.from({ length: 45 }, (_, i) => {
          const x =
            W * rnd(i, 1) +
            unit * 4 * sin(t + i);

          const y =
            H * rnd(i, 2) +
            unit * 4 * cos(t + i);

          const r =
            unit * (2 + rnd(i, 3) * 7);

          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill="url(#bokehGlow)"
              opacity={0.65}
            />
          );
        })}
      </>
    );
  }

  // SAFE FALLBACK

  if (body === null) {
    body = svg(
      <>
        <circle
          cx={cx}
          cy={cy}
          r={unit * (15 + 2 * sin(t))}
          fill={p}
          opacity={0.6}
        />
      </>
    );
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: s,
        overflow: 'hidden',
      }}
    >
      {body}
    </AbsoluteFill>
  );
};

export default StockLoop;
