# Spec — Hero Section (Super Mario Galaxy: O Filme)

> **Fonte de verdade:** `desktop-print-hero-section.png` (único print recebido, versão desktop).
> Nenhum elemento, texto, ícone ou ornamento foi adicionado além do que está
> literalmente visível nesse print. Onde o print é ambíguo ou ilegível, isso
> está marcado explicitamente na seção 7 — **não foi preenchido por suposição**.
>
> Paleta, tipografia, easing e escala seguem `DESIGN.md` / `styles.css` (`:root`),
> conforme regra do sistema ("não usar paleta inferida por screenshot quando
> existe token oficial").

---

## 1. Objetivo

Especificar, sem ambiguidade, a estrutura, o conteúdo e o comportamento da
Hero Section da landing page de "Super Mario Galaxy: O Filme", a partir do
único print desktop fornecido, para que a implementação em HTML/CSS reproduza
exatamente o que está desenhado — nem mais, nem menos elementos — respeitando
os tokens definidos em `DESIGN.md`.

---

## 2. Inventário visual (tudo que aparece no print, um por um)

Lista fechada. Se um elemento não está aqui, ele **não pode** existir no HTML.

1. **Camada de fundo estelar** — pontos brancos pequenos espalhados sobre fundo
   preto. Coincide com o comportamento do elemento global `#starfield` já
   definido em `styles.css` (fixed, inset:0, z-index:-1). Tratado como camada
   herdada da página, não como ornamento novo da Hero.
2. **1 elemento parcialmente cortado no topo do print** — contorno arredondado
   roxo/translúcido, visível apenas em ~8px na borda superior da imagem.
   Compatível com o componente `.floating-nav` já existente em `styles.css`.
   **Fora dos limites da Hero** — documentado por transparência, não faz parte
   do inventário funcional da seção (ver item 7).
3. **1 badge/eyebrow** — pílula pequena, borda fina dourada, texto dourado
   uppercase: **"NOS CINEMAS AGORA"**. Posição: centralizada horizontalmente,
   acima do título.
4. **1 título principal (H1), duas linhas**:
    - Linha 1: **"Super Mario"** — cor clara (Starlight Primary).
    - Linha 2: **"Galaxy: O Filme"** — cor dourada (Power Star).
      Centralizado horizontalmente.
5. **1 subtítulo/tagline**, uma linha, texto pequeno, uppercase, cor mais
   apagada (Starlight Muted), abaixo do título. Texto de baixa legibilidade no
   print — ver item 7 ("Suposições a confirmar").
6. **1 botão/CTA** — pílula roxa (Cosmic Purple), texto branco/claro
   **"Assistir Trailer"**, com 1 ícone circular à direita do texto (formato
   circular pequeno, conteúdo interno não identificável com precisão — ver
   item 7). Único CTA visível no print.
7. **1 vídeo/imagem do Mario** — flutuando, lado esquerdo do hero, região
   superior-esquerda, traje de astronauta, pose de "flutuando/voando".
8. **1 vídeo/imagem do Yoshi** — flutuando, lado direito do hero, região
   superior-direita, traje de astronauta.
9. **1 vídeo/imagem do planeta** — grande, centralizado horizontalmente,
   ocupa a metade inferior do hero, cortado pela borda inferior do print
   (não é possível ver onde termina).
10. **2 lumas/estrelas decorativas "grandes"** (estilo idêntico entre si):
    - 1 estrela dourada no canto inferior-esquerdo do hero.
    - 1 estrela dourada no canto inferior-direito do hero.
11. **1 badge adicional próximo à base do print**, parcialmente cortado pela
    borda inferior da imagem: texto pequeno dourado uppercase (leitura
    aproximada, baixa resolução — ver item 7) acompanhado de **2 ícones de
    estrela pequenos** (um preenchido dourado, um contornado/claro), lado a
    lado. Estilo visualmente distinto das 2 lumas do item 10 (menores, coladas
    ao texto, dentro de um agrupamento único). **Não contabilizado junto das
    2 lumas do item 10** — ver ambiguidade no item 7 quanto à contagem total
    de "lumas" pedida na tarefa (3 unidades) vs. o que é fisicamente visível
    (2 lumas grandes + 2 estrelas pequenas dentro deste badge).

**Contagem total de elementos de estrela visíveis no print:** 2 lumas grandes
(item 10) + 2 estrelas pequenas dentro de um badge (item 11) = 4 ícones de
estrela ao todo, distribuídos em 2 grupos visualmente diferentes. Isso é
reportado exatamente como aparece; não foi arredondado nem forçado a bater
com nenhuma contagem esperada.

---

## 3. Estrutura HTML (árvore + classes)

Árvore textual (não é código de produção — apenas estrutura/nomenclatura das
classes, refletindo 1:1 o inventário da seção 2):

```
section.hero-section#hero
├── div.hero-bg                          (camada de fundo/composição)
│   ├── video.hero-bg__planet            → item 9
│   ├── video.hero-media--mario          → item 7
│   ├── video.hero-media--yoshi          → item 8
│   ├── img.hero-luma.hero-luma--left    → item 10 (estrela esquerda)
│   └── img.hero-luma.hero-luma--right   → item 10 (estrela direita)
│
├── div.hero-copy                         (coluna de conteúdo, centralizada)
│   ├── p.eyebrow.hero-copy__eyebrow      → item 3 ("NOS CINEMAS AGORA")
│   ├── h1.hero-copy__title
│   │   ├── span.hero-copy__title-line--primary   → "Super Mario"
│   │   └── span.hero-copy__title-line--accent    → "Galaxy: O Filme"
│   ├── p.hero-copy__tagline               → item 5 (subtítulo, texto a confirmar)
│   └── a.button.button--primary.hero-copy__cta   → item 6 ("Assistir Trailer" + ícone)
│       └── span.hero-copy__cta-icon
│
└── div.hero-badge-secondary               → item 11 (badge com 2 estrelas pequenas,
    ├── span.hero-badge-secondary__text        cortado na base do print — estrutura
    ├── img.hero-badge-secondary__star--filled  provisória, ver item 7)
    └── img.hero-badge-secondary__star--outline
```

Observações sobre a árvore:

- Não existe wrapper `.page-shell` amarrando a largura da Hero no print, pois
  o conteúdo visível está centralizado no eixo, não alinhado à esquerda como
  em `.section-copy` (definido em `styles.css` para largura máx. 42rem
  alinhada à esquerda). Isso é uma divergência real entre o print e o CSS
  atual — reportada no item 7, não resolvida por suposição.
- O elemento do item 2 (contorno cortado no topo) **não entra** nesta árvore
  por estar fora dos limites da Hero.

---

## 4. Camadas visuais (do fundo para a frente)

1. **Fundo profundo** — `--bg-deep` (preto), herdado do `body`.
2. **Starfield** — camada de estrelas pequenas, herdada do componente global
   `#starfield` (já existente, fixed/z-index:-1). Não recriar dentro da Hero.
3. **Planeta** — vídeo grande, centralizado, avançando por trás/abaixo do
   texto, cortado na base do viewport no print.
4. **Mario / Yoshi** — vídeos flutuantes, sobrepostos ao fundo/planeta, nas
   laterais superiores.
5. **Lumas (2 estrelas grandes)** — sobre o fundo, nos cantos inferiores do
   hero, acima do planeta.
6. **Coluna de texto (`.hero-copy`)** — eyebrow, título, tagline, CTA —
   camada mais à frente, centralizada.
7. **Badge secundário com 2 estrelas pequenas** — camada frontal, próxima à
   base, parcialmente cortada no print.

Não há glow externo, gradiente extra ou partícula adicional visível além do
que está listado — respeitando o anti-padrão do `DESIGN.md`: _"Não aplicar
glow externo agressivo em botões e cards"_ / _"Não criar gradientes fora do
conjunto cósmico + Power Star"_.

---

## 5. Tokens (referenciando `:root` de `styles.css` / `DESIGN.md`)

Confirmações aplicadas na implementação atual:

- Cor da linha 1 do título: `--text-primary`.
- Cor da linha 2 do título e do eyebrow: `--accent-star`.
- Cor do CTA: `--cosmic-purple` com texto claro em `--text-primary`.
- Posicionamento dos assets: planeta centralizado na parte inferior do hero, Mario/Yoshi nas laterais superiores e lumas nos cantos inferiores.

| Uso                                                         | Token                                                                           |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Fundo da seção                                              | `--bg-deep`                                                                     |
| Texto do título (linha 1)                                   | `--text-primary`                                                                |
| Texto do título (linha 2) / eyebrow / lumas                 | `--accent-star`                                                                 |
| Texto da tagline                                            | `--text-muted`                                                                  |
| Fundo do CTA                                                | `--cosmic-purple`                                                               |
| Fonte (título, eyebrow, tagline, CTA)                       | `--font-body` / `--font-heading` ("Outfit")                                     |
| Peso do título                                              | `--text-weight-black` (900)                                                     |
| Peso da tagline/eyebrow                                     | `--text-weight-bold` (700) para eyebrow; corpo entre 400–500                    |
| Tamanho do H1                                               | `clamp(var(--text-scale-xl), 4vw, var(--text-scale-3xl))` (já definido em `h1`) |
| Letter-spacing eyebrow/tagline (uppercase)                  | `--ls-label` / `--letter-spacing-wide`                                          |
| Raio do CTA e do badge eyebrow                              | `--radius-pill`                                                                 |
| Fundo do badge eyebrow (se com tinta)                       | `--accent-star-dim`                                                             |
| Easing de entrada/hover                                     | `--ease-out-expo`, `--ease-spring`                                              |
| Duração de transições                                       | `--duration-fast` / `--duration-base`                                           |
| Espaçamento vertical entre eyebrow → título → tagline → CTA | escala `--space-xs` a `--space-lg` (a validar contra o grid real do Figma)      |
| Largura máx. de contenção (se aplicável à coluna de texto)  | 1200–1400px, conforme "Layout Principles" do `DESIGN.md`                        |

Nenhuma cor fora da paleta cósmica foi usada — todas as cores identificadas
no print (preto, dourado, roxo, branco/creme) mapeiam diretamente para tokens
já existentes. Não foi necessário inferir paleta por print, conforme regra do
`DESIGN.md`.

---

## 6. Assets mapeados (obrigatórios — usar exatamente estes paths)

| Elemento                       | Arquivo(s)                                                                                                               | Tag                                        | Flags                                                                                                                                                   |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mario (item 7)                 | `assets/images/mario-clip-alpha.webm` (`video/webm`, alpha) + `assets/images/mario-clip-min.mp4` (`video/mp4`, fallback) | `<video>` com 2 `<source>` (webm primeiro) | `autoplay loop muted playsinline`, sem `controls`                                                                                                       |
| Yoshi (item 8)                 | `assets/images/yoshi-video-alpha.webm` + `assets/images/yoshi-video-min.mp4`                                             | `<video>` com 2 `<source>` (webm primeiro) | `autoplay loop muted playsinline`, sem `controls`; espelhado horizontalmente via CSS (`transform: scaleX(-1)`)                                          |
| Planeta (item 9)               | `assets/images/planet-3d-alpha.webm` + `assets/images/planet-3d-min.mp4`                                                 | `<video>` com 2 `<source>` (webm primeiro) | `autoplay loop muted playsinline`, sem `controls`                                                                                                       |
| Lumas/estrelas (itens 10 e 11) | `assets/images/estrela-min.webp` (única imagem, reutilizada)                                                             | `<img>`                                    | reutilizada em todas as posições de estrela do hero (2 lumas grandes + 2 estrelas pequenas do badge, se confirmado que usam o mesmo asset — ver item 7) |

Não usar nenhum outro arquivo além dos listados acima. Os `.webm` vêm sempre
antes dos `.mp4` no `<source>` por conterem canal alpha; o `.mp4` é fallback
para navegadores sem suporte a webm com transparência.

---

## 7. Suposições a confirmar

1. **Texto da tagline (item 5)** — no print, a linha abaixo do título está em
   baixa resolução. Leitura aproximada: **"[texto a confirmar]"**. Não deve
   ser implementada com um texto definitivo até confirmação com o time de
   design/Figma.
2. **Conteúdo do ícone dentro do CTA "Assistir Trailer" (item 6)** — formato
   circular pequeno à direita do texto; não é possível identificar com
   certeza se é um ícone de play, seta ou outro glifo pela resolução do
   print. Marcar como "[ícone a confirmar]".
3. **Texto do badge secundário (item 11)** — leitura aproximada, baixa
   confiança pela resolução/corte na borda da imagem: **"[texto a
   confirmar]"**. O elemento está cortado pela borda inferior do print, então
   também não é possível confirmar se há mais conteúdo abaixo dele (ex.: uma
   terceira linha, um valor numérico, etc.).
