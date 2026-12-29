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

// B398. Empezar por el final 553. Se trabaja dentro de cada línea.
// Se exige 22 como grupo autónomo. Se retira un solo 15 final, incluso si está unido.
function tramos(m){
 const datos=[]
 for(const [id,g] of m){
  const limites=g.flatMap((s,j)=>s==='22'?[j]:[])
  let lista=[]
  for(let j=1;j<limites.length;j++){
   const a=limites[j-1],b=limites[j],grupos=g.slice(a+1,b)
   const serie=grupos.flatMap(nums),fin15=serie.at(-1)===15
   if(fin15)serie.pop()
   const bien=serie.length>0&&grupos.every(ok)
   const item={l:id+'#'+(a+1)+'-'+(b+1),grupos,fin15,c:serie.join('.')}
   if(bien)lista.push(item)
   if(!bien||j===limites.length-1){if(lista.length)datos.push({id,lista});lista=[]}
  }
 }
 return datos
}
function anclar(m){
 const bloques=tramos(m)
 const con553=bloques.flatMap(({id,lista})=>lista.flatMap((t,i)=>t.c==='553'?[{id,n:i+1,fila:lista.slice(Math.max(0,i-8),i+1)}]:[]))
 const extraer=p=>con553.find(e=>e.id[0]===p&&e.n>=9).fila
 const A=extraer('A'),P=extraer('P')
 const par=A.map((a,j)=>({intervalo:j+1,A:a,P:P[j],numeros:a.c===P[j].c,grupos:a.grupos.join('-')===P[j].grupos.join('-')}))
 const cola=A.slice(-5).map(x=>x.c)
 // Localizar también fragmentos parciales a partir del punto de convergencia.
 const desde451=bloques.flatMap(({id,lista})=>lista.flatMap((t,i)=>{
  if(t.c!==cola[0])return []
  const v=lista.slice(i,i+5),match=v.map((r,k)=>r.c===cola[k])
  return [{id,anterior:lista[i-1]||null,v,match}]
 }))
 const sinSexto=desde451.filter(t=>t.v.length===5&&t.match.every((k,i)=>i===1||k))
 const quintoSexto=bloques.flatMap(({lista})=>lista.filter(x=>['5.8','8.5','5.82','82.5'].includes(x.c)))
 return {con553,par,desde451,sinSexto:sinSexto.map(t=>t.id),quintoSexto}
}
// B399. Conservar separados los dos cambios hipotéticos, posición y agrupación.
// Usar solo las formas inequívocas pertinentes a los nueve intervalos.
// 61/6 se cuentan una vez por número que los lleva. No se infiere el total de manos.
function manos(s){
 return nums(s).flatMap(t=>[61,551,552,301].includes(t)?[61]:[6,386].includes(t)?[6]:[])
}
function analisis(p){
 const gestos=p.map(({intervalo,A,P})=>({intervalo,A:manos(A.c),P:manos(P.c)}))
 const caso=p[3],a=nums(caso.A.c),b=nums(caso.P.c)
 const comparar=[]
 for(const perfil of [false,true])for(const radial of [false,true]){
  const conv=x=>x===300&&perfil?200:x===82&&radial?8:x
  const aa=a.flatMap(x=>x===301?[300,61]:[x]).map(conv),bb=b.map(conv)
  const igual=(u,v)=>u.join('.')===v.join('.')
  comparar.push({perfil,radial,aa,bb,orden:igual(aa,bb),inventario:igual([...aa].sort(),[...bb].sort())})
 }
 return {gestos,comparar}
}
// B400. Sustituir un componente y exigir el resto del grupo más ambos vecinos.
function pares(m,u,v){
 const a=new Map(),b=new Map()
 let nu=0,nv=0
 for(const [id,g] of m)for(let i=0;i<g.length;i++){
  if(![g[i-1],g[i],g[i+1]].every(ok))continue
  const c=nums(g[i])
  for(const [j,x] of c.entries())if(x===u||x===v){
   if(x===u)nu++;else nv++
   const mapa=x===u?a:b
   const t=c.slice();t[j]='*'
   const k=[g[i-1],t.join('.'),g[i+1]].join('-')
   if(!mapa.has(k))mapa.set(k,[])
   mapa.get(k).push(id+'#'+(i+1))
  }
 }
 return {u,v,nu,nv,marcos:Array.from(a).filter(([k])=>b.has(k)).map(([k,p])=>({k,p,q:b.get(k)}))}
}
function composicion(m){
 const ventanas=[]
 for(const [id,g] of m)for(let i=0;i<g.length;i++){
  for(const largo of [1,2]){
   const v=g.slice(i,i+largo)
   if(v.length!==largo||!v.every(ok))continue
   const ar=v.flatMap(nums)
   const tiene=c=>[8,82].some(z=>c.includes(z))&&([201,301].some(z=>c.includes(z))||c.includes(61)&&[200,300].some(z=>c.includes(z)))
   if(!tiene(ar)||largo===2&&v.some(x=>tiene(nums(x))))continue
   const exp=ar.flatMap(x=>x===301?[300,61]:x===201?[200,61]:[x])
   ventanas.push({l:id+'#'+(i+1),v,exp,exacta:exp.length===3})
  }
 }
 const cambios=[[200,301],[200,300],[200,201],[300,301],[201,301],[8,82]].map(([u,v])=>pares(m,u,v))
 const compuestos=todos(m).filter(t=>['8.5','5.8','5.82','82.5'].includes(t.s))
 return {ventanas,cambios,compuestos}
}
const resultados=numericas.map(m=>{
 const sufijo=anclar(m)
 return {sufijo,...analisis(sufijo.par),...composicion(m)}
})
salida('anclaAP',{hashM,firmas,resultados})
