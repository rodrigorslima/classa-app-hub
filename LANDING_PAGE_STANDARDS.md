# Padrão Oficial de Landing Pages — ClassA App Hub

Este guia documenta o padrão de **design, responsividade e conversão (CRO)** validado no **Cartaz Promocional** ([cartazpromocional.html](./src/templates/cartazpromocional.html) + [cartazpromocional.css](./src/assets/css/cartazpromocional.css)), para ser reutilizado em **novos aplicativos** e na **atualização dos apps existentes** do hub.

---

## 1. Princípios Visuais (Profissional e sem "cara de IA")

- **Tema claro por padrão (Light-first):** fundo `#ffffff`, seções alternadas em `#f7f8fa`, bordas finas de `1px solid #e5e7eb`, texto principal `#111827`, texto secundário `#374151` e auxiliar `#6b7280`.
- **1 cor primária da marca (para CTAs e destaques):** extraída do ícone/interface real do app (ex.: `#d92323` no Cartaz Promocional).
- **Evitar clichês visuais:**
  - Não usar fundos escuros genéricos com esferas neon/blur flutuantes (`glow-orb`).
  - Não usar gradiente em títulos `<h1>`.
  - Não usar textos genéricos (*"Focado em Performance"*, *"Interface Moderna e Intuitiva"*, *"Pronto para otimizar sua rotina?"*). Sempre escrever benefícios concretos do dia a dia do usuário.
- **Tipografia limpa:** `Inter` (`400`, `500`, `600`, `700`, `800`), títulos com `letter-spacing: -0.025em` a `-0.03em` e `line-height: 1.1` a `1.2`.

---

## 2. Estrutura Obrigatória de Conversão (CRO)

Projetada para **tráfego pago mobile** (Meta Ads, Google Ads, TikTok Ads), onde mais de 85% dos acessos vêm do celular:

1. **Header fixo em 1 linha (`64px`):**
   - Esquerda: ícone do app (`32px`) + nome do app (`white-space: nowrap`).
   - Direita: links de seção no desktop (`>= 860px`) + botão primário **"Baixar grátis"** (`white-space: nowrap`).
2. **Hero acima da dobra (Mobile-First):**
   - **Selo de prova social em 1 linha:** `★ 4.8 · 1.910 avaliações · +50 mil downloads` (compacto no mobile para não quebrar linha).
   - **Headline direta (`<h1>`):** benefício principal em até 10 palavras.
   - **Subtítulo curto (1 frase):** o que o app faz e qual resultado entrega.
   - **Botões das lojas imediatamente visíveis (Smart OS):**
     - Android detectado → botão **Google Play** como primário (cor da marca) e **App Store** secundário.
     - iOS detectado → JS inverte automaticamente destacando **App Store** como primário.
   - **Micro-confiança abaixo dos botões:** 3 pontos curtos com check verde (*Grátis para começar*, *Sem precisar de computador*, etc.).
   - **Pílulas de público/segmentos** + **Mockup limpo do celular** (sem inclinação 3D exagerada nem brilho neon).
3. **Como funciona (3 passos):**
   - Cards numerados (`1`, `2`, `3`) em 1 coluna no mobile e **3 colunas** no desktop (`>= 860px`), quebrando a fricção inicial.
4. **Carrossel de telas reais (`#telas`):**
   - 5 telas reais do app com **legenda curta de benefício** abaixo de cada imagem (`<figure>` + `<figcaption>`).
   - Scroll horizontal nativo com `scroll-snap-type: x mandatory` no mobile + **setas `<` / `>`** no desktop (`>= 860px`).
5. **Recursos principais (`#recursos`) + CTA intermediário:**
   - Grid 2×2 no desktop (1 coluna no mobile) com 4 diferenciais práticos e ícones SVG simples.
   - Logo abaixo dos 4 cards: **faixa de CTA intermediário** (*"Quer testar no seu celular agora?"* + botão inteligente `Baixar grátis agora`).
6. **Avaliações reais (`#avaliacoes`):**
   - Resumo da nota + **número par de avaliações (ideal: 6 cards)** para formar grid simétrico `3×2` no desktop (sem card órfão na última linha).
   - Nomes dos avaliadores padronizados (evitar TUDO MAIÚSCULO).
7. **FAQ de objeções reais (`#duvidas`):**
   - 5 a 6 perguntas com `<details>` / `<summary>` (a primeira aberta por padrão), respondendo às objeções que travam o download:
     - É gratuito?
     - Como funciona na prática / compatibilidade?
     - Funciona no Android e no iPhone?
     - Personalização / privacidade / facilidade de uso?
8. **CTA Final + Rodapé legal limpo:**
   - Caixa centralizada com ícone, título de fechamento e os dois botões das lojas.
   - Rodapé com links obrigatórios: **Política de Privacidade**, **Termos de Uso** e **Outros Apps**.
9. **Barra fixa inferior no mobile (`.cp-sticky-bar`):**
   - Aparece via `IntersectionObserver` assim que o usuário rola além do Hero no celular, mantendo o botão **Baixar grátis** sempre acessível (oculta no desktop `>= 860px`).

