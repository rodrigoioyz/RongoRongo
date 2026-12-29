// B95. node baston/abreviatura.js [--verificar]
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
 } else console.log(JSON.stringify(data))
}


for(const ed of M)assert.equal(ed.length,new Set(ed.map(([l])=>l)).size)
const objetivos=[
 {I:4,C:48,a:'090.076',b:'001',d:'430.076',pos:[['Ia04',96],['Ia8',92]]},
 {I:14,C:48,a:'376.076',b:'211',d:'633.076',pos:[['Ia14',26],['Ia12',25]]},
 {I:8,C:280,a:'029.076',b:'022',d:'326.076',pos:[['Ia08',26],['Ia4',26]]}
]
const ini=g=>leg(g)&&g.length>1&&g.at(-1)===76
const cuantos=xs=>{const c={};for(const x of xs)c[x]=(c[x]||0)+1;return c}

function medir(ed,d){
 const modelos=objetivos.map(x=>({l:x.pos[d][0],G:x.pos[d][1],C:x.C})).concat([{l:d?'Pa11':'Pr11',G:9,C:280}])
 const series=[]
 for(const [l,g]of ed){
  const p=g.flatMap((u,i)=>(u.length?u:[0]).map((n,k)=>({n,G:i+1,C:k+1})))
  for(let i=0;i<p.length-1;i++){
   const a=p[i],b=p[i+1]
   if(![48,280].includes(a.n)||b.n!==2)continue
   const simple=a.G+1===b.G&&g[a.G-1].length===1&&g[b.G-1].length===1
   const izq=g[a.G-2],der=g[b.G]
   series.push({l,G:a.G,C:a.C,H:b.G,K:b.C,z:a.n,simple,legible:leg(g[a.G-1])&&leg(g[b.G-1]),
    izq:leg(izq)?txt(izq):null,der:leg(der)?txt(der):null,
    previo:p[i-1]?.n,posterior:p[i+2]?.n,
    grupos:g.slice(Math.max(0,a.G-3),b.G+2).map(txt)})
  }
 }
 const contrastes=modelos.map(({l,G,C})=>{
  const g=ed.find(x=>x[0]===l)[1],izq=g[G-2],der=g[G+1]
  assert.deepEqual(g.slice(G-1,G+1),[[C],[C]])
  assert.ok(leg(izq)&&leg(der))
  const valorar=(t,k)=>({l:t.l,G:t.G,izq:k?t.izq===txt(izq):t.previo===izq.at(-1),der:k?t.der===txt(der):t.posterior===der[0]})
  const otras=series.filter(t=>t.l!==l&&t.z===C&&t.legible)
  return {l,G,C,izq:txt(izq),der:txt(der),grupos:otras.filter(t=>t.simple).map(t=>valorar(t,true)),componentes:otras.map(t=>valorar(t,false))}
 })
 return {series,contrastes}
}
emitir('abreviatura.json',{sha256,D1:medir(M[0],0),D2:medir(M[1],1)})
