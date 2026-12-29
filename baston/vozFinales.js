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
function prueba(o){
 const l=capa(o)
 const comunes=l.filter(t=>[13,27,110,200].every(x=>t.g.flat().includes(x))).map(t=>t.id)
 const contrastes=graficos.flatMap(x=>[true,false].map(solo=>{
  const ls=contar(l,x,a=>(a.length===1)===solo)
  const sitios=ls.flatMap(({id,sitios})=>sitios.map(({j,a,w,voz})=>[id,j,a,w,voz]))
  return {x,solo,sitios,cruce:voces.map(y=>calcular(ls,y))}
 }))
 const auxiliares=[[10,110,95],[10,110,110],[10,110,176],[200,22,28],[22,200,28]].map(([x,sin,y])=>{
  const ls=contar(l,x,(a,id)=>id!=='Ev6'&&!a.includes(sin))
  return {x,sin,y,medidas:calcular(ls,y)}
 })
 const e=l.find(t=>t.id==='Ev6')
 const sitios=e.g.flatMap((a,j)=>a.some(x=>[13,27,110,200].includes(x))?[{a,g:j+1,w:e.filas[Math.floor((j+.5)*e.filas.length/e.g.length)].W}]:[])
 return {comunes,contrastes,auxiliares,ev6:{sitios,voces:e.filas.filter(t=>t.W<=16||t.W>=32).map(t=>[t.W,t.voz])}}
}
const resultados=O.map(prueba)
salida('vozFinales',{hashM,firmas,voces,graficos,lado,resultados})
