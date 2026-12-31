'use strict'
// B758. node brechas/apendiceH11.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const {todos,campos,agrupar}=require('../variantes/literal.cjs')
const lineas=agrupar(campos,t=>t.loc.split('#')[0])
const pez=t=>(t?.txt.match(/\d+/g)||[]).some(n=>+n===700)
const contacto=(t,ancla)=>!t||ancla.marca?'|':t.motivo!=='valido'?'?':pez(t)?'700':'-'
function clasificar(t){
 const a=lineas.get(t.id),i=t.g-1,k=a[i]
 // Una barra prefijada corta el enlace con el campo anterior.
 const iz=contacto(a[i-1],k),de=contacto(a[i+1],a[i+1]||{})
 return {ref:t.ref,pieza:t.o,familia:t.familia,base:t.num,sufijo:t.suf||'-',
  finalCompuesto:+(t.k===t.tam&&t.tam>1),antes:a[i-1]?.txt||'-',campo:k.txt,despues:a[i+1]?.txt||'-',
  iz,de,interno:+pez(k),vecino:+(iz==='700'||de==='700'),duda:+[iz,de].includes('?')}
}
const nueve=todos.filter(t=>t.num===9).map(clasificar)
const cabezas=todos.filter(t=>t.num===598||(t.o==='I'&&t.num>=590&&t.num<=599)).map(clasificar)
const baston=nueve.filter(t=>t.pieza==='I')
const x=baston.filter(t=>t.sufijo==='x'),norm=baston.filter(t=>t.sufijo==='-')
const final=norm.filter(t=>t.finalCompuesto)
const ib=cabezas.filter(t=>t.pieza==='I'&&t.base===598&&t.sufijo==='x')
const resumen=[]
function fila(grupo,a){
 const contar=k=>a.filter(t=>t[k]).length
 resumen.push({grupo,total:a.length,vecino700:contar('vecino'),mismoCampo700:contar('interno'),
  conDudaEnAlgunLado:contar('duda'),casosVecinos:a.filter(t=>t.vecino).map(t=>t.ref).join(',')||'-'})
}
fila('T_009',nueve)
fila('T_009x',nueve.filter(t=>t.sufijo==='x'))
fila('T_009tx',nueve.filter(t=>t.sufijo==='tx'))
fila('T_009_final_compuesto',nueve.filter(t=>t.finalCompuesto))
fila('I_009x',x)
fila('I_009_sin_sufijo',norm)
fila('I_009_sin_sufijo_final_compuesto',final)
fila('I_009x_mas_598x',[...x,...ib])
fila('I_590_a_599_separados',cabezas.filter(t=>t.pieza==='I'))
assert.deepEqual([nueve.length,baston.length,x.length,norm.length,final.length,ib.length],[181,16,2,14,3,1])
assert.deepEqual(x.map(t=>[t.ref,t.iz,t.de]).sort(),[['Ia11#10.2','700','-'],['Ia13#2.2','-','700']])
assert.deepEqual(norm.filter(t=>t.vecino).map(t=>t.ref),['Ia11#34.2'])
assert.equal(ib[0].vecino,0)
assert.equal(campos.filter(t=>t.loc.startsWith('I')&&t.motivo!=='valido'&&/(^|\D)0*9(?!\d)/.test(t.txt)).length,0)
tabla('apendiceH11',nueve)
tabla('cabezasH11',cabezas)
tabla('contactosH11',resumen)
console.log('OK',nueve.length,'componentes explícitos y',cabezas.length,'controles gráficos')
