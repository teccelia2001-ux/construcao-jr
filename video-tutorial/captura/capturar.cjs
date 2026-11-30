/**
 * Captura as telas do app (rodando localmente com o banco de demonstração de demo.cjs)
 * e grava, junto, a posição dos elementos que o vídeo destaca.
 * Saída: public/telas/<nome>.png e public/telas/telas.json (posições em fração da tela, 0–1).
 *
 * Uso: na raiz do repositório, `python3 -m http.server 8766`; depois, aqui:
 *      node captura/capturar.cjs [http://127.0.0.1:8766] [só,estas,telas]
 * O Supabase é trocado por um falso, em memória, com os dados de demonstração.
 */
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const { HOJE, L, dados, acessos } = require('./demo.cjs');

const [, , BASE = 'http://127.0.0.1:8766', FILTRO] = process.argv;
const SAIDA = path.resolve(__dirname, '../public/telas');
fs.mkdirSync(SAIDA, { recursive: true });
const ARQ_JSON = path.join(SAIDA, 'telas.json');
const telas = fs.existsSync(ARQ_JSON) ? JSON.parse(fs.readFileSync(ARQ_JSON, 'utf8')) : {};

const DESKTOP = { viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1.5 };
const CELULAR = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true };
const espera = ms => new Promise(r => setTimeout(r, ms));

// Supabase falso: lê e grava em window.__banco; sessão de administrador (ou nenhuma, na tela de entrada)
const FAKE = `
window.supabase = { createClient() {
  const banco = window.__banco;
  const q = (tabela) => {
    const st = { tabela, op: 'select', payload: null };
    const res = () => {
      if (st.tabela === 'jr_perfis') return { data: { papel: 'admin', email: 'administrador@jrconstrucoes.com' }, error: null };
      if (st.op === 'update') { banco.dados = JSON.parse(JSON.stringify(st.payload.dados)); banco.versao = st.payload.versao; return { data: [{ versao: banco.versao }], error: null }; }
      return { data: { dados: banco.dados, versao: banco.versao }, error: null };
    };
    const ch = { select() { return ch; }, eq() { return ch; }, order() { return ch; },
      update(p) { st.op = 'update'; st.payload = p; return ch; }, insert() { return Promise.resolve({ data: null, error: null }); },
      maybeSingle() { return Promise.resolve(res()); }, single() { return Promise.resolve(res()); },
      then(ok, err) { return Promise.resolve(res()).then(ok, err); } };
    return ch;
  };
  const sessao = window.__semLogin ? null : { user: { id: 'u1', email: 'administrador@jrconstrucoes.com' } };
  return { from: q, rpc: async () => ({ data: window.__acessos, error: null }),
    auth: { getSession: async () => ({ data: { session: sessao } }), onAuthStateChange() { return { data: { subscription: { unsubscribe() {} } } }; },
      signOut: async () => {}, signInWithPassword: async () => ({}) } };
} };`;
// Poppins local (o app carrega do Google Fonts)
const FONTES = '/video-tutorial/node_modules/@fontsource/poppins/files';
const CSS_FONTE = [400, 500, 600, 700].map(w => `@font-face{font-family:Poppins;font-style:normal;font-weight:${w};font-display:block;src:url(${FONTES}/poppins-latin-${w}-normal.woff2) format("woff2");}
@font-face{font-family:Poppins;font-style:normal;font-weight:${w};font-display:block;src:url(${FONTES}/poppins-latin-ext-${w}-normal.woff2) format("woff2");unicode-range:U+0100-02AF,U+1E00-1EFF;}`).join('\n');

