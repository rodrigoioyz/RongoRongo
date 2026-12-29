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

const valores=[13,27,110,200]
const entradas=require('./ordenFinales.json')
const clave=(s,letras)=>ok(s)?letras?s:nums(s).join('.'):null
function sondear(m,i,letras){
 const lista=new Set(entradas.casos[i].seq.flat().map(t=>t.coord))
 const sueltos=[],dentro=[]
 for(const t of todos(m)){
  if(!ok(t.s))continue
  const a=nums(t.s),p=situar(t)
  const campos=[t.iz,t.de,t.z].map(s=>clave(s,letras))
  if(a.length===1&&valores.includes(a[0]))sueltos.push({p,f:a[0],grafia:t.s,lista:lista.has(p),campos})
  if(a.length>1)for(let j=0;j<a.length;j++)if(valores.includes(a[j])){
   let hueco
   if(letras){
    const tr=t.s.split(/([.:])/)
    tr[2*j]='_'
    hueco=tr.join('')
   }else hueco=a.map((n,u)=>u===j?'_':n).join('.')
   dentro.push({p,f:a[j],grafia:t.s,j:j+1,hueco,campos})
  }
 }
 const contrastes=[]
 function cruzar(x,y,campo){
  const r=x.filter(t=>t.f===campo[0]),s=y.filter(t=>t.f===campo[1])
  return r.flatMap(a=>s.flatMap(b=>{
   const iguales=a.campos.map((u,k)=>u!==null&&u===b.campos[k])
   if(a.p===b.p)return []
   if(a.hueco!=null?a.hueco!==b.hueco:!iguales[0]&&!(iguales[1]&&iguales[2]))return []
   return [{a:a.p,b:b.p,misma:a.p.split('#')[0]===b.p.split('#')[0],lista:(+!!a.lista)+(+!!b.lista),iguales,marco:a.hueco??a.campos.map((z,k)=>iguales[k]?z:null)}]
  }))
 }
 for(const [u,x] of valores.entries())for(const y of valores.slice(u+1)){
  const par=[x,y]
  const cruces=cruzar(sueltos,sueltos,par),unidos=cruzar(dentro,dentro,par)
  const perfiles= [0,1,2].map(lista=>{
   const parte=cruces.filter(t=>t.lista===lista)
   const n=ix=>parte.filter(t=>ix.every(j=>t.iguales[j])).length
   const bases=[...new Set(parte.flatMap(t=>t.iguales[0]?[t.marco[0]]:[]))]
   return {lista,bases,iz:n([0]),izDe:n([0,1]),dosDe:n([1,2]),tres:n([0,1,2])}
  })
  contrastes.push({par,perfiles,cruces,unidos})
 }
 // Una ocurrencia se guarda una sola vez. En los cruces se retienen
 // las coordenadas y una máscara de coincidencias (anterior y dos posteriores).
 const parBreve=t=>[t.a,t.b,t.iguales.map(Number).join('')]
 const fichas=u=>u.map(t=>[t.p,t.grafia,...t.campos])
 return {i,letras,sueltos:fichas(sueltos),dentro:dentro.map(t=>[t.p,t.grafia,t.j,t.hueco,...t.campos]),
  contrastes:contrastes.map(t=>({par:t.par,perfiles:t.perfiles,cruces:t.cruces.map(parBreve),unidos:t.unidos.map(parBreve)}))}
}
const capas=[sondear(literal,0,true),...piezas.map((m,i)=>sondear(m,i,false))]
salida('vecinosFinales',{hashM,firmas,valores,capas})
