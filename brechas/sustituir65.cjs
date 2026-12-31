'use strict'
// B798. node brechas/sustituir65.cjs cotejo [--verificar]
const {keys,val,bases,m,tabla,assert,familia}=require('./basesAccion.cjs')
const apto=s=>s!=='-'&&!/(^|[.])(?:0|128|999|\?)(?:[.]|$)/.test(s)
const datos=[],res=[],hallados=[],apoyo=[]
for(const modo of ['literal','letras']){
 const grupos=new Map()
 for(const k of keys){
  const v=val(k),a=v.split('.')
  if(!apto(v))continue
  a.forEach((x,j)=>{
   const t=modo==='literal'?x:/^(65|6)[a-zA-Z]*$/.exec(x)?.[1]
   if(t!=='65'&&t!=='6')return
   const b=[...a];b[j]='_'
   const mascara=b.join('.')
   if(!grupos.has(mascara))grupos.set(mascara,[])
   grupos.get(mascara).push({k,t,mascara,i:val(k,-1),d:val(k,1),v,j:j+1})
  })
 }
 for(const [mascara,a] of grupos){
  const x=a.filter(r=>r.t==='65'),y=a.filter(r=>r.t==='6')
  if(!x.length||!y.length)continue
  const z={modo,mascara,n65:x.length,n6:y.length,pares:0,mismaPieza:0,conVecinos:0,iz:0,de:0,ambos:0,cuatro:0}
  for(const r of x)for(const s of y){
   if(r.k===s.k)continue
   z.pares++;z.mismaPieza+=+(r.k[0]===s.k[0])
   const i=+(apto(r.i)&&r.i===s.i),d=+(apto(r.d)&&r.d===s.d)
   const completo=[r.i,r.d,s.i,s.d].every(apto)
   z.conVecinos+=+completo;z.iz+=i;z.de+=d;z.ambos+=i*d
   if(i*d){
    const cuatro=+([-2,2].every(h=>apto(val(r.k,h))&&val(r.k,h)===val(s.k,h)))
    z.cuatro+=cuatro
    hallados.push({modo,mascara,k65:r.k,k6:s.k,i:r.i,forma65:r.v,forma6:s.v,d:r.d,cuatro})
   }
  }
  datos.push(z)
 }
 // Control positivo: ¿se repite el mismo lugar con el mismo componente?
 const ventanas=new Map()
 for(const a of grupos.values())for(const r of a){
  if(!apto(r.i)||!apto(r.d))continue
  const v=[r.i,r.mascara,r.d].join(' | ')
  if(!ventanas.has(v))ventanas.set(v,[])
  ventanas.get(v).push(r)
 }
 for(const tipo of ['solo','compuesto','tresBases']){
  const usar=s=>tipo==='solo'?s==='_':tipo==='compuesto'?s!=='_':s.split('.').some(x=>bases.includes(x))
  const z=datos.filter(x=>x.modo===modo&&usar(x.mascara))
  const v=[...ventanas.values()].filter(a=>usar(a[0].mascara)&&new Set(a.map(r=>r.k)).size>1)
  const c=a=>new Set(a.map(r=>r.t)).size>1
  const mixtas=v.filter(a=>z.some(t=>t.mascara===a[0].mascara))
  const ambosValidos=a=>c(grupos.get(a[0].mascara).filter(r=>apto(r.i)&&apto(r.d)))
  const repetirEnPieza=a=>a.some(r=>grupos.get(r.mascara).some(s=>r.k[0]===s.k[0]&&r.t!==s.t&&apto(s.i)&&apto(s.d)))
  if(tipo!=='tresBases')for(const a of mixtas)apoyo.push({modo,tipo,esquema:a[0].mascara,i:a[0].i,d:a[0].d,
    alterna:+c(a),dosFormasConVecinos:+ambosValidos(a),hayOtraEnAlgunaPieza:+repetirEnPieza(a),
    familias:new Set(a.map(r=>familia(r.k))).size,lugares:a.map(r=>r.k+'='+r.v).join(' ')})
  const contar=f=>v.filter(f).length
  const suma=t=>z.reduce((n,r)=>n+r[t],0)
  res.push({modo,tipo,mascarasMixtas:z.length,pares:suma('pares'),mismaPieza:suma('mismaPieza'),conVecinos:suma('conVecinos'),
   ambos:suma('ambos'),cuatro:suma('cuatro'),marcosRepetidos:v.length,enMascarasMixtas:mixtas.length,enMixtasValidas:mixtas.filter(ambosValidos).length,enPiezaConAmbas:mixtas.filter(repetirEnPieza).length,
   solo65:contar(a=>a.every(r=>r.t==='65')),solo6:contar(a=>a.every(r=>r.t==='6')),mixtos:contar(c),
   entreFamilias:contar(a=>new Set(a.map(r=>familia(r.k))).size>1),
   mixtosEntreFamilias:contar(a=>a.some(r=>a.some(s=>s.t!==r.t&&familia(s.k)!==familia(r.k))))})
 }
}
const control=keys.filter(k=>val(k,-1)==='1'&&val(k,1)==='1').map(k=>({k,centro:val(k),conf:m[k].confidence??'NA',previo:val(k,-2),siguiente:val(k,2)}))
assert.deepEqual(hallados.filter(r=>r.modo==='literal').map(r=>[r.k65,r.k6]),[['Rr1-013','Ev3-015']])
tabla('sustituir65',res)
tabla('mascaras65',datos)
tabla('cambios65',hallados)
tabla('entreUnos',control)
tabla('apoyo65',apoyo)
