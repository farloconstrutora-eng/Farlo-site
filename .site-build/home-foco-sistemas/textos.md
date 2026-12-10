# Textos da home nova: sites e sistemas (3D como adicional)

Autora: Nami. Issue FARLO-125, parte da FARLO-121. Branch `home/foco-sites-sistemas`.

Como ler:
- Cada texto traz a chave i18n do `js/content.js` (em `code`). Chave existente que muda de texto: **TROCA**. Chave que não existe ainda: **NOVA**. Texto que continua igual: **IGUAL** (só listado para a Frieren saber que não mexe).
- **PROVISÓRIO** = depende de confirmação ou é exemplo. Nenhum dado aqui é de cliente real.
- Preço, pacote, desconto e número de WhatsApp não mudam. O "R$ 499" só aparece onde já aparece hoje.
- Ordem de leitura segue a ordem nova da página: Topo, Entradas, Sistemas e automações, Sites, Adicionais, faixa, nichos, SEO, FAQ.

---

## 1. Topo (hero)

### Selo da marca (cabeçalho, todas as páginas)

Atenção: `brand.tag` é global (aparece no cabeçalho de todas as páginas). Trocar a chave troca em todas.

| Chave | PT | EN |
|---|---|---|
| `brand.tag` TROCA | Sites e sistemas | Websites and systems |

### Texto do topo

| Chave | PT | EN |
|---|---|---|
| `hero.label` IGUAL | Para negócios que atendem pelo WhatsApp | For businesses that serve clients on WhatsApp |
| `hero.title` IGUAL (recomendo manter) | Site, sistema e automação para quem atende pelo WhatsApp. | Website, system and automation for businesses that run on WhatsApp. |
| `hero.sub` TROCA | A FARLO faz o site que traz o cliente, o sistema que organiza pedidos, estoque e agenda e as automações que respondem e lembram a equipe. Juntos ou separados. | FARLO builds the website that brings clients in, the system that organizes orders, stock and schedule, and the automations that reply and remind your team. Together or apart. |
| `cta.quote` IGUAL (botão do topo) | Faça seu orçamento | Get your quote |

Por que manter a manchete: já nomeia os três produtos e o público, e cabe em duas linhas no celular. A troca é só no subtítulo, que passa a dizer o que o sistema organiza (pedidos, estoque, agenda) em vez de falar genérico de "empresa".

Alternativa de manchete, se o Pedro quiser mais direta (PROVISÓRIO, só com OK):
- PT: "O site que traz o cliente e o sistema que organiza a empresa."
- EN: "The website that brings clients in and the system that runs the business."

Nota sobre o botão: o botão do topo usa `cta.quote`, que já diz "Faça seu orçamento" / "Get your quote". Não muda. A chave `hero.cta` ("Falar no WhatsApp") não aparece no topo atual.

### Composição do topo (celular com o site + painel + WhatsApp virando pedido)

Tudo é exemplo, com nome fictício. Marcar PROVISÓRIO até o Chrollo aprovar o cenário. Cenário: uma loja de roupas fictícia.

Chaves NOVAS (sugestão de prefixo `heroui.`):

| Chave | Onde fica | PT | EN |
|---|---|---|---|
| `heroui.phone.brand` | Nome do site no celular | Studio Aurora | Studio Aurora |
| `heroui.phone.title` | Título do site no celular | Moda feminina em Goiânia | Women's fashion in Goiânia |
| `heroui.phone.btn` | Botão do site no celular | Pedir pelo WhatsApp | Order on WhatsApp |
| `heroui.wa.msg` | Balão de WhatsApp | Oi! Quero 2 blusas M, a de linho. Entrega amanhã? | Hi! I'd like 2 linen blouses in M. Delivery tomorrow? |
| `heroui.wa.name` | Nome no balão | Marina | Marina |
| `heroui.panel.title` | Título do painel | Pedidos de hoje | Today's orders |
| `heroui.panel.new` | Selo do pedido novo | Novo | New |
| `heroui.panel.order` | Linha do pedido que chega | #0128 · Marina · 2 blusas M | #0128 · Marina · 2 blouses M |
| `heroui.panel.stock` | Linha do estoque que baixa | Blusa de linho M: 14 em estoque | Linen blouse M: 14 in stock |
| `heroui.caption` | Legenda sob a composição (visível ou para leitor de tela) | Exemplo ilustrativo: o pedido chega pelo WhatsApp e já aparece no painel. | Illustrative example: the order arrives on WhatsApp and shows up in the dashboard. |

