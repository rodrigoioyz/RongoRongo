// B140. node baston/competenciaHau.js I.csv [--verificar]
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

function medir(ed,partes){
 const casos=[]
 for(const [id,W,G] of ed){
  const m=G.length,n=W.length
  for(const [j,w] of W.entries()){
   if(w.join()!=='3,66,189')continue
   function buscar(x){
    const a=G.flatMap((g,k)=>g.includes(x)&&(partes||g.length===1)?[{k:k+1,g,d:Math.abs((2*k+1)*n-(2*j+1)*m)}]:[])
    a.sort((a,b)=>a.d-b.d)
    return a.filter(t=>t.d===a[0].d)
   }
   const dos=buscar(2),cinco=buscar(5)
   const a=dos[0]?.d??Infinity,b=cinco[0]?.d??Infinity
   const voto=Math.min(a,b)>4*n?'lejos':a<b?'002':b<a?'005':'empate'
   casos.push({id,w:j+1,origen:['Cb5','Er7'].includes(id),unidad:2*n,dos,cinco,voto})
  }
 }
 const controles=casos.filter(t=>!t.origen)
 const lineas=[...new Set(controles.map(t=>t.id))].map(id=>{
  const r=controles.filter(t=>t.id===id)
  const dif=r.reduce((a,q)=>a+(q.voto==='002'?1:q.voto==='005'?-1:0),0)
  return {id,n:r.length,voto:dif>0?'002':dif<0?'005':r.every(q=>q.voto==='lejos')?'lejos':'empate'}
 })
 return {n:controles.length,votos:censo(controles.map(t=>t.voto)),votosL:censo(lineas.map(t=>t.voto)),lineas,casos}
}
const pruebas=O.flatMap(ed=>[medir(ed,false),medir(ed,true)])
const elegibles=['002','005'].filter(x=>pruebas.every(t=>(t.votosL[x]||0)>=3&&(t.votosL[x]||0)>(t.votosL[x==='002'?'005':'002']||0)))
const puestos=elegibles.map(x=>({x,grupos:[0,1,2].map(j=>trios.filter(t=>(j?num(t.s[j]):num(t.s[j]).slice(0,-1)).join('.')===x).map(clave))}))
salida('competenciaHau',{sha256:base.sha256,hashM,pruebas,puestos})
