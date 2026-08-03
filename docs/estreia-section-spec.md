# Spec: Seção Estréia / Contador

Status: rascunho para implementação
Fonte: `desktop-print-contador.png` (mapeamento visual anterior nesta conversa), `DESIGN.md`, `styles.css`

---

## 1. Objetivo

Implementar a seção "Estréia / Contador" da landing page, exibindo:
- Título editorial com destaque de palavras-chave
- Subtítulo com o nome do filme
- Rótulo de contexto ("estreia nos cinemas em")
- Um contador regressivo (dias, horas, minutos, segundos) até a data de estreia
- Data de estreia por extenso
- Fundo hero com imagem cósmica e elementos decorativos (estrelas)
- Rodapé institucional com título e texto legal

Escopo desta spec: apenas a estrutura visual/markup e o contrato de dados do contador (`data-target-date`, `data-countdown`). A lógica de atualização (JS) é referenciada apenas como contrato de interface, não implementada aqui.

---

## 2. Inventário de elementos (do mapeamento)

| # | Elemento | Origem no mapeamento |
|---|----------|----------------------|
| 1 | Barra de navegação/dots superior | Nível 1 |
| 2 | Fundo hero (imagem cósmica) | Nível 2 |
| 3 | 5 ícones de estrela decorativos | Nível 4 |
| 4 | Título em duas linhas, com "estrela" e "agora" destacados | Nível 3 |
| 5 | Subtítulo "SUPER MARIO GALAXY: O FILME" | Nível 3 |
| 6 | Divisor horizontal fino | Nível 3 |
| 7 | Rótulo "ESTREIA NOS CINEMAS EM" | Nível 3 |
| 8 | Card do contador (fundo translúcido, cantos arredondados) | Nível 3 |
| 9 | 4 unidades do contador: DIAS / HORAS / MIN / SEG | Nível 3 |
| 10 | Data por extenso abaixo do card | Nível 3 |
| 11 | Rodapé: título do filme + texto legal | Nível 5 |

Nenhum elemento fora desta lista foi identificado no print. Nenhum elemento novo é introduzido nesta spec.

---

## 3. Estrutura HTML (wireframe semântico, sem lógica)

```html
<section class="estreia-section" id="estreia">
  <div class="estreia-section__bg" aria-hidden="true">
    <!-- imagem/composição cósmica de fundo -->
    <img class="estreia-section__bg-image" src="[ASSET]" alt="" />
    <span class="estreia-star estreia-star--1"></span>
    <span class="estreia-star estreia-star--2"></span>
    <span class="estreia-star estreia-star--3"></span>
    <span class="estreia-star estreia-star--4"></span>
    <span class="estreia-star estreia-star--5"></span>
  </div>

  <div class="estreia-section__content page-shell">
    <h2 class="estreia-section__title">
      <span class="estreia-section__title-line">
        Cada <span class="estreia-section__title-accent">estrela</span> guarda uma
      </span>
      <span class="estreia-section__title-line">
        historia. A sua comeca <span class="estreia-section__title-accent">agora.</span>
      </span>
    </h2>

    <p class="estreia-section__subtitle">Super Mario Galaxy: O Filme</p>

    <hr class="estreia-section__divider" />

    <p class="estreia-section__eyebrow">Estreia nos cinemas em</p>

    <div class="countdown" data-countdown-root data-target-date="[DATA_DA_ESTREIA]">
      <div class="countdown__unit">
        <span class="countdown__value" data-countdown="days">00</span>
        <span class="countdown__label">Dias</span>
      </div>
      <div class="countdown__unit">
        <span class="countdown__value" data-countdown="hours">00</span>
        <span class="countdown__label">Horas</span>
      </div>
      <div class="countdown__unit">
        <span class="countdown__value" data-countdown="minutes">00</span>
        <span class="countdown__label">Min</span>
      </div>
      <div class="countdown__unit">
        <span class="countdown__value" data-countdown="seconds">00</span>
        <span class="countdown__label">Seg</span>
      </div>
    </div>

    <p class="estreia-section__date">[DATA_POR_EXTENSO]</p>
  </div>
</section>

<footer class="site-footer">
  <p class="site-footer__title">Super Mario Galaxy: O Filme</p>
  <p class="site-footer__legal">
    Projeto conceitual para fins educacionais. Nintendo, Mario e personagens
    relacionados são marcas registradas da Nintendo Co., Ltd.
  </p>
</footer>
```

Notas sobre o wireframe:
- A barra de navegação/dots superior (item 1 do inventário) **não** está incluída aqui por pertencer, conforme ambiguidade registrada no mapeamento, a um componente de navegação/carrossel potencialmente compartilhado com outras seções da página — fora do escopo desta seção isolada. Ver seção 8 (Ambiguidades/Suposições).
- `[ASSET]` e `[DATA_DA_ESTREIA]` / `[DATA_POR_EXTENSO]` são placeholders a preencher na implementação, não valores inventados.

