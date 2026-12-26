// B22. node baston/contextosIT.js [--verificar]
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
const pares=[[298,20],[381,20],[298,381],[451,79],[2,20],[2,21]]
const claves=[...new Set(pares.flat())]
const corta=g=>!leg(g)||texto(g)==='076'
function medir(ed,modo){
  const datos=new Map(claves.map(c=>[c,{n:0,aptos:0,entornos:new Map()}]))
  for(const [l,G] of ed){
    for(const [i,g] of G.entries()){
      if(corta(g)||modo==='simple'&&g.length!==1)continue
      for(const [k,c] of g.entries()){
        if(!datos.has(c))continue
        const t=datos.get(c)
        t.n++
        const unidoIzq=k>0,unidoDer=k+1<g.length
        if(!unidoIzq&&corta(G[i-1])||!unidoDer&&corta(G[i+1]))continue
        const izq=modo==='simple'?texto(G[i-1]):texto([unidoIzq?g[k-1]:G[i-1].at(-1)])
        const der=modo==='simple'?texto(G[i+1]):texto([unidoDer?g[k+1]:G[i+1][0]])
        const entorno=izq+(unidoIzq?'.':' / ')+'X'+(unidoDer?'.':' / ')+der
        t.aptos++
        if(!t.entornos.has(entorno))t.entornos.set(entorno,[])
        t.entornos.get(entorno).push({l,g:i+1,k:k+1,grupo:texto(g)})
      }
    }
  }
  return {
    inventario:Object.fromEntries([...datos].map(([c,v])=>[c,{n:v.n,aptos:v.aptos,contextos:v.entornos.size}])),
    resultados:pares.map(([a,b])=>{
      const hallazgos=[]
      for(const [entorno,x] of datos.get(a).entornos){
        const y=datos.get(b).entornos.get(entorno)
        if(y)hallazgos.push({entorno,x,y,entrePiezas:x.some(p=>y.some(q=>q.l[0]!==p.l[0]))})
      }
      return {a,b,comunes:hallazgos.length,entrePiezas:hallazgos.filter(o=>o.entrePiezas).length,hallazgos}
    })
  }
}
function analizar(ed){
  const resto=ed.filter(([l])=>!'ITHPQ'.includes(l[0]))
  return {lineas:resto.length,simple:medir(resto,'simple'),componente:medir(resto,'componente')}
}
const salida={sha256,D1:analizar(M[0]),D2:analizar(M[1])}
if(process.argv.includes('--verificar')){
  assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'contextosIT.json'),'utf8')))
  console.log('B22 · contextosIT verificado')
}else console.log(JSON.stringify(salida,null,2))
