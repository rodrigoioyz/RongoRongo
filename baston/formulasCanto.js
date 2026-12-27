// B107. node baston/formulasCanto.js [--verificar]
'use strict'
const assert=require('node:assert/strict')
const filas=require('node:fs').readFileSync(__dirname+'/formulasCanto.tsv','utf8').trim().split(/\r?\n/).slice(1)
const versos=filas.map((f,i)=>{
 const [v,t1,t2,ocr,d1,d2,n,mitades,ady]=f.split('\t')
 assert.equal(+v,i+1)
 assert.equal(mitades==='-'?0:mitades.length,+n)
 assert.equal(+d2,Number(+n>0))
 return {v:+v,t1:+t1,t2,ocr:ocr==='='?t2:ocr,d1,d2:+d2,n:+n,mitades,ady}
})
assert.equal(versos.length,48)
function serie(a){
 const donde=p=>a.filter(p).map(r=>r.v)
 return {n:a.length,T1:donde(r=>r.t1),T2:donde(r=>r.t2==='Kte'),T2extraccion:donde(r=>r.ocr==='Kte'),
 variantes:donde(r=>r.t2!=='-'&&r.t2!=='Kte'),ambosD:donde(r=>r.d1!=='-'&&r.d2),
 sinFormula:donde(r=>!r.t1&&r.t2==='-'&&r.d1==='-'&&!r.d2),
 ki:donde(r=>r.d1==='ki'),o:donde(r=>r.d1==="'o"),
 variasPalabras:donde(r=>r.n>1),internas:donde(r=>r.mitades.includes('1')),
 contiguas:donde(r=>r.ady==='1'),palabras:a.reduce((s,r)=>s+r.n,0)}
}
const datos={todos:serie(versos),previos:serie(versos.slice(0,8)),resto:serie(versos.slice(8))}
if(process.argv.includes('--verificar')){
 assert.deepEqual(datos,require('./formulasCanto.json'))
 console.log('OK formulasCanto')
}else console.log(JSON.stringify(datos))
