// B120. node baston/transferirGv7.js [--verificar]
'use strict'
const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))

const ficha=v=>v.length&&v.every(n=>Number.isInteger(n)&&n>0&&n!==999)?v.map(n=>String(n).padStart(3,'0')).join('.'):null
function medir(ed,componentes,G){
 const r={n5:0,par:[],distancia:[],C:[],L:[],CL:[],nuevos:[]}
 for(const [id,g] of ed){
  if(id.startsWith('G')!==G)continue
  const a=g.flatMap((v,i)=>componentes&&v.length?v.map((n,j)=>({k:i+1,c:j+1,s:ficha([n])})):[{k:i+1,c:null,s:ficha(v)}])
  for(let i=0;i<a.length;i++){
   const {k,c}=a[i]
   if(a[i].s==='700'&&a[i+1]?.s==='730')r.par.push({id,k,c})
   const v=a.slice(i,i+5).map(o=>o.s)
   if(v.length!==5||v.some(z=>!z))continue
   r.n5++
   const [u,x,l,w,y]=v,registro={id,k,c,v}
   if(u!==w)continue
   if(u==='730')r.distancia.push(registro)
   if(new Set(v).size!==4)continue
   if(u==='730')r.C.push(registro)
   if(l==='700')r.L.push(registro)
   if(u==='730'&&l==='700'){
    r.CL.push(registro)
    if(![x,y].some(z=>['005','022'].includes(z)))r.nuevos.push(registro)
   }
  }
 }
 return r
}
const matriz=m=>({grupos:medir(m,false,false),componentes:medir(m,true,false),G:medir(m,false,true),Gcomp:medir(m,true,true)})
const datos={hashM,D1:matriz(M[0]),D2:matriz(M[1])}
for(const x of [datos.D1,datos.D2])assert.ok(x.G.CL.some(t=>/^G[vb]7$/.test(t.id)&&t.k===13))
if(process.argv.includes('--verificar')){
 assert.deepEqual(datos,require('./transferirGv7.json'));console.log('OK transferirGv7')
}else console.log(JSON.stringify(datos))
