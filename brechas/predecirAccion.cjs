'use strict'
// B780. node brechas/predecirAccion.cjs cotejo [--verificar]
const {bases,simple,tabla,assert}=require('./basesAccion.cjs')
const informe=[],detalle=[]
// Control adicional. Permitir etiquetas interiores de dibujo si se leen los dos bordes.
function borde(s,iz){
 if(/[?]|(^|\.)(0|128|999)(\.|$)/.test(s))return 0
 const x=+(/^(\d+)[a-zA-Z]*$/.exec(s.split('.').at(iz?-1:0))?.[1])
 return x>0&&x<999?x:0
}
const red=x=>+x.toFixed(6)
function evaluar(p,aprender){
 const pos=aprender.filter(v=>v.mano),neg=aprender.filter(v=>!v.mano)
 const n=pos.length,m=neg.length
 if(!n||!m)return {n,m,r:null}
 const coincide=(a,k)=>a.filter(v=>v[k]===p[k]).length
 const conteo=a=>coincide(a,'i')+coincide(a,'d')
 const ac=conteo(pos),bc=conteo(neg)
 return {n,m,ac,bc,r:(ac*m-bc*n)/(n*m)}
}
for(const filtro of ['principal','conf45','lineas','bordes','sinListados']){
 let src=simple.filter(v=>!v.semilla)
 if(filtro==='conf45')src=src.filter(v=>[4,5].includes(v.conf))
 if(filtro==='lineas')src=src.filter(v=>!v.linea)
 if(filtro==='bordes')src=src.map(v=>({...v,i:borde(v.iz,true),d:borde(v.de,false)}))
 // Sensibilidad a 27.6 ya enumerados en B770 y al pasaje de Pr8 en B771.
 if(filtro==='sinListados')src=src.filter(v=>!(v.base==='27'&&v.mano)&&!['Pr8-036','Ba10-007'].includes(v.grupo))
 src=src.filter(v=>v.i&&v.d)
 for(const base of bases)for(const bloqueo of ['base','baseYFamilia']){
  const test=src.filter(v=>v.base===base),apr=src.filter(v=>v.base!==base)
  const casos=[]
  for(const p of test){
   const train=apr.filter(t=>bloqueo==='base'||p.familia!==t.familia)
   const {n,m,ac,bc,r}=evaluar(p,train)
   if((filtro==='principal'&&bloqueo==='base')||p.mano)detalle.push({filtro,base,bloqueo,grupo:p.grupo,mano:p.mano,i:p.i,d:p.d,
    con:n,sin:m,coincCon:ac??'NA',coincSin:bc??'NA',puntos:r===null?'NA':red(r)})
   if(r!==null)casos.push({...p,r})
  }
  const con=casos.filter(v=>v.mano),sin=casos.filter(v=>!v.mano)
  let supera=0,empata=0,pierde=0
  for(const p of con)for(const q of sin){
   if(Math.abs(p.r-q.r)<1e-12)empata++
   else if(p.r>q.r)supera++
   else pierde++
  }
  const n=con.length*sin.length
  assert.equal(n,supera+empata+pierde)
  informe.push({filtro,base,bloqueo,con:con.length,sin:sin.length,sinModelo:test.length-casos.length,
   supera,empata,pierde,AUC:n?red((supera+empata/2)/n):'NA'})
 }
}
tabla('predecirAccion',informe)
tabla('puntosAccion',detalle)
