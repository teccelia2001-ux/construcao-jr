import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

import { Obra3D } from '../comp/Obra3D';
import { COR } from '../tema';

/** Encerramento: a casa pronta girando devagar, o recado final e a marca. */
export const Encerramento3D = ({ cena }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const entra = interpolate(frame, [0, 16], [0, 1], { extrapolateRight: 'clamp' });
  const sai = interpolate(frame, [cena.duracao - 24, cena.duracao], [1, 0], { extrapolateLeft: 'clamp' });
  const t1 = spring({ frame: frame - 8, fps, config: { damping: 15 } });
  const t2 = spring({ frame: frame - 30, fps, config: { damping: 15 } });
  const t3 = spring({ frame: frame - 60, fps, config: { damping: 15 } });

  return (
    <AbsoluteFill style={{ opacity: entra * sai }}>
      <Obra3D largura={width} altura={height} montado />
      <div style={{ position: 'absolute', left: 150, top: 270, width: 880 }}>
        <div style={{ fontSize: 100, fontWeight: 800, color: COR.text, letterSpacing: -2.5, opacity: Math.min(1, t1), transform: `translateY(${(1 - t1) * 30}px)` }}>
          Bom trabalho!
        </div>
        <div style={{ fontSize: 36, color: COR.muted, marginTop: 18, lineHeight: 1.4, opacity: Math.min(1, t2) }}>
          Dúvidas? Toque em
          <span style={{ display: 'inline-block', margin: '0 12px', background: `linear-gradient(180deg, #2f6df0, ${COR.primaryDark})`, color: '#fff', fontWeight: 700,
            borderRadius: 999, padding: '2px 20px', fontSize: 30, boxShadow: '0 8px 20px rgba(37,99,235,.4)' }}>❓ Tutorial</span>
          <br />em qualquer tela do app.
        </div>
        <Img src={staticFile('marca/logo.jpg')} style={{ height: 130, marginTop: 56, borderRadius: 20, opacity: Math.min(1, t3),
          transform: `scale(${0.9 + 0.1 * Math.min(1, t3)})`, transformOrigin: 'left' }} />
      </div>
    </AbsoluteFill>
  );
};
