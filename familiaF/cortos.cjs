'use strict'
const {tramos,agrupar,bases,tabla,tsv,unicos,assert}=require('./base.cjs')
const {a,mostrar}=require('./paralelos.cjs')
const todos=tramos.flat().filter(t=>bases.includes(t.base))
const segmento=(t,l,r)=>tramos[t.j].slice(t.i-l,t.i+r+1)
const texto=(t,l,r)=>mostrar(segmento(t,l,r))
function prueba(l,r){
 const elegibles=todos.filter(t=>a(t,-l)&&a(t,r))
 const clave=t=>mostrar(segmento(t,l,r).map(v=>v===t?{...v,forma:v.forma.replace('f','')}:v))
 const filas=[]
 for(const [patron,g] of agrupar(elegibles,clave)){
  for(const t of g.filter(t=>t.suf.includes('f')))for(const u of g.filter(t=>!t.suf.includes('f'))){
   assert.equal(t.forma.replace('f',''),u.forma)
   const misma=t.id===u.id,solapado=t.j===u.j&&Math.abs(t.i-u.i)<=l+r
   let iz=l,de=r
   function mismo(k){return a(t,k)&&a(u,k)&&a(t,k).forma===a(u,k).forma}
   while(mismo(-iz-1)&&a(t,-iz-1).sep===a(u,-iz-1).sep)iz++
   while(mismo(de+1)&&a(t,de).sep===a(u,de).sep)de++
   const vecinosIguales=a(t,-1).forma===a(t,1).forma
   filas.push({base:t.base,clase:u.suf?'combinada':'exacta',marcada:t.ref,lisa:u.ref,patron,misma:+misma,
    solapado:+solapado,simetria:+vecinosIguales,iz,de,con:texto(t,iz,de),sin:texto(u,iz,de)})
  }
 }
 const exactas=filas.filter(t=>t.clase==='exacta')
 const datos={elegibles:elegibles.length,pares:filas.length,patrones:tabla(filas,t=>t.patron),
  n:exactas.length,bases:unicos(exactas.map(t=>t.base)),simetricos:exactas.filter(t=>t.simetria).length,
  misma_linea:exactas.filter(t=>t.misma).length,solapados:exactas.filter(t=>t.solapado).length}
 return {datos,filas}
}
const {datos,filas}=prueba(1,1)
const resumen={corta:datos,dos_izq:prueba(2,1).datos,dos_der:prueba(1,2).datos,
 dos_ambos_combinadas:prueba(2,2).filas.filter(t=>t.clase==='combinada')}
if(process.argv.includes('--tabla'))console.log(tsv(Object.keys(filas[0]),filas))
else console.log(JSON.stringify({resumen,filas},null,1))
