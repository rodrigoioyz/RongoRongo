// B35. node baston/pasajeBr6.js [--verificar]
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

// Antecedentes comunicados tras B34. Solo localización, no otro barrido.
const previo=JSON.parse(fs.readFileSync(path.join(__dirname,'../mamari/anclasBr6.json'),'utf8'))
const marca=(rows,code)=>rows.flatMap((r,i)=>r.map(Math.abs).includes(code)?[i+1]:[])
function tramo(ed,n){
 const [,W,G]=ed.find(t=>t[0]==='Br6')
 const {anchors:a,speech:b}=previo[n]
 assert.deepEqual(a,marca(G,63))
 assert.deepEqual(b,marca(W,87))
 assert.deepEqual(marca(W,6),[24,26,30])
 assert.equal(a.length,15)
 assert.equal(b.length,15)
 const bases=[['Er2',14,18,5],['Br3',35,34,6],['Br6',20-n,23,5]].map(([l,g,s,k])=>{
  const [,w,x]=ed.find(t=>t[0]===l)
  const L=x.slice(g-1,g+4).map(txt)
  const voz=w.slice(s-1,s-1+k)
  assert(voz[1].includes(6)&&voz[k-2].includes(6))
  if(l!=='Br6')assert.deepEqual(L,[L[0],'001',L[0],'016',L[0]])
  return {l,g,s,L,voz}
 })
 const dudas=[29,31,38].map(i=>i-n)
 for(const i of dudas)assert.deepEqual(G[i-1],[0])
 const pares=a.map((g,i)=>[g,b[i]])
 const intervalos=a.slice(1).map((g,i)=>({
  desde:pares[i],hasta:pares[i+1],
  grupos:G.slice(a[i],g-1).map(txt),
  voz:W.slice(b[i],b[i+1]-1),
  henua:marca(W,6).filter(s=>s>b[i]&&s<b[i+1]),
  dudosos:dudas.filter(t=>t>a[i]&&t<g)
 }))
 // Se permite descartar una marca de cada lista. No son sorteos.
 const sens={}
 for(const ga of a)for(const sb of b){
  const A=a.filter(k=>k!==ga),B=b.filter(k=>k!==sb)
  const trio=[23,25,27].map(k=>A[B.indexOf(k)])
  const key=trio.includes(undefined)?'faltaExtremo':trio.join('-')
  sens[key]=(sens[key]||0)+1
 }
 // Control interno: separar 063 de los demás componentes de su grupo,
 // tanto a la izquierda como a la derecha. Nunca dividir otros grupos.
 const componentes=intervalos.map(({desde:[g,s],hasta:[h,t],grupos})=>{
  const x=G[g-1],y=G[h-1]
  const C=x.slice(x.indexOf(63)+1),D=y.slice(0,y.indexOf(63))
  const unidades=[...(C.length?[txt(C)]:[]),...grupos,...(D.length?[txt(D)]:[])]
  return {s,t,unidades,nVoz:t-s-1,igual:unidades.length===t-s-1}
 })
 const opciones=[]
 for(let i=0;i<13;i++)for(let j=i+1;j<14;j++)for(let k=j+1;k<15;k++){
  if(a[i]<26-n&&a[j]>26-n&&a[j]<dudas[0]&&a[k]>dudas[0]){
   const rangos=[i,j,k].map(x=>x+1)
   const saltos=[i-4,j-i-1,k-j-1,8-(14-k)] // excesos de marcas gráficas en los tres primeros tramos y de orales al final
   // Máximo de pares al mantener esos tres enlaces y el orden.
   const perdidos=15-(Math.min(i,4)+3+Math.min(14-k,8))
   opciones.push({rangos,grupos:[a[i],a[j],a[k]],saltos,perdidos})
  }
 }
 const min=Math.min(...opciones.map(t=>t.perdidos))
 const mejor=opciones.filter(t=>t.perdidos===min)
 return {bases,pares,dudas,intervalos,componentes,sens,min,mejor}
}
const [D1,D2]=O.map(tramo)
emitir('pasajeBr6.json',{sha256,D1,D2})
