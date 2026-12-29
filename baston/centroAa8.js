// B177. node baston/centroAa8.js I.csv [--verificar]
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


assert.deepEqual([6,4,47,220].map(n=>dic[n]),['henua','ragi','maitaki','moko'])
const pos=(arr,test)=>arr.flatMap((x,i)=>test(x,i)?[i+1]:[])
function medir(ed){
 const [,W,G]=ed.find(t=>t[0]==='Aa8')
 const izq=pos(G,g=>g.join('.')==='25.9.5')
 const izqW=pos(W,(w,i)=>w.includes(6)&&W[i+1]?.includes(4))
 const der=[]
 for(let i=0;i<G.length;i++)for(let j=i+1;j<=Math.min(i+4,G.length);j++)
  if(G.slice(i,j).flat().join('.')==='2.254.2.254')der.push([i+1,j])
 const derW=pos(W,(w,i)=>w.includes(47)&&W[i+1]?.includes(220)&&W[i+2]?.includes(47)&&W[i+3]?.includes(220))
 assert.equal(der.length,1)
 assert.equal(derW.length,1)
 const [a,b]=[izq[5],der[0][0]],u=izqW[5]+1,v=derW[0]
 const sufijo=[],p=W[v],q=W[v+2]
 for(let i=1;i<=Math.min(p.length,q.length)&&p.at(-i)===q.at(-i);i++)sufijo.unshift(p.at(-i))
 const dentro=G.slice(a,b-1),oral=W.slice(u,v-1)
 assert.equal(dentro.length,oral.length)
 const puntos=pos(dentro,g=>g.join('.')==='90.61')
 assert.equal(puntos.length,1)
 const centro=a+puntos[0],primero=a+1,n=dentro.length
 function contar(modo){
  const rutas=new Map()
  function paso(i,j,c1,c2,pares){
   if(i>n||j>n)return
   if(i===n&&j===n){
    if(c1||c2)return
    rutas.set(JSON.stringify(pares),pares)
    return
   }
   if(i<n&&j<n)paso(i+1,j+1,c1,c2,pares.concat([[a+i+1,u+j+1]]))
   if(modo==='omitir'){
    if(c1&&i<n)paso(i+1,j,0,c2,pares)
    if(c2&&j<n)paso(i,j+1,c1,0,pares)
   }
   if(modo==='unir'){
    if(c1&&i+1<n&&j<n)paso(i+2,j+1,0,c2,pares.concat([[a+i+1,u+j+1],[a+i+2,u+j+1]]))
    if(c2&&j+1<n&&i<n)paso(i+1,j+2,c1,0,pares.concat([[a+i+1,u+j+1],[a+i+1,u+j+2]]))
   }
  }
  const cambios=Number(modo!=='exacto')
  paso(0,0,cambios,cambios,[])
  const filas=Array.from(rutas.values()),censo=k=>{
   const r={}
   for(const fila of filas){
    const key=fila.filter(([g])=>g===k).map(t=>t[1]).join('+')||'sin pareja'
    r[key]=(r[key]||0)+1
   }
   return r
  }
  return {n:filas.length,primero:censo(primero),centro:censo(centro),
   conPrimero:filas.filter(f=>f.some(([g,w])=>g===centro&&w===u+1)).length}
 }
 return {izq,izqW,der,derW,sufijo,a,b,u,v,dentro,oral,centro,gruposPrevios:centro-primero,
  exacto:contar('exacto'),omitir:contar('omitir'),unir:contar('unir')}
}
salida('centroAa8',{hashM,matrices:O.map(medir)})
