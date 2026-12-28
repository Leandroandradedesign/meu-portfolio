---
name: Leandro Andrade — Portfolio
status: "validado no Figma em 27/12/2026; valores em tokens.json"
colors:
  bg: "#fafafb"
  surface: "#ffffff"
  surface-subtle: "#f3f3f4"
  text: "#18181b"
  text-muted: "#52525b"
  text-subtle: "#71717a"
  border: "#e0e0e5"
  accent: "#18181b"
  success: "#219954"
typography:
  display:   { fontFamily: Libre Baskerville, fontSize: 36px, lineHeight: 46px }
  title:     { fontFamily: Libre Baskerville, fontSize: 34px, lineHeight: 48px }
  card:      { fontFamily: Libre Baskerville, fontSize: 26px, lineHeight: 32px }
  heading:   { fontFamily: Libre Baskerville, fontSize: 24px, lineHeight: 34px }
  quote:     { fontFamily: Libre Baskerville, fontSize: 20px, lineHeight: 32px }
  body:      { fontFamily: Geist, fontSize: 16px, lineHeight: 28px }
  small:     { fontFamily: Geist, fontSize: 14px, lineHeight: 22px }
  caption:   { fontFamily: Geist, fontSize: 13px, lineHeight: 22px }
  label:     { fontFamily: Geist Medium, fontSize: 12px, lineHeight: 20px, textCase: upper, letterSpacing: 6% }
  nav:       { fontFamily: Geist Medium, fontSize: 12px, lineHeight: 24px }
rounded:
  card: 16px
  pill: 999px
grid:
  container: "max-w-page (1156px) mx-auto, margem lateral 24px no celular"
  prose: "max-w-column (700px)"
figma: "rwbor72AYxCLnNnNOZ6hgW (Meu portifolio, Page 1)"
---

## Visão geral

Portfólio de Leandro Andrade, Product Designer sênior. A direção é **o básico bem feito**: limpo e minimalista, com a assinatura na tipografia e no espaço em branco, sem enfeite. O site deve parecer escolhido, não decorado. Ele evolui com o tempo; a v1 não tenta mostrar tudo.

Quem lê tem de 2 a 5 minutos, muitas vezes no celular. Hierarquia clara e leitura rápida vêm antes de qualquer efeito.

## Princípios

1. **A tipografia carrega a assinatura.** Libre Baskerville nos títulos, Geist no texto. Poucos tamanhos.
2. **Cor quase ausente.** Fundo quase branco e tons de cinza neutro (zinc). A única cor é o ponto verde do selo "Aberto a oportunidades".
3. **Prova antes da narrativa.** Sem cartões de números: os números ficam no corpo do case, com o texto exato do que medem.
4. **Uma ilustração por case, só na home.** Os cartões da home usam ilustrações isométricas de traço fino (feitas pelo Leandro), para padronizar os três cases. Dentro do case, só imagens do trabalho real.
5. **Nada que não ajude a decidir.** Sem animação decorativa, sem ornamento.

## Cores

- **bg (#fafafb):** fundo da página.
- **surface (#ffffff):** cartões de case na home.
- **surface-subtle (#f3f3f4):** fundo das imagens e do mapa de comportamento.
- **text (#18181b):** títulos, trechos em destaque no texto e links.
- **text-muted (#52525b):** texto corrido, metadados, rótulos e navegação.
- **text-subtle (#71717a):** anotações secundárias.
- **border (#e0e0e5):** divisórias finas.
- **success (#219954):** só o ponto do selo de disponibilidade.

## Tipografia

- **Títulos em Libre Baskerville Regular.** Peso regular: o tamanho já dá a hierarquia.
- **Texto em Geist.** Regular no corpo; Medium com a cor `text` para destacar um trecho dentro do parágrafo.
- **Rótulos e sobretítulos:** Geist Medium 12, caixa alta, espaçamento de 6%.
- Corpo em 16px no site (no Figma está 14px), para leitura confortável no celular.

## Layout

- **Container:** 1156px de largura máxima; margem lateral de 24px no celular.
- **Coluna de leitura:** 700px. No case, o índice de seções (196px) fica à esquerda no desktop e some no celular.
- **Home:** abertura (título + dois parágrafos) → "Projetos selecionados" → três cartões (ilustração à esquerda, texto à direita; empilham no celular).
- **Case (modelo Andrea Vollendorf):** sobretítulo com o cliente → título → resumo com uma frase em destaque → linha fina e dois campos (Função, Período) → imagem de abertura (a Logicalis não tem) → seções.
- **Seção do case:** sobretítulo (rótulo) → título-afirmação (heading) → corpo. Seções separadas por 72px.
- **Sobre:** título + bio com foto → ferramentas → linha do tempo.

## Componentes

- **Cabeçalho:** nome à esquerda (Libre Baskerville Medium 14); Projetos, Sobre, Baixar CV e o selo "Aberto a oportunidades" (pílula com borda e ponto verde, abre o e-mail).
- **Cartão de case:** fundo `surface`, raio 16, padding 16; ilustração em `surface-subtle`; meta (cliente • tipo • ano), título, uma frase, "Ver estudo de caso →".
- **Destaque:** barra vertical de 2px à esquerda e texto em `quote`.
- **Tabela:** linhas com borda superior fina, sem fundo.
- **Rodapé:** "Construído com React, Vite e Claude Code." à esquerda; LinkedIn e e-mail à direita.

## O que não fazer

- Não usar gradiente, sombra pesada, glassmorphism nem animação de entrada.
- Não usar mais de duas famílias de fonte.
- Não colocar cor de acento "porque fica bonito".
- Não escrever número sem o texto exato do que ele mede.
- Não usar a ilustração da home dentro do case.
