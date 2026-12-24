// R247. Desde la raíz, node mamari/tramos600.js [--verificar].
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const leer=p=>fs.readFileSync(path.join(__dirname,p),'utf8').replace(/\r\n/g,'\n')
const huella=s=>require('node:crypto').createHash('sha256').update(s).digest('hex')

const fuente=leer('../experimentos/Viento_lluvia.js')
assert.equal(huella(fuente),'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(fuente.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))


// Exploración posterior. Única unión permitida entre líneas: Ca7 → Ca8.
// Nada de este análisis reconstruye D1 en la medición primaria.
for(const [name,h] of [
 ['Ca7-finV.png','8f6b62736914131254a1c04dfa8d2dc8b9adeaa6e4137146923788bef27b59e6'],
 ['Ca8-inicioV.png','e42a32fc3c2b043d40e0a01b8941c9c76ba0c4f01bbe36fa61fe72abe27aa09a']
])assert.equal(huella(fs.readFileSync(path.join(__dirname,name))),h)
const grupo=(ed,l)=>ed.find(row=>row[0]===l)[1]
const unidades=(x,l,inicio=1)=>x.map((g,i)=>({l,g:inicio+i,z:g}))
const patron=[390,41,378,41,670,8,78,711]
const igual=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
const A=grupo(M[1],'Ca8').slice(0,4)
assert.deepEqual(A,[[40],[40],[40],[390,41]])
function armar(ed,sensibilidad){
 const a=grupo(ed,'Ca7'),b=grupo(ed,'Ca8')
 const G=unidades(a,'Ca7').concat(sensibilidad?unidades(A,'Ca8_D2'):[],unidades(b,'Ca8'))
 const peces=G.flatMap((t,i)=>t.z.includes(711)?[i]:[])
 assert.equal(peces.length,6)
 const D=peces.map((fin,j)=>{
  const anterior=j?peces[j-1]:-1
  const inicio=G.findIndex((t,i)=>i>anterior&&i<=fin&&(t.z.includes(390)||t.z.includes(378)))
  assert(inicio>anterior)
  return {inicio,fin,linea:G[inicio].l,g:G[inicio].g}
 })
 const bloques=D.slice(0,-1).map((d,i)=>{
  const sig=D[i+1],izquierda=G.slice(d.inicio,d.fin+1),medio=G.slice(d.fin+1,sig.inicio),derecha=G.slice(sig.inicio,sig.fin+1)
  const base=g=>g.map(x=>x.z)
  const arcos=medio.filter(x=>igual(x.z,[40]))
  return {nombre:['III','IV','V','VI','VII'][i],izq:base(izquierda),medio:base(medio),der:base(derecha),
   simples:arcos.length,sitios:arcos.map(x=>x.l+'.'+x.g)}
 })
 const [v,vii]=[bloques[2],bloques[4]]
 const tira=b=>[b.izq.flat(),b.medio.flat(),b.der.flat()]
 const limpiar=b=>tira(b).map(a=>a.filter(x=>x!==600))
 const opaco=b=>{const [x,y,z]=tira(b);return [x.slice(x.indexOf(41)),y.slice(y[0]===600?1:0),z]}
 const comparar=(a,b)=>a.map((x,i)=>({n1:x.length,n2:b[i].length,igual:igual(x,b[i])}))
 const centros=G.flatMap((t,i)=>t.z.includes(711)?[i]:[]).map((i,j)=>{
  const izq=G.slice(D[j].inicio,i+1).flatMap(t=>t.z)
  const der=G.slice(i+1).flatMap(t=>t.z)
  const ave=der[0]===600
  const resto=der.slice(ave?1:0)
  let n=0
  while(resto[n]===40)n++
  return {tramo:['III','IV','V','VI','VII','VIII'][j],izq,ave,n,
   tres:igual(izq.slice(-3),[8,78,711])&&n>=3,
   cinco:igual(izq.slice(-3),[8,78,711])&&n===5,
   ambos:igual(izq.filter(s=>s!==600),patron)&&n===5&&igual(resto.slice(5,13),patron)}
 })
 return {sensibilidad,bloques,centros,comparacion:{literal:comparar(tira(v),tira(vii)),
   sin600:comparar(limpiar(v),limpiar(vii)),sinCabezaInicial:comparar(opaco(v),opaco(vii)),
   mismosGruposIzqAlQuitar600:igual(v.izq.map(g=>g.filter(x=>x!==600)),vii.izq)}}
}
const salida={D1:armar(M[0],false),D2:armar(M[1],false),D1conInicioD2:armar(M[0],true)}
assert.deepEqual(salida.D1.centros.filter(x=>x.cinco).map(x=>x.tramo),['VII'])
for(const r of [salida.D2,salida.D1conInicioD2]){
 assert.deepEqual(r.centros.filter(x=>x.ambos).map(x=>x.tramo),['V','VII'])
 assert(r.comparacion.sin600.every(x=>x.igual))
 assert(r.comparacion.sinCabezaInicial.every(x=>x.igual))
 assert.equal(r.comparacion.mismosGruposIzqAlQuitar600,false)
}
if(process.argv.includes('--verificar')){
 assert.deepEqual(salida,JSON.parse(leer('tramos600.json')))
 console.log('R247 OK')
}else process.stdout.write(JSON.stringify(salida,null,1)+'\n')