---

## 4. Camadas (z-index / empilhamento)

1. **Camada de fundo** (`estreia-section__bg`): imagem cósmica, `position: absolute`, cobre toda a seção, `z-index` mais baixo.
2. **Camada decorativa** (estrelas): sobre o fundo, sem interação (`pointer-events: none`), posicionadas nos 4 cantos conforme mapeamento (superior esquerda, superior direita, direita meio, inferior esquerda, inferior direita).
3. **Camada de conteúdo** (`estreia-section__content`): título, subtítulo, divisor, rótulo, card do contador, data — centralizada, acima do fundo e das estrelas.
4. **Rodapé**: fora da camada de fundo cósmico, em bloco separado com `background: var(--bg-deep)`, conforme corte reto observado no mapeamento (sem gradiente de transição).

---

## 5. Tokens (DESIGN.md / styles.css) — mapeamento elemento → token

| Elemento | Token(s) |
|---|---|
| Fundo do rodapé / área preta sólida | `--bg-deep` |
| Fundo do card do contador | `--bg-surface-translucent` (ou `--bg-surface` se opacidade total) |
| Texto principal (título, subtítulo) | `--text-primary` |
| Texto secundário (legenda legal, data) | `--text-muted` |
| Palavras destacadas no título ("estrela", "agora") | `--accent-star` |
| Rótulo "ESTREIA NOS CINEMAS EM" | `--accent-star` |
| Labels do contador (DIAS/HORAS/MIN/SEG) | `--text-muted` |
| Valores numéricos do contador | `--text-primary`, peso `--text-weight-black` |
| Borda sutil do card (se houver) | `--border-subtle` |
| Fonte geral | `--font-body` (`Outfit`) |
| Título (heading) | `--font-heading`, `--text-weight-black`, `--line-height-tight` |
| Utility labels (eyebrow, labels do contador) | caixa alta, `--ls-label` / `--letter-spacing-wide` |
| Raio do card | `--radius-md` ou `--radius-lg` |
| Espaçamento vertical entre blocos | escala `--space-*` (xs a 2xl conforme hierarquia) |
| Sombra do card (se aplicável) | `--shadow-surface` ou `--shadow-soft` |
| Foco/acessibilidade em elementos interativos (se houver) | `--ring-focus` |

Conformidade com DESIGN.md:
- Não usar `#FFFFFF` puro — usar `--text-primary` (`#f5f0e8`).
- Não introduzir cores fora da paleta cósmica + Power Star.
- Sem glow externo agressivo no card do contador (Item "Anti-Patterns").
- Tipografia mantida em `Outfit`, sem substituição.

---

## 6. Suposições explícitas (não presentes no print, necessárias para implementação)

1. **Classe/nome de seção**: `estreia-section` é uma nomenclatura assumida seguindo o padrão BEM já usado em `styles.css` (`hero-section`, `trailers-section`). Não confirmado pelo Figma.
2. **Imagem de fundo**: assumida como `<img>` ou `background-image` cobrindo a seção; formato/arquivo do asset não fornecido.
3. **Ícones de estrela**: assumidos como elementos decorativos posicionados via CSS absoluto, sem link/interação, dado que não há indicação de comportamento clicável no mapeamento.
4. **`[DATA_DA_ESTREIA]` e `[DATA_POR_EXTENSO]`**: valores reais não confirmados devido à baixa legibilidade do texto no print ("O ia 25 de Dezembro, 2026" — ambiguidade já registrada). Tratados como placeholder até confirmação.
5. **Texto legal do rodapé**: reproduzido conforme leitura possível do print; legibilidade baixa, sujeito a confirmação com o time de conteúdo/Figma antes do texto final ir a produção.
6. **Separador visual entre unidades do contador**: nenhum separador (":") explícito foi confirmado visualmente; a spec assume apenas espaçamento (`gap`) entre `.countdown__unit`, sem caractere separador.
7. **Barra de navegação/dots** (item 1 do inventário): assumida como componente externo à seção Estréia (possível componente de página/carrossel compartilhado) e portanto fora do escopo de implementação desta spec.

Nenhuma suposição acima adiciona elemento visual novo — apenas resolve como implementar elementos já mapeados.

---

## 7. Responsividade

Seguindo `DESIGN.md` (seção 5) e o padrão observado em `styles.css` (`@media (max-width: 767px)`):

