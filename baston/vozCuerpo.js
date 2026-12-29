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

// La misma línea y el mismo acompañante, con todos los componentes identificados.
const unico=a=>[...new Set(a)]
const voces=(f,p,r)=>unico(f.filter(t=>Math.abs(t.lectura-p)<=r).flatMap(t=>t.voz)).sort((a,b)=>a-b)
function parejas(o){
 const pares=[],con22=[],aislados=[]
 for(const {id,g,filas:f} of capa(o)){
  const grupos=[]
  for(const [j,a] of g.entries()){
   if(!a.length||a.includes(0)||a.includes(999))continue
   for(const [k,x] of a.entries())if(x===200||x===300){
    const p=1+Math.floor((j+.5)*f.length/g.length)
    const molde=a.map((v,i)=>i===k?'*':v).join('.')
    const r={id,G:j+1,a:a.join('.'),x,molde,W:f[p-1].W,p,voz:f[p-1].voz,vecina:voces(f,p,1)}
    grupos.push(r)
    if(molde==='*.22'){
      const tag=f.filter(t=>t.voz.includes(28)).map(t=>t.lectura)
      con22.push({...r,tag,dist:tag.length?Math.min(...tag.map(w=>Math.abs(w-p))):null})
    }
   }
   if(a.includes(13)||a.includes(110))aislados.push({id,G:j+1,a:a.join('.')})
  }
  for(const a of grupos.filter(t=>t.x===200))for(const b of grupos.filter(t=>t.x===300)){
   if(a.molde!==b.molde||a.G===b.G)continue
   pares.push({id,molde:a.molde,a,b})
  }
 }
 // Para cada radio, un término debe estar en el lado elegido y ausente en el contrario.
 const repetidas=[]
 for(const lado of ['a','b'])for(const campo of ['voz','vecina']){
  const porCodigo=new Map()
  for(const t of pares){
   const otro=lado==='a'?'b':'a'
   for(const c of unico(t[lado][campo]))if(!t[otro][campo].includes(c)){
    if(!porCodigo.has(c))porCodigo.set(c,new Set())
    porCodigo.get(c).add(t.id)
   }
  }
  repetidas.push({lado,campo,codigos:[...porCodigo].filter(([c,l])=>l.size>=2).map(([c,l])=>[c,[...l]])})
 }
 const control=[200,300].map(x=>{
  const a=con22.filter(t=>t.id!=='Ev6'&&t.x===x)
  return {x,n:a.length,hasta:[0,1,2,3,4].map(r=>a.filter(t=>t.dist!==null&&t.dist<=r).length)}
 })
 return {pares,repetidas,con22,control,aislados}
}
// Er5. Ensayar las lecturas sin completar el hueco de la matriz.
function keiti(o){
 const lineas=capa(o)
 const {g,filas:f}=lineas.find(t=>t.id==='Er5')
 const datos=f.filter(t=>t.W>=42&&t.W<=49)
 const rec=c=>f.filter(t=>t.voz.includes(c)).map(t=>t.W)
 const garu=rec(688),kotia=rec(86)
 assert.deepEqual(garu,[42,44,46,48]);assert.deepEqual(kotia,[47,49])
 assert.deepEqual(g.slice(36,41),[[300,53],[200,53],[17],[53],[17]])
 const variantes=[]
 for(const con36 of [false,true]){
  const objetivos=[...(con36?[36]:[]),37,38,39,40,41],mapas=[]
  function recorre(i,a){
   if(i===objetivos.length){mapas.push(a);return}
   const G=objetivos[i],w=(G===39||G===41)?kotia:garu
   for(const W of w)if(W>(a.at(-1)?.W??0))recorre(i+1,[...a,{G,W}])
  }
  recorre(0,[])
  variantes.push({con36,mapas})
 }
 const otros=lineas.filter(t=>t.id!=='Er5')
 const fuera={grupos53:otros.flatMap(t=>t.g).filter(a=>a.includes(53)).length,
   lineas53:otros.filter(t=>t.g.some(a=>a.includes(53))).length,
   garu:otros.flatMap(t=>t.filas).filter(t=>t.voz.includes(688)).length}
 return {g:g.slice(33,42),datos,variantes,fuera}
}
// H y P. Las posiciones se definen desde la terminación del bloque, sin usar 200.
function tres(m){
 return m.filter(([id])=>/^H[vcb]6$|^P[vb]8$/.test(id)).map(([id,g])=>{
  const j=g.findIndex((s,i)=>[16,17].includes(+s)&&nums(g[i-1]).includes(53))
  assert.ok(j>0)
  const posiciones=g.flatMap((s,i)=>i<j&&nums(s).includes(53)?[i]:[]).slice(-3)
  const bases=posiciones.map(i=>{
   const a=nums(g[i])
   return {G:i+1,s:g[i],base:a.length===1?g[i-1]:a.slice(0,-1).join('.'),unida:a.length>1}
  })
  return {id,bases,fin:g[j],sigue:g.slice(j+1,j+4)}
 })
}
const estudio=O.map(o=>({...parejas(o),er5:keiti(o)}))
salida('vozCuerpo',{hashM,firmas,estudio,paralelos:piezas.map(tres)})
