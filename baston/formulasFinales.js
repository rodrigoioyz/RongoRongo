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
const reg=s=>s?.replace(/\d+/g,n=>String(+n))
const literal=Object.entries(I).map(([l,G])=>['I'+l,G.map(reg)]).concat(Object.values(T).flatMap(t=>Object.entries(t).map(([id,s])=>[id,s.replace(/\*$/,'').split('-').map(reg)])))
const numericas=M.map(m=>m.map(([id,G])=>[id,G.map(a=>a.join('.'))]))

const todos=m=>m.flatMap(([id,G])=>G.map((s,i)=>({id,k:i+1,s,iz:G[i-1]??null,de:G[i+1]??null,z:G[i+2]??null})))
const piezas=[literal,...numericas]
const n=x=>+x.match(/^\d+/)[0]
const partes=x=>x.split(/[.:]/)
const situar=r=>r.id+'#'+r.k

const {capa}=require('./notasRecitado.js')
const voces=[43,28,6], graficos=[13,27,110,200,300]
const lado=['A','B','C','E']
const sumar=a=>a.reduce((x,y)=>x+y,0)
const red=x=>+x.toPrecision(7)
function contar(lineas,x,seleccion){
 return lineas.flatMap(({id,g,filas:f})=>{
  const sitios=g.flatMap((a,j)=>{
   if(!a.includes(x)||!seleccion(a,id))return []
   const p=Math.floor((j+.5)*f.length/g.length)
   return [{j:j+1,a,p,w:f[p].W,voz:f[p].voz}]
  })
  return sitios.length?[{id,sitios,f}]:[]
 })
}
function perfil(ls,y,r){
 // Desplazar todo el recitado de cada línea, con una fase por línea.
 // Las ventanas de observación terminan en el margen de la línea.
 let masa=[1],espera=0,real=0
 const desglose=[]
 for(const {id,sitios,f} of ls){
  const n=f.length
  const existe=f.map(t=>+t.voz.includes(y))
  const hits=f.map((_,k)=>sumar(sitios.map(({p})=>{
   for(let j=Math.max(0,p-r);j<=Math.min(n-1,p+r);j++)if(existe[(j+k)%n])return 1
   return 0
  })))
  const media=sumar(hits)/n
  espera+=media
  real+=hits[0]
  const nueva=Array(masa.length+Math.max(...hits)).fill(0)
  for(const t of hits)for(let j=0;j<masa.length;j++)nueva[j+t]+=masa[j]/n
  masa=nueva
  desglose.push([id,sitios.length,hits[0],media])
 }
 assert.ok(Math.abs(sumar(masa)-1)<1e-9)
 const porPieza=lado.map(letra=>{
  const sub=desglose.filter(t=>t[0][0]===letra)
  return [sumar(sub.map(t=>t[1])),sumar(sub.map(t=>t[2])),red(sumar(sub.map(t=>t[3])))]
 })
 return {n:sumar(ls.map(t=>t.sitios.length)),lineas:ls.length,real,espera:red(espera),cola:ls.length?red(sumar(masa.slice(real))):null,porPieza}
}
const calcular=(ls,y)=>[0,1,2].map(r=>perfil(ls,y,r))

// Segmentos completos, sin concatenar palabras entre dos W.
const contiene=(v,y)=>v.includes(y)
function formula(v){
 for(let j=0;j<v.length;j++)if(v[j]===43){
  const c=v[j+1]===13?v[j+2]:v[j+1]
  if([17,226].includes(c))return c
 }
 return 0
}
const grupos={
 tere:v=>formula(v)===17,rave:v=>formula(v)===226,
 dos:v=>!!formula(v),resto:v=>v.includes(43)&&!formula(v),
 sinHaga:v=>!v.includes(43)&&(v.includes(17)||v.includes(226)),
 todo:v=>v.includes(43)
}
const filtros={base:a=>true,libre:a=>a.length===1,unida:a=>a.length!==1}
function prueba(o){
 const l=capa(o)
 const filas=l.flatMap(({id,g,filas:f})=>f.flatMap((t,j)=>{
  const c=Object.keys(grupos).filter(k=>grupos[k](t.voz))
  if(!c.length)return []
  const p=Math.floor((j+.5)*g.length/f.length)
  const z=g.flatMap((a,k)=>a.includes(27)?[k+1]:[])
  return [{id,w:t.W,c,p:p+1,marco:[g[p-1],g[p],g[p+1]],z}]
 }))
 const inversa=Object.keys(grupos).map(k=>{
  const ss=filas.filter(t=>t.c.includes(k))
  const rec=ss=>[ss.length,...[0,1,2].map(r=>ss.filter(t=>t.z.some(z=>Math.abs(z-t.p)<=r)).length)]
  return {k,total:rec(ss),porPieza:lado.map(a=>rec(ss.filter(t=>t.id[0]===a)))}
 })
 // Comprobar individualmente todos los 27 sueltos en el orden del recitado.
 const solos=contar(l,27,filtros.libre).flatMap(({id,sitios,f})=>{
  let gs=literal.find(t=>t[0]===id)[1].slice()
  if(id.startsWith('Ev'))gs.reverse()
  const signos=gs.filter(t=>ok(t)&&nums(t).join('.')==='27')
  assert.equal(sitios.length,signos.length)
  return sitios.map(({j,p,w},k)=>({id,j,w,s:signos[k],cerca:f.filter(t=>Math.abs(t.lectura-1-p)<=1&&t.voz.includes(43)).map(t=>[t.W,t.voz])}))
 })
 const directa=[27,26,142].flatMap(x=>Object.keys(grupos).map(k=>{
  const z=l.map(t=>({...t,filas:t.filas.map(u=>({...u,voz:grupos[k](u.voz)?[1]:[]}))}))
  const ls=contar(z,x,filtros.base)
  return {x,k,radios:[0,1].map(r=>perfil(ls,1,r))}
 }))
 // Controles para la glosa que se podría atribuir erróneamente a 110.
 const condiciones=[
  [10,[2,65,110],false],[10,[2,65,110],true],[10,[],2],[2,[10],false],[65,[10],false],
  [10,[],65],[110,[],false],[200,[22],true]
 ]
 const huki=condiciones.map(([x,sin,modo])=>{
  const ls=contar(l,x,(a,id)=>id!=='Ev6'&&!sin.some(k=>a.includes(k))&&(modo===true?a.length===1:modo===false||a.includes(modo)))
  const vs=(x===200?[28]:[110,176,95]).map(y=>({y,radios:[0,1].map(r=>perfil(ls,y,r))}))
  const ejemplos=ls.flatMap(t=>t.sitios.flatMap(u=>u.voz.includes(110)?[[t.id,u.j,u.a,u.w]]:[]))
  return {x,sin,modo,vs,ejemplos}
 })
 return {inversa,solos,filas:filas.filter(t=>t.c.includes('dos')),directa,huki}
}
const resultados=O.map(prueba)
salida('formulasFinales',{hashM,firmas,lado,resultados})
