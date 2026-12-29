// B187. node baston/cuatroBv3.js I.csv [--verificar]
'use strict'
const assert=require('node:assert/strict')
function salida(nombre,datos){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(datos)),require('./'+nombre+'.json'))
  console.log('OK',nombre)
 }else console.log(JSON.stringify(datos))
}

const fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(fs.readFileSync(__dirname+'/../experimentos/Diccionario_HPQ.js','utf8').match(/const dic=(\{[^\n]+\})/)[1])


const pos=(a,f)=>a.flatMap((x,i)=>f(x)?[i+1]:[])
const analisis=ed=>{
 const [,W,G]=ed.find(t=>t[0]==='Bv3')
 const gs=n=>pos(G,g=>g.length===1&&g[0]===n),ws=n=>pos(W,w=>w.includes(n))
 const anclas=[...gs(22).map((g,i)=>[g,ws(77)[i]]),[gs(2)[0],ws(47)[0]]]
 assert.deepEqual(anclas.map(a=>a[1]),[20,31,36,46])
 assert.equal(gs(2).length,1)
 assert.equal(ws(47).length,1)
 assert.equal(gs(95).length,4)
 assert.equal(ws(78).length,4)
 const prueba=(estricto,salto,retirar=0)=>{
  const fijas=new Map(anclas.filter(([g,w])=>w!==retirar))
  const memo=new Map()
  const contar=(i,j,falta)=>{
   const key=[i,j,falta].join(',')
   if(memo.has(key))return memo.get(key)
   const suma={total:0,asignados:{},nuku:[0,0,0,0,0]}
   if(i===G.length){
    if(j+falta===W.length){suma.total=1;suma.nuku[0]=1;if(falta)suma.asignados[(j+1)+'@0']=1}
    return suma
   }
   if(W.length-j-falta<G.length-i||W.length-j-falta>3*(G.length-i))return suma
   const g=i+1,anc=fijas.get(g)
   for(let omitir=0;omitir<=falta;omitir++)for(let l=1;l<=3;l++){
    const ini=j+omitir+1,fin=ini+l-1
    if(fin>W.length||anc&&(anc<ini||anc>fin||estricto&&l!==1))continue
    const sig=contar(i+1,fin,falta-omitir)
    if(!sig.total)continue
    suma.total+=sig.total
    const mas=G[i].join('.')==='95'&&W.slice(ini-1,fin).some(w=>w.includes(78))?1:0
    for(let n=0;n<=4;n++)if(sig.nuku[n])suma.nuku[n+mas]+=sig.nuku[n]
    const sumar=(k,v)=>{suma.asignados[k]=(suma.asignados[k]||0)+v}
    for(const [k,v] of Object.entries(sig.asignados))sumar(k,v)
    for(let p=j+1;p<=fin;p++)if(W[p-1].some(n=>[78,227,280].includes(n)))sumar(p+'@'+(p<ini?0:g),sig.total)
   }
   memo.set(key,suma)
   return suma
  }
  const v=contar(0,0,salto)
  assert(Number.isSafeInteger(v.total))
  assert.equal(v.nuku.reduce((a,b)=>a+b,0),v.total)
  const lugares=[...ws(78),...ws(227),...ws(280)].sort((a,b)=>a-b).map(w=>{
   const opciones=Object.entries(v.asignados).filter(([k])=>k.startsWith(w+'@')).map(([k,n])=>{
    const g=Number(k.split('@')[1]);return {g,signo:G[g-1]||null,n}
   }).sort((a,b)=>a.g-b.g)
   assert.equal(opciones.reduce((s,t)=>s+t.n,0),v.total)
   return {w,frase:W[w-1],opciones}
  })
  return {estricto,salto,retirar,total:v.total,nuku:v.nuku,lugares}
 }
 const pruebas=[]
 for(const estricto of [true,false])for(const salto of [0,1])for(const retirar of [0,20,31,36,46])pruebas.push(prueba(estricto,salto,retirar))
 return {grupos:G.length,segmentos:W.length,anclas,grupos95:gs(95),grupos53:gs(53),pruebas}
}
salida('cuatroBv3',{hashM,matrices:O.map(analisis)})
