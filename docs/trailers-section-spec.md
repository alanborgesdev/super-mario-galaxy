# Spec — Seção "Trailers Oficiais"

> Baseado no mapeamento visual de `desktop-print-trailers.png`, no `DESIGN.md` e nos tokens/classes já existentes em `styles.css`. Nenhum elemento fora do mapeamento foi adicionado.

---

## 1. Objetivo

Criar a seção "Trailers oficiais", que exibe um carrossel de vídeos embutidos (YouTube) em formato de card destacado, seguindo o padrão visual cósmico do Design System (Super Mario Galaxy) e reaproveitando os componentes/tokens já implementados nas seções `.hero-section` e `.personagens`.

---

## 2. Inventário de elementos (do mapeamento)

| # | Elemento | Origem no mapeamento |
|---|----------|----------------------|
| 1 | Eyebrow "ASSISTA AGORA" [texto a confirmar] | item 3 do mapeamento |
| 2 | Título "Trailers oficiais" | item 3 |
| 3 | Subtítulo "CLIPES DA AVENTURA NO ESPAÇO" [texto a confirmar] | item 3 |
| 4 | Card de vídeo com borda destacada (neon) | item 1 |
| 5 | Avatar circular do canal (dentro do card) | item 1 |
| 6 | Título do vídeo "The Super Mario Bros. Movie \| Official Trailer" | item 3 |
| 7 | Thumbnail do vídeo | item 1 |
| 8 | Ícone de play (YouTube) | item 1 |
| 9 | Marca d'água "OFFICIAL TRAILER" na thumbnail | item 1 |
| 10 | Ícone circular inferior esquerdo (função ambígua — item 6) | item 1 |
| 11 | Botão/etiqueta inferior direita "ASSISTA NO YOUTUBE" [texto a confirmar] + ícone YouTube | item 1 |
| 12 | Paginação (dots) | item 1 |
| 13 | Setas de navegação (esquerda/direita) | item 1 |
| 14 | Texto de fundo decorativo "LERS" [parcial, a confirmar] | item 1 |

Elementos com ambiguidade (item 6 do mapeamento) permanecem sinalizados como **[a confirmar]** e não recebem função definitiva nesta spec.

---

## 3. Estrutura HTML (semântica, sem código de implementação)

```
section.trailers-section
  div.page-shell
    header.trailers-section__header
      p.trailers-section__eyebrow — "ASSISTA AGORA" [texto a confirmar]
      h2.trailers-section__title — "Trailers oficiais"
      p.trailers-section__subtitle — "CLIPES DA AVENTURA NO ESPAÇO" [texto a confirmar]

    div.trailers-section__carousel
      span.trailers-section__bg-text — "LERS" [decorativo, a confirmar] (aria-hidden="true")

      div.trailers-section__track (região de carrossel)
        article.trailer-card (repetível por slide)
          div.trailer-card__media
            iframe.trailer-card__iframe
              — src="[TRAILER_URL_1]"
              — loading="lazy"
              — title="[descritivo — ex: The Super Mario Bros. Movie – Official Trailer]"
            div.trailer-card__meta-top
              img/span.trailer-card__avatar
              p.trailer-card__video-title — "The Super Mario Bros. Movie | Official Trailer"
            span.trailer-card__watermark — "OFFICIAL TRAILER"
            button.trailer-card__icon-btn — [função a confirmar]
            a.trailer-card__watch-btn — "ASSISTA NO YOUTUBE" [texto a confirmar] + ícone YouTube

      nav.trailers-section__pagination (aria-label="Navegação de trailers")
        button.trailers-section__arrow.trailers-section__arrow--prev
        div.trailers-section__dots
          button.trailers-section__dot (repetível, um por slide; um com estado ativo)
        button.trailers-section__arrow.trailers-section__arrow--next
```

---

## 4. Camadas (z-index / empilhamento)

1. **Fundo da seção** — gradiente de seção (herdado de `--bg-deep` / `--bg-mid`, conforme padrão de `.personagens`).
2. **Texto decorativo "LERS"** — camada de fundo, atrás do card, opacidade reduzida (mesmo princípio de `.hero-bg` / elementos decorativos com `pointer-events: none`).
3. **Cabeçalho (eyebrow + título + subtítulo)** — camada de conteúdo, `z-index` acima do fundo.
4. **Card do trailer** — camada principal, acima do texto decorativo.
5. **Conteúdo interno do card** (avatar, título do vídeo, watermark, ícones, botão) — camada acima do iframe/thumbnail, com overlay/gradiente para legibilidade (mesmo princípio de contraste do `DESIGN.md`, seção 1).
6. **Paginação (setas + dots)** — camada de controle, abaixo do card, alinhada ao centro.