/** Retângulo de cada alvo, em fração da tela. "@Texto" acha pelo rótulo; "css§n" = o n-ésimo. */
async function medir(page, alvos) {
  return page.evaluate(alvos => {
    const W = innerWidth, H = innerHeight;
    const visivel = e => e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
    const achar = sel => {
      if (sel.startsWith('@')) {
        const t = sel.slice(1).toLowerCase();
        return [...document.querySelectorAll('button, a, label, h2, h3, b')].filter(e => visivel(e) && e.textContent.trim().toLowerCase().startsWith(t))
          .sort((a, b) => a.textContent.length - b.textContent.length)[0];
      }
      const [css, n] = sel.split('§');
      return [...document.querySelectorAll(css)].filter(visivel)[Number(n || 0)];
    };
    const out = {};
    for (const [k, sel] of Object.entries(alvos)) {
      const el = achar(sel);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      const x = Math.max(0, r.left), y = Math.max(0, r.top);
      const w = Math.min(W, r.right) - x, h = Math.min(H, r.bottom) - y;
      if (w <= 0 || h <= 0) continue;
      out[k] = [x / W, y / H, w / W, h / H].map(v => Math.round(v * 10000) / 10000);
    }
    return out;
  }, alvos);
}

// rola até o elemento ficar logo abaixo das abas presas no topo
const rolarAte = (page, sel) => page.evaluate(sel => {
  const el = sel.startsWith('@') ? [...document.querySelectorAll('h2')].find(h => h.textContent.trim().startsWith(sel.slice(1))) : document.querySelector(sel);
  if (!el) return;
  const topo = document.getElementById('tabs').getBoundingClientRect().bottom;
  scrollTo(0, el.getBoundingClientRect().top + scrollY - topo - 14);
}, sel);
const clicar = (page, sel) => page.evaluate(sel => document.querySelector(sel)?.click(), sel);
const aba = (page, a) => page.evaluate(a => document.querySelector(`[data-tab="${a}"]`).click(), a);

