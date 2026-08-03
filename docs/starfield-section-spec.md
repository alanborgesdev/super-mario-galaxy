# Spec: Seção Starfield (`#starfield`)

> Documento de especificação. Não contém código — apenas contrato de
> comportamento, tokens e critérios de aceitação, para implementação
> posterior seguindo o Design System "Super Mario Galaxy (Real Tokens)".

---

## 1. Objetivo

Criar um fundo animado de campo estelar (`starfield`) que reforce a
atmosfera cósmica descrita no `DESIGN.md`, sem competir com o conteúdo
nem prejudicar a legibilidade ou a performance.

Características obrigatórias:

- **Full-screen**: cobre toda a viewport, atrás de todo o conteúdo textual
  e dos componentes (nav, hero, cards).
- **Não interativo**: não deve capturar cliques, toques, foco de teclado
  ou scroll. É puramente decorativo.
- **Acessível como decoração pura**: deve ser removido da árvore de
  acessibilidade via `aria-hidden="true"`, e não deve carregar nenhum
  texto alternativo, `role` semântico ou conteúdo informativo — a
  informação da página nunca pode depender do starfield.
- **Respeito à hierarquia visual**: deve ficar visualmente "atrás" de
  `.page-shell`, `.floating-nav`, `.hero-section` e `.content-section`,
  funcionando como camada de atmosfera sobre `--bg-deep` / `--bg-mid`.
- **Baixo custo de performance**: não pode degradar o scroll suave
  (`scroll-behavior: smooth` já definido em `html`) nem competir por
  frame budget com as microinterações descritas na seção 6 do
  `DESIGN.md` (hover, reveal em cascata etc.).

---

## 2. HTML — posição do canvas

O `<canvas id="starfield">` deve ser inserido em `index.html` como o
**primeiro elemento filho de `<body>`**, antes de `.floating-nav` e antes
do container `.page-shell` que envolve `.hero-section` / `.content-section`.

Justificativa de posicionamento:

- Ficando antes de todo o resto no DOM, mas com posicionamento `fixed`
  (ver seção 3), ele naturalmente se comporta como uma camada de fundo
  única para toda a página, sem precisar ser duplicado por seção.
- Não deve ser filho de `.page-shell` (que tem `max-width: 1200px` e
  padding lateral) para não herdar contenção de largura — o starfield
  precisa ocupar 100% da viewport, não a largura de conteúdo.
- Não deve envolver ou ser envolvido por `.floating-nav`, `.hero-section`
  ou `.content-section` — é um elemento irmão, isolado no topo do body.

Atributos obrigatórios no elemento:

- `id="starfield"`
- `aria-hidden="true"`
- Nenhum atributo `tabindex`, `role` ou `alt`/`title` — o elemento não
  deve ser alcançável nem anunciável.

---

## 3. CSS — `#starfield`

Regras de posicionamento e camadas (descrição do contrato, sem código):

- **Posição**: `position: fixed`, ancorado com `inset: 0` (topo, direita,
  base e esquerda em `0`), garantindo cobertura total da viewport
  independentemente do scroll.
- **Dimensão**: `width: 100%` e `height: 100%` (ou equivalente via
  `inset: 0`), sem `max-width`, para diferenciar-se explicitamente da
  contenção de `.page-shell`.
- **Camada (z-index)**: deve ficar no nível mais baixo da pilha de
  empilhamento visível, abaixo de `.hero-section`, `.content-section` e
  `.floating-nav` (que usa `--z-floating-nav: 1000`). Recomenda-se um
  `z-index` negativo (ex.: um valor abaixo de `0`) para garantir que o
  starfield nunca precise de `z-index` positivo nem entre em conflito
  com a pilha de navegação/overlays existente.
- **Fundo**: o canvas em si deve ter fundo transparente (o preenchimento
  sólido continua sendo responsabilidade de `--bg-deep` em `body`); o
  starfield desenha apenas os elementos estelares por cima desse fundo.
- **Pointer events**: `pointer-events: none`, para que cliques, hovers e
  toques atravessem o canvas e alcancem os elementos reais de UI acima
  dele (links do `.floating-nav__link`, CTAs, etc.).
- **Sem scroll próprio**: por ser `fixed` com `inset: 0`, o starfield não
  deve gerar overflow nem barra de rolagem própria; ele permanece
  estático em relação à viewport enquanto o conteúdo de `.page-shell`
  rola normalmente.
