// B175. node baston/vecinosHanau.js I.csv [--verificar]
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


assert.deepEqual([6,78,126].map(i=>dic[i]),['henua','nuku','vaero'])
function medir(ed){
 const [,W,G]=ed.find(t=>t[0]==='Aa8')
 const gs=h=>G.flatMap((g,i)=>g.join('.')===h?[i+1]:[])
 const ws=n=>W.flatMap((w,i)=>w.includes(n)?[i+1]:[])
 const g=gs('90')[0]
 assert.equal(gs('90').length,1)
 assert.deepEqual(G.slice(g-2,g+2),[[1],[90],[665],[95]])
 assert.equal(G[g-3].join(),'2')
 assert.equal(dic[47],'maitaki')
 const lista=[]
 for(const a of ws(6))for(const b of ws(78)){
  const d=b-a
  if(Math.abs(d-3)>1)continue
  // Solo una omisión posible en la serie interior. No emparejar dos palabras con un signo.
  const casos=[]
  if(d===2)casos.push([null,a+1],[a+1,null])
  if(d===3)casos.push([a+1,a+2])
  if(d===4)casos.push([a+1,a+2],[a+1,a+3],[a+2,a+3])
  lista.push({a,b,d,casos:casos.map(([i,j])=>({i,j,en090:i?W[i-1]:null,en665:j?W[j-1]:null}))})
 }
 // Variante en el impreso p. 45. El código central se ha transcrito con duda.
 const impreso=lista.filter(t=>t.d===4).map(({a,b})=>({a,b,antes:W[a-2],maitaki:W[a-2]?.includes(47)??false,
   interior:W.slice(a,b-1),en90:a+1}))
 const dobles=lista.filter(t=>t.d===3&&W[t.a-2]?.includes(47)).map(t=>[t.a,t.b])
 return {impreso,dobles,g,n:W.length,m:G.length,complejo:gs('90.61'),henua:ws(6),nuku:ws(78),hanau:ws(85),lista,
  cerca:lista.filter(t=>t.d===3&&Math.abs(t.a+1-((g-.5)*W.length/G.length+.5))<=3)}
}
salida('vecinosHanau',{hashM,matrices:O.map(medir)})