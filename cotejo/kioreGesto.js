'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B533. Desagregar los componentes del inicio de Ca10. Mantener los ceros.
function medir(o){
 const L=capa(o),a=L.find(t=>t.id==='Ca10')
 const resto=L.filter(t=>t!==a).map(({id,g,filas:f})=>({id,
  cuerpo:g.flatMap((v,i)=>v.filter(x=>x>=380&&x<390).map(x=>({G:i+1,x}))),
  kiore:f.filter(t=>t.voz.includes(635)).map(t=>t.W)}))
 function tabla(v){
  return [true,false].flatMap(c=>[true,false].map(k=>({c,k,lineas:v.filter(r=>!!r.cuerpo.length===c&&!!r.kiore.length===k).map(t=>t.id)})))
 }
 const control=[tabla(resto.filter(t=>t.id.startsWith('C'))),tabla(resto.filter(t=>!t.id.startsWith('C')))]
 const interior=a.g.slice(2,6).flat(),voz=a.filas.slice(1,7)
 assert.deepEqual(a.g.slice(0,2),[[2],[2]])
 assert.deepEqual(a.g.slice(6,11),[[70],[760],[40],[6],[400]])
 assert.deepEqual(a.filas.slice(7,12).map(t=>t.voz.find(x=>[111,220,77,178,40].includes(x))),[111,220,77,178,40])
 function calcular(ceros){
  const res=[]
  function rec(i,j,n,asignacion){
   if(j===voz.length){
    if(i===interior.length&&n===ceros){
     const w=asignacion[interior.indexOf(384)],w2=asignacion[interior.indexOf(384)+1]
     res.push({w,w2,asignacion})
    }
    return
   }
   for(let q=+(n>=ceros);q<=interior.length-i;q++)
    rec(i+q,j+1,n+ +(q===0),asignacion.concat(Array(q).fill(voz[j].W)))
  }
  rec(0,0,0,[])
  return [false,true].map(fijar=>{
   const p=res.filter(t=>!fijar||t.w2===4)
   return {ceros,fijar,n:p.length,porW:voz.map(t=>[t.W,p.filter(x=>x.w===t.W).length]),ejemplos:p.filter(x=>x.w===5).slice(0,2)}
  })
 }
 return {control,interior,voz,particiones:[0,1].flatMap(calcular)}
}
salida('kioreGesto',{hash,datos:O.map(medir)})