- **Responsividade**: nenhuma media query de layout é necessária para o
  canvas em si (ele sempre cobre 100% da viewport); a densidade de
  elementos desenhados dentro dele, sim, pode variar por breakpoint
  (ver seção 5), inclusive alinhando-se ao breakpoint mobile já usado em
  `styles.css` (`max-width: 767px`).

---

## 4. JS — contrato de `initStarfield()`

Função de inicialização única, chamada uma vez após o DOM estar pronto.
Contrato de responsabilidades (sem implementação):

### 4.1 Setup inicial
- Localizar `#starfield` no DOM; se o elemento não existir, a função
  deve encerrar de forma segura, sem lançar erro que quebre o restante
  da página.
- Obter o contexto de desenho do canvas.
- Calcular as dimensões lógicas do canvas a partir da viewport atual.

### 4.2 `devicePixelRatio`
- Ler `window.devicePixelRatio` (com fallback para `1` quando
  indisponível).
- O canvas deve ser dimensionado internamente em pixels físicos
  (dimensão lógica × devicePixelRatio), mantendo o tamanho **exibido**
  em CSS igual à dimensão lógica (100% da viewport), para nitidez em
  telas de alta densidade sem custo extra de desenho desnecessário.
- Reamostrar/reescalar o contexto de desenho proporcionalmente ao
  `devicePixelRatio` sempre que ele for recalculado.

### 4.3 Resize
- Registrar um listener de `resize` (idealmente com debounce/throttle
  para não recalcular a cada pixel de arraste de janela).
- Em cada resize relevante: recalcular dimensões lógicas, reaplicar
  `devicePixelRatio`, e regenerar (ou reposicionar) o conjunto de
  estrelas/elementos para a nova área, evitando faixas vazias ou
  aglomerações nas bordas.
- Deve também reagir a mudanças de orientação em mobile, dado o colapso
  para coluna única definido em `styles.css` abaixo de `767px`.

### 4.4 Loop de animação
- Utilizar `requestAnimationFrame` como mecanismo de loop, nunca
  `setInterval`/`setTimeout` para o desenho quadro a quadro.
- O loop deve pausar (ou reduzir drasticamente o trabalho) quando a aba
  não está visível, respeitando `document.visibilityState`/evento
  `visibilitychange`, para não consumir CPU/GPU em segundo plano.
- Movimento e transições internas do starfield devem seguir o espírito
  da seção 6 do `DESIGN.md`: animar apenas propriedades equivalentes a
  `transform`/`opacity` (translação e brilho dos pontos), nunca
  propriedades que forcem reflow de layout da página.
- As curvas de aceleração de qualquer transição de entrada/saída de
  elementos do starfield (ex.: fade-in inicial da camada) devem usar os
  tokens de easing já definidos — `--ease-out-expo` para entradas
  suaves e `--ease-spring` apenas se houver algum elemento com
  comportamento elástico intencional (ex.: meteoro "assentando").

### 4.5 Cleanup
- Expor (implicitamente ou via valor de retorno) uma forma de
  interromper o starfield: cancelar o `requestAnimationFrame` pendente,
  remover os listeners de `resize` e `visibilitychange`, e liberar
  referências ao contexto/canvas.
- Cleanup deve ser idempotente: chamá-lo mais de uma vez não deve
  lançar erro.
- Necessário principalmente para ambientes de desenvolvimento com hot
  reload e para eventuais futuras navegações client-side, evitando
  múltiplos loops rodando simultaneamente.

---

## 5. Parâmetros visuais (alinhados ao `DESIGN.md`)

Todos os parâmetros abaixo usam exclusivamente cores/tokens já definidos
em `:root` (nenhuma cor nova é introduzida).

### 5.1 Densidade
- Alinhada ao score de **Density: 5/10** do `DESIGN.md` — campo estelar
  perceptível, mas nunca poluído visualmente a ponto de competir com o
  texto sobre `--text-primary` / `--text-muted`.
- Densidade deve reduzir em telas menores (abaixo de `767px`, mesmo
  breakpoint mobile do `styles.css`), tanto por legibilidade em telas
  pequenas quanto por custo de performance em dispositivos
  potencialmente menos capazes.

### 5.2 Cor das estrelas
- Estrela "padrão": `--text-primary` (`#f5f0e8`) em opacidade reduzida,
  simulando brilho sutil sobre `--bg-deep`/`--bg-mid`.
- Estrelas de destaque ocasionais (ex.: "power stars" cintilantes):
  `--accent-star` (`#ffd23f`), usadas com parcimônia, coerente com o
  papel de acento principal descrito na seção 2 do `DESIGN.md`.

