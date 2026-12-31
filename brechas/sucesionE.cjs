'use strict'
// B744. Las coordenadas remiten a la edición de Scheuermann V8-1.4.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict')
const parts = fs.readFileSync(process.argv[2], 'utf8').replace(/^\uFEFF/, '').replace(/\r/g, '').trim().split('\f')
assert.equal(parts.length, 17)
const rows = {}, words = []
parts.forEach((page, i) => {
  const p = i + 58
  let lines = page.toLowerCase().split('\n').map(x => x.trim().replace(/\s+/g, ' ')).filter(x => x && x !== String(p))
  if (p === 58) lines = lines.slice(lines.indexOf('evaru kainga'))
  if (p === 74) {
    const end = lines.findIndex(s => s.includes('text2thomson'))
    if (end >= 0) lines = lines.slice(0, end)
  }
  assert.equal(lines.length, p === 58 ? 3 : p === 74 ? 64 : 102)
  rows[p] = lines
  lines.forEach((line, j) => line.split(' ').forEach((w, k) => words.push({w, at: [p, j+1, k+1].join('.')})))
})
assert.equal(words.length, 16200)
const out = [['prueba','desde','hasta','forma_1','forma_2','posiciones_E','resultado']]
const kings = []
for (let i=6; i<=15; ++i) {
  const m = /^ko (.+) ariki motongi$/.exec(rows[59][i-1])
  assert(m)
  const pair = m[1].split(' a ')
  assert.equal(pair.length, i===6 ? 1 : 2)
  const [name, parent] = pair
  if (parent) assert.equal(parent,kings.at(-1))
  kings.push(name)
  out.push(['lista','59.'+i,'59.'+i,name,parent||'-',kings.length,parent?'enlaza':'inicio'])
}
const passage = rows[59].slice(45,49).join(' ')
const names = [...passage.matchAll(/\b(?:i te au|ki te tau) i a (\w+(?: \w+)?)(?= i pari| ki te tau|$)/g)].map(m=>m[1])
assert.equal(names.length,7)
assert.deepEqual(names,kings.slice(3))
names.forEach(n=>out.push(['periodos','59.46','59.49',n,'-',kings.indexOf(n)+1,'mismo_orden']))
function hits(q) {
  const a = q.split(' ')
  return words.flatMap(({at},i)=>a.every((s,j)=>words[i+j]?.w===s)?[{i,at,end:words[i+a.length-1].at}]:[])
}
for(const q of ['taana harai','taana a harai','hotu matua','hotu a matua','a matua kia hotu']) {
  const found=hits(q)
  if(!found.length) out.push(['cadena','-','-',q,'-','-','ausente'])
  for(const {at,end} of found) out.push(['cadena',at,end,q,'-','-','presente'])
}
// Dos construcciones observadas. Exigir cobertura exhaustiva del ancla y fallar ante otra forma.
const items = hits('pahera ariki')
assert.equal(items.length,3)
for(const {at,i} of items) {
  const context = words.slice(i-7,i+6).map(t=>t.w).join(' ')
  const a = context.match(/he avai te pahera ariki e (\w+) kia (\w+)/)
  const b = context.match(/he too mai a (\w+) i te pahera ariki he avai kia (\w+)/)
  assert.equal(Number(!!a)+Number(!!b),1)
  const [,x,y] = a || b
  const j=kings.indexOf(x)+1, k=kings.indexOf(y)+1
  assert(j && k ? k===j+1 : !j && !k)
  out.push(['entrega',at,words[i+5].at,x,y,j&&k?j+'-'+k:'-',j&&k?'consecutivos':'fuera_lista'])
}
const tsv = out.map(r=>r.join('\t')).join('\n')+'\n'
const file=path.join(__dirname,'sucesionE.tsv')
if(process.argv.includes('--verificar')) assert.equal(fs.readFileSync(file,'utf8').replace(/\r/g,''),tsv)
else fs.writeFileSync(file,tsv)
console.log(kings.length+' entradas, '+names.length+' periodos, '+items.length+' entregas, '+(out.length-1)+' registros')
