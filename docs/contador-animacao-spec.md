# Especificação — Contador Regressivo com Flip Vertical

## 1. Visão geral

Contador regressivo (dias / horas / minutos / segundos) até uma data-alvo, no estilo "cartela de relógio de aeroporto" (split-flap). A cada segundo, o dígito das unidades de segundo vira para o número anterior. Quando os segundos chegam a `00` e viram para `59`, o dígito de minutos também vira. O mesmo efeito de cascata se propaga para horas e dias.

Baseado no print enviado: 4 blocos (DIAS, HORAS, MIN, SEG), fundo escuro translúcido com borda sutil, números grandes em branco, com uma linha divisória horizontal no meio de cada cartela.

## 2. Estrutura HTML

Cada unidade (dias, horas, min, seg) é composta por **dois dígitos independentes** (cada dígito flipa sozinho, não o número inteiro). Isso é importante: em "09 → 08", apenas o dígito da direita (unidade) flipa; se fosse "10 → 09", o dígito da esquerda também flipa.

```html
<div class="countdown">
  <div class="unit" data-unit="days">
    <div class="digit-group">
      <div class="flip-digit" data-position="tens"></div>
      <div class="flip-digit" data-position="ones"></div>
    </div>
    <span class="label">DIAS</span>
  </div>

  <div class="unit" data-unit="hours">
    <div class="digit-group">
      <div class="flip-digit" data-position="tens"></div>
      <div class="flip-digit" data-position="ones"></div>
    </div>
    <span class="label">HORAS</span>
  </div>

  <div class="unit" data-unit="minutes">
    <div class="digit-group">
      <div class="flip-digit" data-position="tens"></div>
      <div class="flip-digit" data-position="ones"></div>
    </div>
    <span class="label">MIN</span>
  </div>

  <div class="unit" data-unit="seconds">
    <div class="digit-group">
      <div class="flip-digit" data-position="tens"></div>
      <div class="flip-digit" data-position="ones"></div>
    </div>
    <span class="label">SEG</span>
  </div>
</div>
```

### Estrutura interna de cada `.flip-digit` (gerada via JS)

Cada dígito precisa de **4 camadas** para o efeito de flip realista (metade de cima estática, metade de baixo estática, e uma aba que gira):

```html
<div class="flip-digit">
  <div class="digit-upper-static">8</div>   <!-- número atual, metade de cima, parado -->
  <div class="digit-lower-static">8</div>   <!-- número atual, metade de baixo, parado -->
  <div class="flip-panel front">9</div>     <!-- aba que gira: começa mostrando o número ANTIGO (metade de cima) -->
  <div class="flip-panel back">8</div>      <!-- aba que gira: termina mostrando o número NOVO (metade de baixo) -->
</div>
```

Explicação do truque visual (split-flap clássico):
- **Camadas estáticas** já mostram o número novo, sempre. Isso evita "flash" no fim da animação.
- **`flip-panel front`**: metade de cima, mostra o número **antigo**, gira de `rotateX(0deg)` até `rotateX(-90deg)` (some, como se dobrasse pra trás).
- **`flip-panel back`**: metade de baixo, mostra o número **novo**, gira de `rotateX(90deg)` até `rotateX(0deg)` (aparece, como se dobrasse pra frente), com um pequeno delay (metade da duração total) para simular a queda física da aba.

## 3. CSS — mecânica do flip

