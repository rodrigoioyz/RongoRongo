// B57. node baston/familiasExternas.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const txt=g=>g?.map(x=>String(x).padStart(3,'0')).join('.')||'_'
function emitir(file,data){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(data)),JSON.parse(fs.readFileSync(path.join(__dirname,file),'utf8')))
  console.log('OK',file)
 } else console.log(JSON.stringify(data))
}


// M contiene las dos ediciones. No se consulta la matriz oral.
const familia=l=>'HPQ'.includes(l[0])?'HPQ':'GK'.includes(l[0])?'GK':l[0]
const media=a=>a.reduce((s,v)=>s+v,0)/a.length
const red=x=>x==null?null:+x.toFixed(8)
function prueba(ed,aprende,prueba){
 const signos=[...new Set([...aprende,...prueba])]
 const excluidos=[], datos=[]
 for(const [l,G] of ed){
  if('ABCE'.includes(l[0]))continue
  G.forEach((g,i)=>{
   if(g.length!==1||!signos.includes(g[0]))return
   const id=l+'g'+(i+1), f=familia(l), x=g[0], lados=[G[i-1],G[i+1]]
   const razon=!lados.every(leg)?'borde o duda':lados.flat().some(k=>signos.includes(k))?'repetición o rival':null
   if(razon)excluidos.push([id,x,razon])
   else datos.push({id,f,x,l:lados.map(txt)})
  })
 }
 const familias=[...new Set(datos.map(d=>d.f))].sort()
 const partes=[]
 for(const f of familias)for(const x of aprende){
  const a=datos.filter(d=>d.f===f&&d.x===x)
  if(a.length)partes.push({f,c:aprende.indexOf(x),a})
 }
 const casos=datos.filter(d=>prueba.includes(d.x)).map(d=>({
  ...d,c:prueba.indexOf(d.x),
  votos:partes.map(p=>p.f===d.f?null:media(p.a.map(e=>Number(e.l[0]===d.l[0])+Number(e.l[1]===d.l[1]))))
 }))
 function evaluar(mascara,guardar=false){
  const cambio=Object.fromEntries(familias.map((f,i)=>[f,(mascara>>>i)&1]))
  const porClase=[{},{}], detalle=[]
  for(const d of casos){
   const c=d.c^cambio[d.f], suma=[0,0], n=[0,0]
   d.votos.forEach((v,i)=>{
    if(v==null)return
    const p=partes[i], z=p.c^cambio[p.f]
    suma[z]+=v
    n[z]++
   })
   let valor=null, puntos=null
   if(n[0]&&n[1]){
    puntos=suma.map((s,i)=>s/n[i])
    const dif=puntos[c]-puntos[1-c]
    valor=Math.abs(dif)<1e-12?0.5:Number(dif>0)
    ;(porClase[c][d.f]??=[]).push(valor)
   }
   if(guardar)detalle.push([d.id,d.f,d.x,...d.l,n,puntos?.map(red)??null,valor])
  }
  const clases=porClase.map(o=>Object.keys(o).length?media(Object.values(o).map(media)):null)
  const equilibrio=clases.includes(null)?null:media(clases)
  return {equilibrio,clases,detalle}
 }
 const real=evaluar(0,true)
 const cuenta=v=>real.detalle.filter(d=>d[7]===v).length
 const resumen={aciertos:cuenta(1),errores:cuenta(0),empates:cuenta(.5),sinVecinoConocido:real.detalle.filter(d=>d[6]?.every(x=>x===0)).length,sinPrueba:cuenta(null),clases:real.clases.map(red),equilibrio:red(real.equilibrio)}
 const exhaustivo=familias.length<=16, N=exhaustivo?2**familias.length:10000
 let semilla=278351,validas=0,igualesOMayores=0
 assert(familias.length<31)
 if(real.equilibrio!=null)for(let i=0;i<N;i++){
  semilla=(Math.imul(1664525,semilla)+1013904223)>>>0
  const v=evaluar(exhaustivo?i:semilla>>>(32-familias.length)).equilibrio
  if(v!=null){
   validas++
   if(v>=real.equilibrio-1e-12)igualesOMayores++
  }
 }
 const referencia={exhaustivo,total:real.equilibrio==null?0:N,validas,igualesOMayores,fraccion:validas?red(igualesOMayores/validas):null}
 assert.equal(resumen.aciertos+resumen.errores+resumen.empates+resumen.sinPrueba,casos.length)
 return {aprende,prueba,familias,resumen,referencia,excluidos,detalle:real.detalle}
}
const pares=[[[400,430],[600,630]],[[600,630],[400,430]],[[70,280],[70,280]],[[48,47],[48,47]]]
const [D1,D2]=M.map(ed=>pares.map(([a,b])=>prueba(ed,a,b)))
emitir('familiasExternas.json',{sha256,columnas:['posición','familia','centro','izquierda','derecha','familias de entrenamiento por clase','puntos por clase','acierto'],D1,D2})
