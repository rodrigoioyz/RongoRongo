// B19. node baston/intercambio002.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const inicio = g => leg(g) && g.length>1 && g.at(-1)===76
const texto = g => g?.map(x=>String(x).padStart(3,'0')).join('.') || '_'
const simple=g=>leg(g)&&g.length===1&&g[0]!==76
const z=n=>n>=530&&n<=539?530:n
function analizar(ed){
  const filas=[]
  for(const [l,G] of ed){
    for(let i=1;i<G.length-1;i++){
      const [p,a,b,s]=G.slice(i-1,i+3)
      if(!simple(p)||!inicio(a)||a.length!==2||a[0]===76||!simple(b)||a[0]===b[0])continue
      filas.push({l,g:i,p:p[0],a:a[0],b:b[0],s:leg(s)&&texto(s)!=='076'?texto(s):null})
    }
  }
  function contar(f){
    const ids=filas.flatMap((o,i)=>f(o.a)!==f(o.b)?[i]:[])
    const pares=[]
    for(const [k,i] of ids.entries()){
      const x=filas[i]
      for(const j of ids.slice(k+1)){
        const y=filas[j]
        if(x.p!==y.p||f(x.a)!==f(y.b)||f(x.b)!==f(y.a))continue
        pares.push({i,j,misma:x.l[0]===y.l[0],sinT:x.l[0]!=='T'&&y.l[0]!=='T',
          sigueIgual:x.s!==null&&x.s===y.s,comparable:x.s!==null&&y.s!==null})
      }
    }
    return {n:ids.length,enT:ids.filter(i=>filas[i].l[0]==='T').length,
      pares:pares.length,misma:pares.filter(x=>x.misma).length,sinT:pares.filter(x=>x.sinT).length,
      comparables:pares.filter(x=>x.comparable).length,iguales:pares.filter(x=>x.sigueIgual).length,detalle:pares}
  }
  return {exacto:contar(n=>n),familia:contar(z),filas}
}
const salida={sha256,D1:analizar(M[0]),D2:analizar(M[1])}
if(process.argv.includes('--verificar')){
  assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'intercambio002.json'),'utf8')))
  console.log('B19 · intercambio002 verificado')
}else console.log(JSON.stringify(salida,null,2))
