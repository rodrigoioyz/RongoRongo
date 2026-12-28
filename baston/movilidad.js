// B133. node baston/movilidad.js I.csv [--verificar]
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
const fuentes=trios.map(t=>({id:t.id,ref:clave(t),s:t.s.map((g,j)=>(j?num(g):num(g).slice(0,-1)).join('.'))}))
const validas=a=>a.every(g=>g&&!g.split('.').some(x=>['000','076','999'].includes(x)))
assert(fuentes.every(t=>validas(t.s)))
const partes=Object.fromEntries([['XY',0],['YZ',1]].map(([k,j])=>[k,new Set(fuentes.map(t=>t.s.slice(j,j+2).join(' ')))]))
const lex=a=>[...a].sort().join(' ')
const sets=new Set(fuentes.map(t=>lex(t.s)))
function unir(a,b,p){
 if(lex(a.s)!==lex(b.s))return
 const orden=new Set(a.s).size===3?b.s.map(g=>'XYZ'[a.s.indexOf(g)]).join(''):'empate'
 return {I:a.ref,ref:b.ref,voz:b.voz??null,origen:a.s,destino:b.s,p,orden,igual:a.s.every((x,i)=>x===b.s[i]),mismaBase:p?b.s[p-1]===a.s[0]:null}
}
const internos=[]
for(const [i,a] of fuentes.entries())for(const b of fuentes.slice(i+1)){
 if(a.id===b.id)continue
 const q=unir(a,b,1)
 if(q)internos.push(q)
}
const norm=id=>id.replace(/0+(?=[1-9])/g,'')
function medir(j){
 const oral=new Set(O[j].map(t=>norm(t[0]))),fines={XY:[],YZ:[]},ventanas=[0,0,0,0],casos=[]
 for(const [id,gs] of M[j]){
  if(id.startsWith('I'))continue
  const v=gs.map(codigo),voz=oral.has(norm(id))
  for(let i=0;i<v.length-1;i++){
   const ref=id+'#'+(i+1)
   const d=v.slice(i,i+2)
   if(validas(d))for(const [k,ss] of Object.entries(partes))if(ss.has(d.join(' ')))fines[k].push([ref,...d])
   const g=v.slice(i,i+3)
   if(g.length!==3||g.some(x=>!x))continue
   const p=g.findIndex(x=>x.endsWith('.076'))+1
   const s=g.map((u,h)=>p===h+1?u.slice(0,-4):u)
   if(!validas(s))continue
   ventanas[p]++
   if(!sets.has(lex(s)))continue
   for(const a of fuentes){
    const q=unir(a,{ref,s,voz},p)
    if(q&&!(voz&&p===1&&q.igual))casos.push(q)
   }
  }
 }
 return {ventanas,casos,contactos:Object.fromEntries(Object.entries(fines).map(([k,a])=>[k,{formas:new Set(a.map(z=>z.slice(1).join(' '))).size,n:a.length,a}]))}
}
const D1=medir(0),D2=medir(1)
const rutas=fuentes.map(t=>{
 const ver=(d,k,i)=>d.contactos[k].a.filter(a=>a[1]===t.s[i]&&a[2]===t.s[i+1]).map(a=>a[0])
 return {I:t.ref,s:t.s,xy:[ver(D1,'XY',0),ver(D2,'XY',0)],yz:[ver(D1,'YZ',1),ver(D2,'YZ',1)]}
}).filter(r=>[...r.xy,...r.yz].every(v=>v.length))
salida('movilidad',{sha256:base.sha256,hashM,sinEmpate:fuentes.filter(t=>new Set(t.s).size===3).length,internos,D1,D2,rutas})
