'use strict'
// B809. Ocultar a la vez las cuatro respuestas conocidas.
const {grupos,es,punto,ediciones}=require('./sin074.cjs')
const {tabla,assert}=require('./base.cjs')
const vecinos=[],local=[],control=[]
function cuenta(a){
 const n=x=>a.filter(t=>es(t.z)&&t.z.x===x).length
 const n4=n(4),n50=n(50)
 return {total:a.length,n4,n50,resto:a.length-n4-n50,mayoria:n4===n50?(n4?'empate':'NA'):n4>n50?'4':'50'}
}
for(const c of ediciones){
 const todos=Array.from(grupos(c),b=>b.map((z,i)=>({z,izq:b[i-1],der:b[i+1]}))).flat()
 const casos=todos.filter(t=>es(t.z)&&['606.74','206.74'].includes(t.izq?.n))
 assert(casos.length===4)
 const lineas=new Set(casos.map(t=>t.z.id))
 const fuera=todos.filter(t=>!casos.includes(t))
 for(const modo of c==='T'?['numero','sinLetras']:['numero']){
  const datos=fuera.filter(t=>modo==='numero'||!t.z.letra||!es(t.z))
  const centros=datos.filter(t=>es(t.z))
  for(const t of casos){
   const z=t.z
   const id={c,modo,ref:z.ref,esperado:z.x}
   for(const lado of ['izq','der']){
    const v=t[lado]
    for(const corte of ['sinCuatro','sinFamilia']){
     const a=v?datos.filter(u=>u[lado]?.n===v.n&&(corte==='sinCuatro'||u.z.f!==z.f)):[]
     const res=v?cuenta(a):Object.fromEntries(Object.keys(cuenta([])).map(k=>[k,'NA']))
     vecinos.push({...id,lado,vecino:v?.raw??'-',corte,...res,
      refs450:a.filter(u=>es(u.z)).map(u=>u.z.ref+'='+u.z.raw).join(',')||'-'})
    }
   }
   for(const nivel of ['linea','piezaSinLinea','fueraDePieza']){
    const a=centros.filter(u=>nivel==='linea'?u.z.id===z.id:nivel==='piezaSinLinea'?u.z.o===z.o&&u.z.id!==z.id:u.z.o!==z.o)
    local.push({...id,nivel,...cuenta(a),refs:nivel==='linea'?a.map(u=>u.z.ref+'='+u.z.raw).join(','):'-'})
   }
  }
  const resto=centros.filter(t=>!lineas.has(t.z.id))
  const linea=t=>cuenta(resto.filter(u=>u!==t&&u.z.id===t.z.id)).mayoria
  const pieza=t=>cuenta(resto.filter(u=>u.z.o===t.z.o&&u.z.id!==t.z.id)).mayoria
  const decide=x=>['4','50'].includes(x)
  const a=resto.filter(t=>decide(linea(t))&&decide(pieza(t)))
  const n=(a,f)=>a.filter(t=>f(t)===String(t.z.x)).length
  for(const x of [0,4,50]){
   const s=a.filter(t=>!x||t.z.x===x),r=resto.filter(t=>!x||t.z.x===x)
   control.push({c,modo,x:x||'ambos',n:r.length,lineaDecide:r.filter(t=>decide(linea(t))).length,
    ambosDeciden:s.length,lineas:new Set(s.map(t=>t.z.id)).size,aciertosLinea:n(s,linea),aciertosPieza:n(s,pieza),siempre4:n(s,()=>'4')})
  }
 }
}
tabla('precedentes450',vecinos)
tabla('lineas450',local)
tabla('control450',control)
