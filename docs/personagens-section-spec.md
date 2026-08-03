# Spec: Seção "Personagens"

> **Source of truth:** `desktop-print-personagens.png` (Figma). Nenhum elemento fora deste print pode ser adicionado. Qualquer dúvida está listada na seção 6 (Suposições a confirmar).

---

## 1. Objetivo

Especificar a seção `#personagens`, que apresenta o elenco do jogo (6 personagens) em composição livre ("flutuando" no espaço), com cabeçalho de contexto (eyebrow + título + subtítulo). A seção também deve ter altura suficiente para servir de alvo do `extendedEndSelector` do parallax do Hero.

---

## 2. Inventário visual (item a item)

### 2.1 Cabeçalho (centralizado, topo da seção)

| # | Elemento | Copy exata | Observações visuais |
|---|----------|-----------|----------------------|
| 1 | Eyebrow / label | `CONHEÇA O ELENCO` | Caixa alta, fonte pequena, letter-spacing visível, cor amarela (accent star) |
| 2 | Título principal (heading) | `Personagens` | Fonte grande, peso bold/black, cor clara (starlight primary) |
| 3 | Subtítulo | `OS HERÓIS E VILÕES DESTA AVENTURA GALÁCTICA` | Caixa alta, fonte menor que o título, peso mais leve, cor esmaecida (muted) |

Não há nenhum outro texto de suporte (sem descrição adicional, sem CTA, sem badge de contagem).

### 2.2 Personagens (6 itens, composição livre)

Cada item é: **1 imagem (render 3D, fundo transparente) + 1 label de texto abaixo da imagem**. Não há bordas, não há container/card visível, não há ícone adicional por item.

| # | Label (copy exata) | Asset obrigatório | Pose/descrição visual | Posição aproximada no print | Escala relativa | Observação |
|---|---|---|---|---|---|---|
| 1 | `Mario` | `assets/images/mario-original.webp` | Braços e pernas abertos, pose de voo/queda livre | Quadrante superior-esquerdo, mais alto do grupo superior | Grande | — |
| 2 | `Peach` | `assets/images/peach.webp` | Flutuando, segurando guarda-sol rosa aberto | Quadrante superior-central, mais baixa que Mario e Luigi | Média (menor que Mario/Luigi) | — |
| 3 | `Luigi` | `assets/images/luigi.webp` | De ponta-cabeça, caindo/flutuando, braços abertos | Quadrante superior-direito, altura semelhante a Mario | Grande | — |
| 4 | `Yoshi` | `assets/images/yoshi-perso.webp` | Visual mostra Bowser sobre o Yoshi, em pose de ação/corrida | Quadrante inferior-esquerdo | Grande | Ver item 6.1 — visual do print mostra composição Yoshi+Bowser, mas asset obrigatório é `yoshi-perso.webp` e label é apenas "Yoshi" |
| 5 | `Bowser Jr.` | `assets/images/bowser-jr.webp` | Dentro do Koopa Clown Car, segurando pincel mágico | Quadrante inferior-central, o mais baixo do grupo inferior | Média | — |
| 6 | `Rosalina` | `assets/images/rosalina.webp` | Vestido azul/turquesa, pose elegante, segurando varinha mágica | Quadrante inferior-direito, mais alta que Bowser Jr. | Média-grande | — |

**Distribuição espacial geral observada (constelação, não-grid):**
- Fileira superior (mais alta): Mario (esq.) — Luigi (dir.), ambos no topo da área de personagens
- Meio da fileira superior, deslocada para baixo: Peach (centro)
- Fileira inferior: Yoshi (esq., mais alto que Bowser Jr.) — Bowser Jr. (centro-baixo, ponto mais baixo de toda a composição) — Rosalina (dir., mais alta que Bowser Jr., próxima da altura de Peach)
- Nenhuma sobreposição perceptível entre personagens neste crop
- Espaçamento generoso e irregular entre os itens (respiro assimétrico)

### 2.3 Fundo

| # | Elemento | Descrição |
|---|---|---|
| 7 | Background da seção | Gradiente escuro cósmico (preto → roxo profundo/azul-marinho escuro). Sem estrelas, sem textura, sem partículas visíveis neste crop. |

