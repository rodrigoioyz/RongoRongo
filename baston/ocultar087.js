// B244–B246 · node baston/ocultar087.js I.csv tablets.json [--verificar]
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

const leg=g=>g?.length&&g.every(x=>x&&x!==999)
const code=g=>g?.join('.')
const campo=g=>leg(g)?code(g):null
const base=(g,n)=>code(g)===String(n)
function calcular(m){
 const sitios=m.flatMap(([id,G])=>G.map((a,i)=>({id,G,i,a,k:i+1})))
 const guardar=({id,G,i,k})=>[id,k,G[i-1]??null,G[i],G[i+1]??null]
 const siguientes=(G,i,j,n)=>G.slice(i+j,i+j+n).map(campo)
 const buscar=(a,j)=>sitios.filter(({G,i})=>a.every((x,k)=>x!==null&&campo(G[i+j+k])===x))
 const control=[]
 for(const z of sitios.filter(({a})=>a.some(v=>v===87||v===88))){
  const {G,i,id,k,a}=z
  const derecha=[]
  for(const n of [2,3,4,5,6,7]){
   const lista=siguientes(G,i,1,n)
   if(lista.length!==n||lista.includes(null))break
   const r=buscar(lista,1).filter(w=>w.id!==id||w.i!==i)
   derecha.push({n,lista,otros:r.map(guardar)})
  }
  control.push({id,k,a,derecha})
 }
 const cola=sitios.filter(({G,i})=>['200.700.61','205.700.61'].includes(code(G[i+1]))&&
    [739,40,140].every((x,j)=>base(G[i+j+2],x))).map(guardar)
 const sin529=sitios.filter(({G,i})=>code(G[i])==='90.76'&&leg(G[i+1])&&leg(G[i+2])&&base(G[i+3],5)&&base(G[i+4],5)).map(guardar)
 const convocados=[]
 for(const z of sitios){
  const {G,i,id,k}=z
  if(code(G[i])!=='90.76'||!leg(G[i+1])||!leg(G[i+2]))continue
  for(let huecos=0;huecos<=1;huecos++){
   if(base(G[i+3+huecos],5)&&base(G[i+4+huecos],5))
    convocados.push({id,k,huecos,serie:G.slice(i,i+6+huecos)})
  }
 }
 const variantes=[]
 for(const d of [0,1,2])for(const rep of [1,2,3]){
  const res=sitios.filter(({G,i})=>code(G[i])==='90.76'&&leg(G[i+1])&&leg(G[i+2])&&
   (d===0||['20.10','10.2'].includes(code(G[i+1])) )&&
   [0,1].some(h=>(h===0||d<2||base(G[i+3],529))&&Array.from({length:rep},(_,j)=>j).every(j=>base(G[i+3+h+j],5))))
  variantes.push({d,rep,coincidencias:res.map(z=>[z.id,z.k,z.G.slice(z.i,z.i+7)])})
 }
 const fuera=[]
 for(const z of sitios.filter(({a})=>['90.21.76','21.90.76'].includes(code(a)))){
  const {G,i,id,k}=z
  if(!base(G[i+1],87))continue
  const pruebas=[]
  for(const n of [1,2,3])for(const grupos of [true,false]){
    const seq=G.slice(i+2,i+2+n)
    if(seq.length<n||!seq.every(leg))continue
    const q=seq.map(x=>grupos?code(x):String(x[0]))
    const r=sitios.filter(w=>w.id!==id&&q.every((v,t)=>{
     const o=w.G[w.i+1+t];return leg(o)&&(grupos?code(o):String(o[0]))===v
    }))
    const L=r.filter(w=>leg(w.a))
    pruebas.push({n,grupos,q,total:r.length,legibles:L.length,igual:L.filter(w=>base(w.a,87)).map(guardar),
      distinto88:L.filter(w=>base(w.a,88)).map(guardar),otraPieza:L.filter(w=>w.id[0]!=='I').length,
      deI:L.filter(w=>w.id[0]==='I').map(guardar)})
  }
  fuera.push({id,k,pruebas})
 }
 return {control,cola,sin529,convocados,variantes,fuera}
}
salida('ocultar087',{hashM,firmas,matrices:M.map(calcular)})