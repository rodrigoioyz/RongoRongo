'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
// B451. Los intervalos se fijan por orden antes de consultar henua, rua o el nombre de una planta.
const buscar=(l,x)=>l.flatMap((t,i)=>t.includes(x)?[i+1]:[])
function analizar(o){
 const {g,filas:f}=capa(o).find(t=>t.id==='Aa5')
 const v=f.map(t=>t.voz),g7=buscar(g,7),w7=buscar(v,194),g2=buscar(g,2),w2=buscar(v,47)
 assert.deepEqual(f.map(t=>t.W),f.map((_,i)=>i+1))
 assert.deepEqual(g7,[22,24]);assert.deepEqual(w7,[21,23])
 const despues=g2.filter(i=>i>g7[1]),derecha=w2.filter(i=>i>w7[1])
 assert.equal(despues.length,2);assert.deepEqual(derecha,[39,47])
 const G=despues[0]-1
 assert.deepEqual(g[G-1],[200,200,11]);assert.deepEqual(g[G-2],[1])
 assert.deepEqual(g[despues[1]-2],[11,10])
 // 007-194 a izquierda, 002-47 a derecha. Examinar tambien solo el 002 final.
 function repartir(m,n,huecos,meta=m){
  const tabla={},par={}
  let total=0
  function paso(i,k,z,antes,actual){
   if(k>n||z>huecos||n-k<m-i-(huecos-z)||n-k>3*(m-i-(huecos-z)))return
   for(let r=0;r<=3;r++){
    const t=z+Number(!r)
    if(t>huecos||k+r>n)continue
    const cod=Array.from({length:r},(_,j)=>24+k+j).join('.')||'-'
    const p=i===meta-2?cod:antes,q=i===meta-1?cod:actual
    if(i===m-1){
     if(t!==huecos||k+r!==n)continue
     total++
     tabla[q]=(tabla[q]||0)+1
     const llave=p+'/'+q
     par[llave]=(par[llave]||0)+1
    }else paso(i+1,k+r,t,p,q)
   }
  }
  paso(0,0,0,'','')
  const cuenta=(j,w)=>Object.entries(par).reduce((s,[k,n])=>s+(k.split('/')[j].split('.').includes(String(w))?n:0),0)
  return {m,n,huecos,meta,total,objetivo:tabla,par,w38:cuenta(1,38),w38Anterior:cuenta(0,38),w34:cuenta(1,34)}
 }
 const resultados=[0,1,2].map(z=>repartir(G-g7[1],38-w7[1],z))
 const retirandoPrimero=[0,1].map(z=>repartir(despues[1]-1-g7[1],46-w7[1],z,G-g7[1]))
 const fusionLocal={G:[G-1,G],repartos:repartir(G-g7[1]-1,38-w7[1],0)}
 return {retirandoPrimero,fusionLocal,g7,w7,g2,w2,G,grupos:g.slice(23,despues[1]),segmentos:f.slice(22,47),resultados,
  distancias:{antes:despues[0]-g7[1]-1,entre:despues[1]-despues[0]-1,vozEntre:46-39}}
}
salida('ordenDoble',{hash,datos:O.map(analizar)})