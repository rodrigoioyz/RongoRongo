// B82. node baston/posicionesDobles.js [--verificar]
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

// Adjacent strict starts only. A token containing a 076 in a non-final position
// is never silently interpreted as a continuation.
function intervalos(ed){
 const tramos=[]
 for(const [l,g] of ed){
  if(l[0]!=='I')continue
  let i=-1
  for(let j=0;j<g.length;j++){
   if(!ini(g[j]))continue
   if(i>=0){
    const dentro=g.slice(i+1,j)
    if(dentro.every(t=>leg(t)&&!t.includes(76)))
     tramos.push({l,k:i+1,n:j-i,x:txt(g[i]),t:dentro.map(txt),sig:txt(g[j])})
   }
   i=j
  }
 }
 return tramos
}
function resumen(v){
 const tres=v.filter(c=>c.n===3),cuatro=v.filter(c=>c.n===4)
 const iguales=tres.filter(({t})=>t[0]===t[1])
 const orden=cuatro.map(c=>{
  const [a,b,d]=c.t
  const tipo=a===b&&b===d?'aaa':a===b?'aab':b===d?'abb':a===d?'aba':'abc'
  return {...c,tipo}
 })
 return {n:v.length,dist:cuantos(v.map(c=>c.n)),tres:tres.length,iguales,
  cuatro:cuatro.length,formas:cuantos(orden.map(c=>c.tipo)),orden}
}
function analizar(ed,k){
 const v=intervalos(ed),excl=objetivos.map(c=>c.pos[k][0]),resto=v.filter(c=>!excl.includes(c.l))
 const tres=resto.filter(c=>c.n===3)
 const test=objetivos.map(({I,C,a,b,d,pos})=>{
  const [l,i]=pos[k],c=txt([C])
  const original=v.find(t=>t.l===l&&t.k===i-2)
  assert(original&&original.n===4&&original.x===a&&original.sig===d&&original.t.join(' ')===[b,c,c].join(' '))
  function perfil(z){
   const y=tres.filter(({t})=>t[0]===z),fin=tres.filter(({t})=>t[1]===z)
   return {z,y:y.length,fin:fin.length,casos:tres.filter(({t})=>t.includes(z))}
  }
  // Se informa si el mismo par orientado vuelve con otra base en un trío.
  const par=tres.filter(({t})=>t[0]===b&&t[1]===c),inv=tres.filter(({t})=>t[0]===c&&t[1]===b)
  const otrosD=resto.filter(t=>t.x===d),comoInicio=resto.filter(t=>t.x===c+'.076')
  return {I,original,B:perfil(b),C:perfil(c),par,inv,otrosD,comoInicio}
 })
 return {todo:resumen(v),reserva:resumen(resto),test}
}
emitir('posicionesDobles.json',{D1:analizar(M[0],0),D2:analizar(M[1],1)})
