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

const txt=x=>nums(x).join('.')
const orden=['P','Q','H']
function extraer(m,letra){
 const linea=m.find(([id])=>id[0]===letra&&/^[PQH][ar]5$/.test(id))
 const anadir=letra==='H'?[m.find(([id])=>id===linea[0].slice(0,2)+'6')]:[]
 const cadena=[linea,...anadir].flatMap(([id,g])=>g.map((s,i)=>({s,l:id+'#'+(i+1)})))
 const ini=cadena.findIndex(x=>txt(x.s)==='554')
 assert.ok(ini>=0)
 assert.deepEqual(cadena.slice(ini+1,ini+3).map(t=>txt(t.s)),['15','22'])
 const filas=[]
 for(let j=ini+3;txt(cadena[j].s)!=='8';j+=4){
  const e=cadena.slice(j,j+4)
  const fila=e.map(x=>x.s)
  assert.ok(fila.every(ok))
  assert.deepEqual(fila.slice(-2).map(txt),['15','22'])
  filas.push({coord:e[1].l,fila,fin:txt(fila[1])})
 }
 return filas
}
const vistas={
 final:t=>t.fin,
 cuerpo:t=>t.fila.slice(0,2).map(txt).join('-'),
 finalCierre:t=>t.fila.slice(1).join('-'),
 todo:t=>t.fila.join('-')
}
// Cada columna consume una entrada de cualquier subconjunto no vacío.
// Un par vacío cuesta cero. Signos distintos cuestan w. Un vacío cuesta uno.
// Se conserva el número de alineaciones por vector de costes y por
// conjunto de emparejamientos de interés, más un ejemplo de cada clase.
function resolver(seq,clave){
 const indices=[0,0,0],ruta=[],celdas=new Map()
 const pares=[[0,1],[0,2],[1,2]],objetivos=['27','110','200']
 const valores=seq.map(r=>r.map(clave))
 let total=0
 function ir(vacios,cambios,bits){
  const activos=indices.reduce((a,k,i)=>a|(k<seq[i].length?1<<i:0),0)
  if(!activos){
   total++
   const columnas=ruta.length
   const codigo=[vacios,cambios,bits,columnas].join(',')
   if(!celdas.has(codigo))celdas.set(codigo,{vacios,cambios,bits,columnas,n:0,ruta:[...ruta]})
   celdas.get(codigo).n++
   return
  }
  for(let mascara=activos;mascara>0;mascara=(mascara-1)&activos){
   let v=0,c=0,b=bits
   for(const [u,z] of pares){
    const a=!!(mascara&(1<<u)),d=!!(mascara&(1<<z))
    if(a!==d)v++
    if(a&&d){
     if(valores[u][indices[u]]!==valores[z][indices[z]])c++
     const x=seq[u][indices[u]].fin,y=seq[z][indices[z]].fin
     const k=objetivos.indexOf(x==='13'?y:y==='13'?x:'')
     if(k>=0)b|=1<<k
    }
   }
   ruta.push(mascara)
   for(let i=0;i<3;i++)if(mascara&(1<<i))indices[i]++
   ir(vacios+v,cambios+c,b)
   for(let i=0;i<3;i++)if(mascara&(1<<i))indices[i]--
   ruta.pop()
  }
 }
 ir(0,0,0)
 function pintar(t){
  const cursor=[0,0,0]
  return t.ruta.map(mask=>orden.map((_,i)=>mask&(1<<i)?seq[i][cursor[i]++].fin:null))
 }
 function minimos(costo,filtro=()=>true){
  const sel=Array.from(celdas.values()).filter(filtro)
  const min=Math.min(...sel.map(costo))
  const top=sel.filter(x=>costo(x)===min)
  const n=top.reduce((a,x)=>a+x.n,0)
  return {min,n,con:objetivos.map((_,i)=>top.reduce((a,x)=>a+(x.bits&(1<<i)?x.n:0),0)),ejemplo:pintar(top[0])}
 }
 const supersecuencia=minimos(x=>x.columnas,x=>x.cambios===0)
 const costes=[0.5,1,1.5,2,3].map(w=>{
  const costo=x=>x.vacios+x.cambios*w
  const opt=minimos(costo)
  const extra=objetivos.map((_,i)=>minimos(costo,x=>x.bits&(1<<i)).min-opt.min)
  return {w,...opt,extra}
 })
 return {total,objetivos,supersecuencia,costes}
}
const casos=piezas.map((m,i)=>{
 const seq=orden.map(x=>extraer(m,x))
 const grupos=Object.keys(vistas).filter(c=>i===0||['final','cuerpo'].includes(c))
 const modos=Object.fromEntries(grupos.map(k=>[k,resolver(seq,vistas[k])]))
 return {seq,modos}
})

// Control condicional. Reordenar solo el interior de cada copia sin
// alterar sus integrantes. Se cuentan órdenes de los tipos distintos.
function perm(a){
 if(a.length===0)return [[]]
 return a.flatMap((v,k)=>perm(a.filter((_,j)=>j!==k)).map(x=>[v,...x]))
}
function control(seq){
 const f=seq.map(r=>r.map(x=>x.fin))
 const universo=[...new Set(f.flat())]
 assert.equal(universo.length,5)
 const conjuntos=f.map(r=>new Set(r))
 const opciones=perm(universo)
 const compatible=new Map()
 const llave=a=>a.map(x=>x.join('/')).join('|')
 for(const p of opciones){
  const proyeccion=llave(conjuntos.map(c=>p.filter(x=>c.has(x))))
  if(!compatible.has(proyeccion))compatible.set(proyeccion,[])
  compatible.get(proyeccion).push(p)
 }
 const distribucion={}
 for(const a of perm(f[0]))for(const b of perm(f[1]))for(const c of perm(f[2])){
  const n=compatible.get(llave([a,b,c]))?.length||0
  distribucion[n]=(distribucion[n]||0)+1
 }
 return {distribucion,observados:compatible.get(llave(f))}
}
const permutaciones=casos.map(u=>control(u.seq))
salida('ordenFinales',{hashM,firmas,orden,casos,permutaciones})
