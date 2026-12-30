'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
function medir(o){
 const pares=[],omitidas=[],detalle600=[]
 for(const {id,g,filas:f} of capa(o)){
  const G=g.flatMap((a,j)=>a.includes(7)?[j]:[]),W=f.flatMap((r,j)=>r.voz.includes(194)?[j]:[])
  const valido=x=>x&&x.length&&!x.includes(0)&&!x.includes(999)
  for(const j of G)if(g[j].includes(600))detalle600.push({id,G:j+1,a:g[j].join('.'),W:W.map(i=>f[i].W)})
  if(!G.length)continue
  if(G.length!==W.length){
   const junto=G.filter(j=>[g[j-1],g[j+1]].some(a=>a?.join('.')==='1')).length
   omitidas.push({id,ng:G.length,nw:W.length,junto})
   continue
  }
  const estricto=g.flat().filter(n=>n===7).length===G.length&&f.flatMap(t=>t.voz).filter(n=>n===194).length===G.length
  for(const [k,j] of G.entries()){
   const w=W[k]
   if(!valido(g[j]))continue
   for(const lado of [-1,1]){
    const a=g[j+lado],z=f[w+lado]
    if(!valido(a)||!z)continue
    const h=r=>r?.voz.includes(6)??null
    pares.push({id,G:j+1,W:f[w].W,base:g[j].join('.'),lado,estricto,a:a.join('.'),vecino:z.W,voz:z.voz.join('.'),
     simple:a.join('.')==='1',comp:a.length>1&&a.includes(1),once:a.join('.')==='11',
     h:h(z),exacta:z.voz.join('.')==='3.6',opuesto:h(f[w-lado]),segundo:h(f[w+lado*2]),
     dentro:h(f[w]),manu:z.voz.includes(40)})
   }
  }
 }
 function cuenta(a){
  const resumen=t=>({n:t.length,h:t.filter(v=>v.h).length,exacta:t.filter(v=>v.exacta).length,
   opuesto:t.filter(v=>v.opuesto).length,paresOpuestos:t.filter(v=>v.opuesto!==null).length})
  return {simple:resumen(a.filter(t=>t.simple)),otros:resumen(a.filter(t=>!t.simple)),
   once:resumen(a.filter(t=>t.once)),comp:resumen(a.filter(t=>t.comp))}
 }
 const pruebas=Object.fromEntries(Object.entries({ambos:pares,antes:pares.filter(t=>t.lado<0),despues:pares.filter(t=>t.lado>0),
  estricto:pares.filter(t=>t.estricto),baseSimple:pares.filter(t=>t.base==='7'),
  sinBv11Er4:pares.filter(t=>!['Bv11','Er4'].includes(t.id)),sinCE:pares.filter(t=>'BA'.includes(t.id[0]))
 }).map(([k,v])=>[k,cuenta(v)]))
 const unicos=[...new Map(pares.map(t=>[t.id+'#'+t.vecino,t])).values()]
 for(const t of pares)assert.equal(t.simple,unicos.find(r=>r.id===t.id&&r.vecino===t.vecino).simple)
 pruebas.unicos=cuenta(unicos)
 return {pruebas,omitidas,detalle600,unicos:new Set(pares.map(r=>r.id+'#'+r.vecino)).size,
  focos:pares.filter(t=>t.simple||t.h||t.once||t.comp),otros:pares.filter(t=>!t.simple&&!t.h&&!t.once&&!t.comp).map(t=>[t.id,t.G,t.W,t.lado,t.a,t.vecino])}
}
salida('ladosRei',{hash,datos:O.map(medir)})
