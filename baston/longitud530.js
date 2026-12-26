// B11. node baston/longitud530.js [--verificar]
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
const media=a=>a.length?a.reduce((s,n)=>s+n,0)/a.length:null
const serie=g=>g>=530&&g<=539
function intervalos(ed){
  const tramos=[]
  for(const [l,G] of ed){
    if(l[0]!=='I')continue
    let i=-1
    for(const [j,g] of G.entries()){
      if(!leg(g)){i=-1;continue}
      if(!g.includes(76))continue
      if(i>=0&&inicio(g)&&g.indexOf(76)===g.length-1){
        const grupos=G.slice(i+1,j).concat([g.slice(0,-1)])
        const r=grupos.flat()
        tramos.push({l,g:i+1,h:j+1,x:texto(G[i]),grupos:grupos.map(texto),r,n:r.length,libre:i+1<j&&texto(G[i+1])==='530'})
      }
      i=inicio(g)?j:-1
    }
  }
  return tramos
}
function medir(tramos,amplio){
  const es=amplio?serie:(s=>s===530)
  const con=tramos.filter(t=>amplio?es(t.r[0]):t.libre)
  const sin=tramos.filter(t=>!t.r.some(es))
  const apartados=tramos.filter(t=>!con.includes(t)&&!sin.includes(t))
  function detalle(t){
    const resto=texto(t.r.slice(1))
    const ubicaciones=sin.filter(u=>texto(u.r)===resto).map(u=>[u.l,u.g,u.x])
    const vecino=xs=>({n:xs.length,longitudes:xs.map(u=>u.n),delta:xs.length?t.n-media(xs.map(u=>u.n)):null})
    return {...t,resto,ubicaciones,linea:vecino(sin.filter(u=>u.l===t.l)),
      inicio:vecino(sin.filter(u=>u.l!==t.l&&u.x===t.x))}
  }
  const casos=con.map(detalle)
  function resumen(sub){
    const repeticiones=sub.filter(o=>o.ubicaciones.some(([l])=>l!==o.l))
    const igual=sub.filter(o=>o.ubicaciones.some(([l,,x])=>l!==o.l&&x===o.x))
    function balance(k){
      const d=sub.map(t=>t[k].delta).filter(x=>x!==null)
      return {n:d.length,delta:media(d),descontando:d.length?media(d)-1:null,
        negativos:d.filter(x=>x<0).length,positivos:d.filter(x=>x>0).length}
    }
    return {n:sub.length,longitud:media(sub.map(t=>t.n)),enOtraLinea:repeticiones.length,mismoInicio:igual.length,
      linea:balance('linea'),inicio:balance('inicio')}
  }
  return {total:tramos.length,controles:sin.length,mediaControl:media(sin.map(t=>t.n)),apartados:apartados.length,
    resumen:resumen(casos),porCodigo:Object.fromEntries([...new Set(con.map(t=>t.r[0]))].map(c=>[c,resumen(casos.filter(t=>t.r[0]===c))])),
    casos}
}
function analizar(ed){
  const tramos=intervalos(ed)
  return {estricto:medir(tramos,false),familia:medir(tramos,true)}
}
const salida={sha256,D1:analizar(M[0]),D2:analizar(M[1])}

if(process.argv.includes('--verificar')){
  assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'longitud530.json'),'utf8')))
  console.log('B11 · longitud530 verificado')
}else console.log(JSON.stringify(salida,null,2))
