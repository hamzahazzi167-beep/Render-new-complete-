import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, random} from 'remotion';

type Props = {
  template?: string; icon?: string; headline?: string;
  primaryColor: string; secondaryColor: string; accentColor?: string;
  style?: string; durationInSeconds?: number;
  // Optional: pass a stable, unique scene ID from your plan / n8n.
  sceneId?: string; seed?: string | number; variant?: number;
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


const TEMPLATES = ['particles','waves','network','chart','icon','text','wipe','rings','bokeh','lightleak','grid','confetti','ribbons','topography','circuit','datastream','halftone','glass','portal','progress','equalizer','geometric','mesh','hud'];
const TAU = 2 * Math.PI;
const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};
const hex = (v: string | undefined, fallback: string) =>
  v && /^#[0-9a-f]{6}$/i.test(v) ? v : fallback;

export const StockLoop: React.FC<Props> = (props) => {
  const frame = useCurrentFrame();
  const {durationInFrames, width: W, height: H} = useVideoConfig();
  const p = hex(props.primaryColor, '#38A9FF');
  const s = hex(props.secondaryColor, '#0B0F1A');
  const a = hex(props.accentColor, '#FFFFFF');
  const requested = String(props.template || props.style || '').toLowerCase();
  const aliases: Record<string,string> = {orbit:'rings', bars:'chart', dots:'particles', light:'lightleak', typography:'text'};
  const name = aliases[requested] || requested;
  const tpl = TEMPLATES.includes(name) ? name : 'particles';
  const id = String(props.sceneId ?? props.seed ?? props.headline ?? requested);
  const seed = hash(id + '|' + tpl + '|' + (props.icon || ''));
  const variant = Number.isFinite(props.variant) ? Math.abs(Math.floor(props.variant!)) % 4 : seed % 4;
  const rnd = (i: number, k: number) => random(`${seed}:${i}:${k}`);
  const t = TAU * frame / Math.max(1, durationInFrames);
  const u = Math.sin(t), v = Math.cos(t);
  const m = Math.min(W,H), cx = W * (0.42 + 0.05 * variant), cy = H * 0.5;
  const unit = m / 100;
  const bg = `linear-gradient(${120 + variant * 15}deg, ${s}, ${s} 45%, ${p}33 100%)`;
  const svg = (children: React.ReactNode) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position:'absolute', inset:0}}>{children}</svg>;
  let body: React.ReactNode = null;
  if (tpl === 'particles' || tpl === 'bokeh') {
    const soft = tpl === 'bokeh';
    body = svg(<>
      {soft && <defs><filter id="stock-soft"><feGaussianBlur stdDeviation={unit * 0.7}/></filter></defs>}
      {Array.from({length: soft ? 32 : 85}, (_,i) => {
        const phase = rnd(i,0)*TAU, x = rnd(i,1)*W, y = rnd(i,2)*H;
        const r = unit*(soft ? 2+5*rnd(i,3) : 0.25+0.9*rnd(i,3));
        return <circle key={i} cx={x+unit*4*Math.sin(t+phase)} cy={y+unit*5*Math.cos(2*t+phase)}
          r={r*(1+0.18*Math.sin(t+phase))} fill={i%4===0?a:p}
          opacity={0.25+0.25*(1+Math.sin(t+phase))/2} filter={soft?'url(#stock-soft)':undefined}/>;
      })}
    </>);
  } else if (tpl === 'waves') {
    body = svg(<>{Array.from({length:8},(_,i)=>{
      const pts = Array.from({length:101},(_,j)=>{
        const x=W*j/100, y=H*(0.22+i*0.085)+m*0.07*Math.sin(j/100*TAU*(1+variant*0.5)+t+i*0.4);
        return `${j===0?'M':'L'}${x} ${y}`;
      }).join(' ');
      return <path key={i} d={pts} fill="none" stroke={i%3===0?a:p} strokeWidth={unit*(0.25+i*0.07)} opacity={0.35+i*0.07}/>;
    })}</>);
  } else if (tpl === 'network') {
    const n=20+variant*3;
    const pos=Array.from({length:n},(_,i)=>({x:W*(0.08+0.84*rnd(i,1))+unit*2*Math.sin(t+i),y:H*(0.08+0.84*rnd(i,2))+unit*2*Math.cos(t+i)}));
    const edges: React.ReactNode[]=[];
    for(let i=0;i<n;i++) for(let j=i+1;j<n;j++){
      const q=pos[i], r=pos[j];
      // Fixed topology: no frame-dependent edge popping.
      const d=Math.hypot((rnd(i,1)-rnd(j,1))*W,(rnd(i,2)-rnd(j,2))*H);
      if(d>m*0.30) continue;
      const k=(1+(i+j)%3)*t+rnd(i,j)*TAU;
      const f=(1+Math.sin(k))/2;
      edges.push(<g key={`${i}-${j}`}><line x1={q.x} y1={q.y} x2={r.x} y2={r.y} stroke={p} strokeWidth={unit*0.22} opacity={0.45}/>
        <circle cx={q.x+(r.x-q.x)*f} cy={q.y+(r.y-q.y)*f} r={unit*0.5} fill={a}/></g>);
    }
    body=svg(<>{edges}{pos.map((q,i)=><circle key={i} cx={q.x} cy={q.y} r={unit*0.9} fill={p}/>)}</>);
  } else if(tpl==='chart'){
    const n=8+variant*4, bw=W*0.72/n;
    const bars=Array.from({length:n},(_,i)=>{
      const h=H*(0.12+0.38*(i+1)/n)*(0.8+0.2*Math.sin(t+i*0.6));
      return {x:W*0.14+i*bw,h};
    });
    body=svg(<>{bars.map((b,i)=><rect key={i} x={b.x} y={H*0.82-b.h} width={bw*0.7} height={b.h} rx={unit*0.4} fill={p} opacity={0.8}/>)}
      <polyline points={bars.map(b=>`${b.x+bw*0.35},${H*0.82-b.h-unit*2}`).join(' ')} fill="none" stroke={a} strokeWidth={unit*0.45}/>
      <line x1={W*.12} y1={H*.82} x2={W*.88} y2={H*.82} stroke={a} opacity={0.5}/></>);
  } else if(tpl==='icon'){
    const path=ICONS[String(props.icon||'').toLowerCase()] || ICONS.star;
    const sc=unit*(19+variant*2)/24*(1+0.025*u);
    body=svg(<>{Array.from({length:4},(_,i)=>{
      const f=(1+Math.sin(t+i*TAU/4))/2;
      return <circle key={i} cx={cx} cy={cy} r={unit*(26+f*12+i*2)} fill="none" stroke={p} strokeWidth={unit*.4} opacity={0.15+0.45*(1-f)}/>;
    })}<g transform={`translate(${cx-12*sc} ${cy-12*sc}) scale(${sc})`}><path d={path} fill={a} fillRule="evenodd"/></g></>);
  } else if(tpl==='text'){
    body=<AbsoluteFill style={{justifyContent:'center',alignItems:'center',padding:unit*7}}>
      <div style={{fontFamily:'Arial, sans-serif',fontWeight:700,fontSize:unit*Math.min(9,150/Math.max(12,(props.headline||'').length)),color:a,textAlign:'center',transform:`scale(${1+0.02*u})`}}>{props.headline||''}</div>
    </AbsoluteFill>;
  } else if(tpl==='wipe'){
    const period=W/(5+variant);
    body=svg(<>{Array.from({length:18},(_,i)=>{
      const x=(i-5)*period+unit*8*u;
      return <polygon key={i} points={`${x},${H} ${x+period*.45},${H} ${x+period*.45+H*.5},0 ${x+H*.5},0`} fill={i%2?p:a} opacity={i%2?.6:.2}/>;
    })}</>);
  } else if(tpl==='rings'){
    body=svg(<>{Array.from({length:9},(_,i)=>{
      const r=unit*(9+i*4.5);
      return <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r*(.65+.1*Math.sin(t+i))}
        fill="none" stroke={i%3===0?a:p} strokeWidth={unit*.45} opacity={.8-i*.055}
        transform={`rotate(${variant*20+30*u+i*15} ${cx} ${cy})`}/>;
    })}</>);
  } else if(tpl==='lightleak'){
    body=<AbsoluteFill style={{background:s}}>{[0,1,2].map(i=><AbsoluteFill key={i} style={{
      background:`radial-gradient(circle at ${50+35*Math.sin(t+i*2.1)}% ${50+30*Math.cos(t+i*1.3)}%, ${[p,a,s][i]}aa 0%, transparent 48%)`,mixBlendMode:'screen',opacity:.75
    }}/>)}</AbsoluteFill>;
  } else if(tpl==='grid'){
    const cols=12+variant*4, rows=Math.max(1,Math.ceil(cols*H/W));
    body=svg(<>{Array.from({length:cols*rows},(_,i)=>{
      const x=(i%cols+.5)*W/cols,y=(Math.floor(i/cols)+.5)*H/rows;
      const glow=(1+Math.sin(t+x/W*TAU*2+y/H*TAU))/2;
      return <circle key={i} cx={x} cy={y} r={unit*(.25+.45*glow)} fill={glow>.8?a:p} opacity={.25+.65*glow}/>;
    })}</>);
  } else if (tpl==='ribbons') {
    body=svg(<>{Array.from({length:9},(_,i)=>{
      const y=H*(i/8), d=m*.09*Math.sin(t+i*.5);
      return <path key={i} d={`M ${-m*.1} ${y+d} C ${W*.25} ${y-m*.25+d}, ${W*.65} ${y+m*.25-d}, ${W+m*.1} ${y-d}`} fill="none" stroke={i%3?a:p} strokeWidth={m*(.018+i*.002)} opacity={.15+i*.035} strokeLinecap="round"/>;
    })}</>);
  } else if (tpl==='topography') {
    body=svg(<>{Array.from({length:22},(_,i)=>{
      const pts=Array.from({length:121},(_,j)=>{
        const q=j/120*TAU, r=m*(.07+i*.023)*(1+.12*Math.sin(3*q+t+i*.12)+.07*Math.cos(5*q-t));
        return `${cx+r*Math.cos(q)*1.35},${cy+r*Math.sin(q)}`;
      });
      return <polygon key={i} points={pts.join(' ')} fill="none" stroke={i%5===0?a:p} strokeWidth={m*.002} opacity={.65-i*.018}/>;
    })}</>);
  } else if (tpl==='circuit' || tpl==='datastream') {
    const stream=tpl==='datastream';
    body=svg(<>{Array.from({length:16},(_,i)=>{
      const y=H*(i+.5)/16, bend=W*(.18+.45*rnd(i,8)), dy=(i%2?1:-1)*H*.06;
      const path=`M 0 ${y} H ${bend} L ${bend+W*.07} ${y+dy} H ${W}`;
      const f=(1+Math.sin(t*(1+i%3)+i))/2;
      return <g key={i}><path d={path} fill="none" stroke={p} strokeWidth={m*.002} opacity={.35}/>
        <circle cx={bend} cy={y} r={m*.005} fill={a} opacity={.7}/>
        <circle cx={W*(.08+.84*f)} cy={stream?y:y+dy} r={m*(stream ? .004 : .007)} fill={a} opacity={.7}/>
      </g>;
    })}</>);
  } else if (tpl==='halftone') {
    const cols=32, rows=Math.max(1,Math.ceil(cols*H/W));
    body=svg(<>{Array.from({length:cols*rows},(_,i)=>{
      const x=(i%cols+.5)*W/cols,y=(Math.floor(i/cols)+.5)*H/rows;
      const f=(1+Math.sin(x/W*TAU*1.5+y/H*TAU-t))/2;
      return <circle key={i} cx={x} cy={y} r={W/cols*(.08+.35*f)} fill={i%7?a:p} opacity={.25+.55*f}/>;
    })}</>);
  } else if (tpl==='glass' || tpl==='geometric') {
    const glass=tpl==='glass';
    body=svg(<>{Array.from({length:12},(_,i)=>{
      const x=W*(.08+.84*rnd(i,5)),y=H*(.1+.8*rnd(i,6))+m*.035*Math.sin(t+i);
      const r=m*(.035+.075*rnd(i,7));
      return <g key={i} transform={`translate(${x} ${y}) rotate(${i*29+25*Math.sin(t+i)})`}>
        <polygon points={`0,${-r} ${r*.86},${r*.5} ${-r*.86},${r*.5}`} fill={p} fillOpacity={glass ? .18 : .65} stroke={a} strokeOpacity={.55} strokeWidth={m*.002}/>
        {glass&&<path d={`M 0 ${-r} L 0 0 L ${r*.86} ${r*.5} M 0 0 L ${-r*.86} ${r*.5}`} fill="none" stroke={a} opacity={.5}/>}
      </g>;
    })}</>);
  } else if (tpl==='portal' || tpl==='hud') {
    const hud=tpl==='hud';
    body=svg(<>{Array.from({length:8},(_,i)=>{
      const r=m*(.10+i*.037), angle=360*(frame/Math.max(1,durationInFrames))*(i%2?1:-1);
      return <g key={i} transform={`rotate(${angle+i*17} ${cx} ${cy})`}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={i%3?a:p} strokeWidth={m*(hud ? .003 : .007)} strokeDasharray={hud?`${r*.18} ${r*.10}`:`${r*2.4} ${r*4}`} opacity={.6-i*.045}/>
      </g>;
    })}</>);
  } else if (tpl==='progress' || tpl==='equalizer') {
    const eq=tpl==='equalizer', n=eq?36:12, bw=W*.72/n;
    body=svg(<>{Array.from({length:n},(_,i)=>{
      const f=(1+Math.sin(t*(1+i%3)+i*.55))/2;
      const h=H*(eq ? .08+.42*f : .08+.42*(i+1)/n*(.7+.3*f));
      return <rect key={i} x={W*.14+i*bw} y={cy-h/2} width={bw*.68} height={h} rx={m*.004} fill={i%5?p:a} opacity={.75}/>;
    })}</>);
  } else if (tpl==='mesh') {
    const rows=14, cols=24;
    body=svg(<>{Array.from({length:rows},(_,i)=>{
      const d=Array.from({length:cols+1},(_,j)=>{
        const x=W*j/cols,y=H*(i+1)/(rows+1)+m*.06*Math.sin(j*.35+i*.4+t);
        return `${j?'L':'M'}${x} ${y}`;
      }).join(' ');
      return <path key={i} d={d} fill="none" stroke={i%3?p:a} strokeWidth={m*.0025} opacity={.5}/>;
    })}</>);
  } else if(tpl==='confetti'){
    body=svg(<>{Array.from({length:90},(_,i)=>{
      const x=rnd(i,1)*W+unit*4*Math.sin(t+i), y=rnd(i,2)*H+unit*6*Math.cos(t+i);
      const w=unit*(.6+1.3*rnd(i,3));
      return <rect key={i} x={x} y={y} width={w} height={w*.5} fill={i%3?a:p} opacity={.8}
        transform={`rotate(${i*30+360*Math.sin(t+i)} ${x} ${y})`}/>;
    })}</>);
  }
  return <AbsoluteFill style={{background:bg}}>{body}</AbsoluteFill>;
};
{        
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
