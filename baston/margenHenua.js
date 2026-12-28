// B303–B306 · node baston/margenHenua.js I.csv tablets.json [--verificar]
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

// O ya ordena la cara Ev según la recitación. Primero buscar las dos repeticiones omitiendo el grupo central.
const eq=(a,b)=>a.join('.')===b?.join('.')
const lista=O.map(o=>{
 const ecoG=[],ecoW=[],borde=[],compuestos=[]
 for(const [id,w,g] of o){
  for(let i=0;i<g.length-2;i++)if(eq(g[i],g[i+2])&&g[i].every(x=>x>0)){
   ecoG.push({id,centro:i+2,extremo:g[i]})
  }
  for(let i=0;i<w.length-4;i++)if(eq(w[i],w[i+3])&&eq(w[i+1],w[i+4])){
   ecoW.push({id,centro:i+3,extremo:w.slice(i,i+2)})
  }
  // Control terminal. Quitar solo la preposición inicial ki, nunca el resto.
  const [a,b,c,d]=w.slice(-4)
  if(w.length>=4&&eq(a,c)&&(eq(b,d)||(d[0]===5&&eq(b,d.slice(1)))))borde.push({id,ultimos:w.slice(-4),grupos:g.slice(-2)})
  g.forEach((u,i)=>{
   if(u.length===2&&u.includes(13))compuestos.push({id,k:i+1,u,hastaElFin:g.length-i-1,ultimos:w.slice(-5)})
  })
 }
 const pares=ecoG.flatMap(t=>ecoW.filter(u=>t.id===u.id).map(u=>[t,u]))
 const compatibles=pares.filter(([g])=>g.extremo.length===2)
 const abrir=compatibles.map(([g,w])=>{
  const [,voz,gl]=o.find(t=>t[0]===g.id)
  return {id:g.id,signo:gl[g.centro-1],voz:voz[w.centro-1],anterior:[gl[g.centro-3],voz[w.centro-4]]}
 })
 const detalle=[]
 for(const [id,sg,sw] of [
  ['Aa2',[280,1,160],[68,69,70]],['Br10',[8,739,1,101],[1,2,3,4]],
  ['Bv6',[1,1,'42/65',2],[1,2,3,4]],['Ev4',['380.1',1,1,376,'380.1'],[14,15,16,17,18]],
  ['Br5',[303,13,303],[3,4,5]],['Er4',[13,8,405,670,'53.9'],[13,14,15,16,17]],
  ['Ev6',[53,'400.65',13,'400.65'],[5,6,7,8,9,10]]
 ]){
  const [,w,g]=o.find(t=>t[0]===id)
  const candidatos=g.flatMap((_,i)=>sg.every((u,j)=>u==='42/65'?['65.42','42.65'].includes(g[i+j]?.join('.')):String(u)===g[i+j]?.join('.'))?[i+1]:[])
  assert.equal(candidatos.length,1)
  detalle.push({id,primero:candidatos[0],sg,sw,palabras:sw.map(k=>w[k-1])})
 }
 return {ecoG,ecoW,pares,compatibles,abrir,borde,compuestos,detalle}
})
salida('margenHenua',{hashM,firmas,lista})
