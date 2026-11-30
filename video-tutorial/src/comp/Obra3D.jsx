import { ThreeCanvas } from '@remotion/three';
import { useMemo } from 'react';
import { Shape } from 'three';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const COLS = 7;
const LINS = 6;
const TIJOLO = [1.0, 0.46, 0.52];
const CORES = ['#2563eb', '#1d4ed8', '#3b82f6', '#cbd5e1', '#93c5fd', '#2f6df0'];

const semente = (i) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };

// parede em amarração (as fiadas ímpares deslocadas meio tijolo), com o vão da porta
const TIJOLOS = [];
for (let l = 0; l < LINS; l++) {
  const desloc = l % 2 ? 0.5 : 0;
  for (let c = 0; c < COLS; c++) {
    const x = (c - (COLS - 1) / 2 + desloc) * (TIJOLO[0] + 0.06);
    if (x > (COLS / 2) * TIJOLO[0]) continue;
    if (l < 4 && Math.abs(x) < 0.7) continue; // porta
    const i = TIJOLOS.length;
    TIJOLOS.push({
      alvo: [x, l * (TIJOLO[1] + 0.05) - 1.3, 0],
      de: [(semente(i + 1) - 0.5) * 24, (semente(i + 2) - 0.2) * 16, -8 - semente(i + 4) * 14],
      giro: [(semente(i + 5) - 0.5) * 6, (semente(i + 6) - 0.5) * 6, (semente(i + 7) - 0.5) * 3],
      cor: CORES[Math.floor(semente(i + 9) * CORES.length)],
    });
  }
}

/** A obra em 3D: tijolos azuis e prateados voam e montam a parede de uma casa, e o telhado
 *  encaixa por cima. `montado` = já começa pronta. */
export function Obra3D({ largura, altura, montado = false, deslocX = 3.2 }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const girarY = interpolate(frame, [0, 240], montado ? [-0.38, -0.55] : [-1.0, -0.45], { extrapolateRight: 'clamp' });
  const girarX = interpolate(frame, [0, 240], montado ? [0.16, 0.2] : [0.55, 0.18], { extrapolateRight: 'clamp' });
  const flutua = Math.sin(frame / 30) * 0.1;
  const telhado = montado ? 1 : spring({ frame: frame - 6 - TIJOLOS.length * 1.4 - 6, fps, config: { damping: 13, mass: 1.1 } });
  const larg = COLS * (TIJOLO[0] + 0.06) + 0.9;
  const topo = LINS * (TIJOLO[1] + 0.05) - 1.3 - TIJOLO[1] / 2;
  // telhado de duas águas: cada água vai da beirada até a cumeeira no meio
  const INCL = 0.55; // subida por unidade de largura
  const RAMPA = Math.hypot(larg / 2, (INCL * larg) / 2);
  const EMPENA = useMemo(() => {
    const f = new Shape();
    f.moveTo(-larg / 2 + 0.15, 0); f.lineTo(larg / 2 - 0.15, 0); f.lineTo(0, (INCL * larg) / 2 - 0.05); f.closePath();
    return f;
  }, [larg]);

  return (
    <ThreeCanvas width={largura} height={altura} camera={{ position: [0, 0.6, 16], fov: 38 }} flat>
      <ambientLight intensity={1.3} />
      <directionalLight position={[6, 8, 10]} intensity={2.4} />
      <directionalLight position={[-8, -4, 6]} intensity={0.7} color="#bfdbfe" />
      <group position={[deslocX, flutua - 0.2, 0]} rotation={[girarX, girarY, 0.03]}>
        {/* base / calçada */}
        <mesh position={[0, -1.62, 0]}>
          <boxGeometry args={[larg + 1.6, 0.22, 3.2]} />
          <meshStandardMaterial color="#1c3a63" roughness={0.7} />
        </mesh>
        {TIJOLOS.map((b, i) => {
          const p = montado ? 1 : spring({ frame: frame - 6 - i * 1.4, fps, config: { damping: 15, mass: 0.9 } });
          const pos = b.alvo.map((v, k) => b.de[k] + (v - b.de[k]) * p);
          const rot = b.giro.map((g) => g * (1 - p));
          return (
            <mesh key={i} position={pos} rotation={rot}>
              <boxGeometry args={TIJOLO} />
              <meshStandardMaterial color={b.cor} roughness={0.42} metalness={0.15} />
            </mesh>
          );
        })}
        {/* telhado: duas águas prateadas que descem do alto */}
        <group position={[0, topo + (1 - telhado) * 7, 0]}>
          {/* empena: o triângulo de parede sob o telhado */}
          <mesh position={[0, 0, -TIJOLO[2] / 2]}>
            <extrudeGeometry args={[EMPENA, { depth: TIJOLO[2], bevelEnabled: false }]} />
            <meshStandardMaterial color="#1d4ed8" roughness={0.5} />
          </mesh>
          {[-1, 1].map((lado) => (
            <mesh key={lado} position={[lado * (larg / 4), INCL * (larg / 4) + 0.12, 0]} rotation={[0, 0, -lado * Math.atan(INCL)]}>
              <boxGeometry args={[RAMPA + 0.5, 0.2, 1.5]} />
              <meshStandardMaterial color="#cbd5e1" roughness={0.3} metalness={0.6} />
            </mesh>
          ))}
        </group>
      </group>
    </ThreeCanvas>
  );
}
