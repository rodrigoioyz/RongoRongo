// B10. node baston/vecinos430.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const inicio = g => leg(g) && g.length>1 && g.at(-1)===76
const texto = g => g?.map(x=>String(x).padStart(3,'0')).join('.') || '_'
// Se omiten las líneas completas de partida antes de entrenar y evaluar.
function analizar(ed,quitar){
  const fuera=new Set(quitar),casos=[]
  const vecino=g=>leg(g)&&texto(g)!=='076'&&!inicio(g)
  for(const [l,G] of ed){
    if(l[0]!=='I'||fuera.has(l))continue
    for(let i=1;i+1<G.length;i++){
      if(inicio(G[i])&&vecino(G[i-1])&&vecino(G[i+1]))
        casos.push({l,g:i+1,x:texto(G[i]),izq:texto(G[i-1]),der:texto(G[i+1])})
    }
  }
  function moda(xs,k,real){
    const f={}
    xs.forEach(o=>{f[o[k]]=(f[o[k]]||0)+1})
    const n=Math.max(...Object.values(f))
    const empates=Object.keys(f).filter(x=>f[x]===n).sort()
    return {pred:empates[0],n,empates,acierto:empates[0]===real,enMaximos:empates.includes(real)}
  }
  const evaluar=x=>casos.filter(o=>o.x===x).map(f=>{
    const otros=casos.filter(o=>o.l!==f.l),propios=otros.filter(o=>o.x===x)
    const estimar=k=>({general:moda(otros,k,f[k]),condicional:moda(propios.length?propios:otros,k,f[k])})
    return {...f,n:otros.length,nX:propios.length,izqPrueba:estimar('izq'),derPrueba:estimar('der')}
  })
  const ensayos=evaluar('430.076')
  const resumir=k=>Object.fromEntries(['general','condicional'].map(m=>{
    const a=ensayos.map(r=>r[k][m])
    return [m,{aciertos:a.filter(t=>t.acierto).length,empates:a.filter(t=>t.empates.length>1).length,
      enMaximos:a.filter(t=>t.enMaximos).length,unicos:a.filter(t=>t.acierto&&t.empates.length===1).length}]}))
  return {quitar,n:casos.length,pruebas:ensayos.length,cubiertos:ensayos.filter(r=>r.nX>0).length,
    renglones:[...new Set(ensayos.map(o=>o.l))],izq:resumir('izqPrueba'),der:resumir('derPrueba'),ensayos}
}
const salida={sha256,D1:analizar(M[0],['Ia03','Ia05','Ia08']),D2:analizar(M[1],['Ia9','Ia7','Ia4'])}

if(process.argv.includes('--verificar')){
  assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'vecinos430.json'),'utf8')))
  console.log('B10 · vecinos430 verificado')
}else console.log(JSON.stringify(salida,null,2))
