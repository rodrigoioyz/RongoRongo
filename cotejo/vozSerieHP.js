'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')

const t=Object.assign({},...Object.values(JSON.parse(require('./base.js').leer('tablets.json'))))
const marca=(a)=>a.length===2&&a.filter(x=>x===10).length===1&&a.every(x=>x>0&&x!==999)
const indices=(a,p)=>a.flatMap((v,i)=>p(v)?[i]:[])
const tipos={huki:[110,176],tuu:[1],familia:[1,53,156]}
// Formas orales de Barthel correspondientes a Br5, Ev3 y Aa2.
function medir(o,d){
 const L=capa(o)
 const voz=(id,w)=>L.find(t=>t.id===id).filas.find(t=>t.W===w).voz
 assert.deepEqual(voz('Aa2',41),[16,1])
 assert.deepEqual(voz('Ev3',25),[53,3,157])
 assert.deepEqual(voz('Br5',24).slice(-4),[0,156,3,157])
 const filas=[]
 for(const {id,g,filas:f} of capa(o)){
  const centro=i=>Math.floor((i+.5)*f.length/g.length)
  const info=i=>({G:i+1,W:f[centro(i)].W})
  const originales=d?null:t[id].replace(/\*$/,'').split('-').map(a=>a.replace(/(^|[.:;])0+(?=\d)/g,'$1'))
  const eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y)
  let etiquetas=null
  if(!d){
   const b=new Map(M[0]).get(id)
   if(b&&eq(g,b))etiquetas=originales
   else if(b&&eq(g,b.slice().reverse()))etiquetas=originales.slice().reverse()
  }
  const diez=indices(g,marca)
  for(const i of diez){
   const x=g[i].find(x=>x!==10)
   const candidatos=indices(g,a=>a.length===1&&a[0]===x)
    .filter(j=>diez.every(k=>Math.abs(centro(j)-centro(k))>2))
    .sort((a,b)=>Math.abs(a-i)-Math.abs(b-i)||a-b)
   if(!candidatos.length)continue
   const j=candidatos[0]
   const aciertos=(k,r,vs)=>f.slice(Math.max(0,centro(k)-r),centro(k)+r+1).some(u=>u.voz.some(w=>vs.includes(w)))
   const ant=g[i][0]===10
   const par={id,x,ant,con:info(i),sin:info(j),formas:etiquetas?[etiquetas[i],etiquetas[j]]:null,
    estricta:!!etiquetas&&etiquetas[i]===(ant?'10.'+etiquetas[j]:etiquetas[j]+'.10')}
   for(const [nombre,p] of Object.entries(tipos))par[nombre]=[0,1].map(r=>[aciertos(i,r,p),aciertos(j,r,p)])
   filas.push(par)
  }
 }
 function contar(a){
  const por=Object.keys(tipos).map(k=>[k,[0,1].map(r=>[0,1].map(j=>a.filter(t=>t[k][r][j]).length))])
  return {n:a.length,lineas:new Set(a.map(t=>t.id)).size,controles:new Set(a.map(t=>t.id+'-'+t.sin.G)).size,...Object.fromEntries(por)}
 }
 const limpias=filas.filter(t=>t.estricta)
 const unicas=limpias.filter((t,i)=>limpias.findIndex(v=>v.id===t.id)===i)
 return {filas,primera:d?null:contar(unicas),sinDos:d?null:contar(limpias.filter(t=>t.x!==2)),total:contar(filas),final:contar(filas.filter(t=>!t.ant)),inicial:contar(filas.filter(t=>t.ant)),estricta:d?null:contar(filas.filter(t=>t.estricta))}
}
salida('vozSerieHP',{hash,tipos,datos:O.map(medir)})
