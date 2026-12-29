// B169. node baston/retornoSetenta.js I.csv [--verificar]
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

const muestra=require('./retornoAccion.json').ventanas
const conocidas=new Set(muestra.map(t=>t.refs[0])),usadas=new Set(muestra.flatMap(t=>t.refs))
const todas=[...base.limites,...base.finales]
const mapa=new Map(todas.map(t=>[clave(t),t]))
const sig=t=>t&&mapa.get(t.id+'#'+t.d)
function registro(v,grupo){
 const inicios=v.map(t=>t.s[0]),y=v[0].s[1]
 return {grupo,refs:v.map(clave),y,inicios,largos:v.map(t=>t.s.length),s:v.map(t=>t.s),
  marcas:v.slice(0,2).map(t=>t.m),retorno:inicios[0]===inicios[2]&&inicios[0]!==inicios[1],setenta:y==='070'}
}
const filas=[]
for(const a of todas){
 const b=sig(a),c=sig(b),v=[a,b,c]
 if(!v.every(t=>t&&ini(t.s[0])&&!t.otras.length)||a.n<2||!cierto(a.s[1])||num(a.s[1]).includes('076'))continue
 const grupo=conocidas.has(clave(a))?'origen':v.some(t=>usadas.has(clave(t)))?'parcial':'ajena'
 filas.push(registro(v,grupo))
}
assert.equal(filas.filter(t=>t.grupo==='origen').length,61)
function resumen(a){
 const n=a=>({n:a.length,retornos:a.filter(t=>t.retorno).length})
 return {total:n(a),con070:n(a.filter(t=>t.setenta)),sin070:n(a.filter(t=>!t.setenta))}
}
function ext(ed){
 const r=[]
 for(const [id,g] of ed)if(!id.startsWith('I')){
  let cola=[]
  for(const [j,w] of g.entries()){
   if(!w.length||w.some(n=>!n)){cola=[];continue}
   const s=w.map(n=>String(n).padStart(3,'0')).join('.')
   if(w.length>1&&w.slice(1).includes(76)){
    if(w.at(-1)!==76){cola=[];continue}
    cola.push({id,k:j+1,s:[s],m:null})
    if(cola.length===3){
     if(cola[0].s.length>1&&!num(cola[0].s[1]).includes('076'))r.push(registro(cola.map(t=>({...t,s:t.s.slice()})),'externa'))
     cola.shift()
    }
   }else if(cola.length)cola.at(-1).s.push(s)
  }
 }
 return {resumen:resumen(r),filas:r}
}
const grupos=Object.fromEntries(['origen','parcial','ajena'].map(g=>[g,resumen(filas.filter(t=>t.grupo===g))]))
const estrictas=filas.filter(t=>t.grupo==='ajena'&&t.s.every(v=>v.slice(1).every(u=>cierto(u)&&!num(u).includes('076'))))
salida('retornoSetenta',{sha256:base.sha256,hashM,grupos,ajenasLimpias:resumen(estrictas),filas,externas:M.map(ext)})