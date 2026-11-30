import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

import { COR } from '../tema';

const CAIXAS = [
  { ic: '💰', t: 'Quanto entrou', nome: 'Faturamento', cor: COR.ok, itens: ['Recebimentos das obras', 'Empreitadas recebidas'] },
  { ic: '📉', t: 'Quanto saiu', nome: 'Gastos', cor: COR.danger, itens: ['Despesas lançadas', 'Orçamentos da construtora', 'Mão de obra (automática)'] },
  { ic: '🏦', t: 'Quanto sobrou', nome: 'Saldo', cor: COR.accent, itens: ['Por cidade', 'Por semana, quinzena, mês ou ano'] },
];

/** "Como o app funciona": entrou − saiu = sobrou, com o que entra em cada parte. */
export const Conceito = ({ cena }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [, f1, f2, f3] = cena.falas;
  const sai = interpolate(frame, [cena.duracao - 10, cena.duracao], [1, 0], { extrapolateLeft: 'clamp' });
  // qual caixa a fala atual explica (as três juntas na primeira e na última)
  const foco = frame >= f3.inicio - 6 ? 2 : frame >= f2.inicio - 6 ? 1 : frame >= f1.inicio - 6 ? 0 : -1;
  const inicioItens = [f1.inicio, f2.inicio, f3.inicio];
  const sinal = spring({ frame: frame - (f3.inicio + 10), fps, config: { damping: 15 } });

  return (
    <AbsoluteFill style={{ opacity: sai }}>
      <div style={{ position: 'absolute', top: 110, width: '100%', textAlign: 'center', fontSize: 64, fontWeight: 800, color: COR.text, letterSpacing: -1.2,
        opacity: interpolate(frame, [0, 14], [0, 1], { extrapolateRight: 'clamp' }) }}>
        Como o app funciona
      </div>
      <div style={{ position: 'absolute', top: 280, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'stretch', gap: 26 }}>
        {CAIXAS.map((c, i) => {
          const e = spring({ frame: frame - 10 - i * 8, fps, config: { damping: 14 } });
          const ativo = foco === i || foco === -1;
          const realce = foco === i ? 1 : 0;
          const sim = ['−', '='][i];
          return (
            <div key={c.t} style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
              <div style={{ width: 470, minHeight: 470, borderRadius: 28, padding: '32px 34px', background: 'rgba(12,34,64,.92)',
                border: `2px solid ${realce ? c.cor : COR.border}`, boxShadow: realce ? `0 0 0 6px ${c.cor}22, 0 30px 70px rgba(0,0,0,.5)` : '0 20px 50px rgba(0,0,0,.4)',
                opacity: Math.min(1, e) * (ativo ? 1 : 0.45), transform: `translateY(${(1 - Math.min(1, e)) * 50}px) scale(${1 + 0.03 * realce})` }}>
                <div style={{ fontSize: 64 }}>{c.ic}</div>
                <div style={{ fontSize: 44, fontWeight: 800, color: COR.text, marginTop: 10 }}>{c.t}</div>
                <div style={{ fontSize: 28, fontWeight: 600, color: c.cor, marginTop: 4 }}>{c.nome}</div>
                <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {c.itens.map((it, j) => {
                    const s = spring({ frame: frame - inicioItens[i] - 10 - j * 14, fps, config: { damping: 14 } });
                    return (
                      <div key={it} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 25, fontWeight: 500, color: COR.silver,
                        background: COR.bg, border: `1px solid ${COR.border}`, borderRadius: 14, padding: '10px 14px',
                        opacity: Math.min(1, Math.max(0, s)), transform: `translateX(${(1 - Math.min(1, s)) * -30}px)` }}>
                        <span style={{ width: 10, height: 10, borderRadius: 5, background: c.cor, flex: '0 0 auto' }} />{it}
                      </div>
                    );
                  })}
                </div>
              </div>
              {sim && (
                <div style={{ fontSize: 80, fontWeight: 800, color: COR.muted, opacity: Math.min(1, e) }}>{sim}</div>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', top: 805, width: '100%', display: 'flex', justifyContent: 'center', opacity: Math.min(1, sinal), transform: `scale(${0.9 + 0.1 * Math.min(1, sinal)})` }}>
        <div style={{ fontSize: 34, fontWeight: 700, color: '#fff', background: `linear-gradient(90deg, ${COR.primaryDark}, #0ea5e9)`, borderRadius: 999, padding: '12px 34px',
          boxShadow: '0 14px 34px rgba(37,99,235,.45)' }}>
          Faturamento − Gastos = Saldo
        </div>
      </div>
    </AbsoluteFill>
  );
};
