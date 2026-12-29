// B172. node baston/dosHakaua.js I.csv [--verificar]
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


assert.deepEqual([635,6,77,194].map(n=>dic[n]),['kiore','henua','marama','rei'])
function medir(ed){
 const [,W,G]=ed.find(t=>t[0]==='Cb4')
 const f=i=>G[i-1]?.join('.'),w=(i,n)=>!!W[i-1]?.includes(n)
 const mamari=[]
 for(let i=2;i<G.length-1;i++){
  if(f(i+1)!=='1'||f(i+2)!=='7')continue
  for(let j=1;j<=W.length-2;j++){
   if(!w(j+1,6)||!w(j+2,194))continue
   const iz=f(i-1)==='380.1'&&w(j-2,635)&&w(j-1,6)
   const de=f(i+4)==='380.1'&&w(j+4,635)&&w(j+5,6)
   mamari.push({i,j,iz,de,g:G[i-1],frase:W[j-1]})
  }
 }
 const [,R,L]=ed.find(t=>t[0]==='Bv3')
 const gs=[],ws=[],aruku=[]
 for(let i=0;i<L.length-5;i++)if(L[i].join()==='22'&&L[i+5].join()==='22')gs.push(i+1)
 for(let j=0;j<R.length-5;j++)if(R[j].includes(77)&&R[j+5].includes(77))ws.push(j+1)
 for(const i of gs)for(const j of ws){
  const igual=R[j-1].join()===R[j+4].join()
  aruku.push({i:i+1,j:j+1,igual,g:L[i],frase:R[j],g5:L.slice(i-1,i+5),w5:R.slice(j-1,j+5)})
 }
 const vocal=ed.flatMap(([id,w,g])=>w.flatMap((t,i)=>t.includes(280)?[{id,w:i+1,codigos:t,tiene90:g.some(k=>k.includes(90))}]:[]))
 return {mamari,gs,ws,aruku,vocal}
}
salida('dosHakaua',{hashM,matrices:O.map(medir)})