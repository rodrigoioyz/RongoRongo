'use strict'
// B589. Integridad y coherencia de los resultados. Las láminas se verifican por separado.
const assert=require('node:assert/strict'),{execFileSync}=require('node:child_process'),path=require('node:path')
const lista=['exacto522f','aspa522','vecinos522','flancos522','ediciones522','dosAriki','titulos522','entornos522','control522f']
for(const p of lista)execFileSync(process.execPath,[path.join(__dirname,p+'.js'),'--verificar'],{stdio:'inherit'})
const [x,a,v,f,e,d,t,m,c]=lista.map(p=>require('./'+p+'.json'))
assert.deepEqual(x.porTipo.exacto.total,[9,5,7,8])
assert.deepEqual(a.datos[0].ariki.total,x.porTipo.exacto.total)
assert.deepEqual(a.datos[1].ariki.total,[8,1,7,7])
assert.equal(v.casos.some(k=>k.id==='Cb13'),false)
for(const [letra,dic] of Object.entries(v.diccionarios)){
 for(const [x,{w,ids}] of Object.entries(dic)){
  assert.ok(ids.every(s=>s[0]!==letra&&s!=='Cb13'))
  assert.ok(![14,28,48,196,287].includes(w))
  assert.ok(![59,99].includes(+x)&&!(x>=520&&x<=529))
 }
}
assert.deepEqual(v.resumen[0].elegidos,[12,11,12,6])
assert.deepEqual(c.datos.primario.posiciones,[[1,12],[11,12],[1,11]])
assert.equal(c.datos.primario.Wdistintos,12)
assert.deepEqual([c.datos.comunes.n,c.datos.comunes.posiciones[1]],[6,[3,3]])
assert.deepEqual(c.datos.cabeza.posiciones[1],[0,8])
assert.deepEqual(e.recuentos,[7,3,5,6,4,4])
assert.deepEqual(f.todos.filter(r=>r.ariki&&[99,522].includes(r.x)).map(r=>[r.id,r.W,r.voz[1]]),[['Ev4',11,[7,48]],['Ev8',30,[7,48]]])
assert.deepEqual(d.orales.map(w=>[w.id,w.W,w.voz]),[['Cb5',24,[7,48,345]]])
for(const b of d.busqueda)assert.deepEqual(b.filter(u=>u.pares.some(r=>r.final)).map(u=>u.id),['Cb5'])
assert.equal(t.palabras.length,78)
assert.equal(t.segmentos.length,77)
for(const r of t.resumen.filter(q=>[6,64,430].includes(q.c)))assert.equal(r.detras.length,0)
for(const q of m.datos)assert.ok(q.casos.every(z=>![99,522].includes(z.b.x)||z.b.x===z.a.x))
console.log('B574–B589. Nueve programas y controles cruzados correctos.')
