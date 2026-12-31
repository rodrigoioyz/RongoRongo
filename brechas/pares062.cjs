'use strict'
// B834. Cada fila es un grupo del catálogo, no un objeto independiente.
const {tabla,assert}=require('./base.cjs')
const {keys,m,val}=require('./basesAccion.cjs')
const filas=[]
for(const ref of keys){
 const grupo=val(ref),a=grupo.split('.')
 if(!a.includes('62'))continue
 const inicio=val(ref,-1),fin=val(ref,1)
 filas.push({ref,grupo,conf:m[ref].confidence,anterior:inicio,siguiente:fin,
  dentro3:+a.includes('3'),directo:+a.some((t,i)=>t==='62'&&a[i+1]==='3'),
  inverso:+a.some((t,i)=>t==='3'&&a[i+1]==='62'),
  sigue3:+(a.at(-1)==='62'&&fin.split('.')[0]==='3'),
  precede3:+(a[0]==='62'&&inicio.split('.').at(-1)==='3'),
  dentro59:+a.includes('59'),alternativa:m[ref].alternates_str||'-'})
}
const con=(campo)=>filas.filter(x=>x[campo])
assert.equal(filas.length,256)
assert.equal(con('dentro3').length,16)
assert.equal(con('directo').length,13)
tabla('pares062',filas)
for(const campo of ['directo','inverso','sigue3','precede3','dentro59'])console.log(campo,con(campo).map(x=>x.ref).join(' '))
