// B102. node baston/mismoInicio.js I.csv [--verificar]
'use strict'
const assert=require('node:assert/strict')
const base=require('./fronteras513.js').calcular()
assert.deepEqual(base,require('./fronteras513.json'))
const num=s=>s.match(/\d{3}/g)??[]
const cierto=s=>!/[?!()]/.test(s)&&!num(s).includes('000')
const ini=s=>cierto(s)&&num(s).length>1&&num(s).at(-1)==='076'
const estricta=t=>ini(t.s[0])&&ini(t.x)&&!t.otras.length&&t.s.slice(1).every(s=>cierto(s)&&!num(s).includes('076'))
const metodos={propia:t=>!!t.m&&!t.unida,todas:t=>!!t.m,comunes:t=>!!t.impreso}
const suma=a=>a.reduce((p,q)=>p+q,0)
const rango=n=>Array.from({length:n},(_,i)=>i)
const red=x=>Number(x.toPrecision(12))
function comb(n,k){
 if(k<0||k>n)return 0
 let r=1
 for(let i=1;i<=Math.min(k,n-k);i++)r*= (n-i+1)/i
 return r
}
function dist(N,K,M){
 return rango(Math.min(M,K)+1).map(j=>comb(K,j)*comb(N-K,M-j)/comb(N,M))
}
function juntar(a,b){
 const z=Array(a.length+b.length-1).fill(0)
 for(const [i,v]of a.entries())for(const [j,w]of b.entries())z[i+j]+=v*w
 return z
}
function calcular(casos,m,n,estrato=t=>t.id){
 const filas=casos.filter(t=>n===0||t.n===n||t.n>=3)
 const grupos=new Map()
 for(const t of filas){
  const k=estrato(t)
  if(!grupos.has(k))grupos.set(k,[])
  grupos.get(k).push(t)
 }
 let d=[1]
 const detalle=[]
 for(const [id,g]of grupos){
  const N=g.length,K=g.filter(t=>t.n<3).length,M=g.filter(m).length,A=g.filter(t=>t.n<3&&m(t)).length
  d=juntar(d,dist(N,K,M))
  detalle.push({id,N,K,M,A})
 }
 assert.ok(Math.abs(suma(d)-1)<1e-9)
 const s=k=>suma(detalle.map(t=>t[k]))
 const N=s('N'),K=s('K'),M=s('M'),A=s('A')
 const esperanza=suma(detalle.map(f=>f.M*f.K/f.N))
 assert.ok(Math.abs(esperanza-suma(d.map((x,i)=>x*i)))<1e-8)
 return {N,K,M,A,largas:N-K,marcadasLargas:M-A,esperanza:red(esperanza),
  pMenos:red(suma(d.slice(0,A+1))),informativos:detalle.filter(f=>f.M&&f.K&&f.M<f.N&&f.K<f.N).length,detalle}
}
assert.deepEqual(dist(4,2,2),[1/6,4/6,1/6])
assert.deepEqual(juntar([.5,.5],[.5,.5]),[.25,.5,.25])

const modelos=require('./puestoZ.json').literal.varios.filter(t=>t.r.n===2).map(t=>t.r)
const literal=v=>v
function medir(estricto,key){
 const datos=base.limites.filter(t=>t.n>=2&&!t.otras.length&&(!estricto||estricta(t)))
 const clave=t=>t.s.slice(0,2).map(key).join(' – ')
 const dic=new Map()
 for(const t of datos){
  const par=clave(t)
  if(!dic.has(par))dic.set(par,[])
  dic.get(par).push(t)
 }
 const compartidas=[],tresFormas=[]
 const info=t=>({id:t.id,k:t.k,s:t.s,b:t.m,comun:!!t.impreso})
 const esRacha=t=>t.n>3&&key(t.s[1])!==key(t.s[2])&&t.s.slice(2).every(x=>key(x)===key(t.s[2]))
 for(const [par,a]of dic){
  const c=a.filter(t=>t.n===2),l=a.filter(t=>t.n>2)
  if(!c.length||!l.length)continue
  const sc=c.filter(metodos.comunes).length,sl=l.filter(metodos.comunes).length
  const signo=Math.sign(sl*c.length-sc*l.length)
  compartidas.push({par,signo,c:c.map(info),l:l.map(info)})
  if(l.some(esRacha)&&l.some(t=>t.n===3))tresFormas.push(par)
 }
 const porModelo=modelos.map(({id,k,x,y,z})=>{
  const par=[x,y].map(key).join(' – '),a=dic.get(par)||[]
  return {id,k,par,z,propio:a.some(t=>t.id==='I'+Number(id.slice(2))&&t.k===k),
    sinZ:a.filter(t=>t.n===2).map(info),unZ:a.filter(t=>t.n===3).map(info)}
 })
 const pares=datos.filter(t=>compartidas.some(p=>p.par===clave(t)))
 function resultado(m){
  const {detalle,...r}=calcular(pares,m,2,clave)
  const control=calcular(datos,m,2,clave)
  assert.ok(Math.abs(r.pMenos-control.pMenos)<1e-9)
  return r
 }
 return {n:datos.length,pares:dic.size,ambas:compartidas.length,
   mas:compartidas.filter(t=>t.signo===1).length,menos:compartidas.filter(t=>t.signo===-1).length,
   comunes:resultado(metodos.comunes),todas:resultado(metodos.todas),porModelo,tresFormas,compartidas}
}
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
assert.equal(require('node:crypto').createHash('sha256').update(src).digest('hex'),'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
// Control de la única coincidencia amplia con tres extensiones.
const variantes=M.map(ed=>ed.filter(([l])=>l.startsWith('I')).flatMap(([l,g])=>g.flatMap((q,i)=>
 q.join('.')==='90.76'&&g[i+1]?.join('.')==='71'?[{l,G:i+1,grupos:g.slice(i,i+6)}]:[])))
const resultados={sha256:base.sha256,variantes}
for(const estricto of [false,true])for(const normalizar of [false,true]){
 const k=(estricto?'estricto':'amplio')+(normalizar?'Numero':'Literal')
 resultados[k]=medir(estricto,normalizar?s=>num(s).join('.'):literal)
}
if(process.argv.includes('--verificar')){
 assert.deepEqual(resultados,require('./mismoInicio.json'))
 console.log('OK mismoInicio.json')
}else console.log(JSON.stringify(resultados))
