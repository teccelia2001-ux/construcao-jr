/**
 * Banco de demonstração do vídeo: só nomes fictícios. A data "de hoje" das capturas
 * é fixa (HOJE), para os números e os gráficos ficarem sempre iguais.
 */
const HOJE = '2026-11-18';
const L = 'Lavras da Mangabeira', I = 'Ipaumirim';
const d = (m, dia) => `2026-${String(m).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;

const clientes = [
  { id: 'c1', nome: 'Maria José da Silva', telefone: '(88) 99812-3401', endereco: 'Rua São José, 120', cidade: L },
  { id: 'c2', nome: 'Antônio Pereira Lima', telefone: '(88) 99734-5512', endereco: 'Av. Central, 45', cidade: L },
  { id: 'c3', nome: 'Francisca Rodrigues', telefone: '(88) 99655-2290', endereco: 'Rua do Comércio, 88', cidade: L },
  { id: 'c4', nome: 'Paulo Henrique Sousa', telefone: '(88) 99521-7745', endereco: 'Sítio Boa Vista', cidade: I },
  { id: 'c5', nome: 'Luzia Fernandes', telefone: '(88) 99487-1132', endereco: 'Rua Nova, 300', cidade: I },
];

const obras = [
  { id: 'o1', nome: 'Casa da Maria — ampliação', clienteId: 'c1', endereco: 'Rua São José, 120', cidade: L, inicio: d(10, 6), fim: d(12, 18), status: 'Em andamento', valor: 86500 },
  { id: 'o2', nome: 'Reforma da loja do Antônio', clienteId: 'c2', endereco: 'Av. Central, 45', cidade: L, inicio: d(11, 3), fim: d(12, 5), status: 'Em andamento', valor: 42800 },
  { id: 'o3', nome: 'Muro e calçada — Francisca', clienteId: 'c3', endereco: 'Rua do Comércio, 88', cidade: L, inicio: d(11, 24), fim: d(12, 12), status: 'Agendada', valor: 18900 },
  { id: 'o4', nome: 'Galpão do Sítio Boa Vista', clienteId: 'c4', endereco: 'Sítio Boa Vista', cidade: I, inicio: d(9, 15), fim: d(12, 20), status: 'Em andamento', valor: 124000 },
  { id: 'o5', nome: 'Banheiro e cozinha — Luzia', clienteId: 'c5', endereco: 'Rua Nova, 300', cidade: I, inicio: d(8, 4), fim: d(9, 30), status: 'Concluída', valor: 23500 },
];

const receitas = [];
let rid = 0;
const rec = (data, valor, descricao, obraId, cidade, forma = 'PIX') => receitas.push({ id: 'r' + ++rid, data, valor, descricao, obraId, cidade, forma });
rec(d(6, 12), 14000, 'Entrada', 'o5', I); rec(d(7, 20), 9500, '2ª parcela', 'o5', I);
rec(d(8, 8), 18000, 'Entrada da obra', 'o4', I); rec(d(8, 29), 6800, 'Serviço avulso — pintura', '', L, 'Dinheiro');
rec(d(9, 10), 21000, 'Entrada da ampliação', 'o1', L); rec(d(9, 26), 26000, '2ª parcela do galpão', 'o4', I);
rec(d(10, 3), 12000, '2ª parcela', 'o1', L); rec(d(10, 17), 15500, 'Entrada da reforma', 'o2', L);
rec(d(10, 28), 24000, '3ª parcela do galpão', 'o4', I);
rec(d(11, 4), 9800, '3ª parcela', 'o1', L); rec(d(11, 11), 8000, '2ª parcela da reforma', 'o2', L, 'Transferência');
rec(d(11, 14), 16000, '4ª parcela do galpão', 'o4', I); rec(d(11, 17), 5200, 'Entrada do muro', 'o3', L);

const despesas = [
  { id: 'd1', descricao: '40 sacos de cimento CP-II', data: d(11, 5), valor: 1720, categoria: 'Material', obraId: 'o1', cidade: L },
  { id: 'd2', descricao: 'Areia e brita (2 caçambas)', data: d(11, 6), valor: 980, categoria: 'Material', obraId: 'o1', cidade: L },
  { id: 'd3', descricao: 'Betoneira — manutenção', data: d(11, 10), valor: 450, categoria: 'Ferramentas', obraId: '', cidade: L },
  { id: 'd4', descricao: 'Diesel da caminhonete', data: d(11, 12), valor: 620, categoria: 'Combustível', obraId: '', cidade: L },
  { id: 'd5', descricao: 'Telhas e madeiramento', data: d(11, 13), valor: 6400, categoria: 'Material', obraId: 'o4', cidade: I },
  { id: 'd6', descricao: 'Almoço da equipe', data: d(11, 14), valor: 310, categoria: 'Alimentação', obraId: '', cidade: L },
  { id: 'd7', descricao: 'Porcelanato 60x60', data: d(11, 17), valor: 2850, categoria: 'Material', obraId: 'o2', cidade: L },
  { id: 'd8', descricao: 'Aluguel do andaime', data: d(10, 20), valor: 900, categoria: 'Aluguel', obraId: 'o4', cidade: I },
];

const funcionarios = [
  { id: 'f1', nome: 'José Carlos Batista', funcao: 'Pedreiro', diaria: 160, telefone: '(88) 99901-1100', admissao: '2025-03-10', criadoEm: '2025-03-10', cidade: L, pix: '(88) 99901-1100' },
  { id: 'f2', nome: 'Raimundo Nonato Alves', funcao: 'Pedreiro', diaria: 150, telefone: '(88) 99902-2200', admissao: '2025-06-02', criadoEm: '2025-06-02', cidade: L, pix: 'raimundo@pix.com' },
  { id: 'f3', nome: 'Pedro Henrique Costa', funcao: 'Servente', diaria: 100, telefone: '(88) 99903-3300', admissao: '2026-02-01', criadoEm: '2026-02-01', cidade: L },
  { id: 'f4', nome: 'Francisco Alves de Sá', funcao: 'Eletricista', diaria: 180, telefone: '(88) 99904-4400', admissao: d(11, 9), criadoEm: d(11, 9), cidade: L },
  { id: 'f5', nome: 'Cícero Gomes', funcao: 'Mestre de obras', diaria: 200, telefone: '(88) 99905-5500', admissao: '2024-08-01', criadoEm: '2024-08-01', cidade: I },
  { id: 'f6', nome: 'Damião Ferreira', funcao: 'Servente', diaria: 95, telefone: '(88) 99906-6600', admissao: '2025-11-03', criadoEm: '2025-11-03', cidade: I },
];

const faltas = [
  { id: 'x1', funcionarioId: 'f2', data: d(11, 16), tipo: 'dia', motivo: 'Falta', desconta: true, cidade: L },
  { id: 'x2', funcionarioId: 'f3', data: d(11, 17), tipo: 'meia', motivo: 'Atestado médico', desconta: false, cidade: L },
  { id: 'x3', funcionarioId: 'f1', data: d(11, 6), tipo: 'dia', motivo: 'Chuva / obra parada', desconta: true, cidade: L },
];

const postos = [
  { id: 'p1', nome: 'Posto São Francisco', endereco: 'BR-230, km 12', telefone: '(88) 3536-1200', cidade: L },
  { id: 'p2', nome: 'Posto Ipaumirim', endereco: 'Av. Principal, 10', cidade: I },
];
const vales = [
  { id: 'v1', tipo: 'combustivel', funcionarioId: 'f1', postoId: 'p1', data: d(11, 16), valor: 120, obs: 'Ida à obra da Maria', cidade: L },
  { id: 'v2', tipo: 'comum', funcionarioId: 'f2', postoId: '', data: d(11, 17), valor: 300, obs: 'Empréstimo', cidade: L },
  { id: 'v3', tipo: 'combustivel', funcionarioId: 'f3', postoId: 'p1', data: d(11, 18), valor: 80, cidade: L },
  { id: 'v4', tipo: 'combustivel', funcionarioId: 'f5', postoId: 'p2', data: d(11, 16), valor: 150, cidade: I },
];

const catalogo = [
  ['material', 'Cimento CP-II 50 kg', 'saco', 43], ['material', 'Areia média', 'm³', 120], ['material', 'Brita 1', 'm³', 140],
  ['material', 'Tijolo cerâmico 8 furos', 'milheiro', 780], ['material', 'Vergalhão 3/8"', 'barra', 52], ['material', 'Porcelanato 60x60', 'm²', 68],
  ['servico', 'Alvenaria de tijolo', 'm²', 45], ['servico', 'Reboco interno', 'm²', 32], ['servico', 'Contrapiso', 'm²', 28],
  ['servico', 'Assentamento de porcelanato', 'm²', 40], ['servico', 'Pintura (2 demãos)', 'm²', 22],
].map(([tipo, nome, unidade, preco], i) => ({ id: 'k' + (i + 1), tipo, nome, unidade, preco }));
const item = (k, qtd) => { const c = catalogo.find(x => x.id === k); return { catalogoId: c.id, tipo: c.tipo, nome: c.nome, unidade: c.unidade, preco: c.preco, qtd }; };

const orcamentos = [
  { id: 'q1', numero: 3, clienteId: 'c3', obraId: 'o3', data: d(11, 14), validade: d(11, 29), status: 'Pendente', desconto: 150, cidade: L,
    obs: '50% na entrada e 50% na entrega.', itens: [item('k1', 30), item('k2', 4), item('k4', 2), item('k7', 38), item('k8', 38)] },
  { id: 'q2', numero: 2, clienteId: 'c2', obraId: 'o2', data: d(10, 25), validade: d(11, 9), status: 'Aprovado', desconto: 0, cidade: L,
    validacao: { tipo: 'cliente', data: d(10, 30) }, itens: [item('k6', 42), item('k10', 42), item('k9', 42)] },
  { id: 'q3', numero: 1, clienteId: 'c1', obraId: 'o1', data: d(10, 1), validade: d(10, 16), status: 'Aprovado', desconto: 0, cidade: L,
    validacao: { tipo: 'propria', data: d(10, 5), despesaId: 'd9' }, itens: [item('k5', 40), item('k3', 3)] },
];
despesas.push({ id: 'd9', descricao: 'Orçamento Nº 1 · Maria José da Silva (própria)', data: d(10, 5), valor: 2500, categoria: 'Material', obraId: 'o1', cidade: L, orcamentoId: 'q3' });

const empreitadas = [
  { id: 'e1', servico: 'Muro de 12 m com reboco', cliente: 'Sebastião Moura', telefone: '(88) 99300-1122', endereco: 'Rua das Flores, 7', valor: 7800, status: 'Em andamento', inicio: d(11, 10), prazo: 10, responsavelId: 'f1', cidade: L },
  { id: 'e2', servico: 'Calçada da frente', cliente: 'Rita de Cássia', valor: 2400, status: 'Aberta', inicio: d(11, 20), prazo: 3, responsavelId: 'f3', cidade: L },
  { id: 'e3', servico: 'Troca do telhado da varanda', cliente: 'José Wilson', valor: 3900, status: 'Concluída', inicio: d(10, 14), prazo: 5, responsavelId: 'f6', cidade: I },
];
receitas.push({ id: 'r90', data: d(11, 12), valor: 3000, descricao: 'Empreitada: Muro de 12 m com reboco (Sebastião Moura)', empreitadaId: 'e1', cidade: L, forma: 'PIX' });
receitas.push({ id: 'r91', data: d(10, 22), valor: 3900, descricao: 'Empreitada: Troca do telhado da varanda (José Wilson)', empreitadaId: 'e3', cidade: I, forma: 'Dinheiro' });

const pagamentos = [
  { id: 'g1', cidade: L, tipo: 'q1', mes: '2026-11', a: d(11, 1), b: d(11, 15), data: d(11, 15), forma: 'PIX', obs: '', parcial: false, ate: d(11, 15), total: 4705,
    itens: [{ funcionarioId: 'f1', nome: 'José Carlos Batista', dias: 11, valor: 1640 }, { funcionarioId: 'f2', nome: 'Raimundo Nonato Alves', dias: 12, valor: 1800 }, { funcionarioId: 'f3', nome: 'Pedro Henrique Costa', dias: 12, valor: 1200 }] },
];

const dados = {
  config: { empresa: 'JR Construções', cnpj: '00.000.000/0001-00', telefone: '(88) 99999-0000', endereco: 'Lavras da Mangabeira — CE', cidades: [L, I], trabalhaSabado: false },
  clientes, obras, receitas, despesas, funcionarios, faltas, postos, vales, catalogo, orcamentos, empreitadas, pagamentos,
};

const acessos = [
  { user_id: 'u1', email: 'administrador@jrconstrucoes.com', nome: 'José Ribamar', papel: 'admin', criado_em: '2026-09-01T10:00:00Z', ultimo_acesso: '2026-11-18T08:10:00Z' },
  { user_id: 'u2', email: 'escritorio@jrconstrucoes.com', nome: 'Ana (escritório)', papel: 'admin', criado_em: '2026-10-07T10:00:00Z', ultimo_acesso: '2026-11-17T15:30:00Z' },
  { user_id: 'u3', email: 'socio@jrconstrucoes.com', nome: 'Carlos (sócio)', papel: 'leitor', criado_em: '2026-10-07T10:00:00Z', ultimo_acesso: '2026-11-16T19:02:00Z' },
];

module.exports = { HOJE, L, I, dados, acessos };
