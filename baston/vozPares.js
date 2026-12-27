// B89. node baston/vozPares.js [--verificar]
// B51. node baston/competencia.js [--verificar]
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
 } else console.log(JSON.stringify(data))
}

const dic=JSON.parse(fs.readFileSync(path.resolve(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8').match(/const dic=(\{[^\n]+\})/)[1])

const etiquetas={4:'ragi',40:'manu',200:'honu',273:'heke',330:'mauga'}
for(const [k,v]of Object.entries(etiquetas))assert.equal(dic[k],v)
assert.equal(O[0].length,83)
assert.deepEqual(O[0].map(x=>x.slice(0,2)),O[1].map(x=>x.slice(0,2)))
const pos=(w,c)=>w.flatMap((s,i)=>s.includes(c)?[i+1]:[])
function numeros(s){
 return s.flatMap((c,j)=>c===345?['erua']:c===348?['etoru']:j&&s[j-1]===7?(c===8?['e rua']:c===336?['e toru']:[]):[])
}
const usos=[200,273,330].map(c=>{
 const casos=[]
 for(const [l,w]of O[0])for(const W of pos(w,c)){
  const s=w[W-1]
  casos.push({l,W,s,n:s.filter(x=>x===c).length,tambienSiguiente:!!w[W]?.includes(c),numeros:numeros(s)})
 }
 const resto=casos.filter(x=>x.l!=='Ab6')
 return {voz:dic[c],total:casos.length,fuera:resto.length,lineasFuera:new Set(resto.map(x=>x.l)).size,
  multiples:casos.filter(x=>x.n>1),seguidos:casos.filter(x=>x.tambienSiguiente),conNumero:casos.filter(x=>x.numeros.length),casos}
})
function analizar(ed){
 const pares=[]
 for(const [l,w,g]of ed){
  const componentes=g.flatMap((s,i)=>(s.length?s:[0]).map((c,j)=>({c,i,j})))
  for(const [a,u]of componentes.entries()){
   const v=componentes[a+1]
   if(![48,280].includes(u.c)||v?.c!==u.c)continue
   const i=u.i,n=v.i-i+1,centro=1+Math.floor((2*i+n)*w.length/(2*g.length))
   const detalle=usos.map(r=>{
    const W=r.casos.filter(s=>s.l===l).map(s=>s.W)
    return {voz:r.voz,W,enCentro:W.includes(centro),radio2:W.filter(p=>Math.abs(p-centro)<=2)}
   })
   pares.push({l,G:i+1,C:u.j+1,finG:v.i+1,finC:v.j+1,grupos:g.slice(i,v.i+1).map(txt),
    dosSimples:n===2&&g[i].length===1&&g[v.i].length===1,L:g.length,N:w.length,
    centro,segmento:w[centro-1],detalle,numerales:w.flatMap((s,j)=>numeros(s).map(forma=>({W:j+1,forma})))})
  }
 }
 const [l,w,g]=ed.find(x=>x[0]==='Ab6'),p=pares.find(x=>x.l===l).G-1
 const izq=g.findLastIndex((q,i)=>i<p&&txt(q)==='600')
 const der=g.findIndex((q,i)=>i>p&&txt(q)==='400')
 const dentro=g.flatMap((s,i)=>i>izq&&i<der&&s.includes(9)?[i]:[])
 assert.equal(dentro.length,1)
 const r=dentro[0],manu=pos(w,40),ragi=pos(w,4),ternas=[]
 for(let i=1;i<manu.length;i++){
  const a=manu[i-1],b=manu[i]
  for(const m of ragi.filter(z=>a<z&&z<b)){
   const intervalo=b-a,cola=b-m
   ternas.push({a,m,b,intervalo,cola,coincideCola:cola===der-r,coincideTotal:intervalo===der-izq,
    mauga:pos(w,330).filter(z=>a<z&&z<b),heke:pos(w,273).filter(z=>a<z&&z<b)})
  }
 }
 const anclas={izq:izq+1,r:r+1,der:der+1,intervalo:der-izq,cola:der-r,grupos:g.slice(izq,der+1).map(txt),
  n048:g.slice(izq+1,der).flat().filter(x=>x===48).length,manu,ragi,ternas}
 return {pares,anclas}
}
emitir('vozPares.json',{sha256,usos,D1:analizar(O[0]),D2:analizar(O[1])})