const TELAS = [
  { nome: 'login', semLogin: true, alvos: { form: '#loginForm', email: '#loginForm input[name=email]', entrar: '#loginForm button[type=submit]' } },
  { nome: 'obras', aba: 'agenda',
    alvos: { cidade: '.cidade-sel', abas: '#tabs', tema: '#btnTema', config: '.topbar .icon-btn[data-tab="config"]', numeros: '#view .grid-3', nova: '[data-act="novaObra"]', busca: '#buscaObra',
      chips: '#view .chips', obra: '.obra-item', prazo: '.obra-item .progress', status: '.obra-item .mini-select', detalhes: '.obra-item .btn[data-act="verObra"]', tutorial: '.tut-botao' } },
  { nome: 'obra-ficha', aba: 'agenda', acoes: async p => { await clicar(p, '.obra-item .btn[data-act="verObra"]'); await espera(400);
      await p.evaluate(() => { const m = document.querySelector('#modalBg .modal'); m.scrollTop = m.querySelector('.grid-2').offsetTop - 60; }); },
    alvos: { janela: '#modalBg .modal', contrato: '#modalBg .grid-2', receber: '#modalBg [data-act="novaReceita"]', gasto: '#modalBg [data-act="novaDespesa"]' } },
  { nome: 'obra-nova', aba: 'agenda', acoes: async p => { await clicar(p, '[data-act="novaObra"]'); },
    alvos: { janela: '#modalBg .modal', cliente: '#modalForm [name=clienteId]', datas: '#modalForm [name=inicio]', valor: '#modalForm [name=valor]' } },
  { nome: 'faturamento', aba: 'faturamento',
    alvos: { numeros: '#view .grid-3', semana: '#view .card:has(#chSemana)' } },
  { nome: 'faturamento-mes', aba: 'faturamento', acoes: async p => { await rolarAte(p, '@Por mês'); },
    alvos: { mes: '#view .card:has(#chMes)', ano: '#view .section-head:has([data-act="fatAno"]) .row' } },
  { nome: 'faturamento-lista', aba: 'faturamento', acoes: async p => { await rolarAte(p, '@Recebimentos de'); },
    alvos: { lancar: '#view [data-act="novaReceita"]', lista: '#view .card:has([data-act="editReceita"])' } },
  { nome: 'vale', aba: 'combustivel',
    alvos: { filtro: '#view .card:has(.seg)', total: '#view .grid-2', novo: '[data-act="novoVale"]', lista: '#view .card:has([data-act="pdfVale"])', pdf: '[data-act="pdfVale"]' } },
  { nome: 'vale-novo', aba: 'combustivel', acoes: async p => { await clicar(p, '[data-act="novoVale"]'); }, alvos: { janela: '#modalBg .modal', tipo: '#modalForm [name=tipo]' } },
  { nome: 'orcamentos', aba: 'orcamentos',
    alvos: { catalogo: '[data-act="verCatalogo"]', novo: '[data-act="novoOrc"]', lista: '#view .card', validar: '[data-act="validarOrc"]', pdf: '[data-act="enviarOrc"]' } },
  { nome: 'orc-editor', aba: 'orcamentos', acoes: async p => { await clicar(p, '[data-act="editOrc"]'); await p.evaluate(() => scrollTo(0, 0)); },
    alvos: { cabecalho: '#view .card', cliente: '[data-o="clienteId"]', total: '.total-bar', enviar: '[data-act="salvarEnviarOrc"]' } },
  { nome: 'orc-itens', aba: 'orcamentos', acoes: async p => { await clicar(p, '[data-act="editOrc"]'); await rolarAte(p, '#orcBusca'); },
    alvos: { busca: '#orcBusca', itens: '.orc-item.has', qtd: '.orc-item.has [data-f="qtd"]', total: '.total-bar', enviar: '[data-act="salvarEnviarOrc"]' } },
  { nome: 'orc-validar', aba: 'orcamentos',
    acoes: async p => { await clicar(p, '[data-act="validarOrc"]'); await espera(300); await p.evaluate(() => document.querySelector('#modalForm input[value=propria]').click()); },
    alvos: { janela: '#modalBg .modal', opcoes: '#modalForm .val-opcoes', propria: '#modalForm .val-op:has(input[value=propria])', validar: '#modalForm button[type=submit]' } },
  { nome: 'equipe', aba: 'equipe',
    alvos: { numeros: '#view .grid-3', novo: '[data-act="novoFunc"]', falta: '#view .section-head [data-act="lancarFalta"]', lista: '#view .card:has(.func-item)', func: '.func-item' } },
  { nome: 'equipe-falta', aba: 'equipe', acoes: async p => { await clicar(p, '#view .section-head [data-act="lancarFalta"]'); },
    alvos: { janela: '#modalBg .modal', tipo: '#modalForm [name=tipo]', desconta: '#modalForm label:has([name=desconta])' } },
  { nome: 'pagamentos', aba: 'funcionarios',
    alvos: { periodo: '#view .seg', total: '#view .stat.hl', pago: '.pago-card', marcar: '[data-act="marcarPago"]' } },
  { nome: 'pagamentos-tabela', aba: 'funcionarios', acoes: async p => { await rolarAte(p, '@Relatório de pagamento'); },
    alvos: { tabela: '#view table', pdf: '[data-act="pdfFolha"]' } },
  { nome: 'pagamentos-marcar', aba: 'funcionarios', acoes: async p => { await clicar(p, '[data-act="marcarPago"]'); }, alvos: { janela: '#modalBg .modal', opcoes: '#modalForm .val-opcoes' } },
  { nome: 'gastos', aba: 'gastos', acoes: async p => { await rolarAte(p, '#view .section-head'); },
    alvos: { saldo: '#view .section-head + .grid-3', composicao: '#view .grid-2 > .card', grafico: '#view .card:has(#chGastos)' } },
  { nome: 'gastos-lista', aba: 'gastos', acoes: async p => { await rolarAte(p, '@Despesas lançadas'); },
    alvos: { lancar: '[data-act="novaDespesa"]', lista: '#view .card:has([data-act="editDespesa"])' } },
  { nome: 'empreitada', aba: 'empreitadas',
    alvos: { numeros: '#view .grid-3', nova: '[data-act="novaEmp"]', lista: '#view .card:has([data-act="editEmp"])', receber: '[data-act="receberEmp"]' } },
  { nome: 'cidades', aba: 'cidades', cidade: '',
    alvos: { periodo: '#view .card:has(.seg)', total: '#view .section-head + .grid-3', pdf: '[data-act="pdfCidades"]' } },
  { nome: 'cidades-cards', aba: 'cidades', cidade: '', acoes: async p => { await rolarAte(p, '@Por cidade'); },
    alvos: { cards: '.cid-cards', card: '.cid-card', abrir: '[data-act="abrirCidade"]' } },
  { nome: 'config', aba: 'config', alvos: { dados: '#cfgForm', cidades: '[data-act="gerenciarCidades"]' } },
  { nome: 'config-acessos', aba: 'config', acoes: async p => { await rolarAte(p, '@Acessos'); await espera(500); },
    alvos: { acessos: '#acessosBox', novo: '[data-act="novoAcesso"]' } },
  { nome: 'config-card', aba: 'config', acoes: async p => { await rolarAte(p, '@Acesso pelo celular'); await espera(600); },
    alvos: { card: '.card-link', compartilhar: '[data-act="compartilharLink"]', instalar: '[data-act="instalarApp"]' } },
  { nome: 'menu-tutorial', aba: 'agenda', acoes: async p => { await clicar(p, '.tut-botao'); await espera(500); },
    alvos: { botao: '.tut-botao', menu: '.tut-pop', video: '.tut-pop [data-pop=video]', passo: '.tut-pop [data-pop=passo]' } },
  { nome: 'celular', aba: 'agenda', celular: true, cheia: true, alvos: {} },
];

