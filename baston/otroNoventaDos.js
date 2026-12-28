// B213–B215 · node baston/otroNoventaDos.js [--verificar]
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

const pos=(a,f)=>a.flatMap((x,i)=>f(x)?i+1:[])
const es=(a,v)=>a.join('.')===String(v)
const animales=[674,183,252,729,37]
const refs=[[1,6],[9,4],[5,'3.66.189'],[22,176]]
function registro([id,W,G]){
 const centros=pos(G,g=>es(g,92))
 const voces=pos(W,v=>v.some(x=>animales.includes(x))).map(w=>[w,W[w-1].filter(x=>animales.includes(x))])
 const anclas=refs.flatMap(([n,t])=>pos(G,g=>es(g,n)).flatMap(g=>pos(W,v=>typeof t==='string'?es(v,t):v.includes(t)).map(w=>[g,w])))
 const huecos=centros.map(g=>{
  const pares=[]
  for(const [i,p] of anclas)for(const [j,q] of anclas){
   if(i<g&&g<j&&p<q&&Math.abs((j-i)-(q-p))<=1)pares.push({i,p,j,q,iz:g+p-i,de:g+q-j})
  }
  return {g,pares}
 })
 return {id,centros,voces,anclas,huecos}
}
function medir(e){
 const linea=id=>e.find(t=>t[0]===id)
 const censo=e.map(registro).filter(t=>t.centros.length||t.voces.length)
 const trios=[],voces=[],pescado=[],pecesVoz=[],dobles=[],doblesVoz=[]
 for(const [id,W,G] of e){
  for(let k=0;k+8<G.length;k++){
   if([0,3,6].every(a=>es(G[k+a+1],'50.6')&&es(G[k+a+2],670)))trios.push({id,g:k+1,centros:[0,3,6].map(a=>G[k+a])})
  }
  for(let k=0;k+3<W.length;k++){
   if(es(W[k+1],'3.6')&&es(W[k+2],'3.70')&&[109,693].some(x=>es(W[k+3],x)))voces.push({id,w:k+1,centro:W[k],final:W[k+3]})
  }
  for(let k=0;k+5<G.length;k++){
   if(es(G[k],700)&&es(G[k+1],700)&&es(G[k+2],'380.739')&&es(G[k+4],'380.739')&&es(G[k+5],9))pescado.push({id,g:k+1,anterior:G.slice(Math.max(0,k-7),k)})
  }
  for(let k=0;k+4<W.length;k++){
   if(es(W[k],'169.345')&&es(W[k+1],'28.168')&&es(W[k+3],'28.168')&&es(W[k+4],4))pecesVoz.push({id,w:k+1,anterior:W.slice(Math.max(0,k-6),k)})
  }
  for(let k=0;k+1<G.length;k++)if(es(G[k],770)&&es(G[k+1],770))dobles.push({id,g:k+1})
  for(let k=0;k+1<W.length;k++)if(W[k].includes(180)&&W[k+1].includes(200))doblesVoz.push({id,w:k+1})
 }
 const [,V,S]=linea('Er7')
 const a=trios.find(x=>x.id==='Er7').g
 const b=voces.filter(x=>x.id==='Er7').map(x=>x.w)
 const er7={a,b,opciones:[0,1,2].map(u=>({fuera:a+3*u,pares:[0,1,2].filter(k=>k!==u).map((k,j)=>[a+3*k,b[j]])})),fin:S.slice(a+7,a+13),vozFin:V.slice(13,19)}
 const [,W,G]=linea('Er9'),ig=dobles.find(x=>x.id==='Er9').g+1,iw=doblesVoz.find(x=>x.id==='Er9').w+1
 const fg=pescado.find(x=>x.id==='Er9').g,fw=pecesVoz.find(x=>x.id==='Er9').w
 assert.equal(fg-ig,fw-iw+1)
 const er9={ig,iw,fg,fw,omitidos:[],segmento:W[iw],dato:G[ig]}
 for(let omitir=ig+1;omitir<fg;omitir++){
  const p=[]
  for(let g=ig+1,w=iw+1;g<fg;g++)p.push([g,g===omitir?null:w++])
  er9.omitidos.push({omitir,p})
 }
 const [,v,s]=linea('Bv1')
 const bv1={g:pos(s,g=>es(g,'22.244')),w:pos(v,x=>x.includes(176)),manu:pos(v,x=>x.includes(40)),aves:pos(s,x=>es(x,600))}
 return {censo,trios,voces,pescado,pecesVoz,dobles,doblesVoz,er7,er9,bv1}
}
salida('otroNoventaDos',{hashM,matrices:O.map(medir)})
