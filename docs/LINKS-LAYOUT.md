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