### 5.3 Nebulosas
- Manchas de nebulosa (glow difuso, grande escala, baixa opacidade)
  devem usar apenas os tons já classificados como "cósmicos" no
  `DESIGN.md`: `--cosmic-purple` (`#6a3cbc`), `--cosmic-rose`
  (`#c8508c`) e `--cosmic-cyan` (`#5ce0d8`).
- Nebulosas funcionam como camada de atmosfera de fundo, mais próxima
  de `--bg-mid`/`--bg-surface` em intensidade do que de um elemento de
  primeiro plano — devem permanecer discretas, sem glow externo
  agressivo (item proibido explicitamente na seção 7 — Anti-Patterns —
  do `DESIGN.md`).

### 5.4 Meteoros
- Elementos ocasionais e de baixa frequência (não constantes), com
  traço/cauda também restrito à paleta oficial — preferencialmente
  `--accent-star` ou `--cosmic-cyan` para o traço luminoso.
- Movimento deve seguir `--ease-out-expo` na aceleração de entrada, indo
  ao encontro do padrão de easing "primary" já estabelecido no
  `DESIGN.md`.

### 5.5 Restrições herdadas do `DESIGN.md` (seção 7 — Anti-Patterns)
- Nenhuma cor fora do conjunto `--bg-deep`, `--bg-mid`, `--bg-surface`,
  `--text-primary`, `--text-muted`, `--accent-star`,
  `--accent-star-dim`, `--cosmic-cyan`, `--cosmic-purple`,
  `--cosmic-rose`.
- Nenhum gradiente fora do conjunto cósmico + Power Star.
- Nenhum glow externo agressivo (nem em estrelas, nem em nebulosas, nem
  em meteoros).
- Nenhum cinza fora da paleta oficial (nada de cinzas neutros
  genéricos para "suavizar" o fundo).

---

## 6. Checklist e critérios de aceitação

### Estrutura e acessibilidade
- [ ] `<canvas id="starfield">` é o primeiro filho de `<body>` em
      `index.html`, antes de `.floating-nav` e de `.page-shell`.
- [ ] O elemento possui `aria-hidden="true"`.
- [ ] O elemento não possui `role`, `tabindex`, `alt` ou `title`.
- [ ] Nenhuma informação do site depende do conteúdo do canvas.

### CSS
- [ ] `#starfield` usa `position: fixed` com `inset: 0`.
- [ ] `#starfield` tem `pointer-events: none`.
- [ ] `#starfield` fica visualmente atrás de `.floating-nav`
      (`--z-floating-nav: 1000`) e de todo o conteúdo de
      `.hero-section`/`.content-section`.
- [ ] Nenhuma cor usada no CSS do starfield está fora do bloco `:root`
      já existente em `styles.css`.
- [ ] Em `< 768px`, o starfield continua cobrindo 100% da viewport sem
      gerar overflow horizontal (mesma exigência de "sem overflow
      horizontal" já registrada na seção 5 do `DESIGN.md`).

### JS / `initStarfield()`
- [ ] Função tolera ausência do elemento `#starfield` sem lançar erro.
- [ ] Redimensionamento (`resize`) recalcula dimensões lógicas e
      `devicePixelRatio` corretamente, sem distorcer os elementos
      desenhados.
- [ ] Loop usa `requestAnimationFrame` e pausa (ou reduz trabalho)
      quando a aba está oculta.
- [ ] Existe caminho de cleanup que cancela o frame pendente e remove
      todos os listeners registrados, sem erro em chamadas repetidas.
- [ ] Nenhuma animação anima propriedades de layout (ex.: `width`,
      `top`, `left` diretamente) — apenas equivalentes a
      `transform`/`opacity`.

### Visual / performance
- [ ] Densidade de estrelas condiz com o score 5/10 de Density do
      `DESIGN.md` (perceptível, não poluída).
- [ ] Nebulosas e meteoros usam exclusivamente
      `--cosmic-purple`/`--cosmic-rose`/`--cosmic-cyan`/`--accent-star`.
- [ ] Nenhum glow externo agressivo é aplicado a nenhum elemento do
      starfield.
- [ ] A presença do starfield não introduz jank perceptível no scroll
      suave (`scroll-behavior: smooth`) nem nas microinterações de
      hover/focus já existentes (ex.: `.floating-nav__link`).
- [ ] O starfield permanece legível-transparente o suficiente para que
      `--text-primary` e `--text-muted` mantenham contraste adequado em
      `.hero-section` e `.content-section`.
