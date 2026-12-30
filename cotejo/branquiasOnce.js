'use strict'
// B442. Comprobar Aa1 sin usar henua como referencia de posicion.
const {leer,salida,tabla}=require('./base.js'),assert=require('node:assert/strict')
const src=require('node:fs').readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
const T=JSON.parse(leer('tablets.json'))
const ventanas=[['Aa1',61,70],['Hr6',38,47],['Pr6',5,14],['Qr6',7,16]].map(([id,desde,hasta])=>
 ({id,desde,hasta,grupos:T[id[0]][id].split('-').slice(desde-1,hasta)}))
assert.equal(ventanas[0].grupos[3],'015af')
function medir(o){
 const m=capa(o),{g,filas}=m.find(t=>t.id==='Aa1')
 const fuera=m.filter(t=>t.id!=='Aa1')
 const socios=[[70,111],[52,340],[25,160],[384,28],[445,548]].map(([x,w])=>{
  const conX=t=>t.g.some(a=>a.includes(x)),conW=t=>t.filas.some(r=>r.voz.includes(w))
  return {x,w,signo:fuera.filter(conX).length,voz:fuera.filter(conW).length,
   juntos:fuera.filter(t=>conX(t)&&conW(t)).length,G:g.flatMap((a,i)=>a.includes(x)?[i+1]:[]),
   W:filas.filter(t=>t.voz.includes(w)).map(t=>t.W)}
 })
 const z=socios[0].G[0],v=socios[1].G[0],w=socios[0].W[0],u=socios[1].W[0]
 assert.deepEqual(socios.slice(0,2).map(t=>[t.G.length,t.W.length]),[[1,1],[1,1]])
 assert.deepEqual([v-z,w,u],[18,63,84])
 const grupos=g.slice(z-1,v),segmentos=filas.filter(t=>t.W>=w&&t.W<=u)
 assert.deepEqual(grupos.slice(7,15),[[445],[63],[384],[15],[384],[66],[498],[25]])
 assert.equal(segmentos.length,22)
 // Cada grupo recibe un segmento distinto, en orden. Probar todas las
 // ternas de segmentos interiores que no se asignan. W63 y W84 son fijos.
 const caminos=[]
 for(let i=w+1;i<u;i++)for(let j=i+1;j<u;j++)for(let k=j+1;k<u;k++){
  const r=segmentos.filter(t=>![i,j,k].includes(t.W))
  assert.equal(r.length,grupos.length)
  const h=(d,y)=>r[d].voz.includes(y)
  caminos.push({W:r[10].W,ambos:h(9,28)&&h(11,28),derecha:h(14,160),izquierda:h(7,548)})
 }
 function contar(l){return {n:l.length,porW:tabla(l.map(t=>t.W))}}
 return {G:z+10,socios,nFuera:fuera.length,grupos,segmentos,todos:contar(caminos),
  con384:contar(caminos.filter(t=>t.ambos)),con384y25:contar(caminos.filter(t=>t.ambos&&t.derecha)),
  con445:contar(caminos.filter(t=>t.izquierda))}
}
const datos=O.map(medir)
assert.deepEqual(datos[0].grupos,datos[1].grupos)
assert.deepEqual(datos[0].segmentos,datos[1].segmentos)
assert.equal(datos[0].todos.n,1140)
salida('branquiasOnce',{hash,ventanas,datos})
