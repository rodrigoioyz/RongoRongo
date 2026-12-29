// B07. node baston/inicios530.js [--verificar]
// Lee la matriz como datos, sin evaluar el programa fuente.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const inicio = g => leg(g) && g.length>1 && g.at(-1)===76
const texto = g => g?.map(x=>String(x).padStart(3,'0')).join('.') || '_'
// Cada grupo legible con al menos dos componentes y 076 al final se toma como posible inicio.
// No se usan los signos intermedios para emparejar, salvo por su legibilidad y el 076 aislado.
const clave = (a,b)=>a+'|'+b
const distintos = a=>[...new Set(a)].sort()
function buscar(ed,parar076){
  const pares=[],inventario={}
  for(const [l,G] of ed){
    const pieza=l[0]
    inventario[pieza]??={inicios:0,pares:0}
    let i=-1
    for(const [j,y] of G.entries()){
      if(!leg(y)||(parar076&&texto(y)==='076')){i=-1;continue}
      if(!inicio(y))continue
      inventario[pieza].inicios++
      if(i>=0){
        inventario[pieza].pares++
        pares.push({l,g:i+1,h:j+1,a:texto(G[i]),b:texto(y),entre:G.slice(i+1,j).map(texto)})
      }
      i=j
    }
  }
  const I=pares.filter(p=>p.l[0]==='I'),T=pares.filter(p=>p.l[0]==='T')
  const tipos=A=>distintos(A.map(p=>clave(p.a,p.b)))
  const directos=tipos(T).filter(k=>tipos(I).includes(k))
  const inversos=tipos(T).filter(k=>{const [a,b]=k.split('|');return a!==b&&tipos(I).includes(clave(b,a))})
  const repertorio=distintos(ed.filter(([l])=>l[0]==='I').flatMap(([,G])=>G.filter(inicio).map(texto)))
  const elegibles=tipos(T).filter(k=>{const [a,b]=k.split('|');return a!==b&&[a,b].every(s=>repertorio.includes(s))})
  const objetivo=pares.filter(p=>[p.a,p.b].sort().join('|')==='023.076|430.076')
  const piezas=distintos(pares.map(p=>p.l[0]))
  const global=distintos(pares.filter(p=>p.a<p.b&&pares.some(q=>q.l[0]!==p.l[0]&&p.a===q.b&&p.b===q.a)).map(p=>clave(p.a,p.b)))
  const otros=pares.filter(p=>p.l[0]!=='I'&&p.a!==p.b&&repertorio.includes(p.a)&&repertorio.includes(p.b))
  const orientaciones=otros.map(p=>({...p,igual:I.filter(q=>q.a===p.a&&q.b===p.b).map(q=>[q.l,q.g,q.h]),
    inverso:I.filter(q=>q.a===p.b&&q.b===p.a).map(q=>[q.l,q.g,q.h])}))
  const ubicaciones=pares.filter(p=>global.includes([p.a,p.b].sort().join('|')))
  const biblio=pares.filter(p=>p.l[0]==='I'&&T.some(t=>(p.a===t.b&&p.b===t.a)||(p.a===t.a&&p.b===t.b)))
  return {inventario,conPares:piezas,tiposI:tipos(I).length,tiposT:tipos(T).length,elegibles,directos,inversos,
    objetivo,paresT:T,coincidenciasI:biblio,total:pares.length,global,ubicaciones,orientaciones}
}
const salida={sha256}
for(const [i,ed] of M.entries())salida['D'+(i+1)]={estricto:buscar(ed,true),admite076:buscar(ed,false)}
if(process.argv.includes('--verificar')){
  assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'inicios530.json'),'utf8')))
  console.log('B07 · inicios consecutivos y comparación sin filtrar el centro verificados')
}else console.log(JSON.stringify(salida,null,2))
