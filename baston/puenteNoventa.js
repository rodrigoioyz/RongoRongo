// B171. node baston/puenteNoventa.js I.csv [--verificar]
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


assert.deepEqual(O[0].map(v=>v.slice(0,2)),O[1].map(v=>v.slice(0,2)))
assert.deepEqual([95,169,70,168,6,194].map(n=>dic[n]),['ihe','ika','rima','vaha','henua','rei'])
const graf=v=>v?.join('.')
const casos=[
 ['Ab5',64,63],['Er4',21,22],['Ab6',7,7]
]
function prueba(ed,e,[id,d1,d2]){
 const [,W,G]=ed.find(q=>q[0]===id),k=e?d2:d1
 // El valor de G[k-1] no entra en la puntuación. Tampoco se lee W[w-1].
 const pre=G.slice(Math.max(0,k-5),k-1).map(graf)
 const cand=[]
 for(let w=5;w<=W.length;w++){
  const [a,b,c,d]=W.slice(w-5,w-1)
  const mano=pre.at(-1)==='6'&&d.includes(70)
  const pez=[-2,-3].some(i=>pre.at(i)==='700'&&[a,b,c,d].at(i).includes(169))
  const rep=pre.at(-4)===pre.at(-2)&&pre.at(-4)!==pre.at(-3)
  const igual=rep&&graf(a)===graf(c)&&graf(b)!==graf(a)
  const prefijo=rep&&a.length>=2&&c.length>=2&&a[0]===c[0]&&a[1]===c[1]&&graf(b)!==graf(a)
  if(mano||pez||igual||prefijo)cand.push({w,mano,pez,igual,prefijo})
 }
 const estricto=cand.filter(t=>t.mano&&(t.pez||t.igual)).map(t=>t.w)
 const ampliado=cand.filter(t=>t.mano&&(t.pez||t.igual||t.prefijo)).map(t=>t.w)
 const revelar=ls=>ls.length===1?{w:ls[0],frase:W[ls[0]-1]}:null
 return {id,k,pre,cand,estricto,ampliado,principal:revelar(estricto),secundario:revelar(ampliado),g:G[k-1]}
}
function inventario(ed){
 const hallados=[],lineas=[]
 for(const [id,W,G] of ed){
  const grupos=G.flatMap((g,i)=>g.includes(90)?[{k:i+1,g}]:[])
  const veces=W.flatMap((w,j)=>w.includes(280)?[{id,w:j+1,frase:w,grupos}]:[])
  hallados.push(...veces)
  if(grupos.length)lineas.push({id,n:W.length,m:G.length,grupos,hakaua:veces.map(t=>t.w)})
 }
 return {hallados,lineas}
}
const matrices=O.map((ed,e)=>({pruebas:casos.map(t=>prueba(ed,e,t)),...inventario(ed)}))
salida('puenteNoventa',{hashM,matrices})