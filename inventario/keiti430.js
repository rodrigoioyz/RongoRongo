// R234–R235. Desde la raíz, node inventario/keiti430.js
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const fuente = fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(fuente).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(fuente.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
// 176 y 635 son índices de palabras, distintos de los códigos gráficos.
const H=176,K=635,L=77
const centros=(W,pat)=>W.flatMap((s,i)=>pat.every((x,j)=>W[i+j]?.includes(x))?[i+1+(pat.length-1)/2]:[])
const fila=(a,b,r,reusar=false)=>{
  let j=0, enlaces=[]
  for (const z of a){
    while(j<b.length && b[j]<z-r) j++
    if(j<b.length && b[j]<=z+r){enlaces.push([z,b[j]]);if(!reusar)j++}
  }
  return enlaces
}
const red=x=>Number(x.toFixed(5))
function medir(p,W,pat,r,reusar=false){
  const t=centros(W,pat), enlaces=fila(p,t,r,reusar)
  const n=W.length
  const giros=Array.from({length:n},(_,i)=>fila(p,centros([...W.slice(i),...W.slice(0,i)],pat),r,reusar).length)
  if(pat.length===4 && r===3) assert.ok(Math.max(...giros)<=t.length,'Una rotación añadió una ventana en el borde')
  const esperado=giros.reduce((a,b)=>a+b,0)/n
  return {n:p.length,aciertos:enlaces.length,esperado,centros:p.map(red),voz:t,pares:enlaces.map(([a,b])=>[red(a),b]),
    igualesOMejores:giros.filter(k=>k>=enlaces.length).length,rotaciones:n}
}
function estudiar(Od){
  const datos=[]
  for (const [l,W,G] of Od) {
    const proy=(i,len=1)=>0.5+(i+len/2)*W.length/G.length
    const focos=G.flatMap(([a,x,...mas],i)=>{
      let b=G[i+1]||[]
      return a===4&&[430,431,670].includes(x)&&!mas.length&&b.length===2&&b[0]===22&&[380,430].includes(b[1])?
       [{g:i+1,x,y:b[1],c:proy(i,2)}]:[]
    })
    const p=focos.map(f=>f.c)
    const grupos=xs=>G.flatMap((g,j)=>g.some(x=>xs.includes(x))?[proy(j)]:[])
    const hk=Object.fromEntries([1,2,3,4].map(r=>[r,medir(p,W,[H,K,H,K],r)]))
    const luna=medir(p,W,[L],3,true),curva=medir(grupos([40,41]),W,[L],3,true)
    const kiore=Object.fromEntries([430,431,630,631].map(x=>[x,medir(grupos([x]),W,[K],3,true)]))
    datos.push({l,ng:G.length,nw:W.length,focos:focos.map(f=>({...f,c:red(f.c)})),hk,luna,curva,kiore})
  }
  function juntar(filas,metrica) {
    const a=filas.map(metrica)
    const total=k=>a.reduce((s,m)=>s+m[k],0)
    return {n:total('n'),aciertos:total('aciertos'),esperado:red(total('esperado'))}
  }
  const bloques={}
  for (let siglas of ['E','ABC','A','B','C']){
    const f=datos.filter(d=>siglas.includes(d.l[0]))
    bloques[siglas]={hk:Object.fromEntries([1,2,3,4].map(r=>[r,juntar(f,d=>d.hk[r])])),
      luna:juntar(f,d=>d.luna),curva:juntar(f,d=>d.curva),
      kiore:Object.fromEntries([430,431,630,631].map(x=>[x,juntar(f,d=>d.kiore[x])]))}
  }
  const repeticiones=Od.flatMap(([l,W])=>centros(W,[H,K,H,K]).map(c=>({l,inicio:c-1.5})))
  const conVoz=datos.filter(d=>d.hk[3].voz.length)
  const giros=conVoz.reduce((n,d)=>n*d.nw,1)
  const empates=conVoz.every(d=>d.hk[3].voz.length===d.hk[3].aciertos)
    ?conVoz.reduce((n,d)=>n*d.hk[3].igualesOMejores,1):null
  const porCodigo={}
  for(const d of datos) for(const f of d.focos) {
    const t=f.x+'_'+f.y
    const z=porCodigo[t]??={n:0,aciertos:0}
    z.n++
    if(d.hk[3].pares.some(([c])=>c===red(f.c))) z.aciertos++
  }
  return {bloques,repeticiones,giros,empates,porCodigo,datos:datos.filter(d=>d.focos.length||d.curva.n||Object.values(d.kiore).some(m=>m.n)).map(d=>({
    linea:d.l,grupos:d.ng,segmentos:d.nw,focos:d.focos,...(d.focos.length?{hk:d.hk,luna:d.luna}:{}),
    ...(d.curva.n?{curva:d.curva}:{}),kiore:Object.fromEntries(Object.entries(d.kiore).filter(([x,v])=>v.n))
  }))}
}
assert.equal(O[0].length,83)
assert.deepEqual(O[0].map(x=>x.slice(0,2)),O[1].map(x=>x.slice(0,2)))
const resultado={sha256,D1:estudiar(O[0]),D2:estudiar(O[1])}
const serializar=()=>JSON.stringify(resultado,(k,x)=>k==='esperado'?red(x):x,2)
if(process.argv.includes('--verificar')) {
  assert.deepEqual(JSON.parse(serializar()),JSON.parse(fs.readFileSync(path.join(__dirname,'keiti430.json'),'utf8')))
  console.log('R234-R235 OK')
} else process.stdout.write(serializar()+'\n')