```css
.flip-digit {
  position: relative;
  width: var(--digit-width, 52px);
  height: var(--digit-height, 72px);
  font-size: 48px;
  font-weight: 700;
  color: #fff;
  perspective: 300px;
}

.digit-upper-static,
.digit-lower-static,
.flip-panel {
  position: absolute;
  left: 0;
  width: 100%;
  height: 50%;
  overflow: hidden;
  display: flex;
  justify-content: center;
  background: rgba(15, 15, 30, 0.85);
  border-radius: 6px;
}

.digit-upper-static, .flip-panel.front { top: 0; align-items: flex-end; border-bottom: 1px solid rgba(255,255,255,0.08); }
.digit-lower-static, .flip-panel.back  { bottom: 0; align-items: flex-start; }

/* o conteúdo de texto é duplicado em altura total e deslocado,
   pra metade de cima cortar a metade de baixo do número e vice-versa */
.digit-upper-static span, .flip-panel.front span { transform: translateY(50%); }
.digit-lower-static span, .flip-panel.back span  { transform: translateY(-50%); }

.flip-panel {
  transform-origin: 50% 100%; /* front dobra a partir da base */
  backface-visibility: hidden;
  will-change: transform;
}
.flip-panel.back {
  transform-origin: 50% 0%; /* back dobra a partir do topo */
  transform: rotateX(90deg);
}

/* Estado ativado via classe JS */
.flip-digit.flipping .flip-panel.front {
  animation: flip-front var(--flip-duration, 600ms) cubic-bezier(.4,0,.2,1) forwards;
}
.flip-digit.flipping .flip-panel.back {
  animation: flip-back var(--flip-duration, 600ms) cubic-bezier(.4,0,.2,1) forwards;
  animation-delay: calc(var(--flip-duration, 600ms) / 2);
}

@keyframes flip-front {
  0%   { transform: rotateX(0deg); }
  50%, 100% { transform: rotateX(-90deg); }
}
@keyframes flip-back {
  0%, 50% { transform: rotateX(90deg); }
  100% { transform: rotateX(0deg); }
}
```

> Nota: `perspective` fica no container pai (`.flip-digit`), não nos painéis, para as duas metades compartilharem o mesmo ponto de fuga e o efeito parecer uma cartela única virando, não duas peças soltas.

## 4. Lógica JS — cascata de atualização

Regra central: **o timer roda a cada 1000ms**. A cada tick, recalcula-se o tempo restante e compara **dígito a dígito** com o valor anterior renderizado. Só os dígitos que mudaram recebem a classe `.flipping` (evita re-flipar tudo toda hora).

```js
const targetDate = new Date("2026-12-25T00:00:00-03:00");
let previousValues = null; // { days: "244", hours: "10", minutes: "09", seconds: "09" }

function getTimeParts(target) {
  const diff = Math.max(0, target - Date.now());
  const days    = Math.floor(diff / 86400000);
  const hours   = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return {
    days:    String(days).padStart(2, "0"), // ou 3 dígitos se days pode passar de 99 — ver seção 6
    hours:   String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

function updateDigitGroup(unitEl, oldStr, newStr) {
  const digits = unitEl.querySelectorAll(".flip-digit");
  [...newStr].forEach((newChar, i) => {
    const oldChar = oldStr ? oldStr[i] : newChar;
    if (oldChar !== newChar) {
      flipDigit(digits[i], oldChar, newChar);
    }
  });
}

function flipDigit(digitEl, oldChar, newChar) {
  // atualiza camadas estáticas pro valor novo (já)
  digitEl.querySelector(".digit-upper-static span").textContent = newChar;
  digitEl.querySelector(".digit-lower-static span").textContent = newChar;
  // painel que gira mostra a transição old -> new
  digitEl.querySelector(".flip-panel.front span").textContent = oldChar;
  digitEl.querySelector(".flip-panel.back span").textContent = newChar;

  digitEl.classList.remove("flipping");
  void digitEl.offsetWidth; // força reflow pra permitir re-disparar a animação
  digitEl.classList.add("flipping");
}

function tick() {
  const current = getTimeParts(targetDate);
  if (previousValues) {
    updateDigitGroup(document.querySelector('[data-unit="days"]'),    previousValues.days,    current.days);
    updateDigitGroup(document.querySelector('[data-unit="hours"]'),   previousValues.hours,   current.hours);
    updateDigitGroup(document.querySelector('[data-unit="minutes"]'), previousValues.minutes, current.minutes);
    updateDigitGroup(document.querySelector('[data-unit="seconds"]'), previousValues.seconds, current.seconds);
  } else {
    // primeira renderização: sem animação, só popula os valores
    initDigits(current);
  }
  previousValues = current;
}

setInterval(tick, 1000);
tick(); // primeira chamada imediata
```

### Por que a cascata "funciona sozinha"

