// B273–B275 · node baston/vozRelaciones.js I.csv tablets.json [--verificar]
'use strict'
const assert=require('node:assert/strict')
function salida(nombre,datos){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(datos)),require('./'+nombre+'.json'))
  console.log('OK',nombre)
 }else console.log(JSON.stringify(datos))
}

const fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))

const hash=s=>require('node:crypto').createHash('sha256').update(s).digest('hex')
function read(path){return fs.readFileSync(path,'utf8').replace(/\r\n/g,'\n').trimEnd()}
const csv=read(process.argv[2]),raw=read(process.argv[3])
const firmas=[hash(csv),hash(raw)]
assert.deepEqual(firmas,['b8d0db836598ac6709f2c39ce4e5a7c59ad5f4da12ee099c5b6507b4b6550e0d','92d1a2946e7325ad61345dc49706e74a0181dac6991b4c2a62e878c6f2cd098c'])

const I=Object.fromEntries(csv.split('\n').map(l=>{let [k,s]=l.split(',');return [+k.slice(2),s.split('-')]}))
const T=JSON.parse(raw)
const nums=s=>(s?.match(/\d+/g)||[]).map(Number)
const ok=s=>!!s&&/^\d+[A-Za-z]*(?:[.:]\d+[A-Za-z]*)*$/.test(s)&&nums(s).every(n=>n&&n!==999)
const bar=s=>/^999[ht]?$/.test(s)
const ini=s=>ok(s)&&nums(s).length>=2&&nums(s).at(-1)===76
const possible=s=>/\d{3}.*076/.test(s)
const clean=s=>nums(s).join('.')
const iu=()=>Object.entries(I).flatMap(([k,g])=>g.map((s,i)=>({l:+k,k:i+1,s,g,i})))

const B=require('./conciliarBarras.json')
const orden=[11,10,9,8,7,6,5,4,3,2,1,14,13,12]
const mline=(e,l)=>'Ia'+(e?String(orden.indexOf(+l)+1):String(l).padStart(2,'0'))
const triple=s=>clean(s)==='21.90.76'&&ok(s)
const barras=(l,modo='comun')=>{
 const f=B.coincidencias.filter(r=>r.id==='I'+l).map(r=>r.pos)
 const extra=modo==='csv'&&l===10?[114]:modo==='impreso'&&l===7?[112]:modo==='impreso'&&l===8?[80]:[]
 return [...f,...extra].sort((a,b)=>a-b)
}
const tok=(l,modo='comun')=>{
 const b=barras(l,modo)
 return I[l].flatMap((s,j)=>{
  const k=j+1
  if(!b.includes(k))return [{s:bar(s)?'000!':s,k}]
  const a=[{s:'/',k}]
  if(s.startsWith('999.'))a.push({s:s.slice(4),k})
  return a
 })
}


assert.deepEqual(O[0].map(t=>t.slice(0,2)),O[1].map(t=>t.slice(0,2)))
const vocabulario={vero:[46],a:[98],o:[13],o_te:[13,3],a_te:[98,3],to:[36],tona:[15],ao:[632],no:[9],no_te:[9,3]}
function tiene(w,b){return w.some((x,i)=>b.every((y,j)=>w[i+j]===y))}
function elegir(fila,signo,voz){
 const [id,W,G]=fila,n=W.length,m=G.length
 // Una sola posición proporcional. En empate se redondea hacia adelante.
 const marcas=G.flatMap((g,i)=>(Array.isArray(signo)?signo.some(n=>g.includes(n)):g.includes(signo))?[{k:i+1,g,centro:Math.floor((2*i+1)*n/(2*m))+1}]:[])
 if(!marcas.length)return []
 const oral=W.flatMap((w,i)=>tiene(w,vocabulario[voz])?[i+1]:[])
 function emparejar(d){
  const a=oral.map(j=>(j-1+d)%n+1).sort((x,y)=>x-y)
  const hits=[]
  for(const {k,centro} of marcas){
   const t=a.findIndex(j=>Math.abs(centro-j)<=1)
   if(t>=0)hits.push([k,a.splice(t,1)[0]])
  }
  return hits
 }
 const hist=Array(marcas.length+1).fill(0)
 for(let i=0;i<n;i++)hist[emparejar(i).length]++
 return [{id,n,m,marcas,oral,pares:emparejar(0),hist}]
}
function resumen(filas){
 let dist=[1]
 for(const {hist,n} of filas){
  const d=Array(dist.length+hist.length-1).fill(0)
  hist.forEach((z,j)=>dist.forEach((y,k)=>d[j+k]+=y*z/n))
  dist=d
 }
 const n=filas.reduce((a,t)=>a+t.marcas.length,0),k=filas.reduce((a,t)=>a+t.pares.length,0)
 const prom=dist.reduce((a,p,k)=>a+p*k,0)
 return {n,k,prom,cola:dist.slice(k).reduce((a,p)=>a+p,0)}
}
function serie(o){
 const r={}
 for(const signo of [86,87,88,78]){
  r[signo]={}
  for(const voz of Object.keys(vocabulario)){
   const filas=o.flatMap(t=>elegir(t,signo,voz))
   r[signo][voz]={total:resumen(filas),sinC:resumen(filas.filter(t=>!t.id.startsWith('C'))),
    sinDos:resumen(filas.filter(t=>!['Cb13','Ca14'].includes(t.id))),sinA:resumen(filas.filter(t=>!t.id.startsWith('A'))),filas}
  }
 }
 return r
}
// Verificación de índices con pasajes impresos, véanse líneas citadas en el informe.
const palabra=(id,i)=>O[0].find(t=>t[0]===id)[1][i-1]
assert.deepEqual(palabra('Aa2',4),[9,3,28])
assert.deepEqual(palabra('Aa2',5),[46,150])
assert.deepEqual(palabra('Aa8',34),[2,36,46,72])
assert.deepEqual(palabra('Ev2',30),[33,712,98,43])
assert.deepEqual(palabra('Ev5',31),[16,53,3,632])
const frecuencias=Object.fromEntries(Object.entries(vocabulario).map(([x,b])=>[x,O[0].reduce((t,[id,W])=>t+W.filter(w=>tiene(w,b)).length,0)]))
const resultados=O.map(serie)
const seleccion=O.map(o=>{
 const comparacion={}
 for(const signos of [[87,88],[86,87,88]]){
  const q=o.flatMap(t=>elegir(t,signos,'vero'))
  comparacion[signos.join('+')]={total:resumen(q),sinC:resumen(q.filter(t=>!t.id.startsWith('C'))),
   sinEv4Ca13:resumen(q.filter(t=>!['Ev4','Ca13'].includes(t.id)))}
 }
 return comparacion
})
salida('vozRelaciones',{hashM,firmas,vocabulario,frecuencias,resultados,seleccion})
