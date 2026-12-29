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

const hash=s=>require('node:crypto').createHash('sha256').update(s).digest('hex')
function read(path){return fs.readFileSync(path,'utf8').replace(/\r\n/g,'\n').trimEnd()}
const csv=read(process.argv[2]),raw=read(process.argv[3])
const firmas=[hash(csv),hash(raw)]
assert.deepEqual(firmas,['b8d0db836598ac6709f2c39ce4e5a7c59ad5f4da12ee099c5b6507b4b6550e0d','92d1a2946e7325ad61345dc49706e74a0181dac6991b4c2a62e878c6f2cd098c'])

const I=Object.fromEntries(csv.split('\n').map(l=>{let [k,s]=l.split(',');return [+k.slice(2),s.split('-')]}))
const T=JSON.parse(raw)
const nums=s=>(s?.match(/\d+/g)||[]).map(Number)
const ok=s=>!!s&&/^\d+[A-Za-z]*(?:[.:]\d+[A-Za-z]*)*$/.test(s)&&nums(s).every(n=>n&&n!==999)
const reg=s=>s?.replace(/\d+/g,n=>String(+n))
const literal=Object.entries(I).map(([l,G])=>['I'+l,G.map(reg)]).concat(Object.values(T).flatMap(t=>Object.entries(t).map(([id,s])=>[id,s.replace(/\*$/,'').split('-').map(reg)])))
const numericas=M.map(m=>m.map(([id,G])=>[id,G.map(a=>a.join('.'))]))

const todos=m=>m.flatMap(([id,G])=>G.map((s,i)=>({id,k:i+1,s,iz:G[i-1]??null,de:G[i+1]??null,z:G[i+2]??null})))
const piezas=[literal,...numericas]
const n=x=>+x.match(/^\d+/)[0]
const partes=x=>x.split(/[.:]/)
const situar=r=>r.id+'#'+r.k

const {capa}=require('./notasRecitado.js')

const ficha=require('./correcciones_G_reverso.json')
const previos=[[0,76],[0],[471],[1,0],[0,76],[0],[674,0],[0],[0]]
const clave=x=>x?.join('.')
const seguro=x=>!!x?.length&&x.every(t=>t>0&&t!==999)
const blancos=[13,110,200]
function aplicar(i,grado){
 const lineas=M[i].filter(([id])=>/^G[vb]/.test(id)).map(([id,g])=>[id,g.map(a=>a.slice())])
 const cambios=[]
 for(const [n,r] of ficha.correcciones.entries()){
  if(i+1!==r.edicion)continue
  const g=lineas.find(([id])=>id===r.linea)[1]
  const viejo=g[r.grupo-1]
  assert.deepEqual(viejo,previos[n])
  if(!grado||grado===1&&r.seguridad!=='alta')continue
  cambios.push({l:r.linea,j:r.grupo,de:viejo,a:r.nuevo})
  g[r.grupo-1]=r.nuevo.slice()
 }
 return {lineas,cambios}
}
function estudio(i,grado){
 const {lineas,cambios}=aplicar(i,grado)
 const signos=[],medios=[],retornos=[],truncos=[],dobles=[]
 for(const [id,g] of lineas){
  for(const [k,a] of g.entries()){
   const loc=id+'#'+(k+1),b=g[k+1],c=g[k+2]
   const t={loc,antes:clave(g[k-1]),grupo:clave(a),sigue:clave(b)}
   if(a.some(v=>blancos.includes(v)))signos.push(t)
   if(seguro(a)&&seguro(b)&&clave(a)===clave(c)&&clave(b)===clave(g[k+3])&&clave(a)!==clave(b))dobles.push(t)
   if(a.at(-1)!==76||a.length<2||!seguro(a))continue
   const x=a.slice(0,-1)
   const caso={loc,x:clave(x),y:clave(b),z:clave(c),yEntero:seguro(b)}
   if(clave(b)==='200'||clave(b)==='62.73'||clave(b)==='13'||clave(b)==='110')medios.push(caso)
   if(!seguro(c)){
    if(b&&seguro(b))truncos.push(caso)
    continue
   }
   if(x[0]===c[0]&&c.length===1)retornos.push({...caso,estricto:clave(x)===clave(c)})
  }
 }
 return {edicion:i+1,grado,cambios,signos,medios,retornos,truncos,dobles}
}
const ensayos=M.map((m,i)=>[0,1,2].map(g=>estudio(i,g)))
// Identificar la posición de los mismos centros gráficos en las otras piezas.
function exterior(m){
 const ventanas=[]
 for(const [id,g] of m)if(!/^G[vb]/.test(id))for(const [k,a] of g.entries()){
  if(!(seguro(a)&&a.length>=2&&a.at(-1)===76))continue
  const y=clave(g[k+1])
  if(!['13','110','200','62.73'].includes(y))continue
  const x=clave(a.slice(0,-1)),z=seguro(g[k+2])?clave(g[k+2]):null
  ventanas.push({l:id+'#'+(k+1),x,y,z})
 }
 return ventanas
}
const controles=M.map(exterior)
salida('capaG',{hashM,firmas,ensayos,controles})
