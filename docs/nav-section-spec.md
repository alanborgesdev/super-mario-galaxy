# Spec: Nav Flutuante (Floating Nav)

> Fonte de verdade visual: `desktop-print-menu.png` (print único, desktop, estado já revelado após scroll).
> Fonte de verdade de tokens: `DESIGN.md` + `styles.css` (raiz do projeto).
> Este documento é apenas especificação — não contém código de implementação.

---

## 1. Objetivo

Prover uma **navegação fixa e flutuante** que:

- Permanece **oculta (ou fora de tela / invisível)** enquanto o usuário está na região inicial da página (topo / hero).
- **Revela-se (reveal)** com uma transição suave assim que o scroll ultrapassa um threshold definido pela altura da seção `#hero`.
- Oferece **âncoras de navegação** para as seções principais da página: Personagens, Trailers, Estreia.
- Mantém a identidade visual do sistema Super Mario Galaxy (fundo escuro translúcido, acento em Power Star, tipografia Outfit em caixa alta para labels de navegação).

**Fora de escopo (não documentado por falta de evidência no print):**
- Estado de "link ativo" dinâmico por seção visível (scrollspy). Não há print mostrando esse comportamento; se for necessário, deve ser especificado à parte.
- Versão mobile do nav (não há print de mobile). Ver seção 6 para tratamento como suposição.

---

## 2. Estrutura HTML (árvore, classes, ids, aria-label)

Estrutura inferida a partir do print: um contêiner em formato de pílula, centralizado horizontalmente, contendo um item de marca ("SMG") destacado em cor de acento, um separador visual, e um grupo de links de navegação.

```
nav#floating-nav.floating-nav[aria-label="Navegação principal"]
  div.floating-nav__inner
    a.floating-nav__brand[href="#hero"]           → "SMG"
    span.floating-nav__divider[aria-hidden="true"]
    ul.floating-nav__links
      li.floating-nav__item
        a.floating-nav__link[href="#personagens"] → "Personagens"
      li.floating-nav__item
        a.floating-nav__link[href="#trailers"]    → "Trailers"
      li.floating-nav__item
        a.floating-nav__link[href="#estreia"]     → "Estreia"
```

**Notas / suposições documentadas:**
- O print mostra o texto em caixa alta ("SMG", "PERSONAGENS", "TRAILERS", "ESTREIA"). Assume-se que a caixa alta é aplicada via CSS (`text-transform: uppercase`) sobre marcação semântica em texto normal, e não hardcoded no HTML — consistente com a regra do DESIGN.md de "Utility labels... em caixa alta com leve letter-spacing".
- "SMG" é tratado como **marca/logo** (link para o topo/hero), não como item de lista, pois visualmente está separado dos demais itens por um divisor (`|`) e usa cor de destaque (acento), diferente do padrão dos outros três itens.
- O elemento separador (`|`) é tratado como puramente decorativo (`aria-hidden="true"`), sem valor semântico de navegação.
- `aria-label="Navegação principal"` é sugerido por ser a única nav visível no print; ajustar se houver outro `<nav>` na página (ex.: nav mobile, footer nav).
- Não há evidência no print de ícone de menu, busca, CTA extra ou logotipo em imagem — nenhum desses elementos deve ser adicionado.

---

## 3. Estados visuais

### 3.1 Estado oculto (padrão, topo da página)
- Não representado no print (o único print disponível já mostra o nav revelado). Este estado é **inferido** a partir do objetivo funcional descrito no pedido ("oculta no topo").
- Suposição de implementação: `opacity: 0`, leve deslocamento vertical negativo (ex.: `translateY(-8px)` a `-12px`), `pointer-events: none` para evitar foco/clique em elemento invisível.
- Classe de controle: ausência da classe `.visible` no `#floating-nav` (estado default no HTML).

### 3.2 Estado visível (`.visible`, após threshold de scroll)
- Corresponde ao estado mostrado no print: pílula com fundo translúcido escuro, texto legível, bem contrastado.
- `opacity: 1`, `translateY(0)`, `pointer-events: auto`.
- Transição entre estados deve usar os tokens de motion do DESIGN.md (ver seção 4.5).

### 3.3 Estado de link ativo/hover (inferido dos tokens, não do print)
- O print mostra "SMG" com cor de acento (`--accent-star`) e os demais itens em cor neutra clara (`--text-primary` ou `--text-muted`). Isso é tratado como o padrão de "item de marca sempre em destaque", não como um estado de hover capturado no print.
- Hover/focus dos links `PERSONAGENS`, `TRAILERS`, `ESTREIA` não estão documentados visualmente no print; por padrão do DESIGN.md ("Microinteractions: Hover/focus por opacidade, brilho interno e deslocamento sutil"), assume-se transição de cor para `--accent-star` ou aumento de opacidade no hover/focus, usando `--duration-fast` e `--ease-out-expo`.

