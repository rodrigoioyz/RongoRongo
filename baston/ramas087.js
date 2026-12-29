// B264–B266 · node baston/ramas087.js I.csv tablets.json [--verificar]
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


/* Se codifica cada nombre por su número de entrada en la misma serie.
   Un número anterior a la primera designa al padre nombrado fuera del extracto.
   En E la primera entrada es solo antecedente. Fuentes y normalización en ramas087.md. */
const listas={
 E:[2,[1,2,3,3,5,6,7,8,9]],
 H:[20,[19,20,20,22,23,24,25,26,27,27,28]],
 Hereveri:[1,[0,1,2,3,4]],Atan:[1,[0,1,2,3,4]]
}
function grafo(pares){
 const a=new Map(),b=new Map()
 function add(m,k,x){if(!m.has(k))m.set(k,new Set());m.get(k).add(x)}
 for(const [x,y] of pares){add(a,x,y);add(b,y,x)}
 function estado(m){
  const ramas=Object.fromEntries([...m].filter(([k,s])=>s.size>1).map(([k,s])=>[k,[...s]]))
  return {etiquetas:m.size,ramas,exceso:Object.values(ramas).reduce((a,r)=>a+r.length-1,0)}
 }
 return {pares,izquierda:estado(a),derecha:estado(b),enAmbos:[...a.keys()].filter(k=>b.has(k))}
}
const historias=Object.fromEntries(Object.entries(listas).map(([k,[n,p]])=>[k,grafo(p.map((v,i)=>[i+n,v]))]))
const valida=s=>ok(s)&&!ini(s)
const centros=iu().filter(({s,g,i})=>s==='087'&&ini(g[i-1])&&valida(g[i+1])).map(({l,k,g,i})=>{
 const ed=M.map((m,e)=>{
  const id=mline(e,l),G=m.find(t=>t[0]===id)[1]
  return G.flatMap((x,j)=>x.join()==='87'&&G[j-1]?.at(-1)===76?
   [{id,pos:j+1,a:G[j-1],z:G[j+1]}]:[])
 })
 const a=nums(g[i-1]).slice(0,-1),z=nums(g[i+1])
 const sig=v=>v.slice().sort((x,y)=>x-y).join('.')
 const estable=ed.every(v=>v.length===1&&sig(v[0].a.slice(0,-1))===sig(a)&&v[0].z.join('.')===z.join('.'))
 return {l,k,a,z,ed,estable}
})
function modelos(t){
 const fija=(v,m)=>v.map(r=>[r.a.filter(x=>m||x!==21).join('.'),r.z.join('.')])
 const resp={}
 for(const [k,v] of Object.entries({todos:t,solo090:t.filter(r=>r.a.includes(90)),sinI5:t.filter(r=>r.estable)})){
  resp[k]={fusion:grafo(fija(v,false)),separacion:grafo(fija(v,true)),
   porLinea:grafo(fija(v,true).map(([x,y],i)=>[v[i].l+'#'+x,v[i].l+'#'+y]))}
 }
 return resp
}
const modelosI=modelos(centros)
const continuaciones=centros.map(({l,k})=>{
 const g=I[l],i=k-1
 let lo=i-2,hi=i+2
 while(lo>=0&&valida(g[lo]))lo--
 while(hi<g.length&&valida(g[hi]))hi++
 const antes=ini(g[lo])?g.slice(lo,i-1):null
 const despues=ini(g[hi])?g[hi]:null
 return {l,k,antes,despues,anteriorZ:antes?.length===3?antes[2]:null,
  retorno:!!despues&&clean(despues)===clean(g[i+1])+'.76',
  previo:antes?.length===3&&clean(antes[2])+'.76'===clean(g[i-1])}
})
salida('ramas087',{hashM,firmas,historias,centros,modelosI,continuaciones})
