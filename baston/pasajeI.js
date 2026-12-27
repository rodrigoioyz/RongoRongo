// B74. El criterio está en planPasajeI.md. Solo Node 18+.
// J. Gregorio de Souza, santiago-staff ac2f977e5a2216f9dcff2699b19578f9e9ac85fc
'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto')
const {hashCSV,hashTXT}=require('./concordarEntradas.json')
function datos(file,hash,esCSV){
 const s=fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n')
 assert.equal(crypto.createHash('sha256').update(s).digest('hex'),hash)
 const items=[]
 for(const [i,linea] of s.trim().split('\n').entries()){
  const [id,texto]=esCSV?linea.split(','):[i+1,linea]
  for(const [j,campo] of texto.split('-').entries()){
   const codes=campo.match(/\d+/g)
   for(const [k,codigo] of codes.entries()){
    assert.equal(codigo.length,3)
    items.push({id,pos:j+1,k:k+1,campo,codigo})
   }
  }
 }
 return items
}
const C=datos(process.argv[2],hashCSV,true),T=datos(process.argv[3],hashTXT,false)
const objetivos=['070','430','048']
function ocultar(items,sin76){
 const a=[],h=new Map()
 for(const t of items){
  if(objetivos.includes(t.codigo)){
   if(!h.has(a.length))h.set(a.length,[])
   h.get(a.length).push(t)
  }else if(!['999','000'].includes(t.codigo)&&!(sin76&&t.codigo==='076'))a.push(t.codigo)
 }
 return {a,h}
}
// Matriz de longitudes de LCS de todos los prefijos.
function prefijos(a,b){
 const p=Array.from({length:a.length+1},()=>new Uint16Array(b.length+1))
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)
  p[i][j]=a[i-1]===b[j-1]?p[i-1][j-1]+1:Math.max(p[i-1][j],p[i][j-1])
 return p
}
function cotejar(sin76){
 const X=ocultar(C,sin76),Y=ocultar(T,sin76),n=X.a.length,m=Y.a.length
 const p=prefijos(X.a,Y.a),s=prefijos([...X.a].reverse(),[...Y.a].reverse()),lcs=p[n][m]
 const xy=Array.from({length:n+1},()=>[]),yx=Array.from({length:m+1},()=>[])
 for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
  if(p[i][j]+s[n-i][m-j]===lcs){xy[i].push(j);yx[j].push(i)}
 }
 function sentido(x,y,ida,vuelta){
  const resumen={},casos=[]
  for(const codigo of objetivos)resumen[codigo]={total:0,unico:0,sinPar:0,indeterminado:0}
  for(const [i,bloque] of x.h){
   const js=ida[i],j=js[0],otros=js.flatMap(k=>y.h.get(k)||[])
   assert(js.length>0)
   const seguro=js.length===1&&vuelta[j].length===1&&
    bloque.map(t=>t.codigo).join()===otros.map(t=>t.codigo).join()
   for(const [u,t] of bloque.entries()){
    const candidatos=otros.filter(o=>o.codigo===t.codigo)
    const estado=seguro?'unico':candidatos.length===0?'sinPar':'indeterminado'
    resumen[t.codigo].total++
    resumen[t.codigo][estado]++
    casos.push({...t,hueco:i,destinos:js,estado,pares:seguro?[otros[u]]:candidatos})
   }
  }
  return {resumen,casos}
 }
 const csv=sentido(X,Y,xy,yx),txt=sentido(Y,X,yx,xy)
 for(const k of objetivos)assert.equal(csv.resumen[k].unico,txt.resumen[k].unico)
 return {sin76,n,m,lcs,csv,txt}
}
const base=cotejar(false),control=cotejar(true)
// Exploración posterior. El campo siguiente empieza exactamente por el código 006.
function tras006(items){
 return items.flatMap((v,i)=>{
  if(v.campo!=='430.076'||v.k!==1)return []
  const prox=items.slice(i+2).filter(t=>t.id===v.id&&t.k===1).slice(0,2)
  if(prox[0]?.codigo!=='006')return []
  return [{id:v.id,pos:v.pos,sigue:prox.map(t=>t.campo)}]
 })
}
const salida={hashCSV,hashTXT,base,control,exploracion:{csv:tras006(C),txt:tras006(T)}}
if(process.argv.includes('--verificar')){
 assert.deepEqual(salida,require('./pasajeI.json'))
 for(const t of [base,control])console.log('B74 OK',t.sin76,t.csv.resumen,t.txt.resumen)
}else console.log(JSON.stringify(salida))
