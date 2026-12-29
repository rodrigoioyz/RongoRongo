// B262–B263 · node baston/segundaMencion.js I.csv tablets.json [--verificar]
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


function prueba(amplio,modo){
 const r=[],objetivos=[],marcados=[]
 const inicio=s=>amplio?ok(s)&&nums(s).slice(1).includes(76):ini(s)
 for(let l=1;l<=14;l++){
  let anteriores=[],origen=null
  const G=tok(l,modo)
  for(const [i,{s,k}] of G.entries()){
   if(!ok(s)){anteriores=[];origen=s==='/'?'barra':'duda';continue}
   if(!inicio(s))continue
   const n=nums(s)
   const marca=n.includes(21)&&n.length>2
   const base=n.filter(x=>x!==21).join('.')
   const t={l,k,s,base,marca,origen,y:G[i+1]?.s??null,z:G[i+2]?.s??null}
   const antes=anteriores.at(-1)
   if(antes){
    const cod=q=>q.marca?'M':'S'
    r.push({a:antes,b:t,igual:antes.base===base,clase:cod(antes)+cod(t)})
   }
   if(marca){
    const campo={...t,previa:antes??null,
     cercanas:anteriores.filter(u=>u.base===base).map(u=>u.k),
     anteriores:anteriores.map(u=>u.s)}
    marcados.push(campo)
    if(triple(s))objetivos.push(campo)
   }
   anteriores.push(t)
  }
 }
 for(const x of objetivos){
  const p=r.find(t=>t.a.l===x.l&&t.a.k===x.k)
  x.sigue=p?.b??null
 }
 const contar=v=>Object.fromEntries(['SS','SM','MS','MM'].map(clase=>[clase,v.filter(x=>x.clase===clase).length]))
 const mismas=r.filter(t=>t.igual)
 return {amplio,modo,n:r.length,pares:contar(mismas),noventa:contar(mismas.filter(t=>t.a.base==='90.76')),
  otras:contar(mismas.filter(t=>t.a.base!=='90.76')),mismas,objetivos,marcados}
}
function centros(z){
 const mitad=z.mismas.filter(u=>u.a.base==='90.76'&&!u.a.marca)
 return mitad.map(u=>{
  const {l,k,y,z:fin}=u.a
  const directa=u.b.k===k+3&&[y,fin].every(s=>ok(s)&&!ini(s))
  return {l,k,fin,y,siguiente:u.b.k,clase:u.clase,directa,otroY:u.b.y,otroZ:u.b.z}
 })
}
const salidas=['comun','impreso','csv'].flatMap(m=>[false,true].map(a=>prueba(a,m)))
for(let r of salidas)r.lista=centros(r)
salida('segundaMencion',{hashM,firmas,salidas})