// B328–B331 · node baston/alcance021.js I.csv tablets.json [--verificar]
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

// B328. Pares apilados sin variación salvo la terminación. Se conserva la letra de cada componente.
const inventario=todos(literal)
const pares=inventario.filter(r=>ok(r.s)&&/^[^:.]+:[^:.]+(?:\.76)?$/.test(r.s))
const tI=pares.filter(r=>r.id[0]==='I')
const patrones=[...new Set(tI.filter(r=>r.s.endsWith('.76')).map(r=>r.s.slice(0,-3)))]
const contrastes=patrones.map(p=>({
 par:p,con:tI.filter(r=>r.s===p+'.76'),sin:tI.filter(r=>r.s===p),
 fuera:pares.filter(r=>r.id[0]!=='I'&&[p,p+'.76'].includes(r.s))
}))
const circulos=pares.filter(r=>nums(r.s).includes(21))
const apiladosI=inventario.filter(r=>r.id.startsWith('I')&&ok(r.s)&&r.s.startsWith('21:'))
const bases=apiladosI.filter(r=>r.s.endsWith('.76')).map(r=>{
 const base=r.s.slice(3)
 const simples=inventario.filter(t=>t.s===base&&t.id[0]==='I')
 return {...r,base,simples:simples.map(situar),con87:simples.filter(t=>t.de==='87').map(situar)}
})
// Revisar el grupo, no la mera presencia del número en el renglón. Las dos ediciones
// pueden permutar los elementos apilados e incluso escribir 440.76.11.
function versiones(m){
 const campos=todos(m).filter(r=>r.id[0]==='I'&&ok(r.s))
 const clave=s=>nums(s).sort((x,y)=>x-y).join(',')
 return contrastes.map(({par})=>{
  const busca=s=>campos.filter(r=>clave(r.s)===clave(s))
  return {par,con:busca(par+'.76'),sin:busca(par)}
 })
}
const ediciones=numericas.map(versiones)
// B329. Buscar la transmisión de la construcción 21:X.76 – 87 – Z y otras formas de ligar el círculo a Z.
// Solo admite el Z completo. Registra las dudas y los compuestos por separado.
const finales=[291,224,755]
const objetivo=s=>nums(s).some(x=>finales.includes(x))
const simple=s=>ok(s)&&finales.includes(+s)
const porFinal=piezas.map(m=>{
 const marcas=todos(m).filter(r=>nums(r.s).includes(21))
 return {
  enGrupo:marcas.filter(r=>objetivo(r.s)),
  inmediato:marcas.filter(r=>simple(r.de)),
  con87:marcas.filter(r=>r.de==='87'&&simple(r.z)),
  resto:marcas.filter(r=>objetivo(r.de)&&!simple(r.de)||objetivo(r.z)&&!(r.de==='87'&&simple(r.z)))
 }
})
// B330. Sustituir SOLO el componente 21. La clase 21 puede llevar letras.
// Mismos dos vecinos legibles, mismo número, orden y uniones de los demás componentes.
function sustituir(m){
 const campo=todos(m).filter(r=>[r.iz,r.s,r.de].every(ok))
 const blancos=campo.filter(r=>nums(r.s).length>=2&&nums(r.s).includes(21))
 const cambios=[]
 for(const a of blancos){
  const u=a.s.split(/([.:])/)
  for(const b of campo){
   if(a.iz!==b.iz||a.de!==b.de||b.s===a.s)continue
   const v=b.s.split(/([.:])/)
   if(u.length!==v.length)continue
   const dif=u.flatMap((s,i)=>s===v[i]?[]:[i])
   if(dif.length!==1||dif[0]%2)continue
   const j=dif[0]
   if(n(u[j])===21&&n(v[j])!==21)cambios.push({a,b,pos:j/2+1,por:v[j]})
  }
 }
 return {evaluables:blancos.map(situar),cambios}
}
const sustituciones=piezas.map(sustituir)
// B331. Ocultar el segundo componente del par superpuesto sin exigir que contenga 21.
// La figura a la izquierda debe repetirse arriba. Control de unicidad. La inversión en D2
// se maneja exigiendo pertenencia al par, sin pretender reconstruir el orden vertical.
function repetido(m,literal){
 const filas=todos(m).filter(r=>ok(r.s)&&ok(r.iz)&&ok(r.de)&&nums(r.s).length===2&&
  (literal?r.s.includes(':')&&partes(r.s)[0]===r.iz:partes(r.s).includes(r.iz)))
 const posibles=todos(m).filter(r=>ok(r.s)&&ok(r.iz)&&ok(r.de)&&/^[^:.]+:[^:.]+$/.test(r.s))
 const claves=[...new Set(filas.map(r=>r.iz+'|'+r.de))]
 const grupos=claves.map(k=>filas.filter(r=>r.iz+'|'+r.de===k))
 return {n:filas.length,detalle:literal?filas:undefined,pares:literal?posibles.length:undefined,inferior:literal?posibles.filter(r=>nums(r.s)[1]===21):undefined,con70:filas.filter(r=>r.de==='70'),distintos:grupos.filter(g=>new Set(g.map(r=>r.s)).size>1)}
}
const dobles=piezas.map((m,i)=>repetido(m,!i))
const limites=piezas.map(m=>todos(m).filter(t=>t.id[0]==='G'&&nums(t.s).includes(21)&&nums(t.s).includes(700)||t.id.startsWith('I')&&['21.90','90.21','21h','95.0.0','7.0'].includes(t.s)))
const posS=piezas.map(m=>todos(m).filter(r=>r.id[0]==='S'&&r.de==='70'&&nums(r.iz).includes(90)))
salida('alcance021',{hashM,firmas,contrastes,circulos,bases,ediciones,porFinal,sustituciones,dobles,limites,posS})