- **Desktop (≥1024px)**: layout conforme print — conteúdo centralizado, largura máxima contida por `.page-shell` (max-width 1200px), 4 unidades do contador lado a lado.
- **Tablet (768–1023px)**: manter 4 unidades lado a lado, reduzir tamanho de fonte via `clamp()` nos valores numéricos e no título, reduzir espaçamento do card.
- **Mobile (<768px)**:
  - Colapso para coluna única, sem overflow horizontal (regra obrigatória do DESIGN.md).
  - Contador: manter 4 unidades em linha caso caibam com `clamp()`; se não couberem, permitir quebra em 2x2 dentro do card (decisão de implementação, não visual definida no print — registrar como ponto em aberto se adotada).
  - Título: reduzir `font-size` via `clamp()`, manter quebra de linha por `<span>` conforme já estruturado.
  - Estrelas decorativas: manter posições relativas ou ocultar as menos relevantes em telas muito pequenas, seguindo o padrão já usado em `.trailers-section__bg-text` (`display: none` em breakpoint mobile), caso a densidade visual prejudique a legibilidade.
  - Rodapé: manter centralizado, reduzir `font-size` do texto legal.

Nenhum breakpoint específico foi fornecido pelo print (apenas versão desktop); os valores acima seguem os breakpoints já em uso no `styles.css` (`1023px`, `767px`).

---

## 8. Contrato do Contador (JS) — interface, não implementação

**Elemento raiz:**
```
[data-countdown-root][data-target-date="[DATA_DA_ESTREIA]"]
```
- `data-target-date`: string de data-alvo no formato ISO 8601 (ex.: `2026-12-25T00:00:00-03:00`). Valor exato depende de confirmação (ver Suposição 4).

**Elementos de valor:**
```
[data-countdown="days"]
[data-countdown="hours"]
[data-countdown="minutes"]
[data-countdown="seconds"]
```
- Valor inicial de cada span, antes da execução do script: `"00"`.
- Formato esperado após atualização pelo script: string numérica com 2 dígitos (zero-padded), ex.: `"05"`, `"244"` (dias pode exceder 2 dígitos, sem padding forçado além do mínimo de 2).

**Responsabilidades fora desta spec:**
- Cálculo da diferença entre `data-target-date` e o momento atual.
- Atualização periódica (ex.: `setInterval`) dos spans `data-countdown`.
- Comportamento ao atingir zero (não especificado no print; não inventar).

---

## 9. Checklist de implementação

- [ ] Seção usa apenas tokens definidos em `DESIGN.md`/`styles.css`, sem cores/fontes fora da paleta.
- [ ] Título renderiza em duas linhas com "estrela" e "agora" em `--accent-star`.
- [ ] Subtítulo em caixa alta conforme print.
- [ ] Divisor horizontal presente entre subtítulo e rótulo.
- [ ] Rótulo "Estreia nos cinemas em" em `--accent-star`, caixa alta.
- [ ] Card do contador com 4 unidades (Dias/Horas/Min/Seg), fundo translúcido, cantos arredondados.
- [ ] Cada unidade do contador usa `data-countdown` correto e valor inicial `"00"`.
- [ ] Elemento raiz do contador possui `data-target-date` com placeholder claro até confirmação da data real.
- [ ] Data por extenso presente abaixo do card (conteúdo pendente de confirmação — Suposição 5).
- [ ] 5 estrelas decorativas posicionadas conforme mapeamento (2 superior, 1 direita meio, 2 inferior).
- [ ] Fundo cósmico cobre toda a seção; rodapé em bloco separado com `--bg-deep` sólido, sem gradiente de transição.
- [ ] Rodapé com título do filme + texto legal, fonte reduzida.
- [ ] Layout responsivo sem overflow horizontal em mobile (<768px).
- [ ] Nenhum elemento fora do inventário (seção 2) foi adicionado.

---

## 10. Critérios de aceite

1. Visualmente, a seção reproduz fielmente a hierarquia e o texto literal identificados no mapeamento (título, subtítulo, rótulo, labels do contador, rodapé), sem adição ou omissão de elementos.
2. Todas as cores, fontes e espaçamentos usados correspondem a tokens definidos em `DESIGN.md`/`styles.css` — nenhuma cor hexadecimal nova é introduzida.
3. O contador é renderizado com `data-target-date` no elemento raiz e `data-countdown` em cada uma das 4 unidades, com valores iniciais `"00"` antes de qualquer script rodar.
4. A seção é responsiva: sem scroll horizontal em viewports mobile, com colapso para coluna única conforme regra do DESIGN.md.
5. O rodapé aparece como bloco visualmente distinto (fundo sólido `--bg-deep`), sem herdar a imagem de fundo cósmica.
6. Pontos de ambiguidade (data exata da estreia, texto legal exato, comportamento da barra de navegação superior) permanecem sinalizados como pendências e não são resolvidos por invenção de conteúdo.
