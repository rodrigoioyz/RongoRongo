// Control de la extensión asignada a la lista lunar, además del contraste original.
const fs=require('fs'),path=require('path'),assert=require('assert/strict')
const m=require(path.resolve(process.argv[2],'mamari/numerales.js'))
m.pruebas()
const filas=m.calcular().map((a,i)=>{
 const out={edicion:i+1,principal:a.principal,radio1:a.sensibilidad.radio1,radio3:a.sensibilidad.radio3}
 for(const [inicio,fin] of [[6,8],[6,9],[5,9]]){
   const x=a.detalle.filter(t=>!t.excluida&&t.l.startsWith('C')&&!(t.l.startsWith('Ca')&&+t.l.slice(2)>=inicio&&+t.l.slice(2)<=fin))
   const y=x.map(t=>({...t,rotaciones:t.distribucion.flatMap((n,k)=>Array(n).fill(k)),cambios:t.permutaciones}))
   out['sinCa'+inicio+'a'+fin]=m.resumen(y)
   if(inicio===6&&fin===8)assert.deepStrictEqual(out.sinCa6a8,a.principal.sinLunar)
 }
 return out
})
fs.writeFileSync('ventanas.json',JSON.stringify(filas,null,1)+'\n',{flag:'wx'})
for(const a of filas)for(const b of [a.principal.C,a.principal.externas,a.sinCa6a8,a.sinCa6a9,a.sinCa5a9])console.log(a.edicion,b.menciones,b.aciertos,b.giros.p,b.permutacion.p)