### 2.4 Sombra/glow sob personagens

| # | Elemento | Descrição |
|---|---|---|
| 8 | Sombra suave por personagem | Leve escurecimento/glow sutil abaixo de cada render, dando sensação de profundidade — não é glow externo agressivo (respeita anti-pattern do DESIGN.md) |

### 2.5 Elementos explicitamente ausentes (não criar)

- Sem botões, links ou CTA
- Sem ícones adicionais além dos renders dos personagens
- Sem badges, pills ou contadores
- Sem descrição por personagem (apenas o nome)
- Sem cards, bordas, containers, tabs ou carrossel
- Sem grid regular de linhas/colunas

---

## 3. Estrutura HTML (árvore + classes)

```
<section id="personagens" class="personagens">
  <div class="personagens__container">

    <header class="personagens__header">
      <p class="personagens__eyebrow">CONHEÇA O ELENCO</p>
      <h2 class="personagens__title">Personagens</h2>
      <p class="personagens__subtitle">OS HERÓIS E VILÕES DESTA AVENTURA GALÁCTICA</p>
    </header>

    <div class="personagens__constellation">

      <figure class="personagens__item personagens__item--mario">
        <img class="personagens__image" src="assets/images/mario-original.webp" alt="Mario" loading="lazy">
        <figcaption class="personagens__label">Mario</figcaption>
      </figure>

      <figure class="personagens__item personagens__item--peach">
        <img class="personagens__image" src="assets/images/peach.webp" alt="Peach" loading="lazy">
        <figcaption class="personagens__label">Peach</figcaption>
      </figure>

      <figure class="personagens__item personagens__item--luigi">
        <img class="personagens__image" src="assets/images/luigi.webp" alt="Luigi" loading="lazy">
        <figcaption class="personagens__label">Luigi</figcaption>
      </figure>

      <figure class="personagens__item personagens__item--yoshi">
        <img class="personagens__image" src="assets/images/yoshi-perso.webp" alt="Yoshi" loading="lazy">
        <figcaption class="personagens__label">Yoshi</figcaption>
      </figure>

      <figure class="personagens__item personagens__item--bowser-jr">
        <img class="personagens__image" src="assets/images/bowser-jr.webp" alt="Bowser Jr." loading="lazy">
        <figcaption class="personagens__label">Bowser Jr.</figcaption>
      </figure>

      <figure class="personagens__item personagens__item--rosalina">
        <img class="personagens__image" src="assets/images/rosalina.webp" alt="Rosalina" loading="lazy">
        <figcaption class="personagens__label">Rosalina</figcaption>
      </figure>

    </div>
  </div>
</section>
```

Notas de estrutura:
- `<figure>` + `<figcaption>` é semanticamente correto para "imagem + legenda" e espelha exatamente o par visual observado (render + nome).
- `.personagens__constellation` é o container de posicionamento livre (não-grid) — cada `.personagens__item--*` recebe posição/escala própria via CSS (ver seção 4 e 9).
- Nenhum elemento extra (wrapper de ícone, badge, CTA) foi incluído, conforme restrição.

---

## 4. Camadas visuais

| Camada (z-index conceitual) | Conteúdo | Tokens/observações |
|---|---|---|
| 1 — Fundo | Gradiente cósmico da seção | `--bg-deep` → `--bg-mid` (ou `--bg-mid` → `--bg-surface`, ver 6.2) |
| 2 — Cabeçalho | Eyebrow, título, subtítulo | Texto centralizado, eixo estável (não assimétrico) |
| 3 — Composição de personagens | 6 `<figure>` posicionados livremente | Overflow controlado, sem grid |
| 3a — Sombra/glow por personagem | `filter: drop-shadow(...)` sutil sob cada imagem | Discreto, não-agressivo (anti-pattern DESIGN.md §7) |
| 4 — Labels | Nome do personagem, abaixo de cada imagem | Cor `--text-primary`, peso médio-bold, centralizado no eixo do próprio item |

Não há camada de ornamentos/partículas — respeitar restrição de "não adicionar decorações extras".

---