---

## 4. Estilos por bloco mapeados a tokens

Todos os valores abaixo devem usar exclusivamente tokens já definidos em `:root` (`styles.css` / `DESIGN.md`). Nenhuma cor, fonte ou easing fora desse conjunto deve ser introduzida.

### 4.1 `#floating-nav` (contêiner externo)
| Propriedade | Token |
|---|---|
| Posicionamento | `position: fixed`, centralizado horizontalmente (não há token de posição; é layout, não visual) |
| Fundo | `var(--bg-surface-translucent)` |
| Borda | `1px solid var(--border-subtle)` |
| Border-radius | `var(--radius-pill)` |
| Sombra | `var(--shadow-surface)` |
| Fonte | `var(--font-body)` |

### 4.2 `.floating-nav__inner`
| Propriedade | Token |
|---|---|
| Padding vertical | `var(--space-xs)` a `var(--space-sm)` |
| Padding horizontal | `var(--space-lg)` |
| Gap entre itens | `var(--space-md)` a `var(--space-lg)` |

### 4.3 `.floating-nav__brand` ("SMG")
| Propriedade | Token |
|---|---|
| Cor | `var(--accent-star)` |
| Peso | `var(--text-weight-bold)` ou `var(--text-weight-black)` |
| Tamanho | `var(--fs-sm)` ou `var(--text-scale-sm)` |
| Letter-spacing | `var(--ls-label)` |
| Text-transform | uppercase |

### 4.4 `.floating-nav__divider`
| Propriedade | Token |
|---|---|
| Cor | `var(--border-subtle)` |
| Largura | `1px` (estrutural, sem token dedicado) |
| Altura | relativa ao line-height do texto adjacente |

### 4.5 `.floating-nav__link`
| Propriedade | Token |
|---|---|
| Cor (default) | `var(--text-primary)` |
| Cor (hover/focus) | `var(--accent-star)` |
| Tamanho | `var(--fs-sm)` |
| Peso | `var(--fw-medium)` |
| Letter-spacing | `var(--ls-label)` |
| Text-transform | uppercase |
| Transição | `var(--transition-opacity)` e/ou transição de `color` com `var(--duration-fast)` `var(--ease-out-expo)` |

### 4.6 Transição de estado oculto → visível (nav como um todo)
| Propriedade | Token |
|---|---|
| Transição | `var(--motion-reveal)` (transform + opacity) |
| Duração | `var(--duration-base)` |
| Easing | `var(--ease-out-expo)` |

### 4.7 Foco (ver também seção 6)
| Propriedade | Token |
|---|---|
| Outline/ring | `var(--ring-focus)` |

---

## 5. Comportamento JS (descrição funcional, sem código)

1. **Cálculo do threshold:**
   - Threshold = `altura do elemento #hero * 0.6`.
   - Se `#hero` **não existir** no DOM, aplicar **fallback**: usar a altura da viewport (`window.innerHeight`) multiplicada pelo mesmo fator `0.6`, garantindo que o comportamento de reveal não quebre em páginas sem seção hero.
   - O cálculo deve ser refeito em `resize` (debounced), já que a altura de `#hero` pode variar entre breakpoints.

2. **Listener de scroll:**
   - Monitorar a posição de scroll vertical (`window.scrollY` ou equivalente).
   - Quando `scrollY >= threshold`: adicionar classe `.visible` ao `#floating-nav`.
   - Quando `scrollY < threshold`: remover a classe `.visible`.
   - Recomenda-se throttle/debounce (ex.: via `requestAnimationFrame`) para evitar recalcular em todo evento de scroll, por performance — alinhado ao princípio de motion do DESIGN.md ("Performance: Animações em transform e opacity").

3. **Acessibilidade do estado oculto:**
   - Enquanto oculto (`sem .visible`), o nav deve ter `pointer-events: none` e, idealmente, os links não devem ser alvo de tab (ex.: via `tabindex="-1"` alternado por script, ou controle equivalente), para não capturar foco quando invisível.
   - Ao tornar-se visível, restaurar a tabulação normal dos links.

4. **Navegação por âncora:**
   - Cada `a.floating-nav__link` aponta para o `id` da seção correspondente (`#personagens`, `#trailers`, `#estreia`).
   - Scroll suave já é garantido globalmente por `scroll-behavior: smooth` definido em `html` no `styles.css` — não é necessário reimplementar smooth scroll via JS.

5. **Não documentado / fora de escopo:** destaque automático do link correspondente à seção atualmente visível (scrollspy). Não há evidência no print de que esse comportamento existe; se desejado, deve ser tratado como uma spec adicional.

---

## 6. Responsividade e foco

