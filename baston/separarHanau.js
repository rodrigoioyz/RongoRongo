// B178. node baston/separarHanau.js I.csv [--verificar]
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


assert.equal(dic[48],'ariki')
const tipos={
 simple522:g=>g.length===1&&g[0]===522,
 incluye522:g=>g.includes(522)&&!g.includes(0),
 fin076:g=>g.length>=2&&g.at(-1)===76&&!g.includes(0)
}
function medir(ed){
 const filas=[],inventario=[]
 for(const [id,W,G] of ed){
  if(id==='Aa8')continue
  const sitios=Object.fromEntries(Object.entries(tipos).map(([k,f])=>[k,G.flatMap((g,i)=>f(g)?[{i:i+1,g}]:[])]))
  inventario.push({id,sitios})
  for(const [i,w] of W.entries()){
   const a=w.includes(48),h=w.includes(85)
   if(!a&&!h)continue
   const clase=a?(h?'ambos':'ariki'):'hanau'
   const centro=1+Math.floor((i+.5)*G.length/W.length)
   const vec=Object.fromEntries(Object.entries(sitios).map(([k,v])=>[k,v.filter(t=>Math.abs(t.i-centro)<=1).map(t=>t.i)]))
   filas.push({id,w:i+1,texto:w,clase,centro,vec})
  }
 }
 function contar(ls,k,d){
  const porGrupo={},vistos=new Set()
  let cerca=0
  // Intervalos ordenados de igual radio. Tomar el primer candidato aún libre.
  for(const t of ls){
   const candidatos=t.vec[k].filter(i=>Math.abs(i-t.centro)<=d).map(i=>t.id+'#'+i)
   if(candidatos.length)cerca++
   for(const c of candidatos)(porGrupo[c]??=[]).push([t.w,t.clase])
   const libre=candidatos.find(x=>!vistos.has(x))
   if(libre)vistos.add(libre)
  }
  return {n:ls.length,cerca,distintos:vistos.size,compartidos:Object.entries(porGrupo).filter(([g,w])=>w.length>1)}
 }
 function resumen(f){
  const ls=filas.filter(t=>f(t.id)),rs=inventario.filter(t=>f(t.id))
  return Object.fromEntries(Object.keys(tipos).map(k=>[k,{
   grupos:rs.reduce((s,t)=>s+t.sitios[k].length,0),
   porClase:Object.fromEntries(['hanau','ariki','ambos','todos'].map(c=>{
    const sub=ls.filter(t=>c==='todos'||t.clase===c)
    return [c,[0,1].map(d=>contar(sub,k,d))]
   }))
  }]))
 }
 return {filas,inventario,resto:resumen(()=>true),sinTahua:resumen(id=>!id.startsWith('A'))}
}
salida('separarHanau',{hashM,matrices:O.map(medir)})
