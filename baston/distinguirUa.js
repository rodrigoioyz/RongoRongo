// B174. node baston/distinguirUa.js I.csv [--verificar]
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


function medir(ed){
 const [,W,G]=ed.find(t=>t[0]==='Cb4')
 const c=G.flatMap((g,j)=>g.join('.')==='380.1'?[j+1]:[]).slice(0,2)
 const w=W.flatMap((t,j)=>t.join()==='635'&&W[j+1]?.join()==='6'?[j+1]:[]).slice(0,2)
 assert.deepEqual(c,[2,7]);assert.deepEqual(w,[2,8])
 const gra=[3,4,5,6],hab=[4,5,6,7],sol=[]
 const vecinos=[[1,6],[7,194]].map(([g,x])=>{
  const a=gra.filter(i=>G[i-1].join()===String(g)),b=hab.filter(j=>W[j-1].includes(x))
  assert(a.length===1&&b.length===1)
  return [a[0],b[0]]
 })
 function ensayo(sinG,sinW){
  const g=gra.filter(i=>i!==sinG),v=hab.filter(j=>j!==sinW)
  const pares=g.map((i,k)=>({i,j:v[k],g:G[i-1].join('.'),frase:W[v[k]-1]}))
  if(vecinos.every(([i,j])=>pares.some(q=>q.i===i&&q.j===j)))sol.push({sinG,sinW,pares})
 }
 ensayo(null,null)
 for(const g of gra)for(const u of hab)ensayo(g,u)
 const contraste=ed.filter(([id,,v])=>v.some(t=>t.includes(90))).map(([id,ws,gs])=>{
  const donde=h=>ws.flatMap((t,j)=>t.includes(h)?[j+1]:[])
  const g=n=>gs.flatMap((t,j)=>t.includes(n)?[j+1]:[])
  return {id,total:ws.length,s90:g(90),s53:g(53),hakaua:donde(280),ua:donde(227),tupu:donde(125),hanau:donde(85)}
 })
 const er=ed.find(t=>t[0]==='Er4')[1],ev=ed.find(t=>t[0]==='Ev8')[2]
 return {c,w,vecinos,sol,contraste,antesNotaEr4:er.slice(0,38).flatMap((v,i)=>v.includes(227)?[i+1]:[]),ev8:{p90:ev.some(g=>g.includes(90)),p53:ev.some(g=>g.includes(53))}}
}
const matrices=O.map(medir)
salida('distinguirUa',{hashM,matrices})