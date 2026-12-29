// B85. node baston/limitesPares.js I.csv [--verificar]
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

const raw=fs.readFileSync(process.argv[2],'utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(raw).digest('hex')
assert.equal(hash,require('./conciliarBarras.json').sha256)
const num=s=>s?.match(/\d{3}/g)?.join('.')||'_'
const barra=s=>/^999[ht]?$/.test(s)
function limpiar(s){return s?.replace(/\([^)]*\)/g,'')||''}
function arranca(s){
 const c=limpiar(s),a=num(c).split('.')
 return !s.includes('(')&&!s.includes('?')&&!a.includes('000')&&a.length>=2&&a.at(-1)==='076'
}
const figuras=['048','280'],fines=['430.076','633.076','326.076']
const test=[],repetidas=[],nuevos=[],cambios=[],otros211=[],dobles=[]
for(const fila of raw.trim().split('\n')){
 const [id,cadena]=fila.split(','),q=cadena.split('-'),g=[]
 for(const [j,x] of q.entries()){
  const m=x.match(/^(999[ht]?)\.(.*)$/)
  for(const t of (m?[m[1],m[2]]:[x]))g.push({v:t,k:j+1,n:num(t)})
 }
 const dat=(i,j)=>({id,k:g[i].k,fin:g[j].k,texto:g.slice(i,j+1).map(x=>x.v)})
 let iniAnterior=-1
 for(let i=0;i<g.length;i++){
  const x=g[i],p=g[i-1],n=g[i+1]
  if(x.n==='211')otros211.push(dat(Math.max(0,i-1),Math.min(i+3,g.length-1)))
  if(fines.includes(x.n))nuevos.push({...dat(i,i),antes:p?.v||null,barra:!!p&&barra(p.v),estricto:arranca(x.v)})
  if(figuras.includes(x.n)){
   let j=i+1
   if(g[j]&&barra(g[j].v))j++
   if(g[j]?.n===x.n||g[j]?.n===x.n+'.076')cambios.push({...dat(i,j),conBarra:j!==i+1})
   if(n?.n===x.n){
    const r=dat(i-2,i+2)
    test.push({...r,anterior:g[i-3]?.v||null,tieneBarraInicio:barra(g[i-3]?.v),copiasIdenticas:x.v===n.v,
     tieneMarcaInterior:g.slice(i,i+2).some(t=>t.n.split('.').includes('076')||barra(t.v)),
     dosInicios:[g[i-2].v,g[i+2].v].every(arranca)})
   }
  }
  // Conservar límites. Una barra inmediatamente antes del inicio siguiente se anota,
  // una interna excluye el intervalo del inventario de entradas continuas.
  if(!arranca(x.v))continue
  if(iniAnterior>=0){
   const j=iniAnterior,conBarra=barra(p.v),t=g.slice(j+1,conBarra?i-1:i)
   if(t.every(z=>!/[?!()]/.test(z.v)&&!barra(z.v)&&!z.n.split('.').some(y=>['076','000'].includes(y)))){
    for(let u=1;u<t.length;u++)if(t[u-1].n===t[u].n)
     repetidas.push({...dat(j,i),pos:u,iguales:t[u-1].v===t[u].v,conBarra})
    if(t.length===3)dobles.push({...dat(j,i),conBarra,patron:t[0].n===t[1].n?(t[1].n===t[2].n?'aaa':'aab'):t[1].n===t[2].n?'abb':t[0].n===t[2].n?'aba':'abc'})
   }
  }
  iniAnterior=i
 }
}
assert.equal(test.length,3)
const resumen=fines.map(n=>{
 const f=nuevos.filter(z=>num(z.texto[0])===n&&z.estricto)
 return {n,total:f.length,barra:f.filter(z=>z.barra).length}
})
emitir('limitesPares.json',{hash,test,cambios,otros211,nuevos,resumen,repetidas,dobles})
