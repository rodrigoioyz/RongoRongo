// B227–B228 · node baston/sentidoKeiti.js tablets.json [--verificar]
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

const raw=fs.readFileSync(process.argv[2],'utf8').replace(/\r\n/g,'\n').trimEnd()
assert.equal(require('node:crypto').createHash('sha256').update(raw).digest('hex'),'92d1a2946e7325ad61345dc49706e74a0181dac6991b4c2a62e878c6f2cd098c')
const t=JSON.parse(raw)
const ref={1:6,2:47,5:[66,189],6:70,7:194,8:174,9:4,22:[77,176],53:227,60:209,63:87,70:111,80:184,280:200,600:40,670:109,700:169,739:168,755:108,770:180}
const omitir=[0,2,3,5,7,13,15,16,20,21,24,33,36,49,83]
function test(g,w){
 if(g===5)return w.some((x,i)=>x===66&&w[i+1]===189)
 if(g===22)return ref[g].some(x=>w.includes(x))
 return w.includes(ref[g])
}

const lista=Object.keys(ref).map(Number)
assert.equal(lista.length,20)
const leer=id=>t[id[0]][id].replace(/\*$/,'').split('-').map(x=>/^\d+[a-zA-Z]*$/.test(x)?parseInt(x):null)
assert.deepEqual(O[0].map(([id,W])=>[id,W]),O[1].map(([id,W])=>[id,W]))
function puntuar(G,W,quitar=0){
 const a=Array(W.length+1).fill(0)
 for(const g of G){
  if(!ref[g]||g===quitar)continue
  let diagonal=0
  for(let k=1;k<=W.length;k++){
   const anterior=a[k]
   a[k]=Math.max(anterior,a[k-1],diagonal+Number(test(g,W[k-1])))
   diagonal=anterior
  }
 }
 return a.at(-1)
}
const lineas=O[0].map(([id,W])=>{
 const g=leer(id),r=[...g].reverse(),d=puntuar(g,W),i=puntuar(r,W)
 return {id,d,i,delta:d-i,sin:lista.map(x=>puntuar(g,W,x)-puntuar(r,W,x))}
})
const caras=[...new Set(lineas.map(t=>t.id.slice(0,2)))]
function agregar(filas){
 const suma=f=>filas.reduce((n,x)=>n+f(x),0)
 const sin=lista.map((x,i)=>suma(r=>r.sin[i]))
 return {n:filas.length,orden:suma(x=>+(x.d>x.i)),inverso:suma(x=>+(x.d<x.i)),empate:suma(x=>+(x.d===x.i)),d:suma(x=>x.d),i:suma(x=>x.i),margen:suma(x=>x.delta),min:Math.min(...sin),max:Math.max(...sin)}
}
const resumen=Object.fromEntries(caras.map(k=>[k,agregar(lineas.filter(x=>x.id.startsWith(k)))]))
const sinEv7=agregar(lineas.filter(x=>x.id.startsWith('Ev')&&x.id!=='Ev7'))
const k=leer('Ev7'),w=O[0].find(a=>a[0]==='Ev7')[1]
const pos=(a,f)=>a.flatMap((x,i)=>f(x)?i+1:[])
const cuatro=pos(w,x=>x.join('.')==='3.674')
const nueve=pos(w,x=>x.some(y=>[674,729,183,252,37].includes(y)))
function elegir(a,k){
 if(!k)return [[]]
 if(a.length<k)return []
 return a.flatMap((x,i)=>elegir(a.slice(i+1),k-1).map(y=>[x,...y]))
}
function coste(g,v){
 assert.equal(g.length,v.length)
 const d=g.map((x,i)=>x-v[i])
 return d.slice(1).reduce((s,z,i)=>s+Math.abs(z-d[i]),0)
}
function comprobar(G){
 const ocho=pos(G,x=>x===92)
 const casos=elegir(ocho,4).map(g=>({g,c:coste(g,cuatro)}))
 const minimo=Math.min(...casos.map(x=>x.c))
 const serie=pos(G,x=>x===92||x===90)
 return {ocho,combinaciones:casos.length,minimo,mejores:casos.filter(x=>x.c===minimo),serie,costeSerie:coste(serie,nueve)}
}
const direccion={cuatro,nueve,catalogo:comprobar(k),inverso:comprobar([...k].reverse())}
salida('sentidoKeiti',{hashM,lista,ref,lineas,resumen,sinEv7,direccion})
