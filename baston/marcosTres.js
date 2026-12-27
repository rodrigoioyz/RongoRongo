// B31 y B33. node baston/marcosTres.js [--verificar]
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

const familia=l=>'HPQ'.includes(l[0])?'HPQ':'GK'.includes(l[0])?'GK':l[0]
const buen=g=>leg(g)&&txt(g)!=='076'
const normal=g=>buen(g)&&(g.length===1||g.length===2&&g[1]===76)&&g[0]!==76
function porMarco(filas,clave,lado){
 const d=new Map()
 for(let f of filas){
  let k=clave(f)
  if(!d.has(k))d.set(k,[[],[]])
  d.get(k)[lado(f)].push(f)
 }
 return [...d].filter(([,p])=>p[0].length&&p[1].length).map(([k,[a,b]])=>({
  k,a:a.map(f=>f.id),b:b.map(f=>f.id),entreFamilias:a.some(x=>b.some(y=>x.fam!==y.fam))
 }))
}
function medidas(ed,j){
 const exclA=j?['Ia9','Ia7','Tb4','Gb3','Tb10']:['Ia03','Ia05','Gv3']
 const exclC=j?['Gb3','Tb10']:['Gv3']
 let filas=[],total=[]
 for(let [l,G] of ed)for(let [i,g] of G.entries()){
  if(!normal(g))continue
  let p=G[i-1],q=G[i+1],x=g[0],lig=g.length-1
  const f={id:l+'#'+(i+1),l,fam:familia(l),x,lig,iz:buen(p)?txt(p):null,de:buen(q)?txt(q):null}
  if([48,430].includes(x))total.push({...f,ventana:[-2,-1,0,1,2].map(t=>txt(G[i+t]))})
  if(f.iz&&f.de)filas.push(f)
 }
 const a=fs=>{
   let r=porMarco(fs,f=>f.iz+'|'+f.x+'|'+f.de,f=>f.lig)
   const map=new Map()
   for(const f of fs.filter(f=>f.lig)){
    let k=f.iz+'|'+f.de
    if(!map.has(k))map.set(k,[])
    map.get(k).push(f)
   }
   let cambios=[...map].filter(([k,v])=>new Set(v.map(f=>f.x)).size>1).map(([k,v])=>({k,casos:v.map(f=>f.id+'='+f.x),entreFamilias:v.some(f=>v.some(t=>t.x!==f.x&&t.fam!==f.fam))}))
   return {simples:fs.filter(f=>!f.lig).length,unidos:fs.filter(f=>f.lig).length,
    mixtosSinFijarX:porMarco(fs,f=>f.iz+'|'+f.de,f=>f.lig).length,conYSin:r.length,conYSinFamilias:r.filter(t=>t.entreFamilias).length,r,
    portadorVariable:cambios.length,variableFamilias:cambios.filter(t=>t.entreFamilias).length,cambios}
 }
 const c=fs=>[0,1].map(lig=>{
  let v=fs.filter(f=>f.lig===lig)
  const conteos=[430,48].map(x=>{
   const w=v.filter(f=>f.x===x)
   return {x,n:w.length,iz:w.filter(f=>f.iz).length,de:w.filter(f=>f.de).length,ambos:w.filter(f=>f.iz&&f.de).length,fin070:w.filter(f=>f.de==='070').map(f=>f.id),prev674:w.filter(f=>f.iz==='006.074').map(f=>f.id)}
  })
  const marcos=fn=>porMarco(v.filter(fn),fn,f=>+(f.x===48))
  return {lig,conteos,pares:marcos(f=>f.iz&&f.de&&f.iz+'|'+f.de),iz:marcos(f=>f.iz),de:marcos(f=>f.de)}
 })
 return {A:{exclA,todo:a(filas),resto:a(filas.filter(f=>!exclA.includes(f.l)))},
 C:{exclC,todo:c(total),resto:c(total.filter(f=>!exclC.includes(f.l))),total}}
}
const [D1,D2]=M.map(medidas)
emitir('marcosTres.json',{sha256,D1,D2})
