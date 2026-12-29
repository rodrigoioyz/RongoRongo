// B46. node baston/vozLunas.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const txt=g=>g?.map(x=>String(x).padStart(3,'0')).join('.')||'_'
function emitir(file,data){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(data)),JSON.parse(fs.readFileSync(path.join(__dirname,file),'utf8')))
  console.log('OK',file)
 } else console.log(JSON.stringify(data,null,2))
}

// La ubicación de la voz solo emplea 040/041 y el código oral 77.
// No se inspecciona el contenido del segmento de destino al elegir el ancla.
const luna=a=>['040','041'].includes(txt(a))
const comun=list=>[...new Set(list[0]||[])].filter(t=>list.every(a=>a.includes(t)))
const set=a=>[...new Set(a)]
function buscar(ed,amplio){
 const filas=[],indecisas=[]
 for(const [l,w,g] of ed){
  const marcas=w.flatMap((v,i)=>v.includes(77)?[i]:[])
  for(const [j,m] of g.entries())if(luna(m))for(const d of [-2,2]){
   const i=j+d,centro=g[i]
   if(!leg(g[j+d/2])||!(leg(centro)||(amplio&&l==='Cb6'&&i===6&&txt(centro)==='017.000')))continue
   const codigo=txt(centro)==='017.000'?'017':txt(centro)
   const posibles=marcas.filter(b=>w[b+d])
   const delta=b=>Math.abs((2*j+1)*w.length-(2*b+1)*g.length)
   const mejor=Math.min(...posibles.map(delta))
   const anclas=posibles.filter(b=>delta(b)===mejor)
   const item={l,i:i+1,codigo,observado:txt(centro),luna:j+1,d,anclas:anclas.map(b=>b+1)}
   if(!anclas.length){indecisas.push(item);continue}
   filas.push({...item,p:anclas.map(b=>b+1+d),tokens:comun(anclas.map(b=>w[b+d]))})
  }
 }
 const general=set(filas.map(t=>t.codigo)).map(codigo=>{
  const r=filas.filter(t=>t.codigo===codigo)
  const lineas=set(r.map(t=>t.l))
  return {codigo,n:r.length,lineas,comunes:comun(r.map(t=>t.tokens))}
 }).filter(t=>t.lineas.length>=3)
 const objetivo=filas.filter(t=>t.codigo==='017')
 const porLinea=set(objetivo.map(t=>t.l)).map(l=>{
  const [,w]=ed.find(t=>t[0]===l)
  const posiciones=set(objetivo.filter(t=>t.l===l).flatMap(t=>t.p))
  const giros=w.map((_,k)=>posiciones.every(p=>w[(p-1+k)%w.length].includes(86)))
  return {l,posiciones,girosConTodos:giros.filter(Boolean).length,total:giros.length}
 })
 // Comparación exploratoria con las voces compartidas por todos los lugares
 // una vez fijado el destino. Cada línea rota como bloque.
 function coincidenciaLibre(arr){
  assert(arr.every(x=>x.posiciones.length===1))
  function rec(n,comunes){
   if(n===arr.length)return comunes.length?1:0
   const [,w]=ed.find(t=>t[0]===arr[n].l)
   let s=0
   for(const a of w){
    const h=comunes===null?set(a):comunes.filter(t=>a.includes(t))
    if(h.length)s+=rec(n+1,h)
   }
   return s
  }
  return rec(0,null)
 }
 return {ejemplos:filas.filter(t=>['430','048','070'].includes(t.codigo)),sinVoz:indecisas,n:filas.length,sinAncla:indecisas.length,sinAncla017:indecisas.filter(t=>t.codigo==='017'),
  empates:filas.filter(r=>r.p.length>1),nTipos:set(filas.map(r=>r.codigo)).length,general,objetivo,
  comunes:comun(objetivo.map(t=>t.tokens)),porLinea,
  giros86:porLinea.reduce((s,r)=>s*r.girosConTodos,1),girosCualquiera:coincidenciaLibre(porLinea),
  totalGiros:porLinea.reduce((s,r)=>s*r.total,1)}
}
const resultados=O.map(ed=>({estricto:buscar(ed,false),conDuda:buscar(ed,true)}))
emitir('vozLunas.json',{sha256,resultados})
