// scripts/build-tokens.js
// Lê tokens.json e gera src/tokens.css com o @theme do Tailwind v4.
// Uso: node scripts/build-tokens.js
//
// Cada grupo vira um "namespace" do Tailwind, que gera as classes sozinho:
//   color.text        → --color-text        → text-text, bg-text, border-text
//   font-family.serif → --font-serif        → font-serif
//   text.body         → --text-body (+ line-height) → text-body
//   radius.card       → --radius-card       → rounded-card
//   container.prose   → --container-prose   → max-w-prose

import { readFileSync, writeFileSync } from 'fs'

const tokens = JSON.parse(readFileSync('./tokens.json', 'utf-8'))
const out = ['/* Gerado por scripts/build-tokens.js. Não edite: edite tokens.json */', '', '@theme {']
const note = (t) => (t.$description ? `  /* ${t.$description} */` : '')

const simple = { color: 'color', 'font-family': 'font', radius: 'radius', container: 'container' }
for (const [group, prefix] of Object.entries(simple)) {
  for (const [name, t] of Object.entries(tokens[group] ?? {})) out.push(`  --${prefix}-${name}: ${t.$value};${note(t)}`)
  out.push('')
}
for (const [name, t] of Object.entries(tokens.text ?? {})) {
  out.push(`  --text-${name}: ${t.$value.fontSize};${note(t)}`)
  out.push(`  --text-${name}--line-height: ${t.$value.lineHeight};`)
}
out.push('}', '')

writeFileSync('./src/tokens.css', out.join('\n'))
const n = (g) => Object.keys(tokens[g] ?? {}).length
console.log(`tokens.css gerado: ${n('color')} cores, ${n('text')} estilos de texto, ${n('font-family')} fontes`)