## 5. Tokens (referenciando `:root` do DESIGN.md)

| Uso | Token |
|---|---|
| Fundo da seção | `--bg-deep`, `--bg-mid` (gradiente entre os dois — ver suposição 6.2) |
| Cor eyebrow | `--accent-star` |
| Cor título | `--text-primary` |
| Cor subtítulo | `--text-muted` |
| Cor label dos personagens | `--text-primary` |
| Fonte (todos os textos) | `--font-body` (`Outfit, sans-serif`) |
| Peso eyebrow/subtítulo | 500–600 (utility label, caixa alta com letter-spacing leve, conforme §3 do DESIGN.md) |
| Peso título | 700–900 (heading, conforme §3 do DESIGN.md) |
| Peso label personagem | 500–600 (médio-bold, conforme observado no print) |
| Espaçamento vertical entre header e composição | `clamp(...)`, conforme §5 do DESIGN.md (escala fluida) |
| Easing de eventuais transições/entradas | `--ease-out-expo` (entrada em cascata, conforme §6) |
| Largura máxima do container | 1200–1400px, conforme §5 do DESIGN.md |
| Sombra sob personagens | `drop-shadow` sutil, sem cor definida no DESIGN.md — usar preto translúcido de baixa opacidade (ver suposição 6.3) |

---

## 6. Suposições a confirmar

1. **6.1 — Asset "Yoshi" vs. visual do print:** o print mostra Bowser montado no Yoshi (composição de dois personagens), mas o label é apenas "Yoshi" e o asset obrigatório fornecido é `yoshi-perso.webp` (personagem único). Está sendo tratado como um único item "Yoshi" usando o asset obrigatório, ignorando a presença visual do Bowser no crop. **Confirmar se o asset `yoshi-perso.webp` já contém essa composição (Bowser + Yoshi) ou se é apenas o Yoshi solo.**
2. **6.2 — Gradiente exato de fundo:** o print sugere transição de preto para roxo-azulado escuro, mas o DESIGN.md não define um gradiente específico para esta seção (apenas os tokens de fundo individuais `--bg-deep`, `--bg-mid`, `--bg-surface`). Assumindo `--bg-deep` → `--bg-mid` como aproximação mais fiel ao tom observado. **Confirmar valores/stops exatos com time de design.**
3. **6.3 — Cor/opacidade da sombra sob os personagens:** não há token específico no DESIGN.md para drop-shadow de personagens. Assumindo preto translúcido (`rgba(0,0,0,0.35)` aprox.) em baixa intensidade. **Confirmar valor exato.**
4. **6.4 — Coordenadas exatas (top/left) de cada personagem:** as posições descritas na seção 2.2/9 são aproximações visuais extraídas do print (percentuais estimados), não coordenadas exatas do Figma. **Confirmar specs de posicionamento (x/y ou % exatos) direto no arquivo Figma.**
5. **6.5 — Tamanhos exatos (px) de cada imagem:** a variação de escala entre personagens foi observada qualitativamente (Mario/Luigi maiores, Peach/Bowser Jr. menores, Yoshi/Rosalina intermediários-grandes). **Confirmar valores exatos em px/rem no Figma.**
6. **6.6 — Peso de fonte exato de cada texto:** o DESIGN.md define faixas (700–900 títulos, 400–500 corpo) mas não especifica o peso exato usado no eyebrow/subtítulo/labels. Assumido dentro das faixas do §3. **Confirmar pesos exatos (ex.: 600 vs 700).**
7. **6.7 — Alt text:** os textos alternativos das imagens foram definidos como o próprio nome do personagem (ex.: `alt="Mario"`), já que não há descrição adicional no print. **Confirmar se há um padrão de alt text mais descritivo esperado pelo time.**

---

## 7. Responsividade