---

## 3. Regras Técnicas & Prevenção de Bugs

### 3.1. Evitar conflito de CSS com extensões do Chrome
> **Lição real:** extensões do Chrome (como color pickers / cupons) injetam CSS global com nomes genéricos como `.cp-container { height: 500px; }`, quebrando a página inteira.

- **Nunca** usar classes genéricas como `.container`, `.cp-container`, `.wrapper` ou `.modal` sem prefixo único do projeto/app.
- **Sempre** usar um container com prefixo próprio (ex.: `.cartaz-wrap`, `.listapro-wrap`, `.classa-wrap`) e declarar `height: auto;` explicitamente.

### 3.2. Open Graph para anúncios e WhatsApp
- `og:url` e `og:image` devem ser **URLs absolutas** (`https://rodrigorslima.github.io/classa-app-hub/...`), nunca caminhos relativos (`../assets/...`), para que Facebook, Instagram e WhatsApp carreguem a miniatura corretamente.

### 3.3. Responsividade Mobile (`390px`) e Desktop (`1280px`)
Antes de fazer commit/push, validar localmente no Chrome:
- `document.documentElement.scrollWidth <= window.innerWidth` (**0 overflow horizontal** em `390×844` e `1280×800`).
- **0 sobreposições** entre seções.
- Header e selo de prova social em **1 única linha** no mobile (`390px`).
- Rodapé com altura compacta no desktop (sem espaço vazio extra) e `padding-bottom` suficiente no mobile para não ficar atrás da barra fixa.

---

## 4. Como Aplicar em um Novo App (ou Migrar um App Existente)

O [build.js](./build.js) já suporta templates e CSS dedicados por app sem afetar os demais aplicativos do hub:

### Passo a passo
1. **Assets:** coloque o ícone, mockup e 5 screenshots em `src/assets/images/<app-id>/`.
2. **Dados (`src/apps/<app-id>.json`):**
   - Preencha `id`, `name`, `tagline`, `description`, `rating`, `reviewsCount`, `links.playStore`, `links.appStore`.
   - Cadastre **6 avaliações** com nomes padronizados (para fechar grid 3×2 no desktop).
   - Mantenha `privacyPolicy` e `termsOfUse` completos (o `build.js` gera `privacidade.html` e `termos.html` automaticamente).
3. **Template e CSS:**
   - **Opção A (rápida — dedicada por app):** copie `src/templates/cartazpromocional.html` para `src/templates/<app-id>.html` e `src/assets/css/cartazpromocional.css` para `src/assets/css/<app-id>.css`, trocando a cor primária (`--cp-red` / `--cp-red-hover` / `--cp-red-soft`), os textos, as URLs de Open Graph e o nome do container wrap.
   - **Opção B (global para todos os apps existentes):** quando quiser migrar os outros 10 apps de uma vez, promova o layout de `cartazpromocional.html` + `cartazpromocional.css` para o template padrão `src/templates/landing.html`, trocando as cores fixas pelas variáveis `{{THEME_PRIMARY}}` / `{{THEME_SECONDARY}}` e movendo os textos de passos, legendas de screenshots e FAQ para campos opcionais no JSON de cada app.
4. **Compilar e testar localmente antes do commit:**
   ```bash
   node build.js
   ```
   Abra `<app-id>/index.html` no navegador (ou rode `npm start` em `http://localhost:3000/<app-id>/`), teste em `390×844` (mobile) e `1280×800` (desktop), e **só depois** faça `git add`, `git commit` e `git push`.

---

## 5. Status de Migração dos Apps no Hub

| Página / App (`id`) | Status do Padrão |
|---|---|
| `index.html` (Home do Hub) | ✅ Migrado (Light-first com busca + filtro por categoria) |
| `cartazpromocional` | ✅ Migrado (template dedicado de referência) |
| `cubemaster` | ✅ Migrado (padrão `landing.html` + `hub-light.css`) |
| `eduusados` | ✅ Migrado (padrão `landing.html` + `hub-light.css`) |
| `listapro` | ✅ Migrado (padrão `landing.html` + `hub-light.css`) |
| `meumes` | ✅ Migrado (padrão `landing.html` + `hub-light.css`) |
| `placarvolei` | ✅ Migrado (padrão `landing.html` + `hub-light.css`) |
| `retrocreate` | ✅ Migrado (padrão `landing.html` + `hub-light.css`) |
| `saloncare` | ✅ Migrado (padrão `landing.html` + `hub-light.css`) |
| `sorteio` | ✅ Migrado (padrão `landing.html` + `hub-light.css`) |
| `tagproduto` | ✅ Migrado (padrão `landing.html` + `hub-light.css`) |
| `vendi` | ✅ Migrado (padrão `landing.html` + `hub-light.css`) |
| `privacidade.html` / `termos.html` (todos) | ✅ Migrado (padrão `document.html` + `hub-light.css`) |
