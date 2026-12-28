// B153. node baston/avesYSol.js I.csv [--verificar]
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

const csv=fs.readFileSync(process.argv[2],'utf8').trim().split(/\r?\n/).map(l=>{
 const [id,s]=l.split(',')
 return [id,s.split('-').map(x=>cierto(x)?num(x).map(Number):[0])]
})
function buscar(ed,x,marca){
 const forma=[[x,...marca?[76]:[]],[700],[8]],meta=forma.flat(),casos=[]
 for(const [id,g] of ed){
  const a=g.flatMap((v,i)=>(v.length?v:[0]).map((n,j)=>({i,j,n})))
  for(let h=0;h+meta.length<=a.length;h++){
   if(!meta.every((n,k)=>a[h+k].n===n))continue
   const p=a[h],q=a[h+meta.length-1]
   const partes=g.slice(p.i,q.i+1)
   const entero=JSON.stringify(partes)===JSON.stringify(forma)
   casos.push({id,inicio:p.i+1,desde:p.j+1,fin:q.i+1,hasta:q.j+1,entero,partes,antes:g.slice(Math.max(0,p.i-2),p.i),despues:g.slice(q.i+1,q.i+4)})
  }
 }
 return casos
}
const esquemas=[[606,true],[606,false],[631,true],[631,false]]
function ejecutar(ed){return esquemas.map(([x,marca])=>({x,marca,casos:buscar(ed,x,marca)}))}
const entradas=[...base.limites,...base.finales]
const finales=entradas.filter(t=>t.s.slice(1).some((s,j)=>num(s).includes('700')&&num(t.s[j+2]||'').includes('008'))).map(t=>({ref:clave(t),s:t.s,x:t.x,d:t.d,m:t.m,estricta:!!t.x&&estricta(t)}))
salida('avesYSol',{sha256:base.sha256,hashM,csv:ejecutar(csv),D1:ejecutar(M[0]),D2:ejecutar(M[1]),finales})
