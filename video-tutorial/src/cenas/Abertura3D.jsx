import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

import { Obra3D } from '../comp/Obra3D';
import { COR } from '../tema';

/** Abertura: a casa 3D se monta tijolo por tijolo e o nome do app aparece ao lado. */
export const Abertura3D = ({ cena, capa }) => {
  const frame0 = useCurrentFrame();
  const frame = capa ? 150 : frame0;
  const { fps, width, height } = useVideoConfig();
  const sai = capa ? 1 : interpolate(frame, [cena.duracao - 14, cena.duracao], [1, 0], { extrapolateLeft: 'clamp' });
  const logo = spring({ frame: frame - 26, fps, config: { damping: 14 } });
  const tit = spring({ frame: frame - 40, fps, config: { damping: 16 } });
  const sub = spring({ frame: frame - 56, fps, config: { damping: 16 } });
  const barra = interpolate(frame, [48, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: sai }}>
      <Obra3D largura={width} altura={height} montado={capa} />
      <div style={{ position: 'absolute', left: 150, top: 230, width: 820 }}>
        <Img src={staticFile('marca/logo.jpg')} style={{ height: 190, borderRadius: 26, boxShadow: '0 20px 50px rgba(0,0,0,.5)', border: '1px solid rgba(96,165,250,.3)',
          opacity: Math.min(1, logo), transform: `translateY(${(1 - logo) * 30}px)` }} />
        <div style={{ height: 6, width: 160 * barra, background: `linear-gradient(90deg, ${COR.primary}, ${COR.accent})`, borderRadius: 3, margin: '34px 0 30px' }} />
        <div style={{ fontSize: 88, lineHeight: 1.02, fontWeight: 800, color: COR.text, letterSpacing: -2, opacity: Math.min(1, tit), transform: `translateY(${(1 - tit) * 30}px)` }}>
          App da<br />JR Construções
        </div>
        <div style={{ marginTop: 30, display: 'inline-flex', alignItems: 'center', gap: 12, fontSize: 30, fontWeight: 700, color: '#fff',
          background: `linear-gradient(180deg, #2f6df0, ${COR.primaryDark})`, borderRadius: 999, padding: '10px 28px', boxShadow: '0 12px 30px rgba(37,99,235,.45)',
          opacity: Math.min(1, sub), transform: `scale(${0.9 + 0.1 * Math.min(1, sub)})` }}>
          ▶ Tutorial em vídeo
        </div>
      </div>
    </AbsoluteFill>
  );
};