### 6.1 Responsividade
- O print fornecido é **exclusivamente desktop**. Não há print mobile, então o comportamento abaixo é **suposição** baseada nos princípios gerais do DESIGN.md (seção 5, "Em mobile (< 768px), colapso obrigatório para coluna única sem overflow horizontal"):
  - Abaixo de `768px`, a pílula deve reduzir padding horizontal (`var(--space-lg)` → `var(--space-md)` ou `var(--space-sm)`) e, se necessário, permitir quebra ou scroll horizontal interno do grupo de links para evitar overflow da viewport.
  - Não introduzir elementos não vistos no print (ex.: ícone de hambúrguer) sem validação de um novo print mobile — isso deve ser sinalizado como pendência de design, não resolvido por suposição livre.
- Em telas intermediárias (tablet), o nav mantém o formato de pílula, apenas ajustando `gap` e `padding` conforme a escala de espaçamento fluida (`clamp(...)`) recomendada no DESIGN.md.

### 6.2 Foco (`:focus-visible`)
- Todos os elementos interativos (`.floating-nav__brand`, `.floating-nav__link`) devem exibir um anel de foco visível apenas via `:focus-visible` (não em clique de mouse), usando `var(--ring-focus)`.
- O anel de foco não deve depender de cor fora da paleta — `var(--ring-focus)` já é definido em `styles.css` como `rgba(255, 210, 63, 0.9)`, derivado do Power Star.
- Ordem de tabulação deve seguir a ordem visual: marca → link 1 → link 2 → link 3.

---

## 7. Checklist de implementação

- [ ] Estrutura HTML semântica criada conforme árvore da seção 2 (`nav` → `div.floating-nav__inner` → marca + divisor + `ul` de links).
- [ ] `aria-label="Navegação principal"` aplicado ao `<nav>`.
- [ ] Divisor decorativo marcado com `aria-hidden="true"`.
- [ ] Estado oculto implementado como default (sem `.visible`), com `opacity: 0`, deslocamento vertical e `pointer-events: none`.
- [ ] Estado `.visible` implementado com `opacity: 1`, `translateY(0)`, `pointer-events: auto`.
- [ ] Todos os valores de cor, fonte, espaçamento, raio, sombra e easing usam tokens de `:root` — nenhum valor hardcoded fora da paleta/tipografia oficial.
- [ ] Cor de "SMG" usa `--accent-star`; demais links usam `--text-primary` por padrão.
- [ ] Hover/focus dos links de navegação transicionam para `--accent-star` com `--duration-fast`/`--ease-out-expo`.
- [ ] Threshold de scroll calculado como `altura(#hero) * 0.6`.
- [ ] Fallback de threshold implementado para o caso de `#hero` ausente (`viewport height * 0.6`).
- [ ] Listener de scroll throttled/debounced (ex.: via `requestAnimationFrame`).
- [ ] Recalcular threshold em `resize` (debounced).
- [ ] `tabindex`/foco tratado corretamente entre estado oculto e visível.
- [ ] `:focus-visible` com `var(--ring-focus)` em todos os itens interativos.
- [ ] Comportamento responsivo abaixo de 768px validado (sem overflow horizontal), respeitando a suposição documentada na seção 6.1.
- [ ] Nenhum componente adicional (ícones, CTA, busca, hambúrguer) foi introduzido além do que aparece no print.

---

## 8. Critérios de aceitação visuais

1. No topo da página (`scrollY` abaixo do threshold), o nav **não é visível nem clicável**.
2. Ao ultrapassar o threshold (`altura(#hero) * 0.6`, ou fallback de viewport se `#hero` não existir), o nav aparece com uma transição suave (fade + leve translação), usando `--duration-base` e `--ease-out-expo`, reproduzindo fielmente o estado mostrado em `desktop-print-menu.png`.
3. O nav revelado corresponde visualmente ao print:
   - Formato de pílula centralizada horizontalmente.
   - Fundo escuro translúcido (`--bg-surface-translucent`) com borda sutil (`--border-subtle`).
   - "SMG" em destaque com `--accent-star`, em caixa alta.
   - Divisor fino separando marca dos links.
   - Links "Personagens", "Trailers", "Estreia" em caixa alta, cor `--text-primary`, com letter-spacing consistente com os demais utility labels do DESIGN.md.
4. Nenhuma cor, fonte ou easing fora do bloco de tokens do `:root` é utilizada em qualquer estado do componente.
5. Em hover/focus, os links de navegação (não a marca) transicionam de forma perceptível (cor e/ou opacidade) sem uso de sombras externas agressivas ou glow fora do permitido pelo DESIGN.md (seção 7, anti-patterns).
6. Em viewport mobile (< 768px), o nav permanece utilizável sem gerar overflow horizontal na página, mesmo sem print de referência mobile — este critério é validado contra os princípios gerais de layout do DESIGN.md, não contra uma imagem específica.
7. Navegação via teclado (Tab) percorre marca → Personagens → Trailers → Estreia, exibindo `:focus-visible` com o anel `--ring-focus` em cada parada, apenas quando o nav está no estado `.visible`.
