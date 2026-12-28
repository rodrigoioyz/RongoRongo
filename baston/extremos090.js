// B279–B283 · node baston/extremos090.js I.csv tablets.json [--verificar]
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


// B279 es exploratorio. Se conocía la coincidencia completa del CSV al programar las exclusiones.
const valido=s=>ok(s)&&!ini(s)
const muestra=iu().filter(({s,i,g})=>ini(s)&&valido(g[i+1])&&valido(g[i+2])).map(({l,k,s,i,g})=>{
 const sig=g[i+3],tipo=barras(l).includes(k+3)?'barra':ini(sig)?'inicio':valido(sig)?'sigue':'duda'
 return {l,k,x:s,y:g[i+1],z:g[i+2],sig:sig??null,tipo}
})
const fuente=muestra.filter(r=>triple(r.x)&&r.y==='087')
assert.equal(fuente.length,3)
const excl=g=>g.y!=='087'&&!nums(g.x).includes(21)
const sin=r=>r.x.split('.').slice(0,-1).join('.')
function contraste(modo){
 const soloFinal=modo==='cierre',soloDos=modo==='sin224'
 const firmas=fuente.filter(t=>!soloDos||t.z!=='224')
 const candidatos=muestra.filter(g=>excl(g)&&(!soloFinal||['inicio','barra'].includes(g.tipo))&&(modo!=='sinLineas'||![4,5,6].includes(g.l)))
 const porFinal=firmas.map(t=>({t,otros:candidatos.filter(r=>r.z===t.z&&r.l!==t.l)}))
 const bases=[...new Set(candidatos.map(sin))].map(x=>{
  const soporte=porFinal.filter(r=>r.otros.some(t=>sin(t)===x)).map(r=>r.t.z)
  return {x,soporte,n:candidatos.filter(t=>sin(t)===x).length}
 })
 const matriz=bases.filter(b=>b.soporte.length)
 const cruces=matriz.filter(b=>b.soporte.length===firmas.length)
 return {modo,total:candidatos.length,distintas:bases.length,porFinal,matriz,cruces}
}
function sensibilidad(e){
 const filas=[]
 for(const l of orden){
  const [id,G]=M[e].find(t=>t[0]===mline(e,l))
  G.forEach((g,j)=>{
   const siguiente=G[j+1],z=G[j+2]
   const marcado=['21,90,76','90,21,76'].includes(g.join())&&siguiente?.join()==='87'
   if(marcado||g.join()==='90,76'&&[224,755,291].includes(z?.[0])||g.join()==='90,76,1'&&siguiente?.join()==='224')
    filas.push({l,id,k:j+1,marcado,grupos:G.slice(j,j+4)})
  })
 }
 return filas
}
// Probabilidad descriptiva de cubrir los finales con X=090 si se permutan las bases de los controles.
// Respeta todos los puestos disponibles para un final y no supone sucesos independientes.
function fondo(f){
 const a=muestra.filter(excl),N=a.length,c=a.filter(t=>sin(t)==='090').length
 const mult=f.map(t=>a.filter(r=>r.z===t.z&&r.l!==t.l).length)
 function ninguno(k){
  let p=1
  for(let j=0;j<k;j++)p*=(N-c-j)/(N-j)
  return p
 }
 let p=0
 for(let i=0;i<2**mult.length;i++){
  const grupo=mult.filter((_,j)=>i&(1<<j))
  p+=(-1)**grupo.length*ninguno(grupo.reduce((s,x)=>s+x,0))
 }
 return {N,c,mult,p}
}
// Permutación exacta independiente dentro de cada línea para la cobertura de este conjunto de finales.
function local(f){
 const a=muestra.filter(excl)
 const filas=orden.map(l=>{
  const q=a.filter(r=>r.l===l)
  return {l,N:q.length,c:q.filter(t=>sin(t)==='090').length,
   porZ:f.map(t=>q.filter(r=>r.z===t.z&&r.l!==t.l).length)}
 }).filter(t=>t.porZ.some(Boolean))
 let p=0
 for(let i=0;i<2**f.length;i++){
  let pr=1
  for(const {N,c,porZ} of filas){
   const n=porZ.reduce((s,z,j)=>s+((i&(1<<j))?z:0),0)
   for(let j=0;j<n;j++)pr*=(N-c-j)/(N-j)
  }
  p+=(-1)**i.toString(2).split('1').slice(1).length*pr
 }
 return {filas,p}
}
const quitar=s=>s.split(/[.:]/).filter(t=>t!=='021').join('.')
function barrido(cierre){
 const r=muestra.filter(t=>!cierre||['inicio','barra'].includes(t.tipo))
 const tabla=new Map()
 for(const t of r){
  const k=t.x+' '+t.y
  if(!tabla.has(k))tabla.set(k,[])
  tabla.get(k).push(t)
 }
 return [...tabla].flatMap(([k,grupo])=>{
  const vals=[...new Set(grupo.map(t=>t.z))]
  if(vals.length<3)return []
  const pares=grupo.map(t=>({l:t.l,k:t.k,z:t.z,hay:r.some(u=>u.l!==t.l&&u.x===quitar(t.x)&&u.y!==t.y&&u.z===t.z)}))
  return [{k,n:grupo.length,distintos:vals.length,pares,cumple:pares.every(t=>t.hay)}]
 })
}
const controles=[local(fuente),local(fuente.filter(t=>t.z!=='224'))]
const barridos=[barrido(false),barrido(true)]
// Rectángulos completos y costes de identificación. Dos filas pueden tener dos padres
// diferentes si no se está expresando una única filiación paterna.
function grafo(pares){
 const costo=i=>{
  const tabla=new Map()
  for(const a of pares){
   if(!tabla.has(a[i]))tabla.set(a[i],new Set())
   tabla.get(a[i]).add(a[1-i])
  }
  return [...tabla.values()].reduce((r,v)=>r+v.size-1,0)
 }
 return {pares,hijoIzquierda:costo(0),hijoDerecha:costo(1)}
}
function duplicar(f){
 const pares=f.flatMap(t=>[[t.x,t.z],['090.076',t.z]])
 return {juntos:grafo(pares.map(([x,z])=>[quitar(x),z])),separados:grafo(pares)}
}
const identidad=[duplicar(fuente),duplicar(fuente.filter(t=>t.z!=='224')),duplicar(fuente.filter(t=>t.z!=='291'))]
function marcos(cierre,normalizar){
 const v=muestra.filter(t=>!cierre||['inicio','barra'].includes(t.tipo))
 const x=t=>normalizar?clean(t.x):t.x
 const z=t=>normalizar?clean(t.z):t.z
 const xs=[...new Set(v.map(x))]
 const porBase=new Map(xs.map(u=>[u,v.filter(t=>x(t)===u)]))
 const rutas=[]
 xs.forEach((a,i)=>{
  for(const b of xs.slice(i+1)){
   const sol=[...new Set(porBase.get(a).filter(t=>porBase.get(b).some(u=>u.l!==t.l&&z(u)===z(t))).map(z))]
   if(sol.length>=2)rutas.push([a,b,sol])
  }
 })
 return {cierre,normalizar,bases:xs.length,rutas}
}
const rectangulos=[false,true].flatMap(c=>[false,true].map(n=>marcos(c,n)))
const cortesCruzados=[false,true].flatMap(omitir224=>[false,true].map(cerrar=>{
 const f=fuente.filter(t=>!omitir224||t.z!=='224')
 const restos=f.filter(t=>muestra.some(q=>q.x==='090.076'&&q.l!==t.l&&q.y!=='087'&&q.z===t.z&&
  (!cerrar||['inicio','barra'].includes(q.tipo))))
 return {omitir224,cerrar,z:restos.map(t=>t.z),modelo:duplicar(restos)}
}))
const rondas=['libre','cierre','sinLineas','sin224'].map(contraste)
const ediciones=[0,1].map(sensibilidad)
const fondos=[fuente,fuente.filter(t=>t.z!=='224')].map(fondo)
const medios=muestra.filter(t=>t.x==='090.076'&&['013','001V'].includes(t.y))
salida('extremos090',{hashM,firmas,fuente,rondas,ediciones,fondos,medios,controles,barridos,identidad,rectangulos,cortesCruzados})
