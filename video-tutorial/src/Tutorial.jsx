import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

import { Abertura3D } from './cenas/Abertura3D';
import { CenaCelular } from './cenas/CenaCelular';
import { CenaTela } from './cenas/CenaTela';
import { Conceito } from './cenas/Conceito';
import { Encerramento3D } from './cenas/Encerramento3D';
import { Fundo } from './comp/Fundo';
import { Legenda } from './comp/Legenda';
import { COR, FONTE } from './tema';

const CENAS = { abertura: Abertura3D, encerramento: Encerramento3D, tela: CenaTela, celular: CenaCelular, conceito: Conceito };

/** Capítulo em andamento: o último marcado até esta cena. */
function capituloDe(cenas, idx) {
  const marcados = cenas.filter((c) => c.capitulo && c.tipo !== 'abertura');
  for (let i = idx; i >= 0; i--) {
    if (cenas[i].capitulo) {
      const n = marcados.findIndex((c) => c.id === cenas[i].id);
      return n >= 0 ? { titulo: cenas[i].capitulo, n: n + 1 } : null;
    }
  }
  return null;
}

/** Número e nome do capítulo, no canto de cima. */
function Selo({ cenas }) {
  const frame = useCurrentFrame();
  const idx = cenas.findIndex((c) => frame >= c.inicio && frame < c.inicio + c.duracao);
  const cena = cenas[idx];
  if (!cena || cena.tipo === 'abertura' || cena.tipo === 'encerramento') return null;
  const cap = capituloDe(cenas, idx);
  if (!cap) return null;
  const inicioCap = cenas.slice(0, idx + 1).reverse().find((c) => c.capitulo)?.inicio ?? cena.inicio;
  const t = frame - inicioCap;
  const op = interpolate(t, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  const dx = interpolate(t, [0, 16], [-30, 0], { extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', left: 48, top: 24, display: 'flex', alignItems: 'center', gap: 14, opacity: op, transform: `translateX(${dx}px)`, fontFamily: FONTE }}>
      <div style={{ background: `linear-gradient(180deg, #2f6df0, ${COR.primaryDark})`, color: '#fff', fontWeight: 800, fontSize: 20, borderRadius: 10, padding: '6px 12px',
        letterSpacing: 0.5, boxShadow: '0 6px 16px rgba(37,99,235,.4)' }}>
        {String(cap.n).padStart(2, '0')}
      </div>
      <div style={{ fontSize: 26, fontWeight: 700, color: COR.text }}>{cap.titulo}</div>
    </div>
  );
}

function Marca({ cenas }) {
  const frame = useCurrentFrame();
  const cena = cenas.find((c) => frame >= c.inicio && frame < c.inicio + c.duracao);
  if (!cena || cena.tipo === 'abertura' || cena.tipo === 'encerramento') return null;
  return <Img src={staticFile('marca/logo.jpg')} style={{ position: 'absolute', right: 52, top: 14, height: 60, borderRadius: 10, border: '1px solid rgba(96,165,250,.25)' }} />;
}

function Progresso() {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div style={{ position: 'absolute', left: 0, bottom: 0, height: 6, width: '100%', background: 'rgba(203,213,225,.08)' }}>
      <div style={{ height: '100%', width: `${(frame / durationInFrames) * 100}%`, background: `linear-gradient(90deg, ${COR.primary}, ${COR.accent})` }} />
    </div>
  );
}

export const Tutorial = ({ cenas, capa }) => {
  const { durationInFrames } = useVideoConfig();
  if (capa) {
    return (
      <AbsoluteFill style={{ fontFamily: FONTE, background: COR.bg }}>
        <Fundo />
        <Abertura3D cena={cenas[0]} capa />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ fontFamily: FONTE, background: COR.bg }}>
      <Fundo />
      {cenas.map((cena, i) => {
        const Comp = CENAS[cena.tipo];
        return (
          <Sequence key={cena.id} from={cena.inicio} durationInFrames={cena.duracao} name={cena.id}>
            <Comp cena={cena} anterior={cenas[i - 1]} seguinte={cenas[i + 1]} />
            {cena.falas.map((f, j) => (
              <Sequence key={j} from={f.inicio} durationInFrames={f.duracao + 6} name={`voz ${j}`}>
                <Audio src={staticFile(f.audio)} />
              </Sequence>
            ))}
          </Sequence>
        );
      })}
      <Selo cenas={cenas} />
      <Marca cenas={cenas} />
      <Legenda cenas={cenas} />
      <Progresso />
      <Audio src={staticFile('trilha.wav')} loop
        volume={(f) => interpolate(f, [0, 45, durationInFrames - 90, durationInFrames - 1], [0, 0.1, 0.1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })} />
    </AbsoluteFill>
  );
};