Para a Toga animar: o estoque pode ir de "16" a "14" quando o pedido entra. Se a Frieren preferir número separado, usar `heroui.panel.stock` = "Blusa de linho M" e o número fora do texto traduzível.

Regras: "Studio Aurora" e "Marina" são inventados e devem ficar claros como exemplo (a legenda faz isso). "Goiânia" é só cenário; se o Pedro não quiser cidade, trocar o título por "Moda feminina" / "Women's fashion".

---

## 2. Entradas (Sites / Sistemas / Automações)

Ordem sugerida dos cartões: Sites, Sistemas, Automações (hoje no HTML está Sites, Automações, Sistemas). Cartão Sites sem 3D.

| Chave | PT | EN |
|---|---|---|
| `portas.label` IGUAL | Por onde você quer começar? | Where do you want to start? |
| `portas.title` IGUAL | O que mais pesa na sua empresa hoje? | What weighs on your business the most right now? |
| `portas.1.line` IGUAL | Sites | Websites |
| `portas.1.title` IGUAL | Quero mais clientes | I want more clients |
| `portas.1.text` TROCA | Um site rápido, feito para o celular, para quem pesquisa encontrar você e pedir orçamento pelo WhatsApp. | A fast, mobile-first website so people who search can find you and ask for a quote on WhatsApp. |
| `portas.1.link` IGUAL | Ver sites | See websites |
| `portas.3.line` IGUAL | Sistemas | Systems |
| `portas.3.title` IGUAL | Quero controlar a minha empresa | I want to control my business |
| `portas.3.text` TROCA | Estoque e caixa, pedidos e agenda num lugar só, feitos para a sua rotina. | Stock and cash register, orders and schedule in one place, built around your routine. |
| `portas.3.link` IGUAL | Ver sistemas | See systems |
| `portas.2.line` IGUAL | Automações | Automations |
| `portas.2.title` IGUAL | Quero parar de perder contato | I want to stop losing contacts |
| `portas.2.text` IGUAL | Resposta automática no WhatsApp, avisos à equipe e lembretes de retorno para ninguém ficar sem resposta. | Automatic WhatsApp replies, team alerts and follow-up reminders so nobody is left waiting. |
| `portas.2.link` IGUAL | Ver automações | See automations |

Obs.: a chave `portas.3.text` perde "um painel" porque o painel já aparece no topo e na seção de Sistemas logo abaixo.

---

## 3. Sistemas e automações (sobe para logo depois das entradas)

Objetivo: abrir a página com força. A seção atual diz "Sua empresa organizada num só lugar", que é correto mas morno. Proposta: título com o problema que o cliente reconhece.

