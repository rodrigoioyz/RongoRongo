// B182. node baston/verificarNoventa.js I.csv Barthel_I.png
'use strict'
const assert=require('node:assert/strict')
const path=require('node:path')
const {execFileSync}=require('node:child_process')
const [csv,png]=process.argv.slice(2)
assert(csv&&png,'Uso: node baston/verificarNoventa.js I.csv Barthel_I.png')
function verificar(nombre,archivo){
 const r=execFileSync(process.execPath,[path.join(__dirname,nombre+'.js'),path.resolve(archivo),'--verificar'],{encoding:'utf8',maxBuffer:4e6})
 assert(r.includes('OK'),nombre)
 console.log(r.trim())
}
const nombres=[
 "puestosNoventa",
 "asimetriaNoventa",
 "bordesNoventa",
 "retornoAccion",
 "retornoSetenta",
 "trazosNoventa",
 "puenteNoventa",
 "dosHakaua",
 "contextosNoventa",
 "distinguirUa",
 "vecinosHanau",
 "centroAa8",
 "separarHanau",
 "oportunidad076",
 "bordesBv8",
 "paraleloBv9"
]
const datos={}
for(const nombre of nombres){
 verificar(nombre,csv)
 datos[nombre]=require('./'+nombre+'.json')
}
verificar('calcoNoventa',png)
for(const clave of ['sha256','hashM']){
 const hashes=Object.values(datos).map(d=>d[clave]).filter(Boolean)
 assert(hashes.length>1)
 assert.equal(new Set(hashes).size,1)
}
const p=datos.puestosNoventa
assert.equal(p.estrictos.n,218)
assert.equal(p.fijos.n,168)
assert.deepEqual(p.estrictos.cuentas.literal,[30,0,12])
assert.deepEqual(p.fijos.cuentas.literal,[23,0,7])
for(const [m,k] of [[p.estrictos,'literal'],[p.fijos,'marco']]){
 const t=datos.asimetriaNoventa[k].tipos.find(t=>t.s==='090')
 assert.deepEqual([t.y,t.z],m.cuentas.literal.slice(1))
}
assert.equal(datos.retornoAccion.n,datos.retornoSetenta.grupos.origen.total.n)
for(let e=0;e<2;e++){
 const mat=k=>datos[k].matrices[e]
 const voz=mat('dosHakaua').vocal
 assert.equal(voz.length,5)
 assert.deepEqual(mat('puenteNoventa').hallados.map(t=>[t.id,t.w,t.frase]),voz.map(t=>[t.id,t.w,t.codigos]))
 const aa=mat('vecinosHanau'),centro=mat('centroAa8')
 assert.deepEqual(aa.hanau,[50,96])
 assert.deepEqual(aa.complejo,[centro.centro])
 assert.equal(centro.u+1,aa.hanau[0])
 for(const modo of ['exacto','omitir','unir'])assert.equal(centro[modo].conPrimero,0)
 const rec=mat('separarHanau'),contraste=mat('oportunidad076')
 const con85=rec.filas.filter(t=>t.clase!=='ariki')
 assert.equal(con85.length,20)
 const toca=con85.filter(t=>rec.inventario.some(s=>s.id===t.id&&s.sitios.fin076.length))
 assert.deepEqual(toca.map(t=>[t.id,t.w,t.centro]),contraste.datos.map(t=>[t.id,t.h[0],t.centros[0]]))
 const bv=mat('bordesBv8')
 assert.deepEqual(bv.duplicada,contraste.paralelos.find(t=>t.id==='Aa8').frase)
 assert.deepEqual(bv.duplicada,contraste.paralelos.find(t=>t.id==='Bv5').frase)
 assert(bv.compara.length&&bv.compara.every(t=>!t.componentes.length&&!t.completos.length))
 const par=mat('paraleloBv9')
 assert.deepEqual(par.map(r=>r.id),['Bv8','Bv9'])
 assert.equal(par[0].desde+1,bv.graf[0].i)
 assert.deepEqual(par[0].g.slice(1),bv.graf[0].fragmento.slice(0,5))
 assert.equal(par[1].completo.total,0)
}
console.log('OK',nombres.length,'resultados, ocho recortes de I y controles entre series. Las otras tres imágenes se verifican con fotosNoventa.ps1.')
