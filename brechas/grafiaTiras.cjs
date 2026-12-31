'use strict'
// B849. node brechas/grafiaTiras.cjs cotejo [--verificar]
// Todos los campos de observación son entradas humanas o asistidas. No se regeneran a partir del catálogo.
const {tabla,assert}=require('./base.cjs')
const {keys,val}=require('./basesAccion.cjs')
const fs=require('node:fs'),{createHash}=require('node:crypto')
function leer(p){
 const [h,...a]=fs.readFileSync(__dirname+'/'+p+'.tsv','utf8').trim().split(/\r?\n/).map(x=>x.split('\t'))
 return a.map(t=>{assert.equal(t.length,h.length);return Object.fromEntries(h.map((k,i)=>[k,t[i]]))})
}
const es30=k=>val(k).split('.').some(x=>/^30[a-zA-Z]*$/.test(x))
const K=keys.filter(k=>val(k).split('.').some(x=>/^30?[a-zA-Z]*$/.test(x)))
const abce=k=>'ABCE'.includes(k[0])
function ordenar(a,b){
 const h=k=>createHash('sha256').update('B'+b+'/'+k).digest('hex')
 return [...a].sort((x,y)=>h(x).localeCompare(h(y)))
}
const O=leer('formaTiras'),E=leer('tirasExternas')
const fuera=ordenar(K.filter(k=>!abce(k)),848)
const otros=fuera.filter(es30)
const muestra=ordenar(otros.concat(fuera.filter(k=>!es30(k)).slice(0,otros.length)),849)
assert.deepEqual(O.map(t=>t.ref),ordenar(K.filter(abce),848))
assert.deepEqual(E.map(t=>t.ref),muestra)
assert.deepEqual([O.length,E.length],[175,82])
for(const [fase,a] of [['ABCE',O],['externa',E]])for(const [i,t] of a.entries()){
 assert.equal(t.grupo,val(t.ref));assert.equal(+t.n,i+1);assert(/^[a-f0-9]{40}$/.test(t.blob))
 t.fase=fase;t.real=+es30(t.ref)
 if(fase==='externa'){t.pred=+t.pred30;assert([0,1].includes(t.pred));continue}
 assert(/^\d[DUX][ATISPB]\??(\+\d[DUX][ATISPB]\??)*$/.test(t.final))
 const a=t.final.replace(/\?/g,'').split('+')
 const col=i=>[...new Set(a.map(u=>u[i]))].sort().join('')
 t.ejes=a.length;t.niv=Math.max(...a.map(u=>+u[0]));t.sent=col(1);t.union=col(2)
 t.pred=+(t.ejes>1||t.union.includes('B'))
}
const obs=Object.fromEntries(O.map(t=>[t.ref,t]))
module.exports={obs,O,E,leer}
if(require.main===module){
 const R=[]
 for(const a of [O,E,E.filter(t=>+t.duda===0)])for(const real of [0,1]){
  const g=a.filter(t=>t.real===real),err=g.filter(t=>t.pred!==real)
  R.push({lote:a===O?'ABCE':a===E?'externa':'externaSinDuda',clase:real?30:3,n:g.length,ok:g.length-err.length,
  errores:err.map(t=>t.ref).join(',')||'-'})
 }
 tabla('clasificacionTiras',R)
 const J=O.filter(t=>!/[+BP]/.test(t.vista1)&&t.vista2!=='0X')
 const sum=a=>a.filter(t=>t.vista1.slice(0,2)===t.vista2).length
 console.log('Comparables',J.length,'dirección',J.filter(t=>t.vista1[1]===t.vista2[1]).length,
 'exactos antes de revisar',sum(J),'discrepancias',J.filter(t=>t.vista1.slice(0,2)!==t.vista2).map(t=>t.n))
 console.table(R)
 // Opcional: --png=RUTA con RRC-64% local. No hace falta redistribuir imágenes.
 const dir=process.argv.find(t=>t.startsWith('--png='))?.slice(6)
 if(dir)for(const t of [...O,...E]){
  const b=fs.readFileSync(dir+'/'+t.ref[0]+'/'+t.ref+'.png')
  assert.equal(createHash('sha1').update('blob '+b.length+'\x00').update(b).digest('hex'),t.blob,t.ref)
 }
}
