'use strict'
// Validar dos exportaciones completas y registrar cada desacuerdo antes de adjudicar.
// Se comparte la función de orden con el HTML para evitar claves distintas.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync(__dirname+'/panel.html','utf8')
const scripts=[...html.matchAll(/<script[^>]*>([\s\S]+?)<\/script>/g)].map(x=>x[1])
assert.equal(scripts.length,2)
new vm.Script(scripts.join('\n'))
const {sha,ventanas,validar}=vm.runInNewContext(scripts[0]+'\n;({sha,ventanas,validar})')
function decodificar(r,t){
 validar(r,t,true)
 return ventanas(t).map((v,i)=>({...v,orden:i+1,estado:r.filas[i]==='incierto'?'incierto':'evaluado',
  marcas:r.filas[i]==='incierto'?[]:r.filas[i].map(m=>({x:v.x+m.x,tipo:m.tipo}))}))
}
const clave=v=>v.id+'@'+v.x
function cotejar(a,b){
 const izq=decodificar(a,'A'),der=new Map(decodificar(b,'B').map(t=>[clave(t),t]))
 const n={ventanas:0,ambasEvaluadas:0,ambasSin:0,soloA:0,soloB:0,ambasCon:0,incertidumbre:0}
 const detalle=izq.map(u=>{
  const v=der.get(clave(u))
  n.ventanas++
  const k=u.estado==='incierto'||v.estado==='incierto'?'incertidumbre':u.marcas.length?v.marcas.length?'ambasCon':'soloA':v.marcas.length?'soloB':'ambasSin'
  n[k]++;n.ambasEvaluadas+=+(k!=='incertidumbre')
  return {id:u.id,x:u.x,clase:k,A:u,B:v}
 })
 const discrepancias=detalle.filter(v=>v.clase!=='ambasSin')
 return {n,discrepancias,detalle}
}
function prueba(){
 const vacio=turno=>({turno,sha,version:1,filas:Array.from({length:882},()=>[])})
 const a=vacio('A'),b=vacio('B'),u=ventanas('A'),v=ventanas('B')
 for(const w of [u,v]){
  assert.equal(new Set(w.map(clave)).size,882)
  assert(w.every(t=>t.x%45===0&&t.x>=0&&t.x+45<=2835&&t.y>=0&&t.y+41<=617))
 }
 assert.notEqual(clave(u[0]),clave(v[0]))
 const j=v.findIndex(t=>clave(t)===clave(u[0]))
 a.filas[0]=[{x:44,tipo:'clara'}];b.filas[j]=[{x:43,tipo:'dudosa'}]
 a.filas[1]='incierto';a.filas[2]=[{x:1,tipo:'clara'}]
 const {n,detalle}=cotejar(a,b)
 assert.equal(n.ambasCon,1);assert.equal(n.soloA,1);assert.equal(n.incertidumbre,1);assert.equal(n.ambasSin,879)
 assert.equal(detalle[0].A.marcas[0].x,detalle[0].B.marcas[0].x+1)
 assert.throws(()=>cotejar(b,a))
 a.filas[0]=null;assert.throws(()=>cotejar(a,b))
 a.filas[0]=[{x:45,tipo:'clara'}];assert.throws(()=>cotejar(a,b))
 return 'Controles sintéticos correctos. No hay observaciones humanas en esta prueba.'
}
if(require.main===module){
 const [a,b]=process.argv.slice(2)
 const leer=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''))
 if(a==='--prueba')console.log(prueba())
 else if(a==='--posiciones')console.log(JSON.stringify({sha,A:ventanas('A'),B:ventanas('B')},null,2))
 else if(a&&b)console.log(JSON.stringify(cotejar(leer(a),leer(b)),null,2))
 else throw Error('Indique trazos-A.json trazos-B.json, --prueba o --posiciones')
}
module.exports={prueba,cotejar,sha,ventanas,validar,scripts}