4. **Contagem de "lumas"** — a tarefa pede 3 unidades do asset
   `estrela-min.webp`, mas o print mostra apenas 2 estrelas grandes no
   padrão "luma solta" (item 10) e um agrupamento à parte com 2 estrelas
   pequenas dentro de um badge (item 11), que visualmente parece um
   componente diferente (rating/selo), não uma luma decorativa solta. **Não
   foi assumido qual desses 4 ícones de estrela corresponde à "3ª luma"
   pedida** — isso precisa ser confirmado com quem forneceu a tarefa antes de
   decidir se as estrelas do badge usam o mesmo asset `estrela-min.webp` ou
   um ícone diferente.
5. **Elemento cortado no topo do print (item 2)** — parece ser o componente
   `.floating-nav` já existente no CSS, mas por estar cortado em ~8px de
   altura, não é possível confirmar 100% se é exatamente esse componente ou
   outro elemento. Tratado como fora do escopo da Hero.
6. **Alinhamento da coluna de texto** — o print mostra o bloco de
   eyebrow/título/tagline/CTA **centralizado horizontalmente**, mas o CSS
   atual (`.section-copy`, `max-width: 42rem`) sugere um padrão de alinhamento
   à esquerda usado em outras seções. Precisa confirmação se a Hero usa uma
   variação centralizada específica ou se o print reflete um breakpoint/estado
   particular.
