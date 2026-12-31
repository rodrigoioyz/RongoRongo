'use strict'
// B865. Evaluaciones visuales como entradas. La clave de la lámina no muestra las palabras.
const {tabla,assert}=require('./base.cjs')
const {keys,val,m}=require('./basesAccion.cjs')
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto')
const hash=k=>createHash('sha256').update('B865/'+k).digest('hex')
const a=keys.filter(k=>/(^|\.)(30a|32a)(\.|$)/.test(val(k))||/^(30|32)$/.test(val(k))).sort((a,b)=>hash(a).localeCompare(hash(b)))
const votos=fs.readFileSync(__dirname+'/votosEjes.tsv','utf8').trim().split(/\r?\n/).slice(1)
const png=process.argv.find(x=>x.startsWith('--png='))?.slice(6)
assert(a.length===70&&votos.length===70)
const datos=a.map((ref,i)=>{
 const [n,k,raw,git,A,B]=votos[i].split('\t')
 assert(n==i+1&&k===ref&&raw===val(k))
 if(png){
  const buf=fs.readFileSync(path.join(png,k[0],ref+'.png'))
  assert.equal(createHash('sha1').update('blob '+buf.length+'\0').update(buf).digest('hex'),git)
 }
 const cod=raw.split('.').filter(s=>/^(30|32)a?$/.test(s))
 const tipo=cod.length===2?'doble32a':cod[0]
 const ejes=A[0]===B[0]?A[0]:'?'
 const dos=tipo.startsWith('30')
 return {n,k,raw,tipo,conf:m[k].confidence??'NA',solo:+(raw===tipo),A,B,ejes,acuerdo:+(A===B),estricto:+(dos?A==='2u'&&B==='2u':ejes==='1'),cantidad:+(dos?ejes==='2':ejes==='1'),amplio:+(dos?Number(ejes)>=2:ejes==='1')}
})
const resumen=[]
for(const [muestra,f] of Object.entries({
 I:t=>t.k[0]==='I',externa:t=>t.k[0]!=='I',solo:t=>t.k[0]!=='I'&&t.solo,
 conf3:t=>t.k[0]!=='I'&&+t.conf>=3,fuera_IGHPQ:t=>!'IGHPQ'.includes(t.k[0]),
 HPQ:t=>'HPQ'.includes(t.k[0]),G:t=>t.k[0]==='G'
}))for(const tipo of ['30a','32a','30','32']){
 const b=datos.filter(t=>t.tipo===tipo&&f(t)),s=k=>b.filter(t=>t[k]).length
 resumen.push({muestra,tipo,n:b.length,acuerdo:s('acuerdo'),estricto:s('estricto'),cantidad:s('cantidad'),amplio:s('amplio'),fallos_estrictos:b.filter(t=>!t.estricto).map(t=>t.k).join(' ')||'-'})
}
// No tratar el doble explícito como si fuese una única unidad.
tabla('formaEjes',datos.map(t=>t.tipo==='doble32a'?{...t,estricto:'NA',cantidad:'NA',amplio:'NA'}:t))
tabla('resumenEjes',resumen)
