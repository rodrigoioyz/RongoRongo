// B180. node baston/bordesBv8.js I.csv [--verificar]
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


const eq=(a,b)=>a.join('.')===b.join('.')
const pos=(A,k,f)=>A.flatMap((x,i)=>i+k<=A.length&&f(A.slice(i,i+k))?[i+1]:[])
function medir(ed){
 const graf=[],voz=[],interiores=[]
 for(const [id,W,G] of ed){
  const g=pos(G,7,([a,b,c,d,e,f,h])=>a.at(-1)===1&&c.at(-1)===9&&d.at(-1)===1&&eq(d,f)&&eq(e,h)&&[a,c,d,e].every(v=>!v.includes(0)))
  const w=pos(W,10,r=>r[0].includes(6)&&r[3].includes(4)&&r[4].includes(28)&&r[5].includes(6)&&eq(r[4],r[8])&&eq(r[5],r[9]))
  for(const i of g)graf.push({id,i,fragmento:G.slice(i-1,i+6)})
  for(const j of w)voz.push({id,j,fragmento:W.slice(j-1,j+9)})
  if(id!=='Bv8')continue
  for(const i of g)for(const j of w){
   // Admitir de uno a dos segmentos para cada grupo desde el hueco hasta la primera copia.
   // La referencia de ragi debe permanecer dentro del grupo que termina en 009.
   for(const n of [1,2])for(const m of [1,2]){
    if(n+m!==3||j+n+1>j+3||j+n+m<j+3)continue
    interiores.push({g:i+1,grupo:G[i],desde:j+1,hasta:j+n,frases:W.slice(j,j+n),con009:[j+n+1,j+n+m]})
   }
  }
 }
 const [,Wa,Ga]=ed.find(t=>t[0]==='Aa8'),[,Wb,Gb]=ed.find(t=>t[0]==='Bv5')
 const duplicada=Wa[95]
 assert.deepEqual(duplicada,Wb[23])
 const compara=[]
 for(const simple of [true,false]){
  const es2=t=>simple?t.join('.')==='2':t.includes(2)
  const b=pos(Gb,1,([g])=>es2(g)),a=pos(Ga,1,([g])=>g.join('.')==='95')
  assert.equal(b.length,2)
  const B=Gb.slice(b[0],b[1]-1)
  for(const izq of a)for(const der of pos(Ga,1,([g])=>es2(g)).filter(j=>j>izq)){
   const A=Ga.slice(izq,der-1)
   const completos=A.filter(t=>!t.includes(0)&&B.some(u=>eq(u,t)))
   const componentes=Array.from(new Set(A.flat().filter(x=>x!==0&&B.flat().includes(x))))
   compara.push({simple,b,a:[izq,der],A,B,completos,componentes})
  }
 }
 return {graf,voz,interiores,duplicada,compara}
}
salida('bordesBv8',{hashM,matrices:O.map(medir)})
