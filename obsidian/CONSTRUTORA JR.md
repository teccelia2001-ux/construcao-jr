---
projeto: CONSTRUTORA JR
empresa: JR Construções
slogan: Sua obra em boas mãos
status: em uso
versao: 1.17.1
atualizado: 2026-11-30
link: https://teccelia2001-ux.github.io/construcao-jr/
repositorio: https://github.com/teccelia2001-ux/construcao-jr
branch: claude/happy-gauss-jjrtqt
tags:
  - projeto
  - app
  - construtora
---

# 🏗️ CONSTRUTORA JR — App de gestão

[![JR Construções — toque para abrir o app](https://teccelia2001-ux.github.io/construcao-jr/img/card.jpg)](https://teccelia2001-ux.github.io/construcao-jr/?abrir=app)

*Toque no card para abrir o app.*

> [!info] Acesso
> - **Link do app:** https://teccelia2001-ux.github.io/construcao-jr/
> - **Link para enviar no WhatsApp (com o card da logo):** https://teccelia2001-ux.github.io/construcao-jr/?abrir=app
> - **Código (GitHub):** https://github.com/teccelia2001-ux/construcao-jr
> - **Versão atual:** `v1.17.1` (2026-11-30)
> - **Banco de dados:** Supabase. Entrada com **e-mail e senha**.
> - Funciona no **celular, iPad/tablet e computador**, e também **offline**.

## 📋 Solicitação original

Criar um app para a construtora com **uma aba para cada item**:

- [x] **Agenda de obras:** cadastrar clientes e a duração da obra. O calendário foi depois **removido** e a aba virou **Obras**.
- [x] **Faturamento** da construtora por **semana, mês e ano**, com **gráficos**.
- [x] **Vale combustível** para os funcionários: colaborador, posto e valor liberado.
- [x] **Orçamento de cada obra:**
  - [x] Itens pré-definidos (tijolo, cimento, areia…), em que só se preenche a quantidade.
  - [x] Serviço ou item avulso não cadastrado.
  - [x] Valor de cada item.
  - [x] **PDF** para enviar ao cliente pelo **WhatsApp**.
- [x] **Pagamento de funcionários:** cadastro, diárias e faltas, com relatório **quinzenal e mensal** (as duas opções).
- [x] **Gastos** do mês, da semana e da quinzena.
- [x] **Empreitada:** obras pequenas.
- [x] Mesmo visual ("skin") do app Agenda do Salão. Depois foi trocado pela **identidade azul da JR Construções**.
- [x] **Informações por cidade** (ex.: Lavras da Mangabeira) e uma aba que **soma todas as cidades**.
- [x] **Dados na nuvem (Supabase)** com login por e-mail e senha, nos níveis **administrador** e **leitor**.
- [x] **Validar orçamento** como **Própria** (entra nos gastos) ou **Cliente**.
- [x] Painéis de cadastro **não fecham ao clicar fora**.
- [x] **Marcar quinzena ou mês como pago**.
- [x] **Acessos:** criar, editar e excluir **Administrador** e **Visualizador** dentro do app.
- [x] **PDFs sem valores cortados**: os relatórios largos saem com a folha deitada.

## 🗂️ Abas do app

| Aba | O que faz |
|---|---|
| 🌎 **Todas as cidades** | Soma todas as cidades: faturamento, gastos, saldo, a receber, comparativo e PDF |
| 🏗️ **Obras** | Lista de obras com busca, filtro por status e andamento pelo prazo. Ficha da obra com recebimentos, gastos e orçamentos, mais o cadastro de clientes |
| 💰 **Faturamento** | Recebimentos com totais da semana, do mês e do ano, e gráficos |
| ⛽ **Vale** | Vale (colaborador, posto, valor) **sem placa**, com PDF do vale e relatório |
| 🧾 **Orçamentos** | Catálogo pré-cadastrado, itens avulsos, desconto, PDF para o WhatsApp e botão **Validar** (Própria ou Cliente) |
| 👷 **Funcionários** | Adicionar, editar, ficha completa, ativo ou inativo e faltas (com motivo e se desconta) |
| 💵 **Pagamentos** | Relatório da 1ª quinzena, 2ª quinzena ou do mês, com bruto, vales, valor a pagar e PDF. Botão **✔ Marcar como paga** |
| 📉 **Gastos** | Semana, quinzena e mês: mão de obra mais despesas, comparados com o faturamento |
| 🔨 **Empreitada** | Serviços pequenos: valor, prazo, responsável e recebimentos |
| ⚙️ **Configurações** | Dados da empresa, cidades, **acessos**, link, instalar app e versão |

## 📍 Cidades

- No topo há o seletor **📍 Cidade** (ex.: Lavras da Mangabeira). A cidade escolhida filtra **todas as abas**.
- A opção **🌎 Todas as cidades** soma tudo. A aba **Todas as cidades** mostra o resumo e a comparação de cada cidade.
- Para cadastrar, renomear ou excluir cidades: **➕ Adicionar / editar cidades…** no seletor, ou ⚙️ → Cidades.
- Recebimentos e gastos de uma obra seguem a cidade da obra. Vales e faltas seguem a cidade do funcionário, e o orçamento a cidade do cliente.
- Os dados de antes das cidades foram para **Lavras da Mangabeira**. Para mudar um registro de cidade, use o **Editar** dele.

## 🔐 Login e banco de dados (Supabase)

- Os dados ficam no **Supabase**, num banco na nuvem. Assim celular e computador mostram as mesmas informações.
- Para entrar, use o **e-mail e a senha** cadastrados no Supabase. O acesso é criado pelo administrador.
- Há dois níveis de acesso:
  - **🛠️ Administrador:** lança, altera e exclui.
  - **👁️ Visualizador:** só consegue ver, não altera nada.
- **Gerenciar acessos pelo app** (só o administrador), em ⚙️ → **Acessos**:
  - **+ Novo acesso:** e-mail, nome, tipo e senha. A pessoa já pode entrar com esse e-mail e senha, sem precisar confirmar por e-mail.
  - **Editar:** muda o nome, o tipo (Administrador ou Visualizador) ou a senha.
  - **Excluir:** a pessoa deixa de conseguir entrar.
  - Proteções: ninguém exclui o próprio acesso, e sempre fica pelo menos um administrador.
- ⚠️ **Para os acessos funcionarem**, o arquivo `supabase/acessos.sql` precisa ser rodado **uma vez** no Supabase (SQL Editor → New query → colar → Run). Enquanto não for rodado, ⚙️ → Acessos mostra esse passo a passo.
- A estrutura do banco está no arquivo `supabase/banco.sql`. O endereço do projeto e a chave pública estão em `supabase-config.js`.
- O **backup em arquivo foi retirado**, porque os dados já ficam guardados no banco.

## 💵 Marcar quinzena ou mês como pago

- Na aba **Pagamentos**, escolha o período (1ª quinzena, 2ª quinzena ou mês) e toque em **✔ Marcar como paga**.
- Informe a **data do pagamento**, a **forma** (PIX, dinheiro…) e, se quiser, uma observação.
- Se a quinzena ainda não acabou, dá para escolher entre pagar o **período inteiro** ou só **até hoje**.
- Depois de marcado:
  - aparece o quadro verde **✅ paga em dd/mm**, com o total;
  - a tabela ganha a coluna **Pago**, com o valor de cada funcionário;
  - a ficha do funcionário mostra **✅ Paga em dd/mm**;
  - o PDF sai com **PAGO em dd/mm**.
- Cada cidade fica registrada separadamente. Em **Todas as cidades** dá para ver o que falta pagar em cada uma.
- Se o mês estiver aberto e uma quinzena dele já foi paga, aparece um aviso.
- O botão **Desfazer** desmarca o pagamento.

## ✔ Validar orçamento

- Cada orçamento tem o botão **✔ Validar**. Ao validar, escolha quem paga:
  - **🏗️ Própria:** a construtora paga. O valor do orçamento **entra em Gastos** como despesa, na data e categoria escolhidas (padrão: Material), ligada à obra e à cidade do orçamento.
    - Em Gastos, o lançamento aparece com o **número e o cliente**, por exemplo "Orçamento Nº 1 · Jeferson Sousa (própria)".
  - **👤 Cliente:** o cliente paga. O orçamento fica **Aprovado** e não entra nos gastos.
- Se um orçamento validado como própria for editado, o gasto acompanha o novo valor.
- **Desfazer validação** (no mesmo botão) ou excluir o orçamento tira o gasto de Gastos.

## ❓ Tutorial

- [x] Botão **❓ Tutorial** no canto da tela, em todas as abas (e no editor de orçamento). Igual ao sistema de programação, ele abre duas opções:
  - **▶️ Vídeo tutorial:** todas as funções do app em cerca de 7 minutos, com narração, legendas e 15 capítulos. O capítulo da aba aberta aparece como **"esta tela"**, com o atalho **"Ir direto para…"**.
  - **🧭 Passo a passo desta tela:** a lógica da aba e as ferramentas, praticando no próprio app (os itens abaixo).
- [x] O vídeo fica em `tutorial/tutorial-construtora.mp4` e é feito pela pasta `video-tutorial/` (Remotion, voz neural Francisca, telas do app com dados de demonstração). Para refazer, siga o `video-tutorial/README.md`.
- [x] Cada passo **ilumina** um ponto da tela e explica o que é e **de onde vem o número**.
- [x] Alguns passos pedem uma ação (ex.: tocar num filtro, abrir a ficha) e avançam sozinhos quando a pessoa faz.
- [x] Para o **visualizador**, o tutorial de cada aba abre sozinho na primeira visita.
- [x] Em **⚙️ Configurações**, o tutorial "Como o app funciona" mostra a lógica do app inteiro: faturamento − gastos = saldo, mão de obra, vales e cidades.
- [x] O botão abre um **menu**: "Como esta aba funciona" (a lógica) e **"Aprender a usar"** (as ferramentas da aba).
- [x] Cada ferramenta abre o painel de verdade e mostra **campo por campo** o que preencher, até o Salvar. O tutorial só avança quando salvou mesmo.
- [x] 36 ferramentas, por aba:
  - **Obras:** cadastrar cliente, cadastrar obra, mudar status, lançar recebimento pela obra, editar/excluir obra, buscar e filtrar.
  - **Faturamento:** lançar recebimento, corrigir/excluir recebimento, ver outro ano.
  - **Vale:** cadastrar posto, emitir vale, gerar vale e lista em PDF.
  - **Orçamentos:** cadastrar itens do catálogo, criar orçamento, validar, enviar PDF (e "preencher este orçamento" dentro do editor).
  - **Funcionários:** cadastrar funcionário, lançar falta, desligar funcionário, ver a ficha.
  - **Pagamentos:** calcular um pagamento, marcar como paga, gerar relatório PDF.
  - **Gastos:** lançar despesa, corrigir/excluir despesa, ver outro período e PDF.
  - **Empreitada:** cadastrar empreitada, receber empreitada.
  - **Todas as cidades:** trocar a cidade, adicionar/renomear cidade, PDF do resumo.
  - **Configurações:** criar acesso, editar/excluir acesso, dados da empresa, compartilhar e instalar.
- [x] O visualizador vê só as ferramentas de consulta (filtros, fichas e PDFs).

## 📏 Regras de negócio

> [!important] Vale combustível = adiantamento de salário
> O vale é **descontado automaticamente** no pagamento do funcionário.
> Em **Gastos** ele **não soma de novo**, porque já está dentro da mão de obra. Ali aparece só como "já adiantado".

- **Dias trabalhados:** domingos nunca contam. O sábado conta ou não conforme ⚙️ → *Trabalha sábado*.
- **Faltas:**
  - Podem ser de um dia ou de um período, inteiras ou meia (meia falta = 0,5 dia).
  - **Atestado e folga** podem ser marcados para **não descontar**.
- **Salário:** conta a partir da **data de admissão** e só **até hoje**. Dias que ainda não chegaram não entram.
  - Na ficha do funcionário e em Pagamentos aparece também o valor **previsto até o fim** da quinzena ou do mês.
  - Exemplo: admitido em 06/10, com diária de R$ 120. Em 07/10, a quinzena mostra **R$ 240,00** (2 dias), com previsto até 15/10 de R$ 1.080,00.
- **PDFs:**
  - **No celular:** abre o compartilhamento do sistema para mandar pelo WhatsApp.
  - **No computador:** o arquivo é baixado direto na pasta Downloads.
- **Painéis de cadastro:** só fecham no **✕** ou em **Cancelar**. Clicar fora não fecha, para não perder o que foi digitado.
- **Dados:** ficam no **Supabase**. Qualquer aparelho com login vê as mesmas informações.

## 📲 Instalar como aplicativo (sem a barra do navegador)

- **Android (Chrome):** use o botão **Instalar** do app, ou ⋮ → *Instalar app*.
- **iPhone (Safari):** Compartilhar ⬆️ → *Adicionar à Tela de Início*.
- **Computador (Chrome ou Edge):** clique no ícone de instalar na barra de endereço.
- Depois de instalado, abra sempre **pelo ícone** da tela inicial.

## 🔄 Versão e atualização

- A versão aparece no topo do app e em ⚙️.
- Quando sai uma versão nova, aparece a faixa **"Nova versão disponível"** com o botão **Atualizar agora**. Atualizar **não apaga os dados**.
- **Para publicar uma versão nova:** mude o número, sempre igual, em três lugares e envie para o GitHub:
  - `APP_VERSION` no `app.js`;
  - `version.json`;
  - os `?v=` do `index.html`.

## 🎨 Identidade visual

- Azul-marinho com detalhes em azul e prata, nas cores da logo.
- A logo aparece no topo, na tela de abertura, como marca-d'água no fundo, no ícone do celular e no cabeçalho dos PDFs.
- [x] Responsivo para celular: nada estoura a tela; no celular as tabelas viram cartões e os botões Salvar/Cancelar dos painéis ficam sempre à vista.

## 🕓 Histórico de versões

| Versão | O que mudou |
|---|---|
| 1.0.0 | Primeira versão: agenda, faturamento, vale combustível, orçamentos, pagamentos, gastos e empreitada |
| 1.1.0 | Versão na tela, botão Atualizar, modo offline e link de acesso |
| 1.1.1 | Vale combustível sem o campo de placa |
| 1.1.2 | PDFs baixados direto no computador |
| 1.3.0 | Aba Funcionários exclusiva; vale tratado como adiantamento de salário |
| 1.3.1 | Correção do botão Atualizar |
| 1.4.0 | Logo da JR Construções, tema azul, ícone e tela de abertura |
| 1.5.0 | Aba **Obras** no lugar do calendário |
| 1.5.1 | Logo completa no topo |
| 1.6.0 | Responsivo para qualquer tela e instalação como aplicativo |
| 1.7.0 | Informações por cidade (seletor 📍 no topo) e aba **Todas as cidades** |
| 1.8.0 | Dados no **Supabase**, login por e-mail e senha (administrador e leitor), sem backup em arquivo |
| 1.9.0 | Botão **Validar orçamento** (Própria entra nos gastos, ou Cliente) e painéis que não fecham ao clicar fora |
| 1.9.1 | Salário contado **da admissão até hoje**, com a previsão até o fim do período à parte |
| 1.10.0 | **Marcar quinzena ou mês como pago**, com data, forma e valor de cada funcionário |
| 1.10.1 | Gasto de orçamento próprio mostra o **cliente** (na lista de Gastos e no PDF) |
| 1.11.0 | **Acessos** de Administrador e Visualizador criados, editados e excluídos no app. PDFs largos com a folha deitada e **sem valores cortados** |
| 1.12.0 | **Tema claro e escuro** (botão 🌙/☀️ no topo) e **vale comum**, empréstimo em dinheiro sem posto, também descontado no pagamento |
| 1.12.1 | Aba **Combustível** renomeada para **Vale**; após marcar como paga, o **Total a pagar** conta só depois da data do pagamento |
| 1.13.0 | **Responsivo para celular:** topo mais baixo com o nome da cidade inteiro, abas menores, números 2 por linha, tabelas de Pagamentos e Todas as cidades viram cartões, botões Salvar/Cancelar sempre visíveis nos painéis; nome da cidade aparece no tema claro |
| 1.14.0 | **Tutorial** passo a passo em todas as abas (botão **❓ Tutorial**), no mesmo modelo do sistema de programação, explicando a lógica de cada número |
| 1.15.0 | **Tutorial das ferramentas**: o botão ❓ Tutorial abre um menu com a lógica da aba e a lista de ferramentas; cada ferramenta ensina a usar, campo por campo |
| 1.16.0 | **Card com a logo** que abre o app: aparece ao enviar o link pelo WhatsApp, em Configurações → Acesso pelo celular (com botão **Compartilhar link**) e no topo desta nota |
| 1.16.1 | Link para compartilhar passa a ser `…/construcao-jr/?abrir=app`, para o WhatsApp mostrar o card com a logo (o link puro tinha uma prévia antiga, sem imagem) |
| 1.17.0 | **Vídeo tutorial**: o botão ❓ Tutorial abre "Vídeo tutorial" (o app inteiro em ~7 min, com capítulos) e "Passo a passo desta tela", no mesmo padrão do sistema de programação |
| 1.17.1 | **Testado no iPad** (mini, 10ª geração, Pro 11 e Pro 13, em pé, deitado e em tela dividida): botões Salvar/Cancelar sempre à vista nos painéis compridos, vídeo tutorial com largura toda no iPad em pé, botão Tutorial sem cobrir o total do orçamento, instrução de instalar com o Compartilhar no alto da tela |

## 📌 Pendências e ideias

- [ ] **Rodar `supabase/acessos.sql` no Supabase** (uma vez) para liberar a tela de Acessos.
- [ ] **Link mais curto:** mostrar só "CONSTRUTORA JR" em vez de `teccelia2001-ux.github.io/construcao-jr`. Há três caminhos:
  - [ ] **Domínio próprio**, por exemplo `construtorajr.com.br`. Custa cerca de R$ 40 por ano no registro.br. Exige configurar o DNS e o GitHub Pages.
  - [ ] **Link curto grátis**, por exemplo `tinyurl.com/construtorajr`. Ele só redireciona para o link longo.
  - [ ] **Usar só o app instalado.** Assim não aparece endereço nenhum. Dá para mudar o nome do ícone para "CONSTRUTORA JR".
  - Agora que os dados estão no Supabase, mudar de endereço **não perde dados**. Basta entrar de novo com o login.

## 🧩 Estrutura técnica

- App web estático (HTML, CSS e JavaScript), publicado no **GitHub Pages**.
- Arquivos principais:
  - `index.html`: a página do app.
  - `app.js`: toda a lógica.
  - `tutorial.js`: o botão ❓ Tutorial: o menu, o player do vídeo e o passo a passo de cada aba.
  - `tutorial/`: o vídeo tutorial, a capa e os capítulos.
  - `video-tutorial/`: o projeto que gera o vídeo (roteiro, capturas, voz, cenas).
  - `styles.css`: o visual.
  - `manifest.json`: configuração do app instalado.
  - `sw.js`: modo offline.
  - `version.json`: número da versão publicada.
  - `img/`: logo, ícones e `card.jpg` (o card do link).
  - `vendor/`: bibliotecas de gráficos, PDF e Supabase.
  - `supabase-config.js`: endereço do projeto e chave pública do Supabase.
  - `supabase/banco.sql`: estrutura do banco e regras de acesso.
  - `supabase/acessos.sql`: funções para criar, editar e excluir acessos pelo app.
- Os dados ficam no **Supabase**.
