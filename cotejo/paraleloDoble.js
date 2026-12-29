'use strict'
// B448. Limite de la correspondencia G/K, las dos posiciones de 187 y la continuacion de Aa5, Gr8 y V.
const {leer,salida}=require('./base.js'),assert=require('node:assert/strict')
const src=require('node:fs').readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const T=JSON.parse(leer('tablets.json'))
const fuente=Object.fromEntries(['Aa5','Gr7','Gr8','Gv1','Kv4','Kv5'].map(id=>{
 const v=T[id[0]][id].replace(/\*$/,'').split('-')
 const ini={Aa5:37,Gr7:11,Gr8:27,Gv1:1,Kv4:14,Kv5:1}[id]
 const fin={Aa5:42,Gv1:4}[id]||v.length
 return [id,{ini,fin,grupos:v.slice(ini-1,fin)}]
}))
const lugares=(m,test)=>m.flatMap(([id,g])=>g.flatMap((a,j)=>test(a,j,g,id)?
 [{id,G:j+1,antes:g.slice(Math.max(0,j-2),j),centro:a,despues:g.slice(j+1,j+4)}]:[]))
function medir(m,d){
 const L=Object.fromEntries(m),[gr7,gr8,gv1,kv4,kv5]=d===0?
 ['Gr7','Gr8','Gv1','Kv4','Kv5']:['Ga7','Ga8','Gb1','Kb4','Kb5']
 const enlace=lugares(m,(a,j,g)=>a.join('.')==='773'&&g[j+1]?.[0]===260)
 assert.deepEqual(enlace.map(t=>t.id).sort(),[gr7,kv4])
 const extremos=enlace.map(({id,G})=>({id,G,resto:L[id].slice(G)}))
 const formas=lugares(m.filter(([id])=>['Aa5',gr8,'Va1'].includes(id)),a=>a.join('.')==='200.200.11')
 assert.deepEqual(formas.map(t=>t.id).sort(),d===0?['Aa5',gr8]:['Aa5',gr8,'Va1'])
 const desdeG=formas.find(t=>t.id===gr8)
 const siguiente=formas.map(t=>t.despues[0])
 assert.ok(siguiente.every(t=>t[0]===2))
 const base=lugares(m,a=>a.some(x=>Math.abs(x)===187))
 assert.deepEqual(base.map(t=>t.id).sort(),[gr8,gv1])
 const previos=base.map(t=>t.antes.at(-1))
 assert.deepEqual(previos,[[2,76],[59,76]])
 const primer187=base[0].G
 const hastaBorde=L[gr8].slice(primer187-3)
 const otroLado=L[gv1].slice(0,4)
 const trasGr7=L[gr7].length-enlace.find(t=>t.id===gr7).G
 const trasKv4=L[kv4].length-enlace.find(t=>t.id===kv4).G
 const distancia={G:trasGr7+desdeG.G,K:trasKv4+L[kv5].length}
 // Se cuentan grupos registrados despues de 773. No se imputa un largo a las lagunas.
 return {edicion:d+1,lineas:m.length,enlace,extremos,finalK:L[kv5],distancia,formas,siguiente,base,previos,hastaBorde,otroLado}
}
salida('paraleloDoble',{hash,fuente,datos:M.map(medir)})