| Chave | PT | EN |
|---|---|---|
| `homesys.label` IGUAL | Sistemas e automações | Systems and automations |
| `homesys.title` TROCA | Chega de controlar a empresa no papel e na planilha | Stop running your business on paper and spreadsheets |
| `homesys.text` TROCA | Pedidos, estoque, agenda e clientes num sistema feito para a rotina da sua empresa, no celular ou no computador. As tarefas que se repetem todo dia ficam por conta das automações. | Orders, stock, schedule and clients in a system built around your routine, on phone or desktop. The tasks you repeat every day are handled by automations. |
| `homesys.1.title` IGUAL | Estoque e caixa | Stock and cash register |
| `homesys.1.text` IGUAL | Entradas, saídas, aviso quando um item está acabando e o caixa do dia. | Items in and out, an alert when something runs low and the day's cash. |
| `homesys.2.title` TROCA | Pedidos e agenda | Orders and scheduling |
| `homesys.2.text` TROCA | Do pedido à entrega, com o andamento de cada um. Horários marcados e confirmação para o cliente. | From order to delivery, with the status of each one. Booked time slots and confirmation for the client. |
| `homesys.3.title` IGUAL | Painel da empresa | Business dashboard |
| `homesys.3.text` IGUAL | Os números do negócio num lugar só, com login para cada pessoa da equipe. | Your business numbers in one place, with a login for each team member. |
| `homesys.4.title` IGUAL | Automações do dia a dia | Everyday automations |
| `homesys.4.text` TROCA | Resposta automática no WhatsApp, aviso à equipe a cada contato novo, lembrete de retorno e relatório pronto, sem montar à mão. | Automatic WhatsApp replies, a team alert for every new contact, follow-up reminders and ready-made reports, with no manual work. |
| `homesys.5.*` (CRM) IGUAL | (sem mudança: "Em construção", sem data) | (no change) |
| `homesys.6.*` (Atendente de IA) IGUAL | (sem mudança: "Em construção", sem data) | (no change) |
| `homesys.note` IGUAL | Cada sistema é pensado para um negócio. Escopo e valor combinados antes de começar. | Each system is designed for one business. Scope and price are agreed before we start. |
| `homesys.link` IGUAL | Ver sistemas e automações | See systems and automations |

Alternativas de título (PROVISÓRIO, para o Chrollo escolher):
- "Pedidos, estoque e agenda num sistema só seu" / "Orders, stock and schedule in a system of your own"
- "Sua empresa organizada num só lugar" (o atual, se preferirem não mexer)

Os cartões CRM e Atendente de IA continuam marcados "Em construção", sem prometer data: vem do que já está no site e do índice de decisões.

---

## 4. Sites (seção nova): o que vem em todo site + chamada para o Portfólio

Chaves NOVAS (prefixo `homesites.`). Os itens usam só o que o site básico já diz hoje (`offer.f1` a `offer.f6`, `services.*`, FAQ). Nada de prazo ou preço novo.

| Chave | PT | EN |
|---|---|---|
| `homesites.label` | Sites | Websites |
| `homesites.title` | Um site que leva o cliente direto ao seu WhatsApp | A website that sends clients straight to your WhatsApp |
| `homesites.text` | Quem pesquisa encontra o que você faz, vê seus trabalhos e pede orçamento em um toque. Feito para abrir leve no celular, mesmo com sinal fraco. | People who search find what you do, see your work and ask for a quote in one tap. Built to open light on a phone, even with a weak signal. |
| `homesites.list.title` | O que vem em todo site | What comes with every website |
| `homesites.1` | Página única com rolagem | Single scrolling page |
| `homesites.2` | Apresentação e sobre a empresa | Intro and about the company |
| `homesites.3` | Seus serviços ou produtos | Your services or products |
| `homesites.4` | Galeria com seus trabalhos e link para o Instagram | Gallery with your work and a link to Instagram |
| `homesites.5` | Contato e botão de WhatsApp | Contact and WhatsApp button |
| `homesites.6` | Funciona no celular e no computador | Works on phone and desktop |
| `homesites.7` | Endereço registrado no nome da sua empresa | Web address registered in your company's name |
| `homesites.cta.text` | Veja como ficam sites e sistemas que a FARLO já fez. | See what the websites and systems FARLO has made look like. |
| `homesites.cta.link` | Ver exemplos no Portfólio | See examples in the Portfolio |

Link: `portfolio.html` (EN: `en/portfolio.html`). Os itens 1 a 6 são os mesmos de `offer.f1` a `offer.f6`; a Frieren pode reaproveitar essas chaves em vez de criar `homesites.1` a `6`.

O endereço no nome da empresa vem de `services.3` e do FAQ 4 (já confirmado no site).

---