---

## 5. Tokens aplicados (somente os já existentes em `styles.css` / `DESIGN.md`)

| Uso | Token |
|---|---|
| Fundo da seção | `--bg-deep`, `--bg-mid` (gradiente, padrão `.personagens`) |
| Fundo do card | `--bg-surface` |
| Texto principal (título) | `--text-primary`, `--font-heading`, `--text-weight-black` |
| Texto secundário (subtítulo, meta) | `--text-muted`, `--text-weight-medium` |
| Eyebrow | `--accent-star` (cor do texto), `--accent-star-dim` (fundo do pill), `--radius-pill`, `--letter-spacing-wide`, padrão de `.hero-copy__eyebrow` / `.personagens__eyebrow` |
| Borda/destaque do card | `--cosmic-cyan` e/ou `--cosmic-purple` (glow interno, conforme `--shadow-glow`) — **não usar glow externo agressivo** (Anti-Pattern #5 do DESIGN.md) |
| Botão "Assista no YouTube" | padrão `.button` / `.button--primary` (fundo `--cosmic-purple`, texto `--text-primary`, `--radius-pill`) |
| Ícone circular auxiliar | `rgba(245, 240, 232, 0.12)` sobre borda `rgba(245, 240, 232, 0.32)` (mesmo padrão de `.hero-copy__cta-icon`) |
| Dots de paginação | ativo: `--accent-star`; inativo: `--text-muted` ou `border-subtle` |
| Setas de navegação | mesmo tratamento de ícone circular (`--text-primary` sobre fundo translúcido) |
| Container/largura máxima | `.page-shell` (max-width 1200px) |
| Espaçamento vertical da seção | `--space-4xl`, `--space-3xl` (padrão `.content-section` / `.personagens`) |
| Espaçamento interno do cabeçalho | `--space-xs`, `--space-sm`, `--space-md` |
| Raio do card | `--radius-lg` |
| Tipografia | `--font-body` / `--font-heading` = `Outfit`; escalas `--text-scale-*` |
| Transições | `--ease-out-expo`, `--duration-base` (hover em setas/dots/botão) |

**Restrições do DESIGN.md respeitadas:**
- Nenhuma cor fora da paleta oficial foi usada para a borda neon do card (usar `--cosmic-cyan`/`--cosmic-purple`, não cores inferidas do screenshot).
- Nenhum glow externo agressivo em botões/cards.
- Texto principal não usa `#FFFFFF`, e sim `--text-primary`.
- Fonte mantida em `Outfit` (sem substituição por `Inter`).

---

## 6. Suposições (declaradas, não inferidas visualmente sem marcação)

- O carrossel exibe **um card por vez** em desktop, com navegação por setas e dots — suposição baseada no padrão comum de carrossel de mídia; a spec **não** determina quantidade total de slides (não visível no print).
- O ícone circular inferior esquerdo do card é tratado como elemento de **função a confirmar** — não recebe rótulo funcional definitivo.
- URLs de vídeo são placeholders `[TRAILER_URL_1]`, `[TRAILER_URL_2]`, ... a serem substituídos por links reais do YouTube (embed).
- Textos marcados como "[texto a confirmar]" no mapeamento permanecem como tal nesta spec; não foram reescritos ou finalizados.
- Overlay/gradiente sobre o iframe para garantir contraste do texto (avatar, título do vídeo, watermark) é assumido como necessário para legibilidade, conforme princípio de "contraste alto e brilho controlado" do `DESIGN.md` (seção 1), mesmo não sendo um elemento distintamente visível no print.

---

## 7. Responsividade

Seguindo `DESIGN.md` (seção 5) e padrão de breakpoints já usado em `styles.css` (`@media (max-width: 1023px)` e `@media (max-width: 767px)`):

- **Desktop (≥1024px):** card centralizado, largura ~60–65% do container (`.page-shell`), proporção próxima de 16:9, texto decorativo "LERS" visível parcialmente à direita.
- **Tablet (768–1023px):** card expande para ocupar maior parte da largura do `.page-shell`; texto decorativo "LERS" pode reduzir opacidade ou ser recortado sem causar overflow horizontal.
- **Mobile (<768px):** conforme regra obrigatória do `DESIGN.md` ("colapso obrigatório para coluna única sem overflow horizontal"):
  - Card ocupa 100% da largura disponível dentro do `.page-shell` (padding `--space-md`).
  - Cabeçalho (eyebrow, título, subtítulo) permanece centralizado, com escala tipográfica reduzida via `clamp()` (mesmo padrão de `.hero-copy__title-line` / `.personagens__title`).
  - Texto decorativo "LERS" deve ser ocultado ou reduzido a ponto de não gerar scroll horizontal (`overflow-x: hidden` já é regra global do `body`).
  - Botão "Assista no YouTube" e ícone circular auxiliar mantêm tamanho tocável mínimo adequado (área de toque ≥ 40px, boa prática de acessibilidade, não contradiz DESIGN.md).
  - Setas de navegação podem ser ocultadas em telas muito estreitas, mantendo apenas os dots — **suposição**, sinalizada na seção 6 se assim implementado.

---

## 8. Estados

| Elemento | Estados previstos |
|---|---|
| Dot de paginação | padrão (inativo), ativo (`--accent-star`), hover/focus |
| Setas de navegação | padrão, hover (deslocamento sutil / opacidade, conforme `--motion-reveal`), focus-visible (`box-shadow: 0 0 0 2px var(--ring-focus)`), disabled (se for o primeiro/último slide) |
| Botão "Assista no YouTube" | padrão, hover (`translateY(-2px)`, padrão `.button:hover`), focus-visible |
| Ícone circular auxiliar | padrão, hover — **função ainda ambígua, sem estado de "ativado" definido** |
| Card do trailer | padrão (único estado visível no print); hover/focus não confirmados visualmente — **não especificado além do que é observável** |
| iframe | carregado (lazy load) — sem estado de "erro de carregamento" definido no mapeamento |

> Nenhum estado além dos observáveis no print ou inferíveis diretamente de padrões já existentes em `styles.css` (ex.: `.button:hover`, `:focus-visible`) foi inventado.

---

## 9. Checklist de implementação

- [ ] Reaproveitar `.page-shell` para container da seção
- [ ] Criar `.trailers-section` seguindo padrão de espaçamento vertical de `.personagens` / `.content-section`
- [ ] Cabeçalho com `.eyebrow`/padrão `--accent-star` + pill (`--accent-star-dim`, `--radius-pill`)
- [ ] Título usando `h2` (herdando `--text-weight-black`, `--font-heading`)
- [ ] Subtítulo em caixa alta com `--letter-spacing-wide` e `--text-muted`
- [ ] Card com `--bg-surface`, `--radius-lg`, borda com destaque em `--cosmic-cyan`/`--cosmic-purple` sem glow externo agressivo
- [ ] Iframe com `loading="lazy"` e `title` descritivo, `src="[TRAILER_URL_n]"`
- [ ] Overlay interno para legibilidade de avatar/título/watermark
- [ ] Botão "Assista no YouTube" com padrão `.button--primary`
- [ ] Ícone circular auxiliar com função marcada como pendente de confirmação
- [ ] Paginação (setas + dots) com estados padrão/ativo/hover/focus
- [ ] Texto decorativo de fundo tratado como `aria-hidden="true"`
- [ ] Regras responsivas em `1023px` e `767px`, sem overflow horizontal
- [ ] Nenhuma cor, fonte ou padrão fora do `DESIGN.md`/`styles.css`

---

## 10. Critérios de aceite

1. A seção reutiliza exclusivamente tokens definidos em `styles.css` / `DESIGN.md` — nenhuma cor, fonte ou sombra nova é introduzida.
2. Todos os elementos implementados correspondem a um item do mapeamento original; nenhum elemento extra é adicionado.
3. Elementos e textos marcados como "[a confirmar]" no mapeamento permanecem sinalizados como pendentes na implementação (ex.: comentário no código ou placeholder visível para revisão).
4. O iframe de vídeo usa `loading="lazy"` e `title` descritivo único por slide.
5. URLs de vídeo utilizam os placeholders `[TRAILER_URL_1]`, `[TRAILER_URL_2]`, etc., substituíveis sem alterar estrutura.
6. Em telas < 768px, não há overflow horizontal e o layout colapsa para coluna única, conforme regra obrigatória do `DESIGN.md`.
7. Estados de foco (`:focus-visible`) estão presentes em todos os controles interativos (setas, dots, botão, ícone auxiliar), usando `--ring-focus`.
8. Contraste de texto sobre a thumbnail do vídeo é suficiente para leitura (WCAG AA como referência mínima), sem depender de cores fora da paleta.
9. Nenhuma função foi atribuída ao ícone circular ambíguo além do que está documentado como "a confirmar".