7. **Possível overlay/gradiente escuro sobre o topo do planeta** — para
   reforçar contraste do texto sobre o planeta, pode haver um leve gradiente
   entre o fundo e o planeta. A resolução do print não permite confirmar isso
   com segurança; **não foi adicionado** ao inventário (item 1) como elemento
   certo — fica como possibilidade a validar no Figma original.
8. **Posições exatas (px/%) de cada elemento** — as posições descritas no
   item 9 (Critérios de aceitação) são estimativas extraídas do print em
   883×399px. Precisam ser validadas contra o arquivo Figma original em
   resolução real antes da implementação final.

---

## 8. Responsividade

O print fornecido é **exclusivamente desktop**. Nenhum print mobile foi
anexado, então:

- Não é possível especificar breakpoints, reflow ou reposicionamento de
  Mario/Yoshi/planeta/lumas para mobile a partir de evidência visual.
- O único ponto de partida documentado é a regra já existente em
  `styles.css`: `@media (max-width: 767px)` força `.hero-section` para
  `min-height: auto` e ajusta paddings — isso é herdado, não inventado.
- **Ação necessária:** solicitar print mobile da Hero antes de especificar
  comportamento responsivo dos elementos específicos desta seção (vídeos,
  lumas, badge secundário). Até lá, a única garantia é "sem overflow
  horizontal em < 768px", conforme "Layout Principles" do `DESIGN.md`.

