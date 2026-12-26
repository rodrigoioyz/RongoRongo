// B14. node baston/controlAriki.js [--verificar]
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
// Se cuentan los segmentos orales cubiertos, no el número de grupos gráficos.
const ariki=48
const familia=g=>g.some(n=>n>=530&&n<=539)
const hay522=g=>g.includes(522)
function prueba(ed,aceptar,radio){
  let dist=[1n]
  const lineas=[]
  for(const [l,W,G] of ed){
    const m=W.length,n=G.length
    const sitios=W.flatMap((v,i)=>v.includes(ariki)?[i+1]:[])
    const cubiertos=new Set()
    const grupos=G.flatMap((g,i)=>{
      if(!aceptar(g))return []
      const c=1+Math.floor((i+.5)*m/n)
      for(let j=Math.max(1,c-radio);j<=Math.min(m,c+radio);j++)cubiertos.add(j)
      return [{g:i+1,codigo:texto(g),c}]
    })
    if(!grupos.length)continue
    const hist=Array(sitios.length+1).fill(0)
    for(let d=0;d<m;d++)hist[sitios.filter(w=>cubiertos.has(1+(w-1+d)%m)).length]++
    const z=Array(dist.length+hist.length-1).fill(0n)
    dist.forEach((t,i)=>hist.forEach((u,j)=>{z[i+j]+=t*BigInt(u)}))
    dist=z
    lineas.push({l,grupos,oral:sitios,aciertos:sitios.filter(w=>cubiertos.has(w)),hist})
  }
  const sum=a=>a.reduce((s,v)=>s+v,0n)
  const n=lineas.flatMap(t=>t.grupos).length,k=lineas.flatMap(t=>t.aciertos).length
  const N=sum(dist),cola=sum(dist.slice(k))
  return {radio,n,lineas:lineas.length,activas:lineas.filter(t=>t.oral.length).length,k,
    esperado:Number(sum(dist.map((t,i)=>t*BigInt(i))))/Number(N),cola:cola.toString(),N:N.toString(),
    fraccion:n?Number(cola)/Number(N):null,detalle:lineas}
}
function analizar(ed){
  const fuera=ed.filter(([l])=>l[0]!=='A')
  const vecinos=[]
  for(const [l,donde] of [['Aa2',[17,19]],['Aa3',[72]],['Aa4',[7]]]){
    const [,W,G]=ed.find(r=>r[0]===l)
    const proyectar=g=>{
      const c=1+Math.floor((g-.5)*W.length/G.length)
      return {g,codigo:texto(G[g-1]),c,cerca:W.flatMap((w,i)=>w.includes(ariki)&&Math.abs(i+1-c)<=2?[i+1]:[])}
    }
    const indices=[...new Set(donde.flatMap(g=>[g-1,g,g+1]))]
    if(l==='Aa3')indices.unshift(69,70)
    if(l==='Aa4')indices.push(12)
    vecinos.push({l,grupos:indices.map(proyectar)})
  }
  const alterna=ed.map(([l,W,G])=>[l,W,G.map((g,i)=>{
    if(l!=='Aa3'||i!==68)return g
    assert.equal(texto(g),'197')
    return [522]
  })])
  const externos={familia,solo025:g=>texto(g)==='025',con025:g=>g.includes(25),control522:hay522}
  const ligero=({detalle,...s})=>s
  const cambia522=[ed,alterna].map(e=>ligero(prueba(e,hay522,2)))
  return {familia:[0,1,2].map(r=>prueba(ed,familia,r)),fuera:Object.fromEntries(Object.entries(externos)
    .map(([k,f])=>[k,prueba(fuera,f,2)])),vecinos,cambia522}
}
const salida={sha256,ariki,D1:analizar(O[0]),D2:analizar(O[1])}

if(process.argv.includes('--verificar')){
  assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'controlAriki.json'),'utf8')))
  console.log('B14 · controlAriki verificado')
}else console.log(JSON.stringify(salida,null,2))
