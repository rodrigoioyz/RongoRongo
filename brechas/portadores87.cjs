'use strict'
const {datos,ed,unicos,familias,unir,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,clase,pos}=require('./intervalos85.cjs')
const {keys,m,val,key,familia}=require('./basesAccion.cjs')
const externos=keys.filter(k=>!'ABCE'.includes(k[0]))
// B1051. Separar el posible cambio de portador del cambio posterior de 001.
const filas=[],ejemplos=[],herramienta=[]
for(const c of ed){
 const tramos=datos[c].map(continuo)
 for(const d of [1,2,3]){
  const a=[],b=[]
  for(const s of tramos)for(const [i,t] of s.entries()){
   const f=t.f
   if(i<d||i+d>=s.length)continue
   if(f==='200'||f==='522'){
    const r={id:t.id,ref:pos(t),x:f,clave:sec(s.slice(i-d,i))+' _ '+sec(s.slice(i+1,i+1+d)),y:s[i+1].f,ligado:t.ref===s[i+1].ref}
    a.push(r)
   }
   if(f!=='63')continue
   const ant=s[i-1]
   const p=ant.ref===t.ref?ant.f:'-'
   const j=p==='-'?i:i-1
   if(j<d||j>0&&s[j-1].ref===t.ref)continue
   const m={id:t.id,ref:pos(t),portador:p,aislado:+(t.n===1),clave:sec(s.slice(j-d,j))+' _63 '+sec(s.slice(i+1,i+d+1))}
   b.push(m)
   if(c==='RRC'&&d===1)herramienta.push(m)
  }
  const r={c,d,con200:a.filter(v=>v.x==='200').length,con522:a.filter(v=>v.x==='522').length,canjes:0,ante63:0,anteOtrosLigados:0,contextos63:b.length,cambiaSoporteGrafico:0,conAislado:0}
  for(const [k,L] of agrupar(a,t=>t.clave)){
   const w=unicos(L)
   if(new Set(w.map(t=>t.x)).size!==2)continue
   r.canjes++;r.ante63+=+(w[0].y==='63')
   r.anteOtrosLigados+=+(w[0].y!=='63'&&w.every(t=>t.ligado))
   ejemplos.push({c,d,tipo:'200/522',k,refs:unir(w,t=>t.ref+'='+t.x+(t.ligado?'.'+t.y:' '+t.y))})
  }
  for(const [k,L] of agrupar(b,t=>t.clave)){
   const w=unicos(L)
   if(new Set(w.map(t=>t.portador)).size<2)continue
   r.cambiaSoporteGrafico++;r.conAislado+=+w.some(t=>t.aislado)
   ejemplos.push({c,d,tipo:'X.63',k,refs:unir(w,t=>t.ref+'='+t.portador+'.63')})
  }
  filas.push(r)
 }
}
tabla('portadores87',filas)
tabla('portadoresPares87',ejemplos)
tabla('antes63_87',herramienta)
