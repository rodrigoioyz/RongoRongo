// B09. node baston/orden430.js [--verificar]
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
// No se alteran los cortes ni las inscripciones externas. Máscaras de coincidencias por pareja.
const fijado='430.076'
function generador(seed){
  let v=seed>>>0
  return n=>{v^=v<<13;v^=v>>>17;v^=v<<5;return Math.floor((v>>>0)*n/4294967296)}
}
function medir(ed,seed){
  const I=[],extra=new Set(),repertorio=new Set()
  for(const [l,G] of ed){
    const valores=[], arcos=[]
    let i=-1
    for(const g of G){
      if(!leg(g)||texto(g)==='076'){i=-1;continue}
      if(!inicio(g))continue
      const j=valores.push(texto(g))-1
      if(i>=0)arcos.push([i,j])
      i=j
    }
    if(l[0]==='I'){
      I.push({l,valores,arcos})
      valores.forEach(x=>repertorio.add(x))
    }else for(const [i,j] of arcos)if(valores[i]!==valores[j])extra.add(valores[i]+'|'+valores[j])
  }
  const pares=[...extra].filter(k=>k.split('|').every(s=>repertorio.has(s))).sort().map(k=>k.split('|'))
  assert.ok(pares.length>0&&pares.length<20)
  const tabla={}
  for(const [k,[a,b]] of pares.entries())(tabla[b]??={})[a]=1<<k
  const lineas=I.map(({l,valores,arcos})=>{
    let original=0,invertida=0
    for(const [i,j] of arcos){
      original|=tabla[valores[i]]?.[valores[j]]||0
      invertida|=tabla[valores[j]]?.[valores[i]]||0
    }
    const v=valores.map(x=>repertorioArray.indexOf(x))
    return {l,original,invertida,v,arcos}
  })
  const estadisticos=Array.from({length:1<<pares.length},(_,mask)=>{
    const cuenta={}
    let n=0
    pares.forEach((p,i)=>{if(mask&(1<<i)){n++;for(const x of p)cuenta[x]=(cuenta[x]||0)+1}})
    return {n,con430:cuenta[fijado]||0,maximo:Math.max(0,...Object.values(cuenta))}
  })
  const observado=lineas.reduce((m,r)=>m|r.original,0)
  function resumir(hist){
    const N=hist.reduce((a,b)=>a+b,0), dist={n:{},con430:{},maximo:{}},cola={}
    for(const k of Object.keys(dist)){
      let casos=0
      hist.forEach((h,m)=>{
        if(!h)return
        const x=estadisticos[m][k]
        dist[k][x]=(dist[k][x]||0)+h
        if(x>=estadisticos[observado][k])casos+=h
      })
      cola[k]={casos,N,fraccion:casos/N}
    }
    return {dist,cola,mascaras:hist}
  }
  const sentido=Array(1<<pares.length).fill(0)
  for(let m=0;m<(1<<lineas.length);m++){
    let h=0
    lineas.forEach((r,j)=>{h|=m&(1<<j)?r.invertida:r.original})
    sentido[h]++
  }
  const aleatorio=generador(seed),barajas=Array(1<<pares.length).fill(0)
  const matriz=repertorioArray.map(x=>repertorioArray.map(y=>tabla[x]?.[y]||0))
  for(let k=0;k<100000;k++){
    let h=0
    for(const {v,arcos} of lineas){
      for(let t=v.length-1;t>0;t--){const j=aleatorio(t+1),a=v[t];v[t]=v[j];v[j]=a}
      for(const [i,j] of arcos)h|=matriz[v[i]][v[j]]
    }
    barajas[h]++
  }
  return {pares,observado,conteos:estadisticos[observado],arcosI:lineas.reduce((n,l)=>n+l.arcos.length,0),
    activas:lineas.filter(r=>r.original||r.invertida).map(({l,original,invertida})=>({l,original,invertida})),
    sentidos:resumir(sentido),permutaciones:resumir(barajas),seed}
}
const repertorioArray=[...new Set(M.flatMap(ed=>ed.filter(([l])=>l[0]==='I').flatMap(([,G])=>G.filter(inicio).map(texto))))]
const salida={sha256,D1:medir(M[0],260901),D2:medir(M[1],260902)}
assert.deepEqual([salida.D1.arcosI,salida.D2.arcosI],[263,229])
assert.deepEqual([salida.D1.conteos.n,salida.D2.conteos.n],[1,2])

if(process.argv.includes('--verificar')){
  assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'orden430.json'),'utf8')))
  console.log('B09 · orden430 verificado')
}else console.log(JSON.stringify(salida,null,2))
