'use strict'
// B842. Particiones ordenadas de un intervalo fijo. Sin huecos.
// En modo libre también se permiten segmentos que cruzan el límite de grupo.
const {tabla,assert}=require('./base.cjs')
const {D,nombre}=require('./voz062.cjs')
const {series,ed,ok}=require('./tercera003.cjs')
const C=Object.fromEntries(ed.map(c=>[c,series(c)]))
const grupos=(c,id)=>C[c].get(nombre(id,c))
const voz=id=>D.find(t=>t.id===id).y
const lista=a=>a.map(t=>t.x).join('.')
function* partir(a,n,libre=false){
 if(!n){if(!a.length)yield [];return}
 if(n>a.length||!libre&&new Set(a.map(t=>t.g)).size>n)return
 for(let i=1;i<=a.length-n+1;i++){
  if(!libre&&a[i-1].g!==a[0].g)break
  for(const r of partir(a.slice(i),n-1,libre))yield [a.slice(0,i),...r]
 }
}
function intervalo(c,id,g,h){
 const a=grupos(c,id).filter(t=>t.g>=g&&t.g<=h)
 assert(a.every(t=>ok(t.x))&&new Set(a.map(t=>t.g)).size===h-g+1,c+id+g)
 return a
}
module.exports={grupos,voz,lista,partir,intervalo}
if(require.main===module){
const casos=[],salida=[]
// Cada ancla es [grupo, posición dentro del grupo, W, código de palabra].
// El W de destino y la inspección del 3 se especifican por separado.
function comparar(c,id,g,h,w,z,anclas,objetivos){
 const a=intervalo(c,id,g,h),y=voz(id)
 for(const [G,K,W,Y] of anclas){
  assert(a.some(t=>t.g===G&&t.k===K))
  assert(y[W-1].includes(Y))
 }
 for(const libre of [0,1]){
  const todo=Array.from(partir(a,z-w+1,libre))
  const sol=todo.filter(s=>anclas.every(([G,K,W])=>s[W-w].some(t=>t.g===G&&t.k===K)))
  assert(sol.length)
  for(const [G,W] of objetivos){
   const pos=s=>s.findIndex(b=>b.some(t=>t.g===G&&t.x===3))+w
   assert(a.filter(t=>t.g===G&&t.x===3).length===1)
   const ok3=sol.filter(s=>pos(s)===W)
   casos.push({c,id,libre,grupo:G,W,voz:y[W-1].join('.'),cortes:todo.length,anclados:sol.length,
    Wdel3:[...new Set(sol.map(pos))].sort((a,b)=>a-b).join(','),aciertos:ok3.length,
    lecturas:[...new Set(sol.map(s=>lista(s[W-w])))].join('/')})
  }
  for(const [i,s] of sol.entries())salida.push({c,id,libre,sol:i+1,primero:w,ultimo:z,
   grupos:a.filter(t=>t.k===1).map(t=>t.raw).join('/'),anclas:anclas.map(t=>t.join(':')).join('/'),
   cortes:s.map(lista).join('/'),voz:y.slice(w-1,z).map(t=>t.join('.')).join('/')})
 }
}
for(const c of ed){
 comparar(c,'Br2',24,26,27,30,[[24,1,27,44],[26,1,30,77]],[[25,29]])
 comparar(c,'Bv8',1,6,1,9,[[4,1,5,28],[6,1,9,48]],[[4,6],[5,8]])
 // B839 fija el primer segmento de la persona y el primero del ave.
 const p=c==='RRC'?22:21
 comparar(c,'Bv12',p-1,p+1,27,32,[[p,1,29,28],[p+1,1,31,40]],[[p,30],[p+1,32]])
}
comparar('RRC','Cb4',26,28,25,28,[[26,1,25,44],[27,1,26,28],[28,1,28,28]],[[27,27]])
tabla('personasMaro',casos)
tabla('cortesPersonas',salida)
console.table(casos.filter(t=>['D1','RRC'].includes(t.c)))
}
