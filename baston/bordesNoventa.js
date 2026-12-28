// B165. node baston/bordesNoventa.js I.csv [--verificar]
'use strict'
const assert=require('node:assert/strict')
const base=require('./fronteras513.js').calcular()
assert.deepEqual(base,require('./fronteras513.json'))
const num=s=>s.match(/\d{3}/g)??[]
const cierto=s=>!/[?!()]/.test(s)&&!num(s).includes('000')
const ini=s=>cierto(s)&&num(s).length>1&&num(s).at(-1)==='076'
const estricta=t=>ini(t.s[0])&&ini(t.x)&&!t.otras.length&&t.s.slice(1).every(s=>cierto(s)&&!num(s).includes('076'))
const clave=t=>t.id+'#'+t.k
const limpias=base.limites.filter(estricta)
const trios=limpias.filter(t=>t.n===3)
const pares=limpias.filter(t=>t.n===4&&t.s[1]!==t.s[2]&&t.s[2]===t.s[3])
assert.equal(pares.length,6)
const censo=ns=>{const c={};for(const n of ns)c[n]=(c[n]||0)+1;return Object.fromEntries(Object.entries(c).sort(([a,x],[b,y])=>y-x||a.localeCompare(b)))}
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

const {pares:bloques,resumen}=require('./barras076.json')
const filas=Object.entries(bloques).flatMap(([id,c])=>c?c.split(' ').map((v,j)=>({id,ref:id+'#'+(j+1),ab:v.split('/'),valida:!resumen.descartadas.includes(id+'#'+(j+1))})):[])
const con90=filas.filter(t=>t.ab.some(q=>/^90(f|\.76)?$/.test(q)))
function barras(t){
 return {n:t.length,cruces:Object.fromEntries(['90','90f','90.76'].map(s=>[s,[0,1].map(i=>t.filter(k=>k.ab[i]===s).map(k=>k.ref))]))}
}
const mapa=[...base.limites,...base.finales]
const tras=mapa.filter(t=>t.x&&t.s.at(-1)==='090').map(t=>({ref:clave(t),s:t.s,m:t.m,bar:t.impreso,x:t.x,estricta:trios.includes(t)}))
const antes=base.limites.filter(t=>t.x==='090.076').map(t=>({ref:clave(t),izq:t.s.at(-1),m:t.m,barra:t.impreso}))
const siguientes=censo(tras.map(t=>t.x))
function explorar(ed){
 const c=[]
 for(const [id,f] of ed)for(let j=0;j<f.length;j++){
  const g=f[j],iz=f[j-1],de=f[j+1],v=h=>h?.join('.')||''
  if(!g.includes(90))continue
  const parte=id.startsWith('I')?'I':id.startsWith('T')?'T':'otras'
  const inicio=h=>h?.length>1&&h.at(-1)===76&&h.every(n=>n>0)
  const sitio=v(g)==='90'?'simple':v(g)==='90.76'?'con076':'otro'
  c.push({id,k:j+1,parte,sitio,iz:v(iz),g:v(g),de:v(de),nexo:[iz,g,de].some(x=>x?.includes(76)),
   trasInicio:!!inicio(iz),anteInicio:!!inicio(de),antes:f.slice(Math.max(0,j-4),j).map(v),despues:f.slice(j+1,j+5).map(v)})
 }
 const recuento={}
 for(const p of ['I','T','otras']){
  const v=c.filter(t=>t.parte===p),b=v.filter(t=>t.sitio==='simple')
  recuento[p]={n:v.length,tipos:censo(v.map(t=>t.sitio)),nexos:v.filter(t=>t.nexo).length,antes:b.filter(t=>t.anteInicio).length,despues:b.filter(t=>t.trasInicio).length}
 }
 const relaciones=c.filter(t=>t.parte!=='I'&&t.nexo)
 const objetivos=relaciones.filter(t=>t.sitio==='simple'&&t.anteInicio).map(t=>({
  ref:[t.id,t.k],inicio:t.de,analogos:c.filter(r=>r.parte==='I'&&r.sitio==='simple'&&r.de===t.de).map(r=>[r.id,r.k,r.iz,r.despues.slice(0,2)]),
  triples:c.filter(r=>r.parte==='I'&&r.sitio==='simple'&&r.de===t.de&&r.iz==='90').map(r=>[r.id,r.k])
 }))
 return {recuento,objetivos,c}
}
const ediciones=M.map(explorar)
salida('bordesNoventa',{sha256:base.sha256,hashM,barras:{todas:barras(filas),legibles:barras(filas.filter(t=>t.valida)),con90},tras,siguientes,antes,ediciones})