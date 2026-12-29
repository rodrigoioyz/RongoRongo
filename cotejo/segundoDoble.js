'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
// B456. Reutilizar B451 para el primer 011. El segundo intervalo es independiente del reparto anterior.
const anterior=require('./ordenDoble.json')
assert.equal(hash,anterior.hash)
const tieneHetu=v=>v.some(k=>[184,427].includes(k))
function contraste(o,z){
 const l=capa(o),{g,filas}=l.find(t=>t.id==='Aa5'),b=anterior.datos[z]
 const primero=b.resultados.map(({huecos,total,par})=>({huecos,total,asignacion:par['36/37.38']||0}))
 const [i,j]=b.g2.filter(n=>n>b.G)
 const bloque=g.slice(i,j-1),f=filas.filter(t=>t.W>39&&t.W<47)
 assert.deepEqual(bloque,[[44],[67],[1],[126],[8],[11,10]])
 assert.deepEqual(f.map(t=>t.W),[40,41,42,43,44,45,46])
 assert.ok(tieneHetu(f[4].voz)&&f[5].voz.includes(6)&&f[6].voz.includes(176))
 // Cubrir W40-46, de uno a tres segmentos en orden. Sensibilidad a una omision.
 function opciones(ceros){
  const a=[]
  function paso(h,inicio,vacios,partes){
   if(vacios>ceros||inicio>47)return
   if(h===bloque.length){
    if(inicio===47&&vacios===ceros){
     const C2=partes.slice(0,4).flat().join('.')==='40.41.42.43'
     const solo44=partes[4].join('.')==='44',ambos=partes[5].join('.')==='45.46'
     a.push({partes,C2,solo44,ambos})
    }
    return
   }
   for(let n=0;n<=3;n++)paso(h+1,inicio+n,vacios+Number(!n),[...partes,Array.from({length:n},(_,k)=>inicio+k)])
  }
  paso(0,40,0,[])
  const cuenta=x=>({total:x.length,ambos:x.filter(t=>t.ambos).length,con45:x.filter(t=>t.partes[5].includes(45)).length})
  return {ceros,todos:cuenta(a),C2:cuenta(a.filter(t=>t.C2)),C2solo44:cuenta(a.filter(t=>t.C2&&t.solo44)),a}
 }
 const segundo=[0,1].map(opciones)
 assert.deepEqual(segundo[0].todos,{total:6,ambos:1,con45:1})
 const formas=[],voz=[],barra10=[],henuaHoko=[]
 for(const {id,g:q,filas:w} of l){
  q.forEach((x,k)=>{
   if(x.join('.')==='8'&&q[k+1]?.join('.')==='600')formas.push({id,G:k+1,tramo:q.slice(k,k+3)})
   if(['1.10','11.10'].includes(x.join('.')))barra10.push({id,G:k+1,x})
  })
  w.forEach(({W,voz:v},k)=>{
   if(tieneHetu(v)&&w[k+1]?.voz.includes(40))
    voz.push({id,W,anterior:w[k-1]?.voz??[],tramo:w.slice(k,k+3).map(r=>r.voz)})
   if(v.includes(6)&&w[k+1]?.voz.includes(176))henuaHoko.push({id,W,v,sig:w[k+1].voz})
  })
 }
 return {primero,limites:[i,j],bloque,f,segundo,formas,voz,barra10,henuaHoko}
}
salida('segundoDoble',{hash,datos:O.map(contraste)})
