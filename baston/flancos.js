// B194–195. Desde la raíz, node baston/flancos.js I.csv tablets.json [--verificar]
'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
const hash=s=>require('node:crypto').createHash('sha256').update(s).digest('hex')
function read(path){return fs.readFileSync(path,'utf8').replace(/\r\n/g,'\n').trimEnd()}
const csv=read(process.argv[2]),raw=read(process.argv[3])
const firmas=[hash(csv),hash(raw)]
assert.deepEqual(firmas,['b8d0db836598ac6709f2c39ce4e5a7c59ad5f4da12ee099c5b6507b4b6550e0d','92d1a2946e7325ad61345dc49706e74a0181dac6991b4c2a62e878c6f2cd098c'])
const lineas=[...csv.split('\n').map(l=>l.split(',')),...Object.values(JSON.parse(raw)).flatMap(Object.entries)]
const excl=['Aa2','Ab5','Ab6','Bv3','Cb4']
const signos=s=>(s.match(/\d+/g)||[]).map(Number)
const legible=s=>!!s && /^\d+[A-Za-z]*(?:[.:]\d+[A-Za-z]*)*$/.test(s)&&signos(s).every(n=>n>0&&n!==999)
const puro=s=>s.replace(/\d+/g,d=>String(+d))
const clave=s=>puro(s).replace(/[A-Za-z]+/g,'')
const probados=[],inciertos=[]
for(let [id,seq] of lineas){
 if(id.startsWith('Ia'))id='I'+Number(id.slice(2))
 const a=seq.replace(/\*$/,'').split('-').flatMap((s,i)=>{
  const v=s.match(/^(999[ht]?)\.(.+)$/)
  return (v?v.slice(1):[s]).map(g=>({g,k:i+1}))
 })
 for(const [i,{g,k}] of a.entries()){
  const iz=a[i-1]?.g??null,de=a[i+1]?.g??null
  if(!legible(g)||signos(g).length!==1){
   if(signos(g).length===1&&[90,95].includes(signos(g)[0]))inciertos.push({id,k,g,iz,de})
   continue
  }
  const n=signos(g)[0],f=g.includes('f'),ambos=legible(iz)&&legible(de)
  const vecinos=[iz,de].filter(legible),copia=vecinos.some(v=>signos(v).includes(n))
  const vf=vecinos.some(v=>v.includes('f'))
  const lit=ambos&&puro(iz)===puro(de),num=ambos&&clave(iz)===clave(de)
  probados.push({id,k,g,iz,de,n,f,ambos,copia,vf,lit,num})
 }
}
const interes=x=>[90,95].includes(x.n)
const grupo=probados.filter(x=>!excl.includes(x.id))
const I=x=>x.id[0]==='I',hpq=x=>'HPQ'.includes(x.id[0])
function partes(L){
 const res={}
 for(const n of [90,95])for(const f of [false,true]){
  const a=L.filter(x=>x.n===n&&x.f===f)
  res[n+(f?'f':'_')]=[a.length,...['ambos','copia','vf','lit','num'].map(y=>a.filter(x=>x[y]).length)]
 }
 return res
}
const limpio=grupo.filter(x=>x.ambos&&!x.copia)
const lat=x=>!I(x)&&!hpq(x)
const conteos={}
for(const [tag,filtro] of Object.entries({I,otras:x=>!I(x),sinHPQ:lat,HPQ:hpq})){
 const q=grupo.filter(filtro)
 conteos[tag]={todos:partes(q),dos:partes(q.filter(x=>x.ambos)),estrictos:partes(limpio.filter(filtro))}
}
// Comparar otras bases y letras con la misma regla, sin I ni HPQ.
const ctrl=limpio.filter(x=>lat(x)&&!interes(x))
const cruz=(L,test)=>[true,false].map(flag=>{const l=L.filter(x=>test(x)===flag);return [l.filter(x=>x.lit).length,l.length]})
const letras=[...new Set(ctrl.flatMap(x=>x.g.match(/[A-Za-z]/g)||[]))].sort()
const controles=Object.fromEntries(letras.map(c=>[c,cruz(ctrl,x=>x.g.includes(c))]))
const bases=[...new Set(ctrl.map(x=>x.n))].sort((a,b)=>a-b).map(n=>[n,...cruz(ctrl.filter(x=>x.n===n),x=>x.f)]).filter(([n,a,b])=>a[1]&&b[1])
const simetricos=limpio.filter(x=>interes(x)&&x.num).map(x=>x.id+'#'+x.k)
const datos={firmas,lineas:lineas.length,excl,conteos,controles,bases,simetricos,inciertos,casos:probados.filter(interes)}
if(process.argv.includes('--verificar')){
 assert.deepEqual(datos,require('./flancos.json'))
 console.log('OK flancos')
}else console.log(JSON.stringify(datos))
