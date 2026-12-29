// B230 · node baston/ordenEscrito.js [--verificar]
'use strict'
const assert=require('node:assert/strict')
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

const familia=id=>'HPQ'.includes(id[0])?'HPQ':'GK'.includes(id[0])?'GK':id[0]
const retirar=new Set([90,92,95])
function pares(G,componentes){
 const serie=componentes?G.flatMap(g=>g.length?g.map(n=>[n]):[[0]]):G
 const r=[]
 for(let i=0;i+1<serie.length;i++){
  const x=serie[i],y=serie[i+1]
  if(!x.length||!y.length||[...x,...y].some(n=>!n||n===999))continue
  const a=x.join('.'),b=y.join('.')
  if(a!==b)r.push([a,b])
 }
 return r
}
function prueba(m,componentes){
 const otros=new Map(),propios=[]
 for(const [id,G] of m){
  const ventanas=pares(G,componentes)
  if(id[0]==='E'){propios.push([id,ventanas]);continue}
  for(const [a,b] of ventanas){
   const k=a+'-'+b
   if(!otros.has(k))otros.set(k,new Set())
   otros.get(k).add(familia(id))
  }
 }
 function contar(cara,sinEv7,limpio){
  const tipos=new Map(),lineas=[]
  for(const [id,ventanas] of propios){
   if(('ra'.includes(id[1])?'r':'v')!==cara||sinEv7&&id.endsWith('7'))continue
   lineas.push(id)
   for(const [a,b] of ventanas){
    if(limpio&&(a+'.'+b).split('.').some(n=>retirar.has(+n)))continue
    const k=[a,b].sort().join('-')
    if(!tipos.has(k))tipos.set(k,new Set())
    tipos.get(k).add(a+'-'+b)
   }
  }
  let ambos=0,sinDatos=0,empates=0,orden=0,inverso=0
  const votos=[]
  for(const dir of tipos.values()){
   if(dir.size!==1){ambos++;continue}
   const [par]=dir,rev=par.split('-').reverse().join('-')
   const a=otros.get(par)||new Set(),b=otros.get(rev)||new Set()
   const si=[...a].filter(t=>!b.has(t)),no=[...b].filter(t=>!a.has(t))
   if(!a.size&&!b.size)sinDatos++
   else if(si.length===no.length)empates++
   else if(si.length>no.length)orden++
   else inverso++
   if(!sinEv7&&!limpio&&(a.size+b.size))votos.push([par,si,no])
  }
  assert.equal(tipos.size,ambos+sinDatos+empates+orden+inverso)
  const excluir={}
  if(!sinEv7&&!limpio){
   for(const fam of [...new Set(m.filter(([id])=>id[0]!=='E').map(([id])=>familia(id)))]){
    const signo=votos.map(([,a,b])=>a.filter(x=>x!==fam).length-b.filter(x=>x!==fam).length)
    excluir[fam]=[signo.filter(x=>x>0).length,signo.filter(x=>x<0).length]
   }
  }
  return {excluir,cara,sinEv7,limpio,lineas:lineas.length,tipos:tipos.size,ambos,sinDatos,empates,orden,inverso,votos}
 }
 return ['r','v'].flatMap(c=>[false,true].flatMap(l=>c==='v'?[contar(c,false,l),contar(c,true,l)]:[contar(c,false,l)]))
}
salida('ordenEscrito',{hashM,matrices:M.map(m=>({grupos:prueba(m,false),componentes:prueba(m,true)}))})
