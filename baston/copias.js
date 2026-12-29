// B81. node baston/copias.js [--verificar]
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

function analizar(ed,k){
 const resultados=[],series=[],alternancias=[]
 // Los campos vacíos también separan dos observaciones.
 const filas=ed.map(([l,g])=>{
  const a=g.map(txt),v=g.flatMap((x,i)=>x.length?x.map((n,j)=>({n,i,j})):[{n:0,i,j:0}])
  return {l,g,a,v}
 })
 for(const {l,g,a,v} of filas)for(let p=0;p<v.length;){
  const n=v[p].n
  let q=p+1
  while(q<v.length&&v[q].n===n)q++
  if([48,280].includes(n)&&q-p>=2){
   const i=v[p].i,j=v[q-1].i
   series.push({l,n,veces:q-p,g:i+1,h:j+1,componente:v[p].j+1,
    simple:g.slice(i,j+1).every(b=>b.length===1),contexto:a.slice(Math.max(i-2,0),j+3)})
  }
  p=q
 }
 for(const {I,C,a,b,d,pos}of objetivos){
  const [l,h]=pos[k],aa=filas.find(f=>f.l===l).a,c=txt([C])
  assert.deepEqual(aa.slice(h-3,h+2),[a,b,c,c,d])
  const registro={I}
  for(const modo of ['grupo','componente']){
   const out={ambos:[],izq:[],der:[]}
   const A=modo==='grupo'?[a,b]:[a,b].join('.').split('.')
   const D=modo==='grupo'?[d]:d.split('.')
   for(const f of filas){
    const s=modo==='grupo'?f.a:f.v.map(z=>txt([z.n]))
    for(let i=0;i<s.length;i++){
     if(s[i]!==c||s[i-1]===c||s[i+1]===c)continue
     const antes=A.every((v,j)=>s[i-A.length+j]===v),despues=D.every((v,j)=>s[i+j+1]===v)
     if(antes||despues){
      const G=modo==='grupo'?i:f.v[i].i
      out[antes&&despues?'ambos':antes?'izq':'der'].push({
       l:f.l,g:G+1,c:modo==='grupo'?1:f.v[i].j+1,contexto:f.a.slice(Math.max(G-2,0),G+3)})
     }
    }
   }
   registro[modo]=out
  }
  resultados.push(registro)
 }
 // Controles positivos posibles en otras familias. Pares máximos y grupos legibles.
 const uno=new Map(),dos=[]
 for(const {l,g,a} of filas)for(let p=0;p<a.length;){
  let q=p+1
  while(a[q]===a[p])q++
  if(q-p<=2&&p>=2&&q+2<=a.length&&g.slice(p-2,q+2).every(leg)){
   const clave=[a[p-2],a[p-1],a[p],a[q],a[q+1]].join(' ')
   const item={l,g:p+1,clave}
   if(q-p===1){
    if(!uno.has(clave))uno.set(clave,[])
    uno.get(clave).push(item)
   }else dos.push(item)
  }
  p=q
 }
 for(const d of dos)for(const u of uno.get(d.clave)||[]){
  alternancias.push({doble:[d.l,d.g],simple:[u.l,u.g],mismoObjeto:d.l[0]===u.l[0],clave:d.clave})
 }
 return {lineas:filas.length,series,resultados,controles:{paresConDosFlancos:dos.length,alternancias}}
}
emitir('copias.json',{D1:analizar(M[0],0),D2:analizar(M[1],1)})
