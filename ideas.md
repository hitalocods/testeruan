# Brainstorm de Design - App de Juros

## Contexto
Aplicação web responsiva para calcular e gerenciar juros de empréstimos. O usuário precisa de uma interface clara, intuitiva e profissional que inspire confiança ao lidar com dados financeiros.

---

## Resposta 1: Design Minimalista Moderno com Foco em Dados

<response>
<text>
**Design Movement:** Minimalismo Suíço + Data Visualization Moderna

**Core Principles:**
- Hierarquia clara através de tipografia e espaçamento
- Foco absoluto em legibilidade e acessibilidade
- Dados apresentados como protagonistas, não decoração
- Interface limpa que não compete com a informação

**Color Philosophy:**
- Paleta neutra (cinza, branco) como base
- Verde suave (#10b981) para ações positivas e cálculos
- Vermelho suave (#ef4444) para alertas de vencimento
- Azul profundo (#1e40af) para elementos interativos
- Raciocínio: cores neutras reduzem fadiga visual em dashboards financeiros; cores de destaque são usadas estrategicamente

**Layout Paradigm:**
- Grid assimétrico: sidebar esquerda com navegação, área principal com cards em cascata
- Seção de entrada (formulário) no topo, listagem de cobranças abaixo
- Cards com bordas suaves, sem sombras pesadas

**Signature Elements:**
- Cards com borda esquerda colorida (verde para ativo, vermelho para vencido)
- Ícones de status (relógio, check, alerta)
- Tipografia com contraste: títulos em bold, subtítulos em peso regular

**Interaction Philosophy:**
- Transições suaves (200ms) entre estados
- Hover effects sutis (mudança de fundo, elevação leve)
- Feedback imediato em formulários (validação em tempo real)

**Animation:**
- Entrada de cards com fade + slide suave (300ms)
- Hover em cards: elevação leve (2-4px) com sombra suave
- Botões com ripple effect ao clicar
- Transição de cores em status (verde → vermelho) com animação de 500ms

**Typography System:**
- Display: Poppins Bold para títulos principais
- Body: Inter Regular para conteúdo
- Números: Monospace (Courier) para valores monetários
- Hierarquia: 32px (h1) → 24px (h2) → 16px (body) → 14px (caption)
</text>
<probability>0.08</probability>
</response>

---

## Resposta 2: Design Moderno com Gradientes Sutis e Glassmorphism

<response>
<text>
**Design Movement:** Glassmorphism + Neumorphism Suave

**Core Principles:**
- Profundidade através de camadas de vidro fosco
- Suavidade em todas as interações
- Contraste visual sem agressividade
- Sensação de modernidade e sofisticação

**Color Philosophy:**
- Fundo: gradiente suave de azul claro (#f0f9ff) para branco
- Primário: Azul vibrante (#3b82f6) para ações
- Secundário: Púrpura suave (#a78bfa) para destaques
- Destaque: Âmbar (#f59e0b) para alertas de vencimento
- Raciocínio: gradientes criam sensação de profundidade; cores vibrantes mas não agressivas

**Layout Paradigm:**
- Layout em duas colunas: formulário à esquerda (sticky), listagem à direita
- Cards com efeito glassmorphism (fundo semi-transparente com blur)
- Espaçamento generoso entre elementos

**Signature Elements:**
- Cards com efeito de vidro fosco (backdrop-filter: blur)
- Ícones com gradientes sutis
- Badges com fundo glassmorphic

**Interaction Philosophy:**
- Cliques revelam camadas (como abrir vidro)
- Hover effects com mudança de blur e opacidade
- Animações fluidas que sugerem movimento natural

**Animation:**
- Entrada de cards: fade + scale (0.95 → 1) em 400ms
- Hover: aumento de blur e elevação leve
- Transição entre estados: 300ms com easing ease-out
- Pulsação suave em elementos de alerta

**Typography System:**
- Display: Playfair Display para títulos (elegância)
- Body: Poppins para conteúdo (modernidade)
- Números: IBM Plex Mono para valores
- Hierarquia: 36px (h1) → 24px (h2) → 16px (body) → 13px (caption)
</text>
<probability>0.07</probability>
</response>

---

## Resposta 3: Design Funcional com Ênfase em Usabilidade

<response>
<text>
**Design Movement:** Design Funcional Escandinavo + Brutalism Suave

**Core Principles:**
- Forma segue função absolutamente
- Cada elemento tem propósito claro
- Tipografia como ferramenta de navegação
- Sem ornamentação desnecessária

**Color Philosophy:**
- Paleta restrita: preto (#1a1a1a), branco, cinza (#6b7280)
- Verde floresta (#065f46) para ações e positivos
- Laranja (#d97706) para avisos
- Azul marinho (#0c2340) para links
- Raciocínio: cores restritas criam hierarquia clara; tons terrosos transmitem segurança

**Layout Paradigm:**
- Layout vertical único: formulário no topo (full-width), listagem abaixo
- Tabela responsiva para dados (não cards)
- Tipografia grande e legível como estrutura

**Signature Elements:**
- Linhas horizontais para separação (não sombras)
- Tipografia como elemento visual primário
- Botões com bordas, sem preenchimento
- Status indicados por tipografia + cor (não ícones)

**Interaction Philosophy:**
- Cliques mudam cor de fundo
- Hover: mudança de cor de texto
- Sem animações desnecessárias
- Feedback através de mudança de estado visual

**Animation:**
- Transições de cor: 150ms
- Nenhuma animação de entrada
- Hover effects instantâneos ou muito rápidos (100ms)
- Animação de carregamento: spinner simples

**Typography System:**
- Display: IBM Plex Sans Bold para títulos
- Body: IBM Plex Sans Regular para conteúdo
- Números: IBM Plex Mono para valores
- Hierarquia: 40px (h1) → 28px (h2) → 16px (body) → 12px (caption)
</text>
<probability>0.06</probability>
</response>

---

## Design Escolhido: **Minimalismo Suíço + Data Visualization Moderna**

Escolhi a **Resposta 1** porque:

1. **Apropriado para contexto financeiro:** Minimalismo Suíço transmite confiança, profissionalismo e clareza — exatamente o que um app de gestão de juros precisa.

2. **Dados como protagonista:** A interface não compete com a informação. O usuário vê imediatamente o que importa: nome, vencimento, valor, juros.

3. **Escalabilidade:** Design limpo permite adicionar funcionalidades (relatórios, gráficos, filtros) sem poluição visual.

4. **Acessibilidade:** Tipografia clara, contraste adequado, hierarquia visual forte.

5. **Responsividade natural:** Layout baseado em grid assimétrico funciona bem em mobile, tablet e desktop.

### Decisões de Design Específicas:

- **Tipografia:** Poppins Bold para títulos (modernidade), Inter Regular para corpo (legibilidade)
- **Cores:** Verde (#10b981) para cobranças ativas, Vermelho (#ef4444) para vencidas, Azul (#1e40af) para ações
- **Componentes:** Cards com borda esquerda colorida indicando status
- **Animações:** Transições suaves (200-300ms) sem excessos
- **Espaçamento:** Generoso, respeitando a "regra do branco"

Este design é profissional, moderno e coloca o foco onde deve estar: nos dados e na funcionalidade.
