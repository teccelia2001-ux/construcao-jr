/**
 * Roteiro do vídeo. Cada cena tem uma ou mais FALAS; cada fala vira um áudio
 * (public/voz/<cena>-<n>.mp3) e, enquanto ela toca, a câmera vai até o `alvo`
 * da tela (posição medida na captura, em captura/capturar.cjs). `cursor` leva a
 * seta do mouse até um alvo e "clica"; `zoom` fixa a aproximação.
 *
 * `capitulo` marca o início de um capítulo no player do app, e `abas` diz a que
 * abas do app ele corresponde (o player oferece "ir direto" para a aba aberta).
 *
 * Este arquivo é JS puro (sem JSX): os scripts de voz e de capítulos o leem.
 */
export const ROTEIRO = [
  {
    id: 'abertura',
    tipo: 'abertura',
    capitulo: 'Início',
    falas: [
      { t: 'Olá! Este é o tutorial do app da JR Construções.' },
      { t: 'Em poucos minutos, você vai conhecer cada parte do app, de um jeito simples, sem complicação.' },
    ],
  },
  {
    id: 'conceito',
    tipo: 'conceito',
    capitulo: 'Como o app funciona',
    abas: ['config'],
    falas: [
      { t: 'O app responde três perguntas: quanto entrou, quanto saiu e quanto sobrou.' },
      { t: 'O que entra são os recebimentos das obras e das empreitadas. Isso é o faturamento.' },
      { t: 'O que sai são as despesas, os orçamentos pagos pela construtora e a mão de obra, que o app calcula sozinho.' },
      { t: 'Faturamento menos gastos é o saldo, separado por cidade e por período.' },
    ],
  },
  {
    id: 'login',
    tipo: 'tela',
    tela: 'login',
    capitulo: 'Entrar no app',
    falas: [
      { t: 'Para começar, abra o link do app e entre com o e-mail e a senha que o administrador criou para você.', alvo: 'form', cursor: 'entrar' },
      { t: 'Quem é administrador lança e altera tudo. Quem é visualizador só consulta.' },
    ],
  },
  {
    id: 'topo',
    tipo: 'tela',
    tela: 'obras',
    capitulo: 'O topo e as abas',
    falas: [
      { t: 'No topo fica a cidade escolhida. Tudo o que aparece no app é dessa cidade.', alvo: 'cidade', cursor: 'cidade', zoom: 2.6 },
      { t: 'Logo abaixo ficam as abas. Cada uma cuida de uma parte da empresa.', alvo: 'abas' },
      { t: 'Este botão troca entre o tema escuro e o claro. E a engrenagem abre as configurações.', alvo: 'tema', cursor: 'config', zoom: 2.8 },
    ],
  },
  {
    id: 'obras',
    tipo: 'tela',
    tela: 'obras',
    capitulo: 'Obras',
    abas: ['agenda'],
    falas: [
      { t: 'Na aba Obras ficam os contratos e os clientes.' },
      { t: 'Os números do topo mostram as obras em andamento, o valor dos contratos ativos e quanto ainda falta receber.', alvo: 'numeros' },
      { t: 'Para cadastrar, toque em Nova obra e informe o cliente, as datas de início e de término e o valor do contrato.', alvo: 'nova', cursor: 'nova', zoom: 2.6 },
      { t: 'Busque pelo nome, ou filtre pelo status: agendada, em andamento, pausada ou concluída.', alvo: 'chips' },
      { t: 'A barra azul mostra quanto do prazo já passou. E a caixa ao lado muda o status, sem precisar abrir a obra.', alvo: 'obra', cursor: 'status' },
    ],
  },
  {
    id: 'obra-ficha',
    tipo: 'tela',
    tela: 'obra-ficha',
    falas: [
      { t: 'Em Detalhes, abre a ficha da obra: o contrato, o que já foi recebido, os gastos e o resultado.', alvo: 'contrato' },
      { t: 'Pela ficha, você lança um recebimento ou um gasto, já ligado à obra.', alvo: 'receber', cursor: 'receber', zoom: 2.4 },
    ],
  },
  {
    id: 'faturamento',
    tipo: 'tela',
    tela: 'faturamento',
    capitulo: 'Faturamento',
    abas: ['faturamento'],
    falas: [
      { t: 'Em Faturamento fica todo o dinheiro que entrou: nesta semana, neste mês e neste ano.', alvo: 'numeros' },
      { t: 'O primeiro gráfico mostra o que entrou em cada uma das últimas doze semanas.', alvo: 'semana' },
    ],
  },
  {
    id: 'faturamento-mes',
    tipo: 'tela',
    tela: 'faturamento-mes',
    falas: [{ t: 'E o gráfico por mês compara o que entrou, em azul, com o que saiu, em cinza. As setas trocam o ano.', alvo: 'mes', cursor: 'ano' }],
  },
  {
    id: 'faturamento-lista',
    tipo: 'tela',
    tela: 'faturamento-lista',
    falas: [{ t: 'Para lançar um pagamento do cliente, toque em Lançar recebimento. Se for de uma obra, escolha a obra.', alvo: 'lista', cursor: 'lancar' }],
  },
  {
    id: 'vale',
    tipo: 'tela',
    tela: 'vale',
    capitulo: 'Vale',
    abas: ['combustivel'],
    falas: [
      { t: 'O vale é um adiantamento de salário. Pode ser de combustível, num posto conveniado, ou um empréstimo em dinheiro.' },
      { t: 'Escolha o período, e veja o total adiantado e a lista de vales.', alvo: 'filtro' },
      { t: 'Em Novo vale, escolha o colaborador, o posto e o valor. O vale já sai descontado no pagamento.', alvo: 'novo', cursor: 'novo', zoom: 2.6 },
      { t: 'O botão de recibo gera o vale em PDF, para entregar no posto.', alvo: 'lista', cursor: 'pdf' },
    ],
  },
  {
    id: 'orcamentos',
    tipo: 'tela',
    tela: 'orcamentos',
    capitulo: 'Orçamentos',
    abas: ['orcamentos'],
    falas: [
      { t: 'Em Orçamentos, você monta o orçamento com os materiais e os serviços cadastrados.', alvo: 'lista' },
      { t: 'Primeiro, cadastre os itens com o preço, em Itens cadastrados. Isso é feito uma vez só.', alvo: 'catalogo', cursor: 'catalogo', zoom: 2.4 },
    ],
  },
  {
    id: 'orc-itens',
    tipo: 'tela',
    tela: 'orc-itens',
    falas: [
      { t: 'No orçamento, escolha o cliente e preencha só as quantidades. O total aparece na hora.', alvo: 'itens', cursor: 'qtd' },
      { t: 'Dá para mudar o preço só neste orçamento, incluir item avulso e dar desconto.' },
      { t: 'No fim, salve, ou salve e envie o PDF para o cliente pelo WhatsApp.', alvo: 'total', cursor: 'enviar' },
    ],
  },
  {
    id: 'orc-validar',
    tipo: 'tela',
    tela: 'orc-validar',
    falas: [
      { t: 'Quando o cliente aprovar, toque em Validar e diga quem paga.', alvo: 'janela' },
      { t: 'Se for própria, a construtora paga, e o valor entra sozinho nos gastos. Se for o cliente, o orçamento fica só aprovado.', alvo: 'opcoes', cursor: 'propria' },
    ],
  },
  {
    id: 'equipe',
    tipo: 'tela',
    tela: 'equipe',
    capitulo: 'Funcionários',
    abas: ['equipe'],
    falas: [
      { t: 'Em Funcionários fica a equipe. A diária e a data de admissão são a base do pagamento.', alvo: 'lista' },
      { t: 'Cadastre em Novo funcionário. Quem sai da empresa vira inativo e para de entrar nas contas.', alvo: 'novo', cursor: 'novo', zoom: 2.6 },
      { t: 'Lance também as faltas.', alvo: 'falta', cursor: 'falta', zoom: 2.6 },
    ],
  },
  {
    id: 'equipe-falta',
    tipo: 'tela',
    tela: 'equipe-falta',
    falas: [{ t: 'A falta pode ser de um dia inteiro ou de meio dia. E, se for um atestado, é só desmarcar o desconto.', alvo: 'janela', cursor: 'desconta' }],
  },
  {
    id: 'pagamentos',
    tipo: 'tela',
    tela: 'pagamentos',
    capitulo: 'Pagamentos',
    abas: ['funcionarios'],
    falas: [
      { t: 'Em Pagamentos, o app calcula quanto pagar a cada funcionário.' },
      { t: 'Escolha a primeira quinzena, a segunda, ou o mês inteiro.', alvo: 'periodo', cursor: 'periodo', zoom: 2.4 },
      { t: 'O total mostra o que se deve até hoje e o previsto até o fim do período.', alvo: 'total' },
    ],
  },
  {
    id: 'pagamentos-tabela',
    tipo: 'tela',
    tela: 'pagamentos-tabela',
    falas: [
      { t: 'A conta é simples: os dias trabalhados, menos as faltas, vezes a diária. E os vales já saem descontados.', alvo: 'tabela' },
      { t: 'O relatório também sai em PDF.', alvo: 'pdf', cursor: 'pdf', zoom: 2.6 },
    ],
  },
  {
    id: 'pagamentos-marcar',
    tipo: 'tela',
    tela: 'pagamentos-marcar',
    falas: [{ t: 'Depois de pagar, toque em Marcar como paga. Fica registrada a data, a forma e o valor de cada um.', alvo: 'janela' }],
  },
  {
    id: 'gastos',
    tipo: 'tela',
    tela: 'gastos',
    capitulo: 'Gastos',
    abas: ['gastos'],
    falas: [
      { t: 'Em Gastos fica tudo o que saiu.' },
      { t: 'No topo, o faturamento, os gastos e o saldo do período escolhido.', alvo: 'saldo' },
      { t: 'A mão de obra é calculada sozinha, pelas diárias. As despesas aparecem separadas por categoria.', alvo: 'composicao' },
    ],
  },
  {
    id: 'gastos-lista',
    tipo: 'tela',
    tela: 'gastos-lista',
    falas: [{ t: 'Para lançar uma despesa, informe a data, o valor, a categoria e, se quiser, a obra.', alvo: 'lista', cursor: 'lancar' }],
  },
  {
    id: 'empreitada',
    tipo: 'tela',
    tela: 'empreitada',
    capitulo: 'Empreitada',
    abas: ['empreitadas'],
    falas: [
      { t: 'Empreitada é para serviço pequeno e rápido, como um muro ou um reparo, com valor fechado.', alvo: 'lista' },
      { t: 'Ao receber, toque em Receber. O valor vai para o faturamento, e a empreitada é concluída quando o combinado é pago.', alvo: 'receber', cursor: 'receber', zoom: 2.6 },
    ],
  },
  {
    id: 'cidades',
    tipo: 'tela',
    tela: 'cidades',
    capitulo: 'Todas as cidades',
    abas: ['cidades'],
    falas: [{ t: 'A aba Todas as cidades soma tudo: o faturamento, os gastos, o saldo e o que falta receber da empresa inteira.', alvo: 'total' }],
  },
  {
    id: 'cidades-cards',
    tipo: 'tela',
    tela: 'cidades-cards',
    falas: [
      { t: 'E compara as cidades lado a lado. Cada cartão mostra os números de uma cidade.', alvo: 'cards' },
      { t: 'Toque em Abrir para ver só aquela cidade.', alvo: 'card', cursor: 'abrir' },
    ],
  },
  {
    id: 'config',
    tipo: 'tela',
    tela: 'config',
    capitulo: 'Configurações e acessos',
    abas: ['config'],
    falas: [{ t: 'Em Configurações ficam os dados da empresa, que saem nos PDFs, e as cidades.', alvo: 'dados' }],
  },
  {
    id: 'config-acessos',
    tipo: 'tela',
    tela: 'config-acessos',
    falas: [{ t: 'É aqui que o administrador cria os acessos: administrador, que lança e altera, ou visualizador, que só consulta.', alvo: 'acessos', cursor: 'novo' }],
  },
  {
    id: 'config-card',
    tipo: 'tela',
    tela: 'config-card',
    falas: [{ t: 'E aqui está o cartão do app, para mandar o link pelo WhatsApp.', alvo: 'card', cursor: 'compartilhar' }],
  },
  {
    id: 'celular',
    tipo: 'celular',
    tela: 'celular',
    titulo: 'No celular',
    chips: ['Instale na tela inicial', 'Funciona sem internet', 'Os mesmos dados em todo aparelho', 'Salva sozinho'],
    falas: [
      { t: 'No celular, o app funciona como um aplicativo: instale na tela inicial e use até sem internet.' },
      { t: 'Tudo fica guardado na internet e salva sozinho. Os dados aparecem iguais em qualquer aparelho em que você entrar.' },
    ],
  },
  {
    id: 'ajuda',
    tipo: 'tela',
    tela: 'menu-tutorial',
    capitulo: 'Onde pedir ajuda',
    falas: [
      { t: 'Ficou alguma dúvida? Em qualquer tela, toque no botão Tutorial.', alvo: 'botao', cursor: 'botao', zoom: 2.4 },
      { t: 'Você pode assistir de novo a este vídeo, ou fazer o passo a passo daquela tela, praticando no próprio app.', alvo: 'menu', zoom: 2.2 },
    ],
  },
  {
    id: 'encerramento',
    tipo: 'encerramento',
    falas: [{ t: 'Pronto! Agora você já conhece o app da JR Construções. Bom trabalho!' }],
  },
];

export const FPS = 30;
/** Respiro (em quadros) antes da primeira fala e depois da última de cada cena. */
export const RESPIRO_INICIO = 14;
export const RESPIRO_FIM = 18;
/** Pausa entre falas da mesma cena. */
export const PAUSA = 10;

/** Monta a linha do tempo a partir das durações dos áudios (segundos). */
export function linhaDoTempo(duracoes) {
  let quadro = 0;
  return ROTEIRO.map((cena) => {
    let t = RESPIRO_INICIO;
    const falas = cena.falas.map((f, i) => {
      const dur = Math.ceil((duracoes[`${cena.id}-${i}`] ?? 3) * FPS);
      const item = { ...f, inicio: t, duracao: dur, audio: `voz/${cena.id}-${i}.mp3` };
      t += dur + PAUSA;
      return item;
    });
    const duracao = t - PAUSA + RESPIRO_FIM + (cena.tipo === 'encerramento' ? 60 : 0);
    const out = { ...cena, falas, inicio: quadro, duracao };
    quadro += duracao;
    return out;
  });
}
