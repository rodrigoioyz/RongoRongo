// B160. node baston/verificarIdentidad.js I.csv Barthel_I.png
'use strict'
const assert=require('node:assert/strict')
const path=require('node:path')
const {execFileSync}=require('node:child_process')
const [csv,png]=process.argv.slice(2).map(s=>path.resolve(s))
assert(csv&&png,'Uso: node baston/verificarIdentidad.js I.csv Barthel_I.png')
const nombres=['clasesYZ','cotejoClases','calibrarClases','dosEpisodios','avesYSol','nombresExclusivos','invertirYZ','cortesIdentidad','clasesFlexibles','controlFlexibles']
function verificar(n,ruta){
 const r=execFileSync(process.execPath,[path.join(__dirname,n+'.js'),ruta,'--verificar'],{encoding:'utf8',maxBuffer:4e6})
 assert(r.includes('OK'),n)
 console.log(r.trim())
}
for(const n of nombres)verificar(n,csv)
verificar('calcosIdentidad',png)
const datos=nombres.map(n=>require('./'+n+'.json'))
const [cl,co,ca,ep,av,no,inv,cor,fl,cf]=datos
assert.equal(new Set(datos.map(t=>t.sha256)).size,1)
assert.equal(new Set([co,av,cor].map(t=>t.hashM)).size,1)
assert.equal(cl.literal.todos.minimo,ca.observado)
assert.equal(cl.literal.todos.n,no.literal.n)
assert.equal(no.literal.n,no.literal.doble.caben+no.literal.doble.faltan)
assert.equal(fl.todos.n,cl.literal.todos.n)
assert.equal(co.marco.literal.n,fl.marco.n)
assert.equal(cf.observado.minimo,fl.todos.minimo)
assert.equal(cf.semilla,ca.semilla)
assert.equal(cf.n,ca.n)
assert.deepEqual(cor.datos.map(t=>t.ref),co.datos.map(t=>t.ref))
assert.equal(cor.n,cor.datos.filter(t=>t.ambas).length)
for(const t of cor.limites)assert.equal(Object.values(t.clases).reduce((a,b)=>a+b,0),cor.n)
assert.deepEqual(ep.literal.map(q=>q.todas.n),ep.numerica.map(q=>q.todas.n))
assert.deepEqual(Object.keys(inv.literal).sort(),['071|600','071|700'])
for(const ed of [av.csv,av.D1,av.D2])assert.deepEqual(ed.map(t=>t.casos.length),[1,0,0,0])
console.log('OK. Diez cálculos, doce detalles del calco y controles cruzados.')
