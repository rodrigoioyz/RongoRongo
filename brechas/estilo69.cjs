'use strict'
// B772. node brechas/estilo69.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto')
const s=fs.readFileSync(path.join(process.argv[2],'corpus_transliterations.json'),'utf8').replace(/\r\n/g,'\n').trimEnd()
assert.equal(createHash('sha1').update('blob '+Buffer.byteLength(s)+'\x00'+s).digest('hex'),'8beade0bb47b0484cb2ebc332241a80f85c9151b')
const m=JSON.parse(s),keys=Object.keys(m).sort()
const key=(k,d)=>k.slice(0,-3)+String(+k.slice(-3)+d).padStart(3,'0')
const val=(k,d=0)=>m[key(k,d)]?.transliteration||'-'
const {explorar}=require('./huecos69.cjs'),{grupos}=require('./reservaRRC.cjs')
// Codificación propia de Davletshin (2017), tabla 3, p. 82.
// Dentro de cada clase, pares P/H con lectura segura en ambas columnas.
// Un 1 indica algo más que las branquias básicas, 0 sólo branquias.
// Numeración de P en la publicación. La última columna agrupa casos excluidos.
const filas=[
 ['M','r1.7 r9.32 r9.38 r6.17 r8.51 v3.30 v4.6 v6.28 v7.64 v8.1 v8.29','r1.45 r2.51 v4.34','','r4.25 r4.35 r11.24'],
 ['N','r8.38 v9.42 v9.43','r10.29 r10.31 r10.33 r10.35','','r10.13 r10.26 r10.27 r10.39'],
 ['O','v5.45 v6.16 v6.45 v7.37','v8.7','v6.16 v6.45','']
]
const lista=s=>s.split(' ').filter(Boolean)
const estilo=filas.map(([tipo,mas,base,h,fuera])=>{
 const p=lista(mas),b=lista(base),hh=lista(h)
 assert.equal(new Set([...p,...b]).size,p.length+b.length)
 assert(hh.every(i=>p.includes(i)||b.includes(i)))
 return {tipo,pares:p.length+b.length,masP:p.length,masH:hh.length,
  soloP:p.filter(i=>!hh.includes(i)).length,soloH:hh.filter(i=>b.includes(i)).length,
  igualPresencia:p.filter(i=>hh.includes(i)).length+b.filter(i=>!hh.includes(i)).length,
  excluidos:lista(fuera).length}
})
tabla('estilo69',estilo)
const diferencias=[],conteo=[]
for(const g of explorar(grupos('numerico'),2,false,false)){
 const h=g.unicos.find(t=>t.o==='H'),p=g.unicos.find(t=>t.o==='P')
 if(!h||!p)continue
 for(const signo of [6,9]){
  const n=t=>t.nums.filter(x=>x===signo).length,H=n(h),P=n(p)
  if(!H&&!P)continue
  diferencias.push({signo,marco:g.clave,H,P,izH:h.iz,izP:p.iz,formaH:h.texto,formaP:p.texto})
 }
}
for(const signo of [6,9]){
 const f=diferencias.filter(r=>r.signo===signo)
 conteo.push({signo,pares:f.length,soloP:f.filter(t=>!t.H).length,soloH:f.filter(t=>!t.P).length,
  ambos:f.filter(t=>t.P&&t.H).length,ambosDistintoNumero:f.filter(t=>t.P&&t.H&&t.P!==t.H).length})
}
tabla('manoHP',diferencias)
tabla('balanceHP',conteo)
tabla('aletas69',['Pr4-025','Pr4-035','Pr6-017','Pr9-032','Pv3-030','Pv4-006'].map(k=>({
 grupo:k,antes:val(k,-1),centro:val(k),despues:val(k,1),conf:m[k].confidence??'NA'
})))