---

## 9. Comportamentos (estático + pronto para parallax)

**Estático (confirmado pelo print):**

- Mario, Yoshi e planeta são vídeos em loop contínuo (`autoplay loop muted
playsinline`), sem interação do usuário requerida.
- Lumas são `<img>` estáticas.
- CTA "Assistir Trailer" é o único elemento interativo/clicável visível no
  print (o `href`/destino não está especificado no print — não inventar
  destino).

**Pronto para parallax (estrutural, não implementado neste spec):**

- Cada camada da seção 4 (planeta, Mario, Yoshi, lumas, texto) deve ser um
  elemento isolado com sua própria transform, para permitir que uma futura
  camada de scroll/mouse-parallax anime `transform: translate3d()` e/ou
  `opacity` independentemente por camada, seguindo a regra de performance do
  `DESIGN.md`: animar apenas `transform` e `opacity`, nunca propriedades de
  layout.
- Easings recomendados para qualquer entrada/parallax: `--ease-out-expo`
  (entradas) e `--ease-spring` (microinterações), ambos já tokenizados.
- Nenhum comportamento de parallax é visível no print estático — esta seção
  é uma recomendação estrutural para implementação futura, não uma
  interpretação do que já existe no design.

---

## 10. Checklist de implementação

- [ ] **Confirmar os paths dos `<source>` de cada `<video>` antes de testar**
      (`mario-clip-alpha.webm` / `mario-clip-min.mp4`,
      `yoshi-video-alpha.webm` / `yoshi-video-min.mp4`,
      `planet-3d-alpha.webm` / `planet-3d-min.mp4`) e confirmar que os
      arquivos existem em `public/images/assets/images/...` conforme
      estrutura pedida.
