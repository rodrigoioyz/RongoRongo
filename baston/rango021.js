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

// B351–B353. Las cifras se leen en el orden de la fuente. No se
// determina el orden hablado de los componentes dentro del grupo.
const fin76=s=>ok(s)&&nums(s).at(-1)===76
const pos=(id,j)=>id+'#'+(j+1)
function casos(m){
 const obj=m.filter(([id])=>id.startsWith('I'))
 const secos=[],inicios=[],candidatos=[],puentes=[]
 for(const [id,g] of obj)for(const [j,s] of g.entries()){
  if(!ok(s))continue
  const a=nums(s),p=g[j-1],q=g[j+1],v=g[j+2]
  const f={l:pos(id,j),s,p,q,v}
  if(a.includes(21)){
   const tipo=a.length===1?'solo':fin76(s)?'con76':'otro'
   secos.push({...f,tipo,prev76:fin76(p),doble:a.includes(90)&&fin76(s)&&ok(q)&&nums(q).includes(21)})
  }
  if(fin76(s)&&a.length>1&&a.includes(90)){
   const centro=ok(q)?nums(q):[]
   const reducida=centro.length===1&&[21,22].includes(centro[0])
   inicios.push({...f,n:a.length,marca:a.includes(21),otro:a.length>2&&!a.includes(21),reducida})
  }
  for(let u of [21,22]){
   if(!a.includes(u))continue
   const junto=a.some(t=>t>=530&&t<=539)
   const antes=a.length===1&&ok(q)&&nums(q).some(t=>t>=530&&t<=539)
   if(antes||junto)puentes.push({...f,u,antes,junto,prev76:fin76(p)})
  }
  let tipo=['530','20.10','10.79'].find(t=>a.join('.')===t)
  if(a.join('.')==='21.530'||a.join('.')==='22.530')tipo='530'
  if(!tipo)continue
  const junto=a.length===2&&a[1]===530
  const marca=junto?a[0]:ok(p)&&nums(p).length===1&&[21,22].includes(+nums(p)[0])?nums(p)[0]:0
  const ancla=marca&&!junto?g[j-2]:p
  candidatos.push({...f,tipo,marca,ancla,tras:fin76(ancla),directo:fin76(p),junto})
 }
 const matriz=['530','20.10','10.79'].map(tipo=>{
  const c=candidatos.filter(t=>t.tipo===tipo)
  return {tipo,n:c.length,tras:c.filter(t=>t.tras).length,directo:c.filter(t=>t.directo).length,
   marca21:c.filter(t=>t.tras&&t.marca===21).map(t=>t.l),marca22:c.filter(t=>t.tras&&t.marca===22).map(t=>t.l)}
 })
 return {secos,puentes,matriz,candidatos,inicios}
}
function pares(m,modo,pasar76){
 const datos=[],tramos=[]
 for(const [id,g] of m)if(id.startsWith('I')){
  let ultimo=null,seg=[]
  function cortar(){if(seg.length)tramos.push(seg);seg=[];ultimo=null}
  for(const [j,s] of g.entries()){
   if(!ok(s)){cortar();continue}
   if(!fin76(s))continue
   if(nums(s).length===1){if(!pasar76)cortar();continue}
   const a=partes(s).slice(0,-1),marca=a.filter(x=>n(x)===21)
   if(marca.length&&(marca.length!==1||a.length!==2||marca[0]!=='21')){cortar();continue}
   const b=a.filter(x=>n(x)!==21)
   assert.ok(modo!=='literal'||!marca.length||/^21[:.]/.test(s))
   const base=modo==='literal'?s.replace(/^21[:.]/,''):b.map(n).join('.')
   const r={l:pos(id,j),base,s,m:+(marca.length>0)}
   if(ultimo)datos.push({a:ultimo,b:r,patron:''+ultimo.m+r.m,clave:ultimo.base+'–'+base})
   seg.push(r);ultimo=r
  }
  cortar()
 }
 const distintas=datos.filter(t=>t.a.base!==t.b.base)
 const conMarca=datos.filter(t=>t.patron!=='00')
 const pares=distintas.flatMap((t,i)=>distintas.slice(i+1).flatMap(u=>{
  if(t.clave!==u.clave||t.patron===u.patron)return []
  const tipo=t.patron==='11'&&u.patron==='00'||t.patron==='00'&&u.patron==='11'?'ambas':
     ['01','10'].includes(t.patron)&&['01','10'].includes(u.patron)?'traslado':'una'
  return [{tipo,clave:t.clave,p:t.patron,q:u.patron,origen:[t.a.l,t.b.l],otra:[u.a.l,u.b.l]}]
 }))
 const firmas=[...new Set(distintas.map(t=>t.clave))]
 const repiten=firmas.filter(s=>distintas.filter(t=>t.clave===s).length>1)
 const todas=tramos.flat(),insignias=todas.filter(t=>t.m)
 const bases=[...new Set(insignias.map(t=>t.base))].map(base=>({base,con:insignias.filter(t=>t.base===base).length,sin:todas.filter(t=>t.base===base&&!t.m).length}))
 return {modo,pasar76,n:todas.length,bases,vecinas:datos.length,distintas:distintas.length,repiten,conMarca,pares}
}
const recuento=piezas.map(casos)
const series=[literal,...piezas].map((m,i)=>[false,true].map(s=>pares(m,i?'numeros':'literal',s)))
salida('rango021',{hashM,firmas,recuento,series})