- **Desktop (≥1024px):** composição livre conforme print, container com largura máxima 1200–1400px (DESIGN.md §5), personagens posicionados via `top/left` (ou `inset`) percentuais dentro de `.personagens__constellation`.
- **Tablet (768–1023px):** manter composição assimétrica, porém com fator de escala reduzido nas coordenadas e nos tamanhos das imagens, preservando a proporção relativa entre os 6 itens (sem virar grid).
- **Mobile (<768px):** conforme DESIGN.md §5, colapso obrigatório para coluna única sem overflow horizontal. Isso significa abandonar as coordenadas livres neste breakpoint e empilhar os 6 itens verticalmente (ordem sugerida: Mario, Peach, Luigi, Yoshi, Bowser Jr., Rosalina — ordem de leitura aproximada do print), mantendo variação de escala entre itens se possível, mas sem overflow lateral. Cabeçalho permanece centralizado.
- Em todos os breakpoints, o cabeçalho (eyebrow + título + subtítulo) permanece centralizado e no eixo estável, conforme DESIGN.md §5 ("áreas informativas seguem eixo estável").

---

## 8. Trilho de scroll (altura da seção)

- `<section id="personagens">` deve ter `min-height: 100vh` como piso mínimo, para servir de alvo válido do `extendedEndSelector` do parallax do Hero.
- Idealmente, a altura real é definida pelo próprio conteúdo (header + composição de personagens com respiro vertical generoso, conforme observado no print), podendo ultrapassar 100vh organicamente — não usar `min-height` maior que o necessário artificialmente, apenas garantir o piso de 100vh.

---

## 9. Checklist de implementação

- [ ] Criar `<section id="personagens">` com container centralizado (max-width 1200–1400px)
- [ ] Implementar cabeçalho: eyebrow (`--accent-star`), título (`--text-primary`, bold/black), subtítulo (`--text-muted`)
- [ ] Copy transcrita exatamente: `CONHEÇA O ELENCO`, `Personagens`, `OS HERÓIS E VILÕES DESTA AVENTURA GALÁCTICA`
- [ ] Criar container `.personagens__constellation` como posicionamento livre (`position: relative`, filhos com `position: absolute`, `top/left`/`inset`) — **sem `display: grid`**
- [ ] Adicionar os 6 `<figure>` com `<img>` (não `<video>`) usando exatamente os assets obrigatórios:
  - [ ] `mario-original.webp` → Mario
  - [ ] `luigi.webp` → Luigi
  - [ ] `peach.webp` → Peach
  - [ ] `yoshi-perso.webp` → Yoshi
  - [ ] `rosalina.webp` → Rosalina
  - [ ] `bowser-jr.webp` → Bowser Jr.
- [ ] Cada `<img>` com `alt` descritivo (nome do personagem) e `loading="lazy"`
- [ ] Cada `<figure>` com `<figcaption>` contendo o label exato do personagem
- [ ] Aplicar variação de escala entre os itens (mín. 3 tamanhos perceptivelmente distintos)
- [ ] Aplicar variação vertical (top) entre os itens, refletindo as fileiras/deslocamentos do print
- [ ] Aplicar drop-shadow sutil sob cada imagem (sem glow externo agressivo)
- [ ] Aplicar fundo em gradiente cósmico usando tokens do DESIGN.md
- [ ] Garantir `min-height: 100vh` na seção
- [ ] Implementar breakpoint mobile (<768px) em coluna única, sem overflow horizontal
- [ ] Validar que nenhum elemento fora do inventário (seção 2) foi adicionado
- [ ] Validar que não há `display: grid` nem larguras/alturas idênticas sem justificativa visual do print

---

## 10. Critérios de aceitação visuais

- Cabeçalho centralizado no topo, com hierarquia clara entre eyebrow → título → subtítulo
- Composição de personagens transmite sensação de "flutuação no espaço", com poses dinâmicas preservadas nos assets
- Nenhum card, borda ou container visível ao redor dos personagens
- Espaçamento irregular/generoso entre os itens, sem alinhamento em colunas/linhas regulares
- Fundo em gradiente escuro cósmico, coerente com os tokens `--bg-deep`/`--bg-mid`

### Anti-regressão de layout

- [ ] não está em grid/cards
- [ ] personagens distribuídos em quadrantes diferentes da seção
- [ ] há variação de escala (pelo menos 3 tamanhos perceptivelmente distintos)
- [ ] há variação vertical (diferença clara de altura entre topo/meio/base)
- [ ] composição geral bate com o print (mesma sensação de espalhamento)
