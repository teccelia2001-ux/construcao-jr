import { AbsoluteFill, useCurrentFrame } from 'remotion';

import { COR } from '../tema';

/** Fundo azul-marinho do app, com brilhos azuis que andam devagar e uma grade de pontos. */
export function Fundo() {
  const f = useCurrentFrame();
  const a = Math.sin(f / 140) * 60;
  const b = Math.cos(f / 170) * 50;
  return (
    <AbsoluteFill style={{ background: COR.bg, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', width: 1100, height: 1100, left: -300 + a, top: -520 + b, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(37,99,235,.30), rgba(37,99,235,0) 65%)' }} />
      <div style={{ position: 'absolute', width: 1000, height: 1000, right: -340 - a, bottom: -520 - b, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(56,189,248,.14), rgba(56,189,248,0) 65%)' }} />
      <AbsoluteFill style={{ backgroundImage: 'radial-gradient(rgba(203,213,225,.08) 1.4px, transparent 1.4px)', backgroundSize: '28px 28px',
        maskImage: 'linear-gradient(180deg, rgba(0,0,0,.9), rgba(0,0,0,.2))' }} />
    </AbsoluteFill>
  );
}
