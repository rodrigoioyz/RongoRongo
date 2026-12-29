// B335–B340 · node baston/variantes13.js I.csv tablets.json [--verificar]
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
// La atribución se hizo por la línea impresa, no por el valor 13 de las matrices.
// Páginas impresas de Barthel, 1958. La última cifra es el campo de los inventarios con letras.
const fuente=[
 ['Br5',48,4,'V13'],['Bv3',49,42,'13.3'],['Cb2',52,26,'379.13'],['Cb2',52,27,'379.13'],
 ['Er4',54,10,'V13'],['Ev6',56,35,'V13'],['I3',71,30,'V13'],['I5',71,7,'V13'],
 ['I5',72,115,'V13'],['I6',72,65,'V13'],['I13',74,48,'13'],['I13',74,136,'13?']
].map(([id,pag,k,forma])=>{
 const r=todos(literal).find(r=>r.id===id&&r.k===k)
 assert.equal(forma.replace('V',''),r.s)
 return {...r,pag,forma}
})
const claves=[...new Set(fuente.filter(t=>!t.id.startsWith('I')).map(t=>t.id))]
const variante=id=>fuente.find(t=>t.id===id).forma==='V13'
const sinResto=piezas.map(m=>todos(m).filter(t=>nums(t.s).includes(13)))
const unica=a=>[...new Set(a)].sort((a,b)=>a-b)
const cruces=c=>[...new Set(c.map(t=>t.id[0]))].sort()
function examinar(o){
 const lineas=capa(o)
 const con13=lineas.filter(t=>t.g.some(u=>u.includes(13)))
 assert.deepEqual(con13.map(t=>t.id).sort(),[...claves].sort())
 const info=con13.map(({id,g,filas})=>{
  const w=filas.map(f=>f.voz)
  const grupos=g.flatMap((u,i)=>u.includes(13)?[{k:i+1,u,p:1+Math.floor((i+.5)*w.length/g.length)}]:[])
  return {id,v:variante(id),n:w.length,G:g.length,grupos,w}
 })
 const resumen=info.map(({w,...a})=>a)
 const celdas=[]
 for(const omitir of ['','B','C','E'])for(const simple of [true,false])for(const v of [true,false]){
  const q=info.filter(t=>t.id[0]!==omitir&&t.v===v).flatMap(t=>t.grupos.filter(g=>(g.u.length===1)===simple).map(g=>({id:t.id,k:g.k})))
  celdas.push({omitir,simple,v,n:q.length,lineas:[...new Set(q.map(x=>x.id))],objetos:cruces(q)})
 }
 const lexico=[13,32,34,101,122,129].map(signo=>{
  const casos=lineas.filter(t=>t.g.some(g=>g.includes(signo)))
  return {signo,n:casos.length,segmentos:casos.reduce((n,r)=>n+r.filas.length,0),
    poporo:casos.filter(t=>t.filas.some(s=>s.voz.includes(288))).map(t=>t.id),ids:casos.map(t=>t.id)}
 })
 const puu=lineas.flatMap(t=>t.filas.flatMap(s=>s.voz.includes(234)?[{id:t.id,W:s.W,voz:s.voz}]:[]))
 // Solo los códigos presentes en todas las líneas de una clase y en ninguna de la otra.
 // Comparar todas las particiones de dos frente a tres, sin romper Cb2.
 const particiones=[]
 for(let i=0;i<info.length;i++)for(let j=i+1;j<info.length;j++){
  const a=info.filter((_,k)=>k===i||k===j),b=info.filter(t=>!a.includes(t))
  function exclusivos(u,v){
   const cod=unica(u[0].w.flat()).filter(c=>u.every(t=>t.w.flat().includes(c))&&v.every(t=>!t.w.flat().includes(c)))
   return cod.map(c=>{
    const sitios=u.map(t=>{
     const W=t.w.flatMap((s,k)=>s.includes(c)?[k+1]:[])
     const d=Math.min(...t.grupos.flatMap(g=>W.map(w=>Math.abs(w-g.p))))
     return {id:t.id,W,d}
    })
    return {c,sitios,cubre2:sitios.every(t=>t.d<=2)}
   })
  }
  particiones.push({dos:a.map(t=>t.id),real:a.every(t=>!t.v),dosSolo:exclusivos(a,b),tresSolo:exclusivos(b,a)})
 }
 // Relajación. Admitir apariciones fuera de la ventana de los rivales. Exigir
 // presencia por línea (basta una de las dos repeticiones de Cb2).
 const local=[]
 for(const radio of [0,1,2,3])for(const v of [true,false]){
  const t=info.filter(t=>t.v===v),otros=info.filter(t=>t.v!==v)
  const ventana=t=>unica(t.w.flatMap((s,i)=>t.grupos.some(g=>Math.abs(i+1-g.p)<=radio)?s:[]))
  const comun=ventana(t[0]).filter(c=>t.every(l=>ventana(l).includes(c)))
  const propio=comun.filter(c=>otros.every(l=>!ventana(l).includes(c)))
  local.push({radio,v,comun,propio})
 }
 return {resumen,celdas,lexico,puu,particiones,local}
}
const oral=O.map(examinar)
// Control post hoc de 1.63, elegido al ver H/P/Q. No se presupone orientación.
function contacto(m){
 const filas=todos(m)
 const eje=filas.filter(t=>t.s==='1.63')
 const toca=eje.filter(t=>[t.iz,t.de].some(u=>ok(u)&&nums(u).includes(6)))
 const centro=filas.filter(t=>ok(t.s)&&nums(t.s).includes(13)&&nums(t.s).includes(6))
 const k=filas.filter(t=>['K','G'].includes(t.id[0])&&t.iz==='203'&&nums(t.s).includes(6))
 return {n:eje.length,eje,toca,centro,k}
}
const contacto163=piezas.map(contacto)
const sin13=O.map(o=>capa(o).flatMap(({id,g,filas})=>g.flatMap((s,i)=>{
 if(s.join('.')!=='1.63')return []
 const p=1+Math.floor((i+.5)*filas.length/g.length)
 return [{id,G:i+1,p,hay13:g.flat().includes(13),henua:filas.filter(t=>t.voz.includes(6)&&Math.abs(t.lectura-p)<=1).map(t=>t.W)}]
})))
// B339. Control de posición y no reutilización para el código oral 5, elegido después de B338.
function controlKi(o){
 const lineas=capa(o)
 const blancos=[],otros=[]
 for(const {id,filas:f,g} of lineas)for(const [i,a] of g.entries()){
  const p=1+Math.floor((i+.5)*f.length/g.length)
  const v=f.filter(r=>Math.abs(r.lectura-p)<=1)
  const w=c=>v.filter(r=>c.every(k=>r.voz.includes(k))).map(r=>r.W)
  const fila={id,G:i+1,a,p,restan:g.length-i,ki:w([5]),h:w([6]),kh:w([5,6])}
  if(a.includes(13))blancos.push(fila)
  if(!claves.includes(id)&&fila.restan<=3&&a.length===2&&a.every(t=>t>0))otros.push(fila)
 }
 const conH=otros.filter(t=>t.h.length),conKH=otros.filter(t=>t.kh.length)
 const renglones=lineas.filter(t=>!claves.includes(t.id)).flatMap(t=>{
  const f=t.filas.slice(-4).filter(r=>r.voz.includes(6))
  return f.length?[{id:t.id,h:f.map(t=>t.W),kh:f.filter(r=>r.voz.includes(5)).map(t=>t.W)}]:[]
 })
 const sitios=new Set(blancos.filter(r=>r.a.length>1).flatMap(r=>r.kh.map(w=>r.id+'#'+w)))
 return {blancos,distintos:[...sitios],n:otros.length,conH,conKH,renglones}
}
const ki=O.map(controlKi)
salida('variantes13',{hashM,firmas,fuente,sinResto,oral,contacto163,sin13,ki})
