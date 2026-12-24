'use strict'
// R204–R205. Sin librerías externas. Todas las posiciones publicadas se cuentan desde uno.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const archivo=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(archivo.match(/[\w+/=]{500,}/)[0],'base64')))
const suma=ns=>ns.reduce((a,b)=>a+b,0)
const serie=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const red=x=>Number(x.toPrecision(10))
const reserva=['Ca10','Ca11']
function rachas(g,w,omitir=[]){
 const z=g.map(v=>v.join('.')),r=[]
 for(let i=0,j;i<g.length;i=j){
  j=i+1
  while(j<g.length&&z[j]===z[i])j++
  const n=j-i
  if((n===2||n===3)&&g[i].length&&!g[i].some(x=>x===0||omitir.includes(x))){
   r.push({G:i+1,grupo:z[i],n,Wprevista:1+Math.floor((2*i+n)*w/(2*g.length))})
  }
 }
 return r
}
function menciones(w,separadas=false){
 return w.flatMap((v,i)=>v.flatMap((x,j)=>{
  const n=x===345?2:x===348?3:separadas&&j>0&&v[j-1]===7?(x===8?2:x===336?3:0):0
  return n?[{W:i+1,n}]:[]
 }))
}
// Programación dinámica sobre dos listas ordenadas. Desempate por distancia.
function emparejar(r,m,radio){
 const v={aciertos:0,coste:0,pares:[]}
 const mejor=(a,b)=>a.aciertos>b.aciertos||(a.aciertos===b.aciertos&&a.coste<=b.coste)?a:b
 let anterior=Array(m.length+1).fill(v)
 for(const g of r){
  const paso=[v]
  m.forEach(({W,n},j)=>{
   const d=Math.abs(g.Wprevista-W)
   let opt=mejor(anterior[j+1],paso[j])
   if(g.n===n&&d<=radio){
    const a=anterior[j]
    opt=mejor(opt,{aciertos:a.aciertos+1,coste:a.coste+d,pares:[...a.pares,[g.G,W]]})
   }
   paso.push(opt)
  })
  anterior=paso
 }
 return anterior.at(-1)
}
function etiquetas(m){
 const v=[]
 function rec(i,dos,tres,l){
  if(i===m.length){v.push(l);return}
  if(dos)rec(i+1,dos-1,tres,[...l,{W:m[i].W,n:2}])
  if(tres)rec(i+1,dos,tres-1,[...l,{W:m[i].W,n:3}])
 }
 const dos=m.filter(x=>x.n===2).length
 rec(0,dos,m.length-dos,[])
 return v
}
function linea([l,w,g],{radio=2,separadas=false,omitir=[]}={}){
 const r=rachas(g,w.length,omitir),m=menciones(w,separadas)
 const medir=x=>emparejar(r,x,radio).aciertos
 const {pares}=emparejar(r,m,radio)
 const rotaciones=serie(w.length,k=>medir(m.map(x=>({...x,W:(x.W-1+k)%w.length+1})).sort((a,b)=>a.W-b.W)))
 const cambios=etiquetas(m).map(medir)
 assert.equal(rotaciones[0],pares.length)
 return {l,grupos:g.length,segmentos:w.length,r,m,pares,rotaciones,cambios}
}
function nula(filas,clave){
 let dist=[1]
 for(const f of filas){
  const a=f[clave],hist=Array(Math.max(...a)+1).fill(0)
  for(const j of a)hist[j]++
  const p=Array(dist.length+hist.length-1).fill(0)
  dist.forEach((v,i)=>hist.forEach((h,j)=>{p[i+j]+=v*h/a.length}))
  dist=p
 }
 assert(Math.abs(suma(dist)-1)<1e-10)
 return dist
}
function resumen(filas){
 const o=suma(filas.map(f=>f.pares.length))
 const prueba=clave=>{
  const d=nula(filas,clave)
  return {media:red(suma(d.map((v,i)=>v*i))),p:red(suma(d.slice(o))),
   lineasVariables:filas.filter(f=>new Set(f[clave]).size>1).map(f=>f.l)}
 }
 return {lineas:filas.length,conNumeral:filas.filter(f=>f.m.length).length,
  menciones:suma(filas.map(f=>f.m.length)),tres:filas.flatMap(f=>f.m).filter(x=>x.n===3).length,
  rachas:suma(filas.map(f=>f.r.length)),aciertos:o,giros:prueba('rotaciones'),permutacion:prueba('cambios')}
}
function contraste(c,e){
 const x=resumen(c),y=resumen(e),a=nula(c,'rotaciones'),b=nula(e,'rotaciones')
 const delta=(i,j)=>i*y.menciones-j*x.menciones
 const observado=delta(x.aciertos,y.aciertos)
 let p=0
 a.forEach((u,i)=>b.forEach((v,j)=>{if(delta(i,j)>=observado)p+=u*v}))
 return {fraccionC:red(x.aciertos/x.menciones),fraccionExterna:red(y.aciertos/y.menciones),p:red(p)}
}
function aplicar(d,opciones){
 const todas=O[d].map(x=>linea(x,opciones)),f=todas.filter(x=>!reserva.includes(x.l))
 const c=f.filter(x=>x.l[0]==='C'),e=f.filter(x=>x.l[0]!=='C')
 const extra=f.filter(x=>!['Ca6','Ca7','Ca8'].includes(x.l)&&x.l[0]==='C')
 const grupos={total:f,C:c,externas:e,sinLunar:extra}
 const principal={...Object.fromEntries(Object.entries(grupos).map(([k,a])=>[k,resumen(a)])),diferencia:contraste(c,e)}
 if(opciones)return principal
 const subgrupos=Object.fromEntries(['Ca','Cb','A','B','E'].map(pref=>[pref,resumen(f.filter(x=>x.l.startsWith(pref)))]))
 const detalle=todas.map(({rotaciones,cambios,...r})=>({...r,excluida:reserva.includes(r.l),
  media:red(suma(rotaciones)/rotaciones.length),distribucion:serie(1+Math.max(...rotaciones),i=>rotaciones.filter(v=>v===i).length),
  permutaciones:cambios}))
 return {principal,subgrupos,detalle}
}
function calcular(){
 return [0,1].map(d=>({edicion:'D'+(d+1),...aplicar(d),sensibilidad:{
  radio1:aplicar(d,{radio:1}),radio3:aplicar(d,{radio:3}),separadas:aplicar(d,{separadas:true}),
  sin002ni040:aplicar(d,{omitir:[2,40]})}}))
}
function pruebas(){
 assert.equal(O[0].length,83)
 assert.deepEqual(O[0].map(x=>x.slice(0,2)),O[1].map(x=>x.slice(0,2)))
 assert.deepEqual(rachas([[0],[0],[3],[3],[3],[3],[2,3],[2,3],[3,2],[5],[5],[5]],12),
  [{G:7,n:2,grupo:'2.3',Wprevista:8},{G:10,n:3,grupo:'5',Wprevista:11}])
 assert.deepEqual(menciones([[8],[7,8],[7,336],[345],[348]],true).map(x=>x.n),[2,3,2,3])
 assert.equal(menciones([[8],[7,8],[7,336],[345],[348]]).length,2)
 const r=[{n:2,Wprevista:3,G:1},{n:2,Wprevista:5,G:2}]
 assert.deepEqual(emparejar(r,[{W:5,n:2}],2).pares,[[2,5]])
 assert.equal(emparejar(r,[{W:4,n:2},{W:6,n:2}],2).aciertos,2)
 assert.equal(emparejar(r,[{W:4,n:3}],2).aciertos,0)
 assert.equal(etiquetas(menciones([[345],[345],[348],[348]])).length,6)
 assert.deepEqual(nula([{x:[0,1]},{x:[1,0]}],'x'),[.25,.5,.25])
 const caso=linea(['Z',[[345],[],[],[]],[[1],[1],[2],[3]]],{radio:0})
 assert.deepEqual(caso.rotaciones,[0,1,0,0])
}
if(require.main===module){
 pruebas()
 const datos=calcular()
 if(process.argv.includes('--guardar'))fs.writeFileSync(path.join(__dirname,'numerales.json'),JSON.stringify(datos,null,2)+'\n')
 else console.log(JSON.stringify(datos,null,2))
}
module.exports={calcular,pruebas,rachas,menciones,emparejar,nula,resumen}
