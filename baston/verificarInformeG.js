'use strict'
// B405. Cruces entre los resultados depositados. No altera los datos de las transcripciones.
const assert=require('node:assert/strict')
const g=require('./capaG.json'),a=require('./anclaAP.json'),b=require('./otraMano.json'),v=require('./vozCuerpo.json')
const h=require('./trazosHQ.json'),s=require('./controlesHQ.json'),f=require('./correcciones_G_reverso.json')
for(const d of [a,b,v]){
 assert.equal(d.hashM,g.hashM)
 assert.deepEqual(d.firmas,g.firmas)
}
assert.equal(f.observaciones.length,3)
assert.equal(f.correcciones.length,9)
assert.equal(f.correcciones.filter(t=>t.seguridad==='alta').length,6)
const negros=(r,q)=>r.retornos.filter(t=>q(t)).length
for(const i of [0,1]){
 const registro=g.ensayos[i]
 for(const [k,r] of registro.entries()){
  assert.equal(r.signos.length,13)
  assert.deepEqual(r.signos,registro[0].signos)
  assert.equal(r.retornos.length,5-i+Number(k>0))
  assert.equal(negros(r,t=>t.estricto),4+Number(k>0))
  assert.equal(negros(r,t=>t.estricto&&t.yEntero),4+Number(k>0&&i===1))
  assert.deepEqual(r.retornos.filter(t=>t.loc.includes('6#')).map(t=>[t.x,t.y]),
   [['280','200'],['730','200'],['517','200'],['222','62.73']])
 }
 const ext=g.controles[i]
 assert.equal(ext.length,8)
 assert.equal(ext.filter(t=>t.x==='90'&&t.y==='13').length,5)
 assert.equal(ext.filter(t=>t.y==='200').length,3)
 assert.ok(ext.every(t=>t.z&&t.x!==t.z))
 const p=a.resultados[i]
 assert.deepEqual(p.sufijo.par.map(t=>t.numeros),[false,false,false,false,true,true,true,true,true])
 for(const t of p.gestos.slice(1,4))assert.deepEqual([t.A,t.P],[[61],[61]])
 assert.deepEqual(p.cambios.map(t=>t.marcos.length),[0,i===0?0:2,0,0,0,1])
 assert.equal(p.comparar.filter(t=>t.inventario).length,1)
 assert.ok(p.comparar.every(t=>!t.orden))
 const [dig,papel]=b.variantes[i]
 assert.equal(dig.pares.length,0)
 assert.equal(papel.pares.length,1)
 const unicos=p.ventanas.filter(t=>t.exacta).map(t=>t.l).sort()
 assert.deepEqual([papel.pares[0].desde,papel.pares[0].hasta].sort(),unicos)
 assert.equal(papel.pares[0].x,8)
 assert.ok(papel.pares[0].cambiaCabeza&&papel.pares[0].invierte)
 const c=v.estudio[i]
 assert.deepEqual(c.er5.variantes.map(t=>t.mapas.length),[3,1])
 assert.equal(c.er5.fuera.garu,0)
 assert.equal(c.pares.length,4)
 assert.equal(c.control[0].n,4)
 assert.equal(c.control[0].hasta[1],i)
 assert.equal(c.control[1].hasta[1],2)
}
for(const grado of [0,1,2])assert.equal(g.ensayos.reduce((a,r)=>a+r[grado].cambios.length,0),[0,6,9][grado])
// Recalcular la distancia desde los extremos de tinta de la zona central.
function distancia(p){
 const [x,y,z,w]=p.caja,alto=w-y
 const pos=p.perfil.filter(([i])=>(2*i+1)*4>=3*alto&&(2*i+1)*4<5*alto)
  .map(([,a,b])=>(a+b+1)/(2*(z-x))).sort((a,b)=>a-b)
 const n=pos.length
 assert.ok(n>0)
 return Math.abs((pos[Math.floor((n-1)/2)]+pos[Math.floor(n/2)])/2-.5)
}
assert.equal(Object.keys(h).length,6)
assert.equal(Object.keys(s).length,11)
for(const [id,perfiles] of Object.entries({...h,...s})){
 assert.deepEqual(perfiles.map(t=>t.t),[100,140,180])
 const d=perfiles.map(distancia)
 if(['Pr5#44','Qr5#47','Hr5#56','Br5#4-sep'].includes(id))assert.ok(Math.min(...d)>1/8)
 else if(id==='I3#30')assert.equal(Math.max(...d),1/8)
 else assert.ok(Math.max(...d)<1/8)
}
console.log('OK B405. Seis conjuntos, dos transcripciones, diez controles gráficos externos.')
