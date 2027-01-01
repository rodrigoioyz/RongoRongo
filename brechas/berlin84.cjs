'use strict'
// B1012 · node brechas/berlin84.cjs cotejo --verificar [--arbol=directorioO.json]
const {keys,m,val,tabla,assert}=require('./basesAccion.cjs')
const {capas}=require('../signo028/base.cjs')
const fs=require('node:fs')
const recortes=new Map([[1,17],[2,6],[3,10],[4,54],[5,89],[6,80],[7,80],[8,58],[9,36],[10,24],[11,10],[15,11],[18,4],[19,4],[20,6],[21,4],[23,2],[28,4]])
const num=(l,i)=>'Oa'+l+'-'+String(i).padStart(3,'0')
const todos=[...recortes].flatMap(([l,n])=>Array.from({length:n},(_,i)=>num(l,i+1)))
assert.equal(todos.length,499)
assert(keys.filter(k=>k[0]==='O').every(k=>todos.includes(k)))
const arbol=process.argv.find(a=>a.startsWith('--arbol='))
if(arbol){
 const tree=JSON.parse(fs.readFileSync(arbol.slice(8),'utf8').replace(/^\uFEFF/,''))
 assert.equal(tree.sha,'6e21e71ee5c20b27ba66050edbd22e5ab1f7c308')
 assert.equal(tree.truncated,false)
 assert.deepEqual(tree.tree.map(x=>x.path).sort(),todos.map(x=>x+'.png').sort())
 console.log('OK O, 499 PNG')
}
// Figura 7A. Cantidades impresas sin asignar a priori números Oa.
const visibles=[11,5,21,27,48,65,61,72,35,3,1,16,3,3,4,6,4,2]
assert.equal(visibles.reduce((a,b)=>a+b),387)
const lineas=Array.from({length:28},(_,j)=>{
 const n=j+1,id='Oa'+n,p=recortes.get(n)||0,k=keys.filter(x=>x.startsWith(id+'-'))
 const d=capas.D2.find(([l])=>l===id)[1]
 return {linea:id,png:p,registros:k.length,sin_registro:p-k.length,con_numero:k.filter(x=>val(x).split('.').some(t=>/^[1-9]\d*[a-z]*$/i.test(t)&&!t.startsWith('999'))).length,
  componentes_D2_validos:d.filter(t=>t.x>0&&t.x<999&&t.x!==128).length}
})
assert.equal(lineas.reduce((a,b)=>a+b.registros,0),321)
tabla('berlin84',lineas)
const marcas=[
 ['A',18,4,'contorno de pez invertido respecto a la lámina'],
 ['A',19,1,'dos cabezas distintas unidas por líneas curvas'],
 ['A',19,2,'dos trazos sobre un contorno redondeado'],
 ['A',19,3,'figura de cuello curvo y dos trazos a su izquierda'],
 ['A',20,4,'rombo con prolongaciones desiguales, invertido'],
 ['A',20,5,'cabeza en aspa y cuerpo estrecho, invertido'],
 ['A',21,1,'arco sobre un trazo quebrado'],
 ['B',15,2,'estrechamiento y trazos divergentes en el extremo superior'],
 ['B',15,5,'ángulos encadenados'],
 ['B',15,7,'pequeño ángulo de doble contorno'],
 ['B',15,8,'cruce de dos líneas'],
 ['C',28,2,'dos rombos y cruce central, invertido'],
 ['C',1,14,'extremo curvo abierto junto a trazos cortos'],
 ['D',1,15,'extremo bifurcado con varias incisiones breves'],
 ['D',1,16,'arco y figura con estrechamiento lateral'],
 ['D',1,17,'trazo residual oblicuo']
].map(([panel,l,i,rasgo])=>{
 const id=num(l,i)
 assert(todos.includes(id))
 return {panel,id,registro:Number(!!m[id]),RRC:val(id),conf:m[id]?.confidence??'NA',rasgo}
})
tabla('paneles84',marcas)
console.log('Vínculos propuestos',marcas.length,'sin registro',marcas.filter(x=>!x.registro).length)
