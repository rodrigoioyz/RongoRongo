// B115. node baston/campoExtra.js I.csv [--verificar]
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

const D=limpias.filter(t=>t.n===4&&t.s[2]!==t.s[3])
assert.equal(D.length,18)
const claveY=['021h','021t','022h','022f']
const foco=t=>claveY.slice(0,3).includes(t.s[1])
function distribucion(a){
 const tabla=v=>({n:v.length,cuenta:censo(v.map(t=>t.s[1])),filas:Object.fromEntries(claveY.map(y=>[y,v.filter(t=>t.s[1]===y).map(clave)]))})
 return {todos:tabla(a),sinI3I13:tabla(a.filter(t=>!['I3','I13'].includes(t.id)))}
}
function supresion(numeros){
 const canon=s=>numeros?num(s).join('.'):s
 return D.map(t=>{
  const [x,y,a,b]=t.s.map(canon),busca=(i,j,k)=>trios.filter(q=>q.id!==t.id&&[i,j,k].every((z,r)=>z===null||z===canon(q.s[r]))).map(clave)
  return {k:clave(t),s:t.s,foco:foco(t),retirar2:busca(x,a,b),retirar3:busca(x,y,b),retirar4:busca(x,y,a),
   AB:busca(null,a,b),XA:busca(x,a,null)}
 })
}
const src=require('node:fs').readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
function cotejo(t,ed){
 const a=t.s.flatMap(num).map(Number),hits=[]
 for(const [id,g] of ed.filter(x=>x[0].startsWith('I'))){
  const f=g.flatMap((v,i)=>v.map((c,j)=>({i,j,c})))
  for(let z=0;z<=f.length-a.length;z++){
   if(!a.every((c,j)=>c===f[z+j].c))continue
   const ini=f[z].i,fin=f[z+a.length-1].i,v=g.slice(ini,fin+1).map(w=>w.map(x=>String(x).padStart(3,'0')).join('.'))
   hits.push({id,k:ini+1,v,exacto:v.join('-')===t.s.map(x=>num(x).join('.')).join('-')})
  }
 }
 return hits
}
const matrices=D.filter(foco).map(t=>({k:clave(t),s:t.s,D1:cotejo(t,M[0]),D2:cotejo(t,M[1])}))
salida('campoExtra',{sha256:base.sha256,hashM,trios:distribucion(trios),iguales:distribucion(pares),distintos:distribucion(D),literal:supresion(false),numerica:supresion(true),matrices})
