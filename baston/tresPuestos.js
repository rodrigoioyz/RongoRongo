// B144. node baston/tresPuestos.js I.csv [--verificar]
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

const {codigo}=require('./marcosVoz.js')
const matrices=M.map(ed=>ed.filter(([id])=>/^Ia\d+$/.test(id)).map(([id,g])=>({id,g,v:g.map(codigo)})))
function buscar(t,mat){
 const pedir=[...t.s,t.x].map(g=>num(g).join('.')),plano=pedir.join('.').split('.').map(Number)
 const hallazgos=[],componentes=[],inicios=[],conBarra=[],prefijoPlano=[]
 for(const {id,g,v} of mat){
  for(let i=0;i<v.length;i++){
   if(v[i]!==pedir[0])continue
   const p=v.slice(i,i+pedir.length)
   if(p.slice(0,-1).length===pedir.length-1&&pedir.slice(0,-1).every((s,j)=>s===p[j]))inicios.push([id,i+1,p.at(-1)])
   if(t.m&&t.impreso&&pedir.slice(0,-1).every((s,j)=>s===p[j])&&g[i+t.s.length]?.join()==='0'&&v[i+t.s.length+1]===pedir.at(-1))conBarra.push([id,i+1])
   if(pedir.every((s,j)=>s===p[j]))hallazgos.push([id,i+1])
  }
  const a=g.flatMap((z,i)=>(z.length?z:[0]).map((n,h)=>({n,i,h})))
  const pre=plano.slice(0,-num(t.x).length)
  for(let i=0;i<=a.length-pre.length;i++)if(pre.every((n,j)=>n===a[i+j].n)){
   const p=a[i],q=a[i+pre.length-1]
   prefijoPlano.push([id,p.i+1,p.h+1,q.i+1,q.h+1,g.slice(p.i,q.i+3)])
  }
  for(let i=0;i<=a.length-plano.length;i++)if(plano.every((n,j)=>n===a[i+j].n)){
   const p=a[i],q=a[i+plano.length-1]
   componentes.push([id,p.i+1,p.h+1,q.i+1,q.h+1,v.slice(p.i,q.i+1)])
  }
 }
 return {pedir,hallazgos,inicios,componentes,conBarra,prefijoPlano}
}
function combinar(simple){
 const v=x=>simple?num(x).join('.'):x
 const breves=limpias.filter(t=>t.n===2)
 const casos=[]
 for(const t of breves){
  const con=trios.filter(u=>u.id!==t.id&&v(u.s[0])===v(t.s[0])&&v(u.s[1])!==v(u.s[2]))
  const en=j=>con.filter(u=>v(u.s[j])===v(t.s[1]))
  const p=en(1),q=en(2)
  for(const y of p)for(const z of q)if(y.id!==z.id)casos.push([t,y,z].map(clave))
 }
 return casos
}
const literal=combinar(false),numerica=combinar(true)
const refs=new Set([...literal,...numerica].flat())
const informe=limpias.filter(t=>refs.has(clave(t))).map(t=>({ref:clave(t),s:t.s,x:t.x,m:t.m,impreso:t.impreso,ed:matrices.map(mat=>buscar(t,mat))}))
salida('tresPuestos',{sha256:base.sha256,hashM,literal,numerica,informe})
