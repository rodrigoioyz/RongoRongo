// B192. node baston/vecinosHakaua.js I.csv [--verificar]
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
const dic=JSON.parse(fs.readFileSync(__dirname+'/../experimentos/Diccionario_HPQ.js','utf8').match(/const dic=(\{[^\n]+\})/)[1])


const excluir=new Set(['Aa2','Ab5','Cb4','Bv3','Ab6','Bb3'])
const ver=g=>g&&g.length>0&&g.every(z=>z>0&&z!==999)
const objetivo=z=>z===90||z===95

function medir(E){
 const lista=[]
 for(const [id,G] of E){
  if(excluir.has(id))continue
  const leg=g=>ver(g)?g.join('.'):null
  G.forEach((g,i)=>{
   if(g.length===1&&objetivo(g[0]))lista.push({id,k:i+1,obj:id[0],n:g[0],iz:leg(G[i-1]),de:leg(G[i+1])})
  })
 }
 function evaluar(juntos,lado){
  const pieza=t=>juntos&&'HPQ'.includes(t.obj)?'HPQ':t.obj
  const prueba=lista.map(t=>{
   const vecinos=lista.filter(u=>u.obj!=='I'&&pieza(u)!==pieza(t)&&t[lado]!==null&&t[lado]===u[lado])
   const votos=[90,95].map(n=>[...new Set(vecinos.filter(u=>u.n===n).map(pieza))].sort())
   const [a,b]=votos.map(x=>x.length)
   const pred=a===b?null:a>b?90:95
   return {...t,votos,pred}
  })
  function contar(L){
   const ac=L.filter(t=>t.pred===t.n).length,ab=L.filter(t=>!t.pred).length
   return [ac,L.length-ac-ab,ab]
  }
  function partir(L){
   const a=L.filter(t=>t.n===90),b=L.filter(t=>t.n===95)
   return {todo:contar(L),90:contar(a),95:contar(b)}
  }
  const objetos=Object.fromEntries([...new Set(lista.map(t=>t.obj))].sort().map(p=>[p,partir(prueba.filter(t=>t.obj===p))]))
  return {juntos,lado,fueraI:partir(prueba.filter(t=>t.obj!=='I')),objetos,prueba}
 }
 return [false,true].flatMap(j=>['iz','de'].map(l=>evaluar(j,l)))
}
salida('vecinosHakaua',{hashM,matrices:M.map(medir)})