(async () => {
  const browser = await chromium.launch({ args: ['--lang=pt-BR'], env: { ...process.env, LANG: 'pt_BR.UTF-8', LANGUAGE: 'pt_BR' } });
  for (const t of TELAS) {
    if (FILTRO && !FILTRO.split(',').includes(t.nome)) continue;
    const ctx = await browser.newContext({ ...(t.celular ? CELULAR : DESKTOP), timezoneId: 'America/Fortaleza', locale: 'pt-BR' });
    const page = await ctx.newPage();
    await page.clock.setFixedTime(new Date(`${HOJE}T10:30:00-03:00`));
    page.on('pageerror', e => console.warn('  erro na página:', e.message));
    page.on('dialog', d => d.dismiss());
    await page.route('**/vendor/supabase.js', r => r.fulfill({ contentType: 'application/javascript', body: FAKE }));
    await page.route('https://fonts.googleapis.com/**', r => r.fulfill({ contentType: 'text/css', body: CSS_FONTE }));
    await page.route('https://fonts.gstatic.com/**', r => r.abort());
    await page.addInitScript(([dados, acessos, t, L]) => {
      window.__banco = { versao: 1, dados };
      window.__acessos = acessos;
      window.__semLogin = !!t.semLogin;
      localStorage.setItem('construtora-jr-v1:cidade', t.cidade ?? L);
      localStorage.setItem('construtora-jr-v1:aba', t.aba || 'agenda');
      localStorage.setItem('construtora-jr-v1:tema', 'escuro');
      localStorage.setItem('construtora-jr-v1:instalar-fechado', '1');
    }, [dados, acessos, t, L]);
    await page.goto(BASE + '/index.html');
    await espera(1800);
    await page.evaluate(() => { document.getElementById('installBar')?.setAttribute('hidden', ''); document.getElementById('updateBar')?.setAttribute('hidden', ''); });
    // gráficos sem animação, para a foto sair com as barras completas
    await page.evaluate(() => { if (window.Chart) Chart.defaults.animation = false; });
    if (t.aba) { await aba(page, t.aba); await espera(900); }
    if (t.acoes) { await t.acoes(page); await espera(1200); }
    await page.evaluate(() => document.fonts.ready);
    const arquivo = `${t.nome}.png`;
    await page.screenshot({ path: path.join(SAIDA, arquivo), fullPage: !!t.cheia });
    const tam = await page.evaluate(() => ({ w: innerWidth, h: document.documentElement.scrollHeight, vh: innerHeight }));
    telas[t.nome] = { arquivo, largura: tam.w, altura: t.cheia ? tam.h : tam.vh, alvos: await medir(page, t.alvos) };
    const faltando = Object.keys(t.alvos).filter(k => !telas[t.nome].alvos[k]);
    console.log('tela:', t.nome, faltando.length ? `(sem: ${faltando.join(', ')})` : '');
    await ctx.close();
  }
  fs.writeFileSync(ARQ_JSON, JSON.stringify(telas, null, 2));
  await browser.close();
})();
