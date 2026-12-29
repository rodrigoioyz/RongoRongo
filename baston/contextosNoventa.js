// B173. node baston/contextosNoventa.js I.csv [--verificar]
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


const excl=['Aa2','Ab5','Cb4','Bv3','Ab6']
const fmt=g=>g?.length&&g.every(n=>n>0&&n!==999)?g.map(n=>String(n).padStart(3,'0')).join('.'):null
function analizar(ed,indice){
 const reservar=new Set(excl.map(t=>t[0]+(indice?(t[1]==='v'?'b':t[1]==='r'?'a':t[1]):t[1])+t.slice(2)))
 assert.equal(ed.filter(([id])=>reservar.has(id)).length,5)
 const directos=[],casos=[]
 for(const [id,g] of ed){
  if(reservar.has(id))continue
  const v=g.map(fmt)
  for(let i=0;i<v.length;i++){
   const s=v[i]
   if(s!=='090'&&s!=='095')continue
   const iz=v[i-1]||null,de=v[i+1]||null
   const bloque=id.startsWith('I')?'I':'externo'
   directos.push({id,k:i+1,s,iz,de,bloque})
   if(iz&&de)casos.push({id,k:i+1,s,iz,de,bloque,fila:v.slice(Math.max(0,i-3),i+4)})
  }
 }
 const pares=[]
 for(const a of casos.filter(t=>t.s==='090'))for(const b of casos.filter(t=>t.s==='095')){
  if(a.iz===b.iz&&a.de===b.de)pares.push({a,b})
 }
 const res={}
 for(const s of ['090','095'])for(const z of ['I','externo']){
  const f=t=>t.s===s&&t.bloque===z
  res[s+'_'+z]=[directos.filter(f).length,casos.filter(f).length]
 }
 return {reservar:[...reservar],res,pares,directos,casos}
}
const oral=O[0].filter(([id])=>!excl.includes(id))
const control={lineas:oral.length,palabra:oral.reduce((n,[id,w])=>n+w.filter(t=>t.includes(280)).length,0)}
salida('contextosNoventa',{sha256:base.sha256,hashM,control,ediciones:M.map(analizar)})