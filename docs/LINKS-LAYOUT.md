# Layout dos links

**Status:** alteração concluída para publicação na `main`.

Na página principal (`app.vue`), a foto é seguida pelo título "Sua musa dos sonhos proibidos" e pela frase "Escolha onde prefere me ter, amor". A primeira linha mantém PrivSex à esquerda e canal público à direita. A segunda linha coloca o bot VIP do Telegram à esquerda e o WhatsApp à direita, ambos como cards verticais com botão de ação abaixo.

O CSS de `assets/css/links-page.css` preserva duas colunas no mobile. Se somente um dos cards secundários estiver disponível, ele usa uma coluna centralizada. O clique do WhatsApp continua abrindo o fluxo existente; o do Telegram continua apontando para o bot VIP.

**Risco:** textos longos vindos da configuração ou traduções podem aumentar a altura de um card. Conferir o alinhamento visual nas larguras pequenas antes de publicar. A compilação ainda não foi executada porque as dependências não estão instaladas nesta cópia local.

## 30/12/2026 — Quatro destinos com interação por toque

Base do GitHub acbcb7aa. A página entregue pela main ainda não tinha os quatro links da prévia. Em app.vue, OfferLink.vue e link-motion.css, manter PrivSex e VIP com os diálogos e o rastreamento existentes, Telegram público com destino por idioma e WhatsApp na conversa /wanessa do Flow. O endereço /whatsapp não resolvia a conversa. A imagem, o recorte e os arquivos de checkout não foram alterados.

O módulo link-motion.mjs usa eventos de ponteiro, atualização por quadro e molas. Após arraste ou cancelamento, suprime o clique derivado sem bloquear rolagem e teclado. Luz e inclinação acompanham a posição. Com movimento reduzido, retirar também os elementos decorativos do grid, pois aumentavam a altura dos botões. Não há nova dependência.

