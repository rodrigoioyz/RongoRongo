'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
// B464. Ocultar henua, maitaki y hokohuki durante la localizacion.
const pares=(v,f)=>v.flatMap((x,i)=>i&&f(x)&&f(v[i-1])?[i]:[])
function estudiar(o){
 const l=capa(o)
 const sitios=l.map(({id,filas:f,g})=>{
  const G=pares(g,v=>v.some(x=>[93,95,96].includes(x)))
  const W=pares(f,r=>r.voz.includes(78)).map(i=>f[i-1].W)
  return {id,G,W,grupos:G.map(i=>g.slice(i-2,i+1)),antes:W.map(i=>f.find(t=>t.W===i-1)?.voz)}
 }).filter(t=>t.G.length||t.W.length)
 const {g,filas:f}=l.find(t=>t.id==='Ab8'),{G,W}=sitios.find(t=>t.id==='Ab8')
 assert.deepEqual(W,[41]);assert.equal(G.length,1)
 const fin=G[0]-1
 assert.deepEqual(g[fin-1],[1,10]);assert.deepEqual(g[fin-2],[2])
 const ini=g.slice(0,fin).findLastIndex(t=>t.join('.')==='600')+1
 assert.equal(ini,33)
 const opciones=[]
 for(const r of f.filter(r=>r.W<41&&r.voz.includes(40))){
  for(const huecos of [0,1]){
   const n=fin-ini
   let total=0,coincide40=0,solo40=0,coincide39=0,ambos=0
   function paso(i,w,z,p){
    if(w>41||z>huecos||41-w>3*(n-i))return
    if(i===n){
     if(w!==41||z!==huecos)return
     total++
     const h=p.at(-1).includes(40),m=p.at(-2).includes(39)
     if(h)coincide40++
     if(h&&p.at(-1).length===1)solo40++
     if(m)coincide39++
     if(h&&m)ambos++
     return
    }
    for(let k=0;k<=3;k++)paso(i+1,w+k,z+Number(!k),[...p,Array.from({length:k},(_,j)=>w+j)])
   }
   paso(0,r.W+1,0,[])
   opciones.push({W600:r.W,huecos,total,coincide40,solo40,coincide39,ambos})
  }
 }
 return {sitios,ini,fin,grupos:g.slice(ini-1,fin+2),voz:f.slice(31,42),opciones}
}
salida('espejoCierre',{hash,datos:O.map(estudiar)})