- [ ] Confirmar texto exato da tagline (item 5 / suposição 1).
- [ ] Confirmar ícone do CTA (item 6 / suposição 2).
- [ ] Confirmar texto e escopo completo do badge secundário cortado na base
      (item 11 / suposição 3).
- [ ] Confirmar com o time se as 2 estrelas do badge secundário usam o mesmo
      asset `estrela-min.webp` das 2 lumas grandes, e resolver a contagem de
      "3 lumas" pedida na tarefa (suposição 4).
- [ ] Confirmar se o elemento cortado no topo é de fato `.floating-nav`
      (suposição 5) e garantir que ele não seja duplicado dentro da Hero.
- [ ] Confirmar alinhamento centralizado vs. `.section-copy` (42rem,
      alinhado à esquerda) — decidir se a Hero usa uma classe própria
      (`.hero-copy`) com `text-align: center` e `margin-inline: auto`
      (suposição 6).
- [ ] Confirmar existência (ou não) de overlay/gradiente sobre o planeta
      (suposição 7).
- [ ] Extrair posições exatas em px/% do arquivo Figma original (suposição 8)
      antes de fixar valores de `top/left` ou grid.
- [ ] Solicitar print mobile da Hero antes de implementar breakpoints
      específicos da seção.
- [ ] Verificar que nenhum elemento fora do inventário da seção 2 foi
      adicionado durante a implementação (checagem final 1:1 contra o print).
- [ ] Garantir `muted playsinline` em todos os vídeos para autoplay
      cross-browser (mobile Safari/iOS em especial).
- [ ] Validar que todos os textos/uppercase usam `--font-body` ("Outfit"),
      nunca "Inter" ou outra fonte (anti-padrão do `DESIGN.md`).

---

## 11. Critérios de aceitação visuais

1. A Hero renderiza, sem adições, exatamente os 11 elementos listados na
   seção 2 (descontando o item 2, que está fora do escopo da Hero).
2. Eyebrow exibe **"NOS CINEMAS AGORA"**, dourado, uppercase, dentro de uma
   pílula, centralizado acima do título.
3. Título em 2 linhas: "Super Mario" em `--text-primary`, "Galaxy: O Filme"
   em `--accent-star`, peso `--text-weight-black`, centralizado.
4. CTA único, pílula em `--cosmic-purple`, texto "Assistir Trailer" + ícone
   circular à direita — nenhum segundo CTA é adicionado.
5. Mario aparece flutuando na região superior-esquerda; Yoshi na região
   superior-direita, espelhado horizontalmente via CSS.
6. Planeta centralizado, ocupando a metade inferior da Hero, cortado na base
   do viewport (comportamento de "sangria", não un card fechado).
7. Exatamente 2 lumas grandes (`estrela-min.webp`) nos cantos
   inferior-esquerdo e inferior-direito da Hero — nenhuma luma adicional é
   criada além do que está documentado/confirmado na seção 7.
8. O badge secundário próximo à base mantém a mesma proporção de corte
   (parcialmente visível) descrita no print — não deve ser "completado" com
   conteúdo inventado.
9. Nenhuma cor fora do token set do `DESIGN.md` é usada; nenhum glow externo
   agressivo, gradiente extra ou partícula não listada é introduzido.
10. Em telas ≥ 1200px, a composição preserva as proporções relativas
    observadas no print (posição de Mario/Yoshi/planeta/lumas entre si).
11. Nenhum item marcado como "Suposição a confirmar" (seção 7) é
    implementado como definitivo sem validação prévia — implementações
    temporárias devem usar placeholders visíveis (ex.: comentário `<!-- TODO: confirmar texto -->`) até resolução.