Verificação local: 5 testes Node em tests/*.test.mjs, incluindo link-motion.test.mjs. O primeiro build encerrou ao gerar o servidor. Build com heap limitado a 640 MB, RAYON_NUM_THREADS=1 e GOMAXPROCS=2 passou. Na página compilada, com o script de elementos do mobile-agent-testers 1e504e6 e Chrome em português, os quatro links ficaram inteiros sem rolagem horizontal em 320×568, 360×740, 360×780, 375×629, 375×667, 393×659, 412×839 e 430×739. Conferir também textos traduzidos, zoom, vibração e Safari em aparelhos físicos. A porta local 4387 não está na lista de origens de analytics (403) e a consulta administrativa sem sessão retorna 401. A consulta externa de localização teve bloqueio de origem. Sem publicação.

## 2026-12-30 — Estabilidade do menu no desktop

Na prévia em duas colunas, o deslocamento vertical do brilho absoluto no WhatsApp ativava uma barra de rolagem. A largura do contêiner alternava entre 1229 e 1216 px. Em assets/css/link-motion.css, o fundo do menu ficou fixo à janela nas telas grandes. A foto e os destinos foram preservados.

Executar tests/whatsapp-hover.browser.js no console do Chrome com movimento habilitado. O teste reproduziu a oscilação antes e passou depois. Build local e 5 testes Node aprovados. Página compilada estável em 1366×768 e 1920×1080. Quatro botões visíveis em 320×568 e 360×780. Para testar o build local, definir BUILD_ID estável ao iniciar o servidor, pois o identificador temporário variável causa recargas. Sem deploy. Proposta de CTAs, redes e mimo em avaliação isolada.

## 2026-12-30 — Teclado e valor mínimo de Enviar mimo

Em app.vue, assets/css/links-page.css e utils/mimo-viewport.mjs, o modal usa a altura e o deslocamento do VisualViewport, com fallback para a janela, evento de geometria do teclado e limpeza dos listeners. O limite anterior em dvh deixava o botão atrás do teclado e o CSS ocultava o avatar. Foto e nome agora ficam fora da área rolável, com cabeçalho compacto. A tentativa de alterar o chat foi retirada após a confirmação de escopo. Nenhuma mudança de teclado no chat.

O teste tests/mimo-viewport.browser.js reproduziu campo encoberto com 367 px disponíveis e depois avatar invisível. Executar no Chrome com o modal aberto e verificar também teclado numérico e de texto. O teste Node tests/mimo-viewport.test.mjs cobre eventos, fallback, rolagem e desmontagem. Houve falha de build por variável duplicada, corrigida. Emulação não substitui teste físico em iOS, Android e PWA.

O mínimo do plano mimo_gift passou de R$ 1 para R$ 30. A regra em utils/mimo-amount.mjs é usada no formulário e em server/api/checkout/pix.post.ts antes de consultar o gateway. O teto existente de R$ 5.000 também é verificado no servidor. Conferir limites com tests/mimo-amount.test.mjs. Sem cobrança real ou publicação.

Build local mimo-vv-10 aprovado. Oito testes Node e seis cenários de viewport no Chrome passaram. Com teclado simulado e 367 px disponíveis, avatar e ação visíveis nos dois campos. R$ 29,99 rejeitado no formulário e na API local (400). R$ 30 aprovado na regra unitária. Analytics local continua com 403 de origem.

## 2026-12-30 — Primeira dobra e recuperação de erros

O menu reservava espaço apenas para quatro links. Em 320×568, Enviar mimo terminava em 607 px. assets/css/link-motion.css reserva altura quando o botão existe e assets/css/links-page.css compartilha o acabamento lilás entre PC e celular. tests/gift-fold.browser.js aprovado em Chrome emulado em 320×568 (botão até 559), 360×740, 375×667, 393×659, 412×839, 430×739, 568×320, 667×375, 844×390 e 1366×768.

Em app.vue e utils/i18n.ts, foto com erro permite recarregar, falta de rede gera aviso e configuração remota tem prazo limitado. utils/mimo-amount.mjs rejeita valores ambíguos antes convertidos em valores diferentes, por exemplo 30.2,55. O envio do Pix do mimo tem limite de tempo e nenhuma repetição automática. Mantém dados e plano anterior em falha, mostra mensagem pública localizada e permite corrigir e reenviar. server/api/checkout/pix.post.ts omite detalhes técnicos de indisponibilidade do gateway no mimo.

Build local links-err-13 e 11 testes Node aprovados, incluindo tests/mimo-amount.test.mjs. Chrome com falhas simuladas confirmou recuperação da foto e aviso sem conexão. Em 375×667, teclado simulado aberto, formato inválido, mínimo e perda de rede mantiveram o recado e liberaram o botão. Sem teste de cobrança real, falha de servidor real ou dispositivo físico. Analytics local permanece com 403. Sem deploy.

## 2026-12-30 — Foto responsiva e links diretos

App.vue e assets/css/links-page.css permitem exibir a imagem antes da hidratação. Três versões WebP de 480, 840 e 1254 px em public preservam o original. tests/hero-image.browser.js passou. Emulação sem cache a 375×667, uma medição por perfil, foto de 61,2 para 8,0 s em 3G lento e de 17,4 para 2,5 s em 4G lento. Interatividade do mimo ainda demorou 24,1 s em 3G lento.

Removidos o bloqueio do clique, os diálogos de PrivSex e Telegram VIP e respectivos estilos. Preservados destinos, atribuição e evento de saída. Evento de abertura do modal descontinuado. tests/direct-links.browser.js falhou antes e passou no Chrome local após a mudança nos dois links. O teste cancela a saída no último listener para evitar abrir sites externos. Identificador de origem no link VIP confirmado. Build local direct-15 e 11 testes Node passaram. Analytics local com origem não autorizada, sem validação de entrega. Sem deploy.

## 2026-12-30 — Ícones sociais

A prévia dos ícones ficou fora do commit a40daa9. Em produção, o Chrome confirmou ícones de 36 px sem gradiente. A correção em app.vue e assets/css/link-motion.css restaura a prévia apenas na página de links, em celular e desktop. No Chrome, comparar tamanho e gradiente com a prévia nas duas larguras e conferir alinhamento e foco pelo teclado. O teste tests/social-links.browser.js falhou antes e passou em 375×667 e 1366×768 com botões de 46 px, fundos distintos e rótulos acessíveis. Build e 11 testes Node passaram. Publicação pendente de confirmação na Vercel.

## 2026-12-30 — Cabeçalho do Mimo e teclado

Ao cruzar 480 px de altura disponível, a foto e o nome mudavam de posição de uma vez. Em assets/css/links-page.css, o cabeçalho passa a acompanhar a altura visível da tela, sem animação de duração fixa. No Chrome móvel, abrir o Mimo, focar o valor e a mensagem e fechar o teclado. Variar a altura do contêiner entre 479 e 481 px nos dois sentidos e conferir a continuidade do movimento, a visibilidade dos campos e o acesso aos botões de fechar e enviar.

Build mimo-fluid18 e 15 testes Node aprovados. Chrome local, 375×667, teste de 91 quadros com teclado simulado em tests/mimo-motion.browser.js reduziu o deslocamento horizontal máximo por passo de 127 para 3,47 px e manteve a distância do botão. Os seis casos de tests/mimo-viewport.browser.js passaram no build final, inclusive 160 px. Prévia temporária dos erros Pix no Chrome sem transação. Sem teste físico ou publicação.

## 2026-12-30 — Áudio local na página de links

O áudio local toca em repetição, sem controles visíveis. Se o navegador bloquear a reprodução automática, a página tenta iniciar o áudio na primeira interação. Nenhuma mídia privada foi incluída no commit. Validação pendente. Sem deploy.

Build local links-mp3-19 e 16 testes passaram. app.vue e utils/link-audio.mjs usam áudio opcional ignorado pelo Git. Conector não acessou a aba original, reprodução nela não confirmada. Sem deploy.

### 2026-12-30 — Iluminação da capa
Integração local na home em app.vue e components/HeroRim.vue. Assinatura prateada, brilho externo e recorte SVG para a foto quadrada atual, com ajuste ao object-fit e redução de movimento. Outra pose exige recalibrar o traçado. utils/link-audio.mjs usa graves quando disponíveis e mantém o áudio opcional fora do Git.
Validação em tests/hero-rim.test.mjs e tests/link-audio.test.mjs. Base 16 testes, falhas iniciais por ausência de componente, assinatura e leitura de graves. Final 20/20 e build aprovado. Chrome 390x844, conferir a assinatura acima do cabelo e quatro links visíveis. Antes da assinatura, pulso variou após gesto. A API de tracking rejeitou a origem local na porta 4387 (403), sem mudança nas permissões. Sem teste físico ou deploy.

### 2026-12-30 — Publicação conjunta da capa e do Mimo
Base GitHub e produção 748ca0b. Recorte de publicação sem UTMs e sem mídia privada. A capa tem movimento ambiente sem o MP3. Build completo e 16 testes aprovados nesta seleção. A primeira tentativa de build foi interrompida pelo tratamento de stderr no PowerShell, repetida com sucesso. No Chrome 390×844, tests/mimo-motion.browser.js simulou 91 alturas com dx máximo 3,47 px, dy 4 px e variação da distância inferior 0 px. Conferir a versão no endpoint de versão e o modal em produção após o push. Sem teste em aparelho físico.

### 2026-12-30 — Trilha pública e Instagram
Deploy anterior 75bbd87, dpl_FZyfsozSKM5BWd1b7gJhPyW7sKvZ, confirmado na produção com capa e teclado. O glob opcional ignorava a falta do arquivo de áudio na Vercel. Após pedido explícito de publicação da música, app.vue importa obrigatoriamente assets/links-theme.mp3, cópia pública sem os metadados da origem e com o mesmo hash do fluxo de áudio. Original privado continua ignorado. Corrigido destino do Instagram da home.
tests/links-release.test.mjs falhou nos dois casos antes e passou depois. 18 testes e build aprovados. Chrome local com gesto, áudio 200/206, 11 níveis de graves, link novo e nenhum controle visível. Autoplay depende do navegador. Validar versão e reprodução após publicação.

### 2026-12-30 — Rolagem da home em celular
Base publicada 476c624, dpl_9uZYPbC7gph7UhPGo8nRh6E93Mkh. Confirmados Instagram, MP3 200/206 e 12 níveis de graves sem controles. A barra móvel alterava a altura dinâmica da foto e dos cartões. assets/css/links-page.css e assets/css/link-motion.css usam svh nesses cálculos sem mudar o teclado do Mimo nem o zoom manual. tests/links-scroll.test.mjs reproduziu duas falhas. Após ajuste, 20 testes e build aprovados. Simulação CSS no Chrome com alturas 710/775 px e escala 1 mudou de 343/408 px para 343/343 px. Sem teste físico. Conferir versão após publicação.
Produção verificada em 30/12/2026. GitHub d4d1ddfb6070f85bd3cec5c4685660322698287e e Vercel dpl_5pgGtMFXpFc7FYmKigSEhqnmB6zL. Chrome 390x844, scroll 0/150/168/0, foto e RGB 430 px, cartão 63 px e escala 1. Simulação das barras confirmou 343/343 px no site publicado. Registro local pós-deploy.

### 2026-12-30 — Contorno da capa em telas grandes
Base d4d1ddf. SVG absoluto herdava a posição central no PC e deslocava 322,3 px. components/HeroRim.vue fixa a origem e move a assinatura para o canto nas fotos muito largas. assets/css/link-motion.css ajusta o quadro nos tablets e celulares deitados. tests/hero-rim.test.mjs falhou antes das duas correções e passou depois. Build e 22 testes aprovados.
No Chrome, comparar a origem do viewBox transformada com o início do quadrado original, usando contain no PC e cover a 45% no celular. docs/links-viewport.csv registra 60 tamanhos emulados do build final, sem desvio acima de 0,01 px nem rolagem horizontal. Margens negativas na coluna de largura indicam espaço da barra de rolagem. Quatro links e Mimo na primeira dobra. Inspeção visual por amostragem, sem aparelho físico. Validar o domínio após o push.

### 2026-12-30 — Compressão e resposta musical da capa
Base efefc1a em origin/main, domínio consultado ainda em d4d1ddf. Alteração local sem deploy. assets/links-theme.mp3 foi recodificado de 128 para 80 kbps (592247 para 370155 bytes), 44100 Hz, estéreo e duração 36,941497 s preservados. Compressão com perdas. A medição filtrada de 4 a 10 kHz foi de -49,2 para -49,6 dB. Sem escuta comparativa. Original preservado fora do projeto.
utils/link-audio.mjs usa um único espectro para graves até 180 Hz e agudos entre 4 e 10 kHz. app.vue calcula picos relativos e components/HeroRim.vue sincroniza escala da foto e RGB, brilho nas estrelas e cabelo. Preferência de movimento reduzido desativa os efeitos. tests/link-audio.test.mjs e tests/links-release.test.mjs falharam antes, 23/23 após correção (22 na base). Build passou com um worker e heap de 455 MiB após duas falhas de memória. Chrome emulado 390 e desktop 1920, tocar a página após carregar e observar pelo menos 4 s. Respostas 200/206, diferença de escala zero, opacidade do cabelo de 0 a 1 no celular, movimento reduzido manteve escala 1 e reflexo 0. Sem dispositivo físico. Console local com 401/403 e CORS de geolocalização, sem impacto observado no áudio. Não houve alteração na autenticação ou no checkout.
Produção confirmada em 30/12/2026. GitHub 875c4570b0a3b86b54ad5ca451671ea76850dd97, Vercel links dpl_5GGYvRxkSSmEhCJF4SPwVnz88rXM. Ambos os domínios retornaram 875c4570b0a3. MP3 de 370155 bytes e respostas 200/206. Chrome desktop após interação confirmou escala da foto e do RGB idênticas e reflexo do cabelo variável. Registro local pós-deploy.

### 2026-12-30 — Visibilidade por idioma na página de links
Base 875c457. Em app.vue o rodapé inteiro dependia de pt-BR e o WhatsApp era universal. Agora o nome e Instagram/X aparecem em todos os idiomas, enquanto WhatsApp e Enviar mimo exigem pt-BR como idioma principal. Sem mudança nos canais do Telegram, checkout ou Pix. utils/i18n.ts completa os títulos das redes. tests/home-locales.test.mjs falhou em 4 casos antes e passou após ajuste. Build e 28 testes aprovados. Chrome local 390x844 com os 16 idiomas mais pt-PT, três cartões internacionais e quatro no Brasil, sem excesso horizontal. Espanhol conferido também em desktop. Simulação de idiomas pelo cabeçalho e navegador. Sem aparelho físico. Aguardar confirmação de produção.

### 2026-12-30 — Crédito no rodapé
Commit anterior 6833896 publicado no GitHub, Vercel informou Account is blocked. app.vue mantém o nome e inclui © e ano UTC em todos os idiomas. tests/home-locales.test.mjs reproduziu a ausência e passou após ajuste. Build e 29 testes aprovados. Chrome local 390x844 em português do Brasil e espanhol exibiu © 2026 Wanessa. Sem mudança no Mimo ou nas regras de idioma.

### 2026-12-30 — Ondas no celular
Base 1c1255e, publicação anterior bloqueada na Vercel. O CSS das ondas era exclusivo de desktop e o cálculo de deslocamento só considerava mouse. assets/css/link-motion.css compartilha as ondas e ajusta o espaçamento no celular. utils/link-motion.mjs usa os eventos existentes dos cartões, respeitando movimento reduzido. tests/links-scroll.test.mjs e tests/link-motion.test.mjs reproduziram as falhas antes das correções. Build e 31 testes aprovados. Chrome emulado 390x844 com arraste sintético sobre cartão, deslocamento de -7,95/-5,31 px e retorno a zero. Rolagem de 168 px sem alteração na altura da foto nem excesso horizontal. Sem teste físico. Verificar publicação automática após o push.

## 2026-12-30 — Foto piscando no Chrome Android

Base 726c3b4 confirmada nos dois domínios. Relato de piscadas em repouso só na foto. Sem recarga observada. Hipótese de composição gráfica, sem reprodução física. Em components/HeroRim.vue até 700 px a luz usa composição normal e a foto de picture dispensa o filtro de contraste e saturação. Pode haver leve diferença de brilho. Mantidos contorno, pulso, fundo e desktop. Sem alteração de checkout.

Base 31/31. tests/hero-rim.test.mjs falhou antes pelas regras ausentes. Após ajuste, 32/32 e build passaram. Chrome emulado 390x844 em repouso, 16 capturas antes e 16 depois (estas com reação ao áudio), sem foto preta nos dois conjuntos. Estilos confirmados em 360x800 e 1366x768. Pendente publicação automática e validação no aparelho afetado, observando a foto antes e após iniciar a música por vários ciclos.

## 2026-12-30 — Contraste do fundo no celular

Produção confirmada nos dois domínios em c41600fd85ce após falha anterior da integração automática. Em assets/css/link-motion.css o brilho azul inferior introduzido em 726c3b4 dificultava a leitura. Restaurado o gradiente superior de 1c1255e e retirada a onda inferior em larguras até 700 px ou toque com ponteiro grosseiro até 950x540. Janelas estreitas também usam o layout móvel. Foto, cartões e checkout preservados.

Base 32 testes. Novo teste de tests/links-scroll.test.mjs falhou antes, após ajuste 33/33 e build passaram. Chrome emulado confirmou gradiente superior sem onda inferior em 390x844 e 844x390, fundo original em 1366x768 e quatro links nos três tamanhos. Sem aparelho físico. Publicação pendente.

## 2026-12-30 — Destaque do primeiro botão

Em components/OfferLink.vue, trocado somente o SVG da primeira opção pelo símbolo OnlyFans de Simple Icons. Nome e destino continuam PrivSex. Em assets/css/link-motion.css, azul elétrico, borda ciano e subtítulo claro no celular e PC, após descartar a prévia azul-gelo. Sem mudança de dimensões ou da foto. Risco de confusão entre a marca do ícone e o destino.

Conferência no Chrome em 390x844 e 1366x768, com quatro opções visíveis. Build final, 33 testes e git diff --check aprovados. Conferidos SVG e cores do build no PC. Sessão administrativa local sem autenticação (401), página pública renderizada. Produção antes do envio em c41600f. Verificar integração Vercel após push.

## 2026-12-30 — Escala para monitores grandes

Base ccab80a confirmada nos dois domínios. A limitação fixa deixava o menu pequeno em monitores grandes. Após prévia, assets/css/link-motion.css amplia o conjunto acima de 1920 px e altura mínima de 900 px, limitado pela altura e por 2x. app.vue ajusta sizes para escolher a imagem existente de maior resolução. utils/link-motion.mjs converte o ponteiro para coordenadas locais preservando a paralaxe.

Base 33 testes. tests/link-motion.test.mjs reproduziu a falha de iluminação em 2x. Ajustada a ordem de limpeza do teste após falha no teardown. 34 testes, build e git diff --check passaram. Chrome emulado mediu foto/botão em px: 4K 1289/1300, 3440x1440 1031/1040, Full HD 645/650, 390x844 390/390. Quatro links na primeira dobra, sem excesso horizontal. Ponteiro sintético a 75% do último cartão com luz ativa em ambos os monitores grandes. Sem teste físico ou em outros motores. Navegadores sem currentCSSZoom podem deslocar a luz. Publicação automática a confirmar.

## 2026-12-30 — Rolagem móvel e topo da foto

Base 67e1e48 confirmada nos dois domínios. Após o cancelamento do ponteiro pelo navegador, touchmove ainda comandava a iluminação e o fundo. Em utils/link-motion.mjs, encerrar o gesto cancelado também em tablets e preservar a proteção contra clique acidental. Em telas até 700 px, pausar efeitos durante a rolagem da página até 160 ms de inatividade. Em app.vue pausar só as atualizações visuais do áudio. Em assets/css/link-motion.css limitar a camada de fundo ao viewport pequeno, retirar a posição fixa e manter apenas a área segura no topo.

Base 34 testes. Falhas reproduzidas antes do ajuste em tests/link-motion.test.mjs e tests/links-scroll.test.mjs. Após ajuste, build aprovado e 37 testes passaram também na retomada. Chrome, quadro local 393x851, rolar de 0 a 140 px e voltar em 55 quadros com música. Alterações de estilo na moldura de 97 antes para 1 e 3 em duas medições depois. Topo de 12 para 0 px, altura 430 px. Animações pausaram e retomaram, sem deslocamento relativo. A imagem permaneceu carregada. Isso não mede FPS nem exclui falhas de composição no Xiaomi. A captura por recorte falhou e o conector ficou indisponível após a troca de conta. Pendente conferir no aparelho físico com a barra do Chrome recolhendo e expandindo. Publicação automática a verificar.

Registro local pós-envio. GitHub main 33e02416da4ecbcf648eca01aff392b62dd7fd36. Vercel links informou Account is blocked, sem ID de publicação bem-sucedida. Ambos os domínios permanecem em 67e1e48763d6.

2027-01-01. Em OfferLink.vue e link-motion.css, o botão PrivSex usa o P azul do favicon em base branca para contraste. Conferir .o0 .mark no Chrome. Nome, destino e outros botões preservados. Prévia local na aba aberta, sem deploy.

2027-01-01. Removida a trilha da home em app.vue a pedido do usuário. Mantidos movimentos de interação e áudio de mensagens. tests/links-release.test.mjs verifica ausência da trilha e do player. Dois testes falharam antes da remoção. Sem deploy.
P ampliado para 82% da base. Prévia Chrome 390 × 844, SVG de 36 px em 44 px. 37 testes passaram.

2027-01-01. app.vue e link-motion.css colocam o rodapé social após a primeira tela e aumentam intervalos com espaço disponível no celular. home-locales.test.mjs falhou antes e passou depois. 38 testes passaram. Prévia Chrome de 320 × 568 a 430 × 932 e PC 1920 × 889 com Enviar mimo inteiro em pt-BR. Erro HTTP 401 preexistente, sem teste em aparelho físico ou deploy.
