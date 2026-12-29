'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
function medir(o){
 const pares=[],excluidos=[]
 for(const {id,g,filas:f} of capa(o)){
  const G=g.flatMap((a,j)=>a.includes(7)?[j]:[]),W=f.flatMap((r,j)=>r.voz.includes(194)?[j]:[])
  if(!G.length)continue
  if(G.length!==W.length){
   if(G.some(i=>g[i].join('.')==='600.7')){
    assert.ok(G.length<W.length)
    function elegir(a,n){
     if(!n)return [[]]
     if(a.length<n)return []
     return elegir(a.slice(1),n-1).map(t=>[a[0],...t]).concat(elegir(a.slice(1),n))
    }
    const opciones=elegir(W,G.length).map(u=>{
     const aves=u.filter((w,k)=>g[G[k]].join('.')==='600.7')
     return {elegidos:u.map(w=>f[w].W),antes:aves.filter(w=>f[w-1]?.voz.includes(40)).length,
      juntos:aves.filter(w=>f[w].voz.includes(40)).length}
    })
    excluidos.push({id,G:G.map(j=>j+1),W:W.map(j=>f[j].W),opciones})
   }
   continue
  }
  for(const [k,j] of G.entries()){
   const w=W[k],a=g[j],b=g[j-1]
   if(!w||a.includes(0)||a.includes(999))continue
   pares.push({id,G:j+1,W:f[w].W,a:a.join('.'),anterior:b?.join('.'),
    antes:f[w-1].voz.join('.'),centro:f[w].voz.join('.'),despues:f[w+1]?.voz.join('.'),
    dos:f[w-2]?.voz.join('.'),ave:a.join('.')==='600.7',
    manu:[-1,0,1].map(d=>f[w+d]?.voz.includes(40)??null)})
  }
 }
 const sin=pares.filter(t=>t.id!=='Ab8')
 function resume(l){
  return {n:l.length,porLado:[0,1,2].map(i=>[l.filter(t=>t.manu[i]).length,l.filter(t=>t.manu[i]!==null).length]),
   lineas:[...new Set(l.map(t=>t.id))]}
 }
 const bloques=Object.fromEntries(Object.entries({ave:sin.filter(t=>t.ave),otros:sin.filter(t=>!t.ave),
  mismaA:sin.filter(t=>!t.ave&&t.id[0]==='A'),mismosRenglones:sin.filter(t=>!t.ave&&sin.some(r=>r.ave&&r.id===t.id))
 }).map(([k,v])=>[k,resume(v)]))
 const reserva=pares.filter(t=>t.id==='Ab8')
 const ave=sin.filter(t=>t.ave)
 return {bloques,reserva,ave,otrosConManu:sin.filter(t=>!t.ave&&t.manu[0]),excluidos}
}
salida('aveRei',{hash,datos:O.map(medir)})