Não é preciso codificar regras explícitas tipo "se segundos == 0, então flipar minutos". Como o tick roda a cada segundo e sempre compara valor antigo vs novo **dígito a dígito**, no momento em que `seconds` vira de `00` para `59` (voltando), o valor de `minutes` também terá mudado naquele mesmo tick — e a comparação detecta isso automaticamente e dispara o flip nos dois. O mesmo se propaga para horas e dias. Isso mantém o código simples e sem duplicação de lógica de "carry".

## 5. Sincronismo (dessincronização por delay em cascata)

Para reproduzir o efeito físico real de um painel split-flap (onde a mudança "sobe" de segundos para minutos com uma leve defasagem, ao invés de tudo mudar exatamente no mesmo frame), pode-se opcionalmente adicionar um pequeno atraso incremental por unidade:

- Segundos: flip imediato (delay 0ms)
- Minutos: delay de ~80ms
- Horas: delay de ~160ms
- Dias: delay de ~240ms

Isso é puramente estético e opcional — implementar com `setTimeout` envolvendo a chamada de `updateDigitGroup` de cada unidade, ou via variável CSS `--flip-delay` por unidade.

## 6. Casos de borda

| Caso | Tratamento |
|---|---|
| `days` passa de 99 | Usar 3 dígitos fixos (`String(days).padStart(3, "0")`) se a contagem regressiva puder ultrapassar 99 dias, senão manter 2. **Decidir isso antes de implementar**, pois muda o número de `.flip-digit` no HTML de "dias". No print atual o valor é 244 → precisa de 3 dígitos. |
| Contagem chega a zero | Ao atingir `0`, parar o `setInterval` e trocar o conteúdo por uma mensagem (ex: "Já estreou!" / link para o filme). Definir esse comportamento com o time de produto/design. |
| Aba/janela em segundo plano | `setInterval` pode atrasar quando a aba não está ativa. Recalcular sempre a partir de `targetDate - Date.now()` (como já faz `getTimeParts`) evita drift acumulado — o tick só "perde frames" de animação, nunca perde precisão de tempo real. |
| Fuso horário | A data-alvo deve ser definida com fuso explícito (ex: `-03:00` para Brasília) para não depender do fuso do navegador do usuário. |
| Acessibilidade | Envolver o contador com `aria-live="off"` (não ler a cada segundo) e fornecer um texto alternativo estático tipo `aria-label="244 dias, 10 horas, 9 minutos e 9 segundos restantes"` atualizado a cada minuto, não a cada segundo, para não sobrecarregar leitores de tela. |
| `prefers-reduced-motion` | Se o usuário tiver essa preferência ativada no SO, desativar a animação de flip e apenas trocar o texto instantaneamente (`transition: none`). |

## 7. Estilo visual (baseado no print)

- Fundo do bloco do contador: card com cantos arredondados (~16px), fundo `rgba(15,15,30,0.6)` ou similar, borda de 1px sutil `rgba(255,255,255,0.1)`.
- Números: branco puro `#ffffff`, peso bold, fonte arredondada/geométrica (parece ser algo como Poppins/Nunito).
- Rótulos (DIAS/HORAS/MIN/SEG): cinza claro `rgba(255,255,255,0.5)`, letter-spacing amplo, tamanho pequeno (~11px), maiúsculas.
- Cada dígito individual em cartela própria com leve sombra/profundidade para reforçar o efeito de "peça física".
- Separador entre grupos (dias | horas | min | seg): espaço em branco, sem `:` visível no print — apenas espaçamento e rótulo abaixo.

## 8. Resumo do fluxo de implementação

1. Montar o HTML com 4 unidades × 2 (ou 3, para dias) `flip-digit` cada.
2. Gerar dinamicamente via JS a estrutura interna de 4 camadas de cada `flip-digit`.
3. Implementar CSS do split-flap (estático + animação).
4. Implementar `tick()` com comparação dígito a dígito e cascata automática.
5. Adicionar tratamento de zero, fuso horário e `prefers-reduced-motion`.
6. Testar visualmente a virada de 59→00 em segundos, minutos e horas simultaneamente para validar a cascata.
