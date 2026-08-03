# Spec: Seção Marquee (Faixa Superior — Personagens)

## 1. Objetivo

Documentar a especificação da faixa/marquee roxa que fica posicionada **acima da seção de Personagens**, com base exclusivamente no inventário visual extraído dos prints do Figma anexados nesta conversa. A faixa exibe um ticker horizontal contínuo com títulos e nomes de personagens do filme, separados por barras diagonais, sobre um fundo texturizado com overlay de cor.

Este documento serve como referência de implementação para desenvolvimento futuro, sem incluir código.

---

## 2. Inventário Visual

Extraído diretamente do print `desktop-print-marquee.png`.

### 2.1 Itens de texto (ticker)
Sequência de 6 itens, separados por "/":

1. SUPER MARIO GALAXY
2. NOS CINEMAS
3. UMA AVENTURA PELO COSMOS
4. MARIO
5. LUIGI
6. ROSALINA

*(o ciclo se repete — há um separador "/" após o último item, indicando loop contínuo)*

### 2.2 Elementos visuais identificados
- Barra horizontal (faixa) ocupando 100% da largura do container
- Fundo roxo/violeta semi-transparente sobre uma textura de imagem (still com estrelas/espaço, condizente com o tema Super Mario Galaxy)
- Separadores "/" entre cada item de texto, em branco, mesma família tipográfica dos itens
- Texto em caixa alta (uppercase), fonte sem serifa, peso regular/medium, cor branca
- Tracking (espaçamento entre letras) levemente aumentado, característico de marquee/ticker

### 2.3 Elementos não presentes
- Sem ícones
- Sem botões
- Sem logos
- Sem imagens isoladas (apenas a textura de fundo por trás da faixa)

---

## 3. Estrutura HTML (semântica, sem código)

Descrição da hierarquia esperada, sem markup real:

- **Section/Wrapper da faixa** (elemento de bloco full-width, posicionado acima da seção de Personagens)
  - **Camada de fundo** (imagem/textura cósmica)
  - **Camada de overlay** (cor roxa semi-transparente sobre a textura)
  - **Container do ticker** (elemento que contém a sequência de itens, com comportamento de rolagem/scroll horizontal contínuo)
    - **Item 1:** texto "SUPER MARIO GALAXY"
    - **Separador:** "/"
    - **Item 2:** texto "NOS CINEMAS"
    - **Separador:** "/"
    - **Item 3:** texto "UMA AVENTURA PELO COSMOS"
    - **Separador:** "/"
    - **Item 4:** texto "MARIO"
    - **Separador:** "/"
    - **Item 5:** texto "LUIGI"
    - **Separador:** "/"
    - **Item 6:** texto "ROSALINA"
    - **Separador:** "/" (fecha o ciclo antes de repetir)

A estrutura deve permitir duplicação da sequência de itens (grupo A + grupo B idêntico) para viabilizar um loop de rolagem infinita sem salto perceptível — inferido do comportamento visual de marquee, não confirmado por print estático.

---

## 4. Camadas (Layers)

| Camada | Descrição | Empilhamento (z-index conceitual) |
|---|---|---|
| Background image | Textura cósmica/estrelas visível através do overlay | Base (nível 0) |
| Overlay de cor | Camada roxa semi-transparente sobre a imagem | Nível 1 |
| Ticker/texto | Sequência de itens e separadores | Nível 2 (topo) |

---

## 5. Tokens (conforme DESIGN.md)

Uso exclusivo de tokens já definidos no `DESIGN.md` — nenhum valor novo foi inferido fora da paleta oficial.

| Elemento | Token sugerido | Valor |
|---|---|---|
| Overlay da faixa | `--cosmic-purple` | `#6a3cbc` |
| Fundo de seção (contexto, atrás da textura) | `--bg-mid` / `--bg-deep` | `#0a0a1a` / `#000000` |
| Texto dos itens do ticker | `--text-primary` | `#f5f0e8` *(ver Suposição 5.1)* |
| Separadores "/" | `--text-primary` ou `--text-muted` | `#f5f0e8` / `rgba(245,240,232,0.72)` *(ver Suposição 5.2)* |
| Fonte | `--font-body` | `Outfit, sans-serif` |
| Peso do texto (utility label / caixa alta) | Conforme regra "Utility labels" do DESIGN.md | Caixa alta com leve letter-spacing |
| Easing de eventual transição/loop | `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` |

### Observação de conformidade
- O print mostra o texto em branco puro (`#FFFFFF`) visualmente, mas o DESIGN.md proíbe uso de `#FFFFFF` como texto padrão quando `--text-primary` está definido (Seção 7, Anti-Patterns). Portanto, o token correto a aplicar é `--text-primary` (`#f5f0e8`), que é visualmente muito próximo do branco observado no print.
- O overlay roxo do print corresponde ao token `--cosmic-purple`, já previsto no DESIGN.md para "CTA secundário e overlays".

---

## 6. Suposições

Itens que não podem ser confirmados apenas pelo print estático e que ficam marcados como suposição, não como fato:

