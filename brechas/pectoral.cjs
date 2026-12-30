'use strict'
const {T,extraer,loc,fmt,tabla,assert}=require('./base.cjs')
const series=[],lugares=[]
for(const c of ['T','D1','D2']){
 const capa=c==='T'?T:extraer(c,()=>true)
 const datos=[]
 for(const {a,o,f} of capa.tramos){
  for(let i=1;i<a.length-1;i++){
   const t=a[i],l=a[i-1],r=a[i+t.n]
   if(t.k!==1||!r)continue
   const medio=a.slice(i,i+t.n)
   if(medio.at(-1).g!==t.g||medio.at(-1).k!==t.n)continue
   const cortos=l.n===1&&r.n===1,igual=l.x===r.x,dos=igual&&l.x===2
   const numero=medio.map(x=>x.x).join('-'),con3=t.n===2&&medio[1].x===3
   const registro={c,o,f,sitio:loc(t),izq:l.x,centro:numero,der:r.x,simples:+cortos,igual:+igual,
      dos:+dos,con3:+con3,nIzq:l.n,nDer:r.n,escena:fmt(a.slice(Math.max(0,i-2),i+t.n+2))}
   datos.push(registro)
   if(dos||numero==='306-3')lugares.push(registro)
  }
 }
 for(const tipo of ['todos','X.003','306.003'])for(const simples of [0,1]){
  const v=datos.filter(t=>(!simples||t.simples)&&(tipo==='todos'||(tipo==='X.003'?t.con3:t.centro==='306-3')))
  const a=v.filter(t=>t.igual),b=a.filter(t=>t.dos)
  series.push({c,tipo,simples,casos:v.length,iguales:a.length,flancos002:b.length,
    fueraL:b.filter(t=>t.o!=='L').length,centros:[...new Set(b.map(t=>t.centro))].join(',')})
 }
}
const l=lugares.filter(t=>t.o==='L'&&t.centro==='306-3')
assert.equal(l.length,1);assert.equal(l[0].sitio,'Lb1#6.1')
assert(l[0].simples&&l[0].dos)
tabla('flancos',series)
tabla('pectoral',lugares)
