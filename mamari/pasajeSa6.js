// R251. Desde la raíz, node mamari/pasajeSa6.js [--verificar].
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const leer=p=>fs.readFileSync(path.join(__dirname,p),'utf8').replace(/\r\n/g,'\n')
const huella=s=>require('node:crypto').createHash('sha256').update(s).digest('hex')

const fuente=leer('../experimentos/Viento_lluvia.js')
assert.equal(huella(fuente),'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(fuente.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))


const modelos={inicio:[26,48,15],ampliado:[26,48,15,61,34,37],control:[61,34,37,2]}
function buscar(ed,secuencia){
 return ed.flatMap(([linea,G])=>{
  const filas=G.flatMap((g,i)=>g.map((valor,j)=>({valor,grupo:i+1,componente:j+1})))
  return filas.flatMap((fila,i)=>secuencia.every((c,j)=>filas[i+j]?.valor===c)
   ?[{linea,tramo:filas.slice(i,i+secuencia.length)}]:[])
 })
}
const ejemplo=[['a',[[1,26],[48,15],[0,26],[0,48,15],[26]]],['b',[[48,15]]]]
assert.equal(buscar(ejemplo,modelos.inicio).length,1)
assert.equal(buscar(ejemplo,modelos.inicio)[0].tramo[2].componente,2)
const salida={modelos,ediciones:M.map((ed,i)=>{
 const linea=l=>ed.find(x=>x[0]===l)[1]
 const casos=Object.fromEntries(Object.entries(modelos).map(([k,s])=>[k,buscar(ed,s)]))
 const G=linea('Ca8'), inicio=G.findIndex(g=>g.length===1&&g[0]===600)
 assert.ok(inicio>=0)
 assert.deepEqual(G.slice(inicio+1,inicio+6),[[40],[40],[40],[40],[40]])
 return {edicion:'D'+(i+1),lineas:ed.length,casos,Sa6:linea('Sa6'),Ca8:G,comienzoDeLasLunas:inicio+2}
})}
if(process.argv.includes('--verificar')){
 assert.deepEqual(salida,JSON.parse(leer('pasajeSa6.json')))
 console.log('R251 OK')
}else process.stdout.write(JSON.stringify(salida,null,1)+'\n')