1. **5.1 — Cor exata do texto:** o print sugere branco puro; por regra do DESIGN.md, assume-se `--text-primary` (`#f5f0e8`) como substituto correto, não `#FFFFFF`.
2. **5.2 — Cor dos separadores "/":** visualmente idêntica ao texto; assume-se o mesmo token do texto principal (`--text-primary`), podendo alternativamente usar `--text-muted` caso se deseje reduzir contraste do separador — **não confirmado no print**.
3. **Duplicação de itens para loop infinito:** inferida do padrão visual de marquee/ticker; não há confirmação de que o Figma já contempla dois grupos duplicados.
4. **Velocidade e direção da rolagem:** não é possível determinar a partir de uma imagem estática. Direção (esquerda ou direita) e velocidade não estão especificadas no inventário.
5. **Origem exata da imagem de fundo/textura:** identificada apenas como "still com estrelas/espaço"; não há confirmação do asset ou nome do arquivo de origem.
6. **Altura exata e paddings da faixa:** não mensurados a partir do print (seria necessário o arquivo Figma ou specs de medidas).
7. **Opacidade exata do overlay roxo:** aparenta ser semi-transparente, mas o valor percentual não é confirmável apenas pela imagem.

---

## 7. Responsividade

Com base nas regras gerais do DESIGN.md (Seção 5 — Layout Principles), aplicadas ao contexto desta faixa:

- **Mobile (< 768px):** colapso obrigatório para comportamento sem overflow horizontal indesejado — a faixa deve manter o scroll/loop horizontal controlado (marquee), não um overflow de página. Os itens de texto devem manter legibilidade sem quebra de layout.
- **Espaçamento vertical:** deve seguir escala fluida via `clamp(...)`, conforme padrão do DESIGN.md, para altura da faixa entre breakpoints.
- **Largura:** a faixa é full-width (edge-to-edge), diferente dos blocos de conteúdo que respeitam largura máxima de 1200–1400px — não há confirmação de container centralizado para este elemento específico no print.
- **Não confirmado:** comportamento específico em tablet ou variações de tamanho de fonte por breakpoint (não há prints intermediários anexados).

---

## 8. Comportamento

- Ticker com rolagem horizontal contínua (padrão marquee), sugerindo movimento automático e loop infinito — inferido do padrão visual, não de interação capturada em print estático.
- Não há prints demonstrando estados de hover, pausa ao interagir, ou clique — portanto nenhum comportamento interativo pode ser especificado com confiança.
- Motion geral da faixa deve respeitar a diretriz do DESIGN.md (Seção 6): animações aplicadas via `transform` e `opacity`, evitando propriedades de layout, com easing `--ease-out-expo` como padrão caso uma transição de entrada/saída seja necessária.

---

## 9. Checklist

- [ ] Faixa full-width posicionada imediatamente acima da seção de Personagens
- [ ] Camada de imagem/textura de fundo aplicada
- [ ] Overlay de cor `--cosmic-purple` sobre a textura
- [ ] Sequência de 6 itens de texto na ordem: SUPER MARIO GALAXY / NOS CINEMAS / UMA AVENTURA PELO COSMOS / MARIO / LUIGI / ROSALINA
- [ ] Separadores "/" entre todos os itens, incluindo após o último (fechamento do ciclo)
- [ ] Texto em caixa alta, fonte `--font-body` (Outfit), cor `--text-primary`
- [ ] Letter-spacing leve aplicado (utility label style)
- [ ] Nenhum ícone, botão ou logo adicionado (fora do inventário original)
- [ ] Comportamento de loop horizontal contínuo implementado (duplicação de itens conforme necessário)
- [ ] Responsivo em mobile sem overflow horizontal indesejado da página
- [ ] Sem uso de `#FFFFFF` — uso de `--text-primary` conforme Anti-Patterns do DESIGN.md
- [ ] Sem gradientes ou cores fora da paleta cósmica oficial

---

## 10. Critérios Visuais de Aceite

1. A ordem e o texto exato dos 6 itens deve corresponder ao print, sem adição, remoção ou reordenação.
2. O overlay da faixa deve usar `--cosmic-purple`, mantendo a textura de fundo perceptível (semi-transparência), como no print.
3. O contraste entre texto e fundo deve permanecer alto (texto claro sobre overlay roxo), preservando legibilidade — alinhado ao princípio geral do DESIGN.md ("Interface prioriza legibilidade em fundo profundo").
4. Nenhum elemento visual adicional (ícone, botão, logo) deve ser introduzido — o print não contém nenhum.
5. A tipografia deve seguir `Outfit` (ou fallback `sans-serif`), nunca `Inter` ou outra família, conforme Anti-Patterns do DESIGN.md.
6. Separadores "/" devem manter consistência visual (mesma fonte e peso) com os itens de texto adjacentes.
7. Qualquer valor não confirmável pelo print (opacidade exata, altura, velocidade de scroll) deve ser tratado como decisão de implementação a validar com o time de design, não como dado do inventário.