## 5. Adicionais (uma linha curta, com link para a casa 3D)

Fica perto do bloco de preço ("Por onde começar") ou logo abaixo da seção Sites, a critério da Frieren.

| Chave | PT | EN |
|---|---|---|
| `homeaddon.text` NOVA | Adicionais: mais páginas, animações, visualização 3D. Valores a combinar. | Add-ons: more pages, animations, 3D visualization. Prices to be agreed. |
| `homeaddon.link` NOVA | Ver a casa em 3D no Portfólio | See the 3D house in the Portfolio |

Link: o card "Residência 3D interativa" do Portfólio (`portfolio.html`, âncora a definir pela Frieren; se não houver, `portfolio.html`). A página `residencia-3d/` continua no ar.

O cartão "Adicionais" de "Por onde começar" (`homepack.2.text`) hoje diz "Mais páginas, visualização 3D, animações e outros. Valores a combinar." Pode ficar assim, porque já trata o 3D como adicional. Para a mesma ordem da linha acima:

| Chave | PT | EN |
|---|---|---|
| `homepack.2.text` TROCA (opcional) | Mais páginas, animações, visualização 3D e outros. Valores a combinar. | More pages, animations, 3D visualization and more. Prices to be agreed. |

---

## 6. Faixa rolante (sem "3D")

Mesma quantidade de itens (8). O item 7 (3D) vira "Painel".

| Chave | PT | EN |
|---|---|---|
| `strip.1` IGUAL | Sites | Websites |
| `strip.2` IGUAL | Sistemas | Systems |
| `strip.3` IGUAL | Automações | Automations |
| `strip.4` IGUAL | Estoque e caixa | Stock and cash register |
| `strip.5` IGUAL | Agenda | Scheduling |
| `strip.6` IGUAL | Pedidos | Orders |
| `strip.7` TROCA | Painel | Dashboard |
| `strip.8` IGUAL | WhatsApp | WhatsApp |

---

## 7. Nichos (Imóveis e Produtos sem 3D)

| Chave | PT | EN |
|---|---|---|
| `niches.label` IGUAL | Para quem atende pelo WhatsApp | For businesses that serve clients on WhatsApp |
| `niches.title` IGUAL | Se o seu cliente chama no WhatsApp, a gente tem o que fazer. | If your clients reach you on WhatsApp, we have something for you. |
| `niches.1.title` IGUAL | Lojas e distribuidoras | Stores and distributors |
| `niches.1.text` IGUAL | Controle de estoque e caixa num só lugar e um site para o cliente ver o que você vende. | Stock and cash register in one place, and a website where clients see what you sell. |
| `niches.2.title` IGUAL | Imóveis e empreendimentos | Property and developments |
| `niches.2.text` TROCA | Um site com os imóveis e o botão de WhatsApp em cada um, e um lembrete para a equipe retornar a quem pediu informação. | A website with your properties and a WhatsApp button on each one, plus a reminder for your team to follow up with anyone who asked. |
| `niches.3.title` IGUAL | Saúde, beleza e serviços | Health, beauty and services |
| `niches.3.text` IGUAL | Agenda com confirmação, lembrete para o cliente e resposta automática quando a equipe está ocupada. | A schedule with confirmations, reminders for clients and an automatic reply when your team is busy. |
| `niches.4.title` IGUAL | Produtos e indústria | Products and industry |
| `niches.4.text` TROCA | Um site com o catálogo para o cliente ver e pedir orçamento. Pedidos e estoque ficam organizados no sistema. | A website with your catalog so clients can browse and ask for a quote. Orders and stock stay organized in the system. |

---

## 8. SEO da home

Resultado da conferência: o title e a description atuais já não destacam 3D. Recomendo **manter**, sem mudança, e só conferir o tamanho.

