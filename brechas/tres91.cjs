'use strict'
// B1085–B1086. Exploración motivada por 060 en Pr4/Qr4.
// node brechas/tres91.cjs cotejo [--verificar]
const {datos,ed,unicos,agrupar,unir,tabla,assert}=require('./marcas85.cjs')
const {continuo}=require('./intervalos85.cjs')
const out=[],casos=[],detalle=[]
const grupos=L=>L.map(t=>t.a.join('.')).join(' ')
function encajes(largo,corto,i=0,j=0,usados=[]){
 if(j===corto.length)return [usados]
 if(largo.length-i<corto.length-j)return []
 const r=encajes(largo,corto,i+1,j,usados)
 if(largo[i]===corto[j])r.push(...encajes(largo,corto,i+1,j+1,usados.concat(i+1)))
 return r
}
function monografico(c,id,ini,fin){
 // Rango leído de las transcripciones. No se incluye el 588 dudoso de Qr4 en T.
 const L=datos[c].find(a=>a.some(t=>t.id===id&&t.g===ini))
 const v=L.filter(t=>t.g>=ini&&t.g<=fin)
 assert.equal(v.length,fin-ini+1)
 return v
}
for(const c of ed){
 const L=c.startsWith('RRC')?[['Hr5',3,5],['Pr4',44,47],['Qr4',42,42]]:
   c==='D2'?[['Ha5',3,5],['Pa4',44,47],['Qa4',37,37]]:
   [['Hr5',3,5],['Pr4',51,54],['Qr4',38,38]]
 const w=L.map(a=>monografico(c,...a)),r=w.map(a=>continuo(a).map(t=>t.f))
 assert.deepEqual(r.map(a=>a.join(' ')),['60 1 69 60 69','60 1 60 69','60 1 69'])
 for(const [i,j] of [[0,1],[1,2],[0,2]]){
  const a=r[i],b=r[j],s=encajes(a,b)
  for(const k of s){
   const omit=a.flatMap((x,q)=>k.includes(q+1)?[]:[q+1])
   const uniones=continuo(w[i]).map(t=>t.ref)
   const enteros=omit.every(p=>k.every(q=>uniones[p-1]!==uniones[q-1]))
   detalle.push({c,primera:w[i][0].ref,segunda:w[j][0].ref,
    larga:w[i].map(t=>t.raw).join(' '),corta:w[j].map(t=>t.raw).join(' '),
    componentesLargos:a.join(' '),componentesCortos:b.join(' '),
    conservados:k.join(' '),sinPareja:omit.join(' '),valores:omit.map(p=>a[p-1]).join(' '),
    sinPartirGrupo:+enteros,encajes:s.length})
  }
 }
 // Dos grupos a cada lado, con un control de un grupo. El centro admite 1 a 4 grupos.
 for(const d of [2,1]){
  const ventanas=[]
  for(const a of datos[c])for(let i=d;i<a.length-d;i++){
   for(let n=1;n<=4&&i+n+d<=a.length;n++){
    const iz=a.slice(i-d,i),de=a.slice(i+n,i+n+d),v=a.slice(i,i+n)
    if(new Set(iz.concat(de).map(t=>t.a.join('.'))).size<d+1)continue
    ventanas.push({id:v[0].id,ref:v[0].ref,fin:v.at(-1).ref,
     k:grupos(iz)+' _ '+grupos(de),raw:v.map(t=>t.raw).join(' '),a:continuo(v).map(t=>t.f)})
   }
  }
  const suma={c,d,marcosTres:0,trios:0,longitudesConsecutivas:0,anidados:0}
  for(const [k,L] of agrupar(ventanas,t=>t.k)){
   const u=unicos(L).sort((a,b)=>b.a.length-a.a.length)
   if(u.length<3)continue
   suma.marcosTres++
   for(let i=0;i<u.length-2;i++)for(let j=i+1;j<u.length-1;j++)for(let h=j+1;h<u.length;h++){
    const v=[u[i],u[j],u[h]], [a,b,s]=v.map(t=>t.a)
    suma.trios++
    if(a.length!==b.length+1||b.length!==s.length+1)continue
    suma.longitudesConsecutivas++
    const anidado=+(encajes(a,b).length>0&&encajes(b,s).length>0)
    suma.anidados+=anidado
    casos.push({c,d,k,soportes:v.map(t=>t.id[0]).join(''),tramos:unir(v,t=>t.ref+'..'+t.fin),
     formas:unir(v,t=>t.raw),longitudes:v.map(t=>t.a.length).join('/'),anidado})
   }
  }
  out.push(suma)
 }
}
assert(casos.some(t=>t.c==='RRC'&&t.d===2&&t.soportes==='HPQ'&&t.anidado))
assert.equal(detalle.length,ed.length*4)
assert.equal(detalle.filter(t=>t.sinPartirGrupo&&t.encajes===2).length,ed.length)
assert.equal(detalle.filter(t=>t.sinPartirGrupo&&t.primera.startsWith('P')).length,ed.length)
tabla('anidados91',out)
tabla('trios91',casos)
tabla('encajes91',detalle)
