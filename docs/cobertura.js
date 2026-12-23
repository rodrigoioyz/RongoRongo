// R157–R158. Auditoría retrospectiva de cobertura. Lee los pares de R054 sin volver a ajustarlos.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const {inflateSync} = require('node:zlib')
const archivo = fs.readFileSync(path.join(__dirname, '../experimentos/Viento_lluvia.js'), 'utf8')
const [M,O] = JSON.parse(inflateSync(Buffer.from(archivo.match(/[a-zA-Z0-9+/=]{500,}/)[0], 'base64')))
const previo = require('../mamari/especificidad.json')
const terminos = new Map([[670,['moe',109]], [8,['ahi',91]], [711,['ika',169]]])
const combinaciones = [[670,8], [670,711], [8,711], [670,8,711]]
const posiciones = (grupos,c) => grupos.flatMap((g,i)=>g.includes(c)?[i+1]:[])
const contiene = (grupos,c) => grupos.some(g=>g.includes(c))
const clave = i => 'D'+(i+1)
// El orden es inequívoco solo si todas las menciones de un tipo preceden a todas las del otro.
function orden(a,b) {
  if (!a.length || !b.length) return 'ausente'
  if (Math.max(...a)<Math.min(...b)) return 'primero antes'
  if (Math.max(...b)<Math.min(...a)) return 'segundo antes'
  return 'ambiguo'
}
function analizar(o,i){
  const lineas = o.filter(([id])=>/^[ABE]/.test(id))
  const porId = new Map(lineas.map(l=>[l[0],l]))
  assert.equal(porId.size,55)
  assert.equal(lineas.length,55)
  const pares = new Map()
  for(const [c,[palabra,w]] of terminos){
    const fila = previo[i].find(f=>f.code===c && f.word===palabra && f.edition===i+1)
    const celda = fila.cells.find(t=>t.target===palabra)
    const registros = celda.pairs.flatMap(t=>t.pairs.map(([g,k])=>{
      const [,W,G] = porId.get(t.id)
      assert(G[g-1].includes(c) && W[k-1].includes(w))
      return {id:t.id, grupo:g, segmento:k}
    }))
    assert.equal(registros.length,celda.observed)
    assert.equal(new Set(registros.map(p=>p.id+'-'+p.segmento)).size,registros.length)
    pares.set(c,registros)
  }
  const resumen = combinaciones.map(codigos=>{
    const graficas=[],orales=[],ambas=[],coincidencias=[],ordenes=[]
    for(const [id,W,G] of lineas){
      const hayG=codigos.every(c=>contiene(G,c))
      const hayW=codigos.every(c=>contiene(W,terminos.get(c)[1]))
      if(hayG) graficas.push(id)
      if(hayW) orales.push(id)
      if(!hayG||!hayW) continue
      ambas.push(id)
      if(codigos.every(c=>pares.get(c).some(p=>p.id===id))) coincidencias.push(id)
      if(codigos.length===2){
        const g=codigos.map(c=>posiciones(G,c))
        const w=codigos.map(c=>posiciones(W,terminos.get(c)[1]))
        const a=orden(...g),b=orden(...w)
        ordenes.push({id,g,w,grafico:a,oral:b,acuerdo:a==='ambiguo'||b==='ambiguo'?null:a===b})
      }
    }
    return {codigos,graficas,orales,ambas,coincidencias,ordenes}
  })
  return {edicion:clave(i),pares:Object.fromEntries(pares),resumen}
}
const resultados=O.map(analizar)
const comunes=[...terminos].map(([c,[palabra]])=>{
  const [a,b]=resultados.map(r=>r.pares[c].map(p=>p.id+'-W'+p.segmento))
  const comun=a.filter(v=>b.includes(v))
  return {codigo:c,palabra,D1:a.length,D2:b.length,comunes:comun.length,
    lineas:new Set(comun.map(v=>v.split('-')[0])).size,
    soloD1:a.filter(v=>!b.includes(v)),soloD2:b.filter(v=>!a.includes(v))}
})
// R158. M está en orden de catálogo. Se exige pertenencia al mismo grupo, sin cruzar límites.
const cobertura=M.map((m,i)=>{
  const grupos=m.flatMap(([id,G])=>G.flatMap((g,j)=>{
    const a=g.map(Math.abs)
    if(!a.includes(74)||!(a.includes(40)||a.includes(41))) return []
    return [{id,grupo:j+1,componentes:g}]
  }))
  const [id,G]=m.find(([t])=>t===(i===0?'Gv4':'Gb4'))
  return {edicion:clave(i),lineas:m.length,objetos:new Set(m.map(([t])=>t[0])).size,
    grupos,santiago:{id,desde:28,hasta:33,contexto:G.slice(27,33)}}
})
const salida={R157:{comunes,resultados},R158:cobertura}
if(require.main===module) console.log(JSON.stringify(salida,null,2))
module.exports=salida
