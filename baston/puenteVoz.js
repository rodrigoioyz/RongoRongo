// B127. node baston/puenteVoz.js I.csv [--verificar]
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
const dic=JSON.parse(fs.readFileSync(__dirname+'/../experimentos/Diccionario_HPQ.js','utf8').match(/const dic=(\{[^\n]+\})/)[1])

const voz=require('./marcosVoz.js'),prev=voz.preparar()
assert.deepEqual(prev,require('./marcosVoz.json'))
const clases={X:[0,1],XY:[0,2],YZ:[1,3],XYZ:[0,3]}
function medir(ed,key,plano){
 const conv=s=>plano?s.flatMap(num):s.map(x=>num(x).join('.'))
 const requeridos={}
 for(const [nombre,[p,q]] of Object.entries(clases)){
  const ind=new Map()
  for(const t of trios){
   const z=conv(t.s.slice(p,q)).join(' ')
   if(!ind.has(z))ind.set(z,[])
   ind.get(z).push(clave(t))
  }
  const largos=[...new Set([...ind.keys()].map(x=>x.split(' ').length))]
  const casos=[]
  for(const [ii,[id,w,g]] of ed.entries()){
   const proy=prev[key].listado[ii]
   assert.equal(proy.id,id)
   const a=g.flatMap((v,j)=>plano&&v.length?v.map((n,k)=>({s:voz.codigo([n]),j,k})): [{s:voz.codigo(v),j,k:0}])
   for(let i=0;i<a.length;i++)for(const n of largos){
    const z=a.slice(i,i+n)
    if(z.length!==n||z.some(t=>!t.s))continue
    const texto=z.map(t=>t.s).join(' ')
    if(!ind.has(texto))continue
    const j=z[0].j,h=z.at(-1).j
    const proyecciones=proy.filas.filter(t=>t.k!==null&&t.k>j&&t.k<=h+1).map(t=>[t.i,t.k,t.causa,t.p,t.a])
    casos.push({id,k:j+1,componente:z[0].k+1,fin:h+1,cadena:texto,v:g.slice(j,h+1).map(voz.codigo),I:ind.get(texto),proyecciones})
   }
  }
  requeridos[nombre]={solicitados:ind.size,ocasiones:casos.length,formas:new Set(casos.map(t=>t.cadena)).size,trios:new Set(casos.flatMap(t=>t.I)).size,casos}
 }
 return requeridos
}
function informe(key,j){return {grupos:medir(O[j],key,false),componentes:medir(O[j],key,true)}}
salida('puenteVoz',{sha256:base.sha256,hashM,D1:informe('D1',0),D2:informe('D2',1)})
