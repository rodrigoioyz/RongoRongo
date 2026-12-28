// B310–B312 · node baston/otrosMarcos.js I.csv tablets.json [--verificar]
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

// Orden de catálogo para los marcos alrededor de 280. Comparar también con el orden oral.
const comparacion=M.map((m,e)=>{
 const cerca=[],voz=[],flancos=[],tramos=[]
 for(const [id,g] of m)g.forEach((u,i)=>{
  if(u.join()==='280')for(const s of [-1,1])if(g[i+s]?.includes(306))cerca.push({id,k:i+1,lado306:s,vecino:g[i+s],oculto:g[i-s]})
 })
 for(const [id,w,g] of O[e]){
  g.forEach((u,i)=>{
   if(u.join()!=='280')return
   for(const s of [-1,1]){
    if(g[i+s]?.join()!=='1')continue
    const p=1+Math.floor((i+.5)*w.length/g.length)
    const posibles=w.flatMap((r,j)=>r.includes(200)&&w[j+s]?.includes(6)?[j+1]:[])
    const coincide=posibles.filter(b=>Math.abs(b-p)<=2)
    voz.push({id,k:i+1,lado1:s,p,posibles,coincide})
   }
  })
 }
 // Flancos completos con un solo grupo retirado. No cruzar de línea en esta búsqueda.
 for(const [id,g] of m)g.forEach((u,i)=>{
  if(i<3||i+3>=g.length)return
  if([i-3,i+1].every(j=>g[j].join()==='15'&&g[j+1].join()==='22'&&g[j+2].every(x=>x>0))){
   flancos.push({id,k:i+1,antes:g[i-1],despues:g[i+3],oculto:u,mismo:g[i-1].join()===g[i+3].join()})
  }
 })
 // En cambio, para seguir el estribillo que atraviesa H5/H6 se concatenan las dos líneas.
 for(const a of 'HPQ'){
  const l=a+(e?'a':'r')
  const g=[5,6].flatMap(i=>m.find(t=>t[0]===l+i)[1])
  const inicios=g.flatMap((u,i)=>u.join()==='554'&&g[i+1]?.join()==='15'&&g[i+2]?.join()==='22'?[i]:[])
  assert.equal(inicios.length,1)
  const k=inicios[0],lista=[]
  for(let i=k+1;g[i]?.join()==='15'&&g[i+1]?.join()==='22';i+=4){
   lista.push({tercero:g[i+2],cuarto:g[i+3]})
   if(g[i+3].join()==='200')break
  }
  assert.equal(lista.at(-1).cuarto.join(),'200')
  tramos.push({l,k:k+1,lista})
 }
 return {cerca,voz,flancos,tramos}
})
const conLetras=Object.entries(T).flatMap(([a,t])=>Object.entries(t).flatMap(([id,r])=>{
 const g=r.replace(/\*$/,'').split('-')
 return g.flatMap((u,i)=>clean(u)==='280'?[-1,1].flatMap(s=>nums(g[i+s]).includes(306)?[{id,k:i+1,contexto:g.slice(i-1,i+2)}]:[]):[])
}))
salida('otrosMarcos',{hashM,firmas,comparacion,conLetras})
