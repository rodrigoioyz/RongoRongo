'use strict'
const {series,tomar,mostrar,agrupar,tsv,assert,tramos,a,tabla,unicos}=require('./alinear.cjs')
function bloque(t,n){
 if(!a(t,-2)||!a(t,n+1))return null
 const u=a(t,n-1),l=tomar(t,-1,2),r=tomar(u,1,2),b=tramos[t.j].slice(t.i,t.i+n)
 const clave=[l[1],l[0],...r].map(t=>t.base).join('.')
 return {t,u,b,clave,n,txt:mostrar(b),s:mostrar([...l.reverse(),...b,...r])}
}
const g=tramos.flat().flatMap(t=>[1,2,3].map(n=>bloque(t,n)).filter(Boolean))
const mapa=agrupar(g,t=>t.clave)
const separado=(x,y)=>x.t.j!==y.t.j||x.u.i+2<y.t.i-2||y.u.i+2<x.t.i-2
const mano=t=>t&&[6,64].includes(t.num)
const orden=[1,-1]
const sin=t=>t.suf.replace('f','')
function par(x,y){
 return {x:x.t.ref,y:y.t.ref,clase:x.t.o===y.t.o?'misma pieza':x.t.familia===y.t.familia?'copias':'otras',
  X:x.s,Y:y.s}
}
const cambios=[],control=[],otros=[],pares73=[],eles=[]
const claveXY=(x,y)=>[x.t.ref+'/'+x.n,y.t.ref+'/'+y.n].sort().join(' ')
const vistos=new Set()
for(const v of series){
 const x=bloque(v.t,v.u.i-v.t.i+1)
 if(!x)continue
 eles.push({ref:v.t.ref,clase:v.clase,exacta:+v.exacta})
 for(const y of mapa.get(x.clave)){
  const k=claveXY(x,y)
  if(vistos.has(k)||!separado(x,y))continue
  vistos.add(k)
  pares73.push({...par(x,y),fuente:x.txt,alternativa:y.txt})
 }
}
for(const x of g.filter(v=>v.n===2)){
 for(const d of orden){
  const [z,h]=d===1?x.b:x.b.slice().reverse()
  if(!mano(h)||mano(z))continue
  const ligado=z.g===h.g
  for(const y of mapa.get(x.clave)){
   if(!separado(x,y))continue
   if(y.n===2){
    const [zz,hh]=d===1?y.b:y.b.slice().reverse()
    if(zz.num===z.num&&h.num===6&&hh.num===64)
     control.push({...par(x,y),base:z.base,orden:d,ligado:+ligado,ligado2:+(zz.g===hh.g)})
    continue
   }
   if(y.n!==1||y.t.num!==z.num)continue
   const m=y.t
   const contigua=orden.some(e=>mano(a(m,e)))
   const suma=+(!z.suf.includes('f')&&m.suf.includes('f')&&sin(z)===sin(m))
   const tipo=suma?'añade_f':z.forma===m.forma?'igual':'otra'
   cambios.push({...par(x,y),base:z.base,mano:h.forma,orden:d,ligado:+ligado,contigua:+contigua,
    original:z.forma,breve:m.forma,tipo})
  }
 }
}
// Control de sensibilidad. ¿Se recupera la desaparición de otros números de un mismo grupo?
for(const x of g.filter(v=>v.n===2&&v.t.g===v.u.g&&!v.b.some(mano))){
 for(const y of mapa.get(x.clave)){
  if(y.n!==1||!separado(x,y))continue
  const z=x.b.find(t=>t.num===y.t.num)
  if(z)otros.push({...par(x,y),forma:z.forma,breve:y.t.forma})
 }
}
// Una misma mano puede determinar dos recortes de un bloque. Conservar las coordenadas.
const id=m=>m.x+'/'+m.y
const conjunto=cambios.filter(t=>!t.contigua)
const info={con_hueco:tabla(eles,t=>t.clase),exactas:tabla(eles.filter(t=>t.exacta),t=>t.clase),
 pares73,intercambios:control.length,ligados_ambos:control.filter(t=>t.ligado&&t.ligado2).length,
 cambios:tabla(cambios,t=>t.tipo),sin_mano_contigua:tabla(conjunto,t=>t.tipo),
 ligados:tabla(conjunto.filter(t=>t.ligado),t=>t.tipo),otras_reducciones:otros.length}
if(require.main===module){
 if(process.argv.includes('--tabla'))console.log(tsv(Object.keys(cambios[0]),cambios))
 else console.log(JSON.stringify({info,control,cambios,otros,eles},null,1))
}
module.exports={bloque,separado,mano,g,mapa,par}