| Chave / tag | PT | Caracteres |
|---|---|---|
| `meta.home.title`, `og:title` IGUAL | FARLO \| Sites, sistemas e automações para o seu negócio | 55 (limite 60) |
| `meta.home.desc`, `og:description` IGUAL | A FARLO faz sites, sistemas e automações para negócios que atendem pelo WhatsApp. Juntos ou separados. Site a partir de R$ 499. | 127 (limite 155) |

| Chave / tag | EN | Caracteres |
|---|---|---|
| `meta.home.title`, `og:title` IGUAL | FARLO \| Websites, systems and automations for your business | 59 (limite 60) |
| `meta.home.desc`, `og:description` IGUAL | FARLO builds websites, systems and automations for businesses that serve clients on WhatsApp. Together or apart. Websites from R$ 499. | 134 (limite 155) |

Se quiserem pôr "sites e sistemas" mais perto do começo (PROVISÓRIO, o Chrollo decide no SEO):
- PT title: `FARLO | Sites e sistemas para o seu negócio` (43)
- EN title: `FARLO | Websites and systems for your business` (46)

Fora do escopo da home, mas com 3D em destaque e que o Chrollo pode querer alinhar (não mexi, só aponto):
- `meta.packages.desc` e `packages.h1`/`packages.sub` ("Sites, 3D e sistemas", "Some o 3D e um sistema...").
- `meta.work.title`/`meta.work.desc` ("Portfólio: sites, 3D e sistemas...").
- `og:image`/`alt` com a casa 3D, se houver.

---

## 9. FAQ

### Sai da home

`faq.7` ("O 3D deixa o site pesado?") e `faq.8` ("Preciso ter o modelo 3D pronto?"). Em PT e EN. Renumerar o resto (`faq.9` e `faq.10` passam a 7 e 8, ou deixar as chaves como estão e só não renderizar).

### Entra na página de Pacotes, na parte do adicional (`offer.extras`)

Hoje a página de Pacotes não tem FAQ. Sugestão: um bloco curto "Dúvidas sobre o 3D" logo abaixo de `offer.extras.note`, com estas duas perguntas. Chaves NOVAS (prefixo `offer.faq3d.`):

| Chave | PT | EN |
|---|---|---|
| `offer.faq3d.title` | Dúvidas sobre a visualização 3D | Questions about 3D visualization |
| `offer.faq3d.1.q` | A visualização 3D deixa o site pesado? | Does 3D visualization make the site heavy? |
| `offer.faq3d.1.a` | Não. O modelo só carrega quando o visitante pede e é otimizado para abrir rápido, inclusive no celular. | No. The model only loads when the visitor asks for it and is optimized to open fast, including on phones. |
| `offer.faq3d.2.q` | Preciso ter o modelo 3D pronto? | Do I need a 3D model ready? |
| `offer.faq3d.2.a` | Não. A FARLO modela para você. Combinamos na conversa o que modelar, e o custo e o prazo dependem do modelo. | No. FARLO models it for you. We agree on what to model in our conversation, and cost and timeline depend on the model. |

As respostas são as mesmas já publicadas, só reescritas para o contexto de adicional (a pergunta 1 troca "O 3D" por "A visualização 3D"). O texto "Valores a combinar" já está em `offer.extras.note`, então não repeti preço.

---

## O que falta e o que conferi

- PROVISÓRIO para o Chrollo/Pedro aprovar: o cenário e os nomes do topo (Studio Aurora, Marina, blusa de linho, Goiânia); o subtítulo novo do topo; o título novo de Sistemas e automações; os itens da seção Sites.
- FALTA DADO: nenhum dado real de cliente foi usado ou é necessário. Exemplos do Portfólio já existem na página, só linkei.
- Conferi contra o site atual (`js/content.js`, `index.html`, `pacotes.html`): todo texto marcado IGUAL é cópia literal; "Em construção" do CRM e do Atendente de IA mantido; preço só onde já existe; nenhuma menção nova a prazo, desconto ou cliente.
- Passei o humanizer: sem "não é X, é Y", sem fecho genérico, sem travessão, sem palavras de IA.
- Contagem de caracteres do SEO feita por script (ver tabela).
