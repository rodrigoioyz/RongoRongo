// B162. node baston/puestosNoventa.js I.csv [--verificar]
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

const total=[...base.limites,...base.finales]
const cotejo=require('./cotejoClases.json').datos
assert.deepEqual(cotejo.map(t=>t.ref),trios.map(clave))
const fijas=trios.filter((t,i)=>cotejo[i].marco)
const cuenta=a=>a.map(r=>r.length)
function tabla(a){
 const lista=a.map(t=>[t.s[0].replace(/[.:]076$/,''),...t.s.slice(1)])
 const filtro=p=>[0,1,2].map(i=>a.flatMap((t,j)=>p(lista[j][i])?[clave(t)]:[]))
 const grupos={literal:filtro(s=>s==='090'),variante:filtro(s=>s!=='090'&&num(s).join()==='090'),complejo:filtro(s=>num(s).length>1&&num(s).includes('090'))}
 return {n:a.length,cuentas:Object.fromEntries(Object.entries(grupos).map(([k,v])=>[k,cuenta(v)])),grupos}
}
const inventario=total.filter(t=>t.s.some(s=>num(s).includes('090'))).map(t=>({ref:clave(t),s:t.s,m:t.m,b:t.impreso,x:t.x,estricta:limpias.includes(t),marco:fijas.includes(t)}))
const segundo=inventario.filter(t=>t.s[1]?.includes('090'))
const finales=total.filter(t=>t.s.slice(1).includes('090'))
const i90=total.filter(t=>t.s[0]==='090.076')
const noEnBloque=fs.readFileSync(process.argv[2],'utf8').trim().split(/\r?\n/).flatMap(r=>{
 const [id,l]=r.split(','),g=l.split('-'),h=g.findIndex(s=>/\d{3}.*076/.test(s))
 return g.slice(0,h<0?g.length:h).flatMap((q,j)=>q.includes('090')?[[id,j+1,q]]:[])
})
function buscar(ed){
 const grupos=[],candidatos=[]
 const arr=g=>g?.length>=2&&g.at(-1)===76&&g.every(n=>n>0)
 const int=g=>g?.length&&g.every(n=>n>0&&n!==76)
 for(const [id,l] of ed)for(let j=0;j<l.length-3;j++){
  const [x,y,z,w]=l.slice(j,j+4)
  if(!(arr(x)&&int(y)&&int(z)))continue
  const centro=[x.slice(0,-1),y,z].map(v=>v.length===1&&v[0]===90)
  const registro={id,k:j+1,g:[x,y,z],sigue:w,centro}
  if(arr(w))grupos.push(registro)
  else if(w.join()==='0'&&arr(l[j+4])&&centro.some(Boolean))candidatos.push({...registro,despues:l[j+4]})
 }
 return ['I','fuera'].map(d=>{
  const filtro=t=>t.id.startsWith('I')===(d==='I'),v=grupos.filter(filtro)
  return {d,n:v.length,cuenta:[0,1,2].map(i=>v.filter(t=>t.centro[i]).length),localizados:v.filter(t=>t.centro.some(Boolean)),conCero:candidatos.filter(filtro)}
 })
}
const matrices=M.map(buscar)
salida('puestosNoventa',{sha256:base.sha256,hashM,estrictos:tabla(trios),fijos:tabla(fijas),amplios:tabla(base.limites.filter(t=>t.n===3)),inventario,segundo,noEnBloque,limites:{inicios:i90.length,fin:finales.length,completos:finales.filter(t=>t.s.at(-1)==='090').length},matrices})
