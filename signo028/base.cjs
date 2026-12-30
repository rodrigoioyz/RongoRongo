'use strict'
// Las matrices se leen en orden de catálogo. No se incorporan lecturas orales.
const {D1,D2}=require('../segmentacion/matrices.cjs')
const {lineas,campos,tabla,tsv,tres}=require('../variantes/literal.cjs')
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const raw=new Map(campos.map(c=>[c.loc,c.txt]))
const T=lineas.map(({id,seq})=>{
 const a=[]
 // Se conserva un marcador por campo excluido, también en los extremos.
 let g=0
 for (const x of seq) {
  if(!x){g++;a.push({id,g,x:0,f:'?',k:1,n:1,raw:raw.get(id+'#'+g)});continue}
  g=x.g
  a.push({id,g,x:x.num,f:x.forma,k:x.k,n:x.tam,raw:x.raw})
 }
 return [id,a]
})
function numeros(m){
 return m.map(([id,gg])=>[id,gg.flatMap((v,i)=>v.map((z,k)=>({
  id,g:i+1,x:Math.abs(z),f:z?tres(Math.abs(z)):'?',k:k+1,n:v.length,raw:v.join('.')
 })))])
}
const capas={T,D1:numeros(D1),D2:numeros(D2)}
const loc=t=>t.id+'#'+t.g+'.'+t.k
const fmt=a=>a.map((t,i)=>(i?(t.id!==a[i-1].id?' / ':t.g===a[i-1].g?'.':' '):'')+t.f).join('')
function *sitios(c){
 for(const [id,a] of capas[c])for(let i=0;i<a.length;i++){
  const t=a[i],v=d=>a[i+d]?.x
  yield {c,id,a,i,t,v,ref:loc(t),tramo:(l,r)=>fmt(a.slice(Math.max(i+l,0),i+r+1))}
 }
}
const arr=a=>a.map(t=>t.x)
const seq=(a,i,p)=>i>=0&&p.every((x,j)=>a[i+j]?.x===x)
const b690=(id,c)=>['Aa2','Ab2','Qr7','Qr8','Qv3','Qv4','Pr7','Hr7','Rb1'].includes(
 c==='D2'?(id==='Ra1'?'Rb1':id.replace(/^([QPH])a/,'$1r').replace(/^([QPH])b/,'$1v')):id)
const clases=Object.keys(capas)
function guardar(nombre,filas){
 assert(filas.length)
 const out=tsv(Object.keys(filas[0]),filas)+'\n'
 const p=path.join(__dirname,nombre+'.tsv')
 if(process.argv.includes('--verificar')){
  assert.equal(fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n'),out,nombre)
  console.log('OK',nombre,filas.length)
 }else fs.writeFileSync(p,out)
}
module.exports={capas,clases,loc,fmt,sitios,arr,seq,b690,tabla,guardar,assert}
