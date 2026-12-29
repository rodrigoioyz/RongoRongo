// B52. node baston/mama019.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const txt=g=>g?.map(x=>String(x).padStart(3,'0')).join('.')||'_'
function emitir(file,data){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(data)),JSON.parse(fs.readFileSync(path.join(__dirname,file),'utf8')))
  console.log('OK',file)
 } else console.log(JSON.stringify(data,null,2))
}

const posiciones=(a,f)=>a.flatMap((x,i)=>f(x,i)?[i+1]:[])
function medir(ed){
 const inventario=[]
 for(const [l,W,G]of ed){
   const signos=posiciones(G,g=>g.includes(19)||g.includes(170)).map(i=>[i,txt(G[i-1])])
   const voz=posiciones(W,w=>w.includes(353)||w.includes(652)).map(i=>[i,W[i-1]])
   if(signos.length+voz.length)inventario.push({l,signos,voz})
 }
 const fila=L=>ed.find(([l])=>l===L)
 const bloque=(l,g,h,w,v)=>{
   const [,W,G]=fila(l)
   return {l,inicioG:g,grupos:G.slice(g-1,h).map(txt),inicioW:w,segmentos:W.slice(w-1,v)}
 }
 const [,W,G]=fila('Bv7')
 const fin=posiciones(G,(g,i)=>txt(g)==='102'&&txt(G[i+1])==='385')
 const finW=posiciones(W,(w,i)=>w.includes(103)&&w.includes(363)&&W[i+1]?.includes(109))
 assert.deepEqual([fin,finW],[[30],[38]])
 const ini=posiciones(G,(g,i)=>i+1<fin[0]&&txt(g)==='385').at(-1)
 const iniW=posiciones(W,(w,i)=>i+1<finW[0]&&w.includes(109)).at(-1)
 assert.deepEqual([ini,iniW],[23,27])
 // Sin partir un segmento, cada grupo recibe al menos uno. No se usa
 // la palabra buscada al enumerar. En el interior quedan G24..29 y W28..37.
 const cortes=[]
 function dividir(i,j,partes){
    if(i===fin[0]){
       if(j===finW[0])cortes.push(partes)
       return
    }
    for(let k=j+1;k<=finW[0]-(fin[0]-i-1);k++)
       dividir(i+1,k,[...partes,[j,k-1]])
 }
 dividir(ini+1,iniW+1,[])
 const cuenta=partes=>{
    const casilla=(q,j)=>q.findIndex(([a,b])=>a<=j&&j<=b)+ini+1
    const opciones=i=>[...new Set(partes.map(q=>q[i-ini-1].join('-')))].sort()
    return {n:partes.length,g26:opciones(26),g28:opciones(28),
      w33en017:partes.filter(q=>casilla(q,33)===26).length,
      w36en019:partes.filter(q=>casilla(q,36)===28).length}
 }
 const solo=(q,g,w)=>q[g-ini-1][0]===w&&q[g-ini-1][1]===w
 const f=cortes.filter(q=>solo(q,28,36))
 const hasta=q=>q.every(([a,b],i)=>b-a+1<=G[ini+i].length)
 const trasMauga=f.filter(q=>q[1][1]===32)
 const reparto={todos:cuenta(cortes),limitadoPorComponentes:cuenta(cortes.filter(hasta)),
    fijando019:cuenta(f),cerrandoPrimeroEn32:cuenta(trasMauga),ejemplos:trasMauga,unSegmentoPorSimpleYMaximoPorComponentes:f.filter(hasta)}
 const [,V,H]=fila('Ev5')
 const ev5={grupos:posiciones(H,g=>txt(g)==='380.001'),
    segmentos:posiciones(V,(w,i)=>w.includes(635)&&V[i+1]?.includes(6))}
 ev5.kiore=posiciones(V,w=>w.includes(635))
 const bloques=[bloque('Bv7',23,31,27,39),bloque('Ev8',1,5,1,5),
    bloque('Ev5',16,20,18,25),bloque('Cb13',9,11,9,11),bloque('Ab2',1,6,1,4)]
 const pito=ed.flatMap(([l,W,G])=>W.some(w=>w.includes(284))?[[l,posiciones(W,w=>w.includes(284)),posiciones(G,g=>g.includes(17))]]:[])
 return {inventario,bloques,ev5,reparto,pito}
}
const [D1,D2]=O.map(medir)
emitir('mama019.json',{sha256,D1,D2})
