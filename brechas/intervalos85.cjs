'use strict'
// B1024–B1025 · node brechas/intervalos85.cjs cotejo [--verificar]
const {datos,ed,unicos,familias,unir,agrupar,num,semilla,tabla,assert}=require('./marcas85.cjs')
const es3=t=>num(t.f)==='3'
const sec=a=>a.map(t=>t.f).join(' ')
const pos=t=>t.ref+':'+t.k
const continuo=L=>L.flatMap(t=>t.a.map((f,i)=>({id:t.id,ref:t.ref,f,k:i+1,n:t.a.length})))
const clase=t=>t.n===1?'suelto':t.k===1?'inicial':t.k===t.n?'final':'interior'
const registros=[],resumen=[],dobles=[],pruebas=[]
function medir(c,ss,d,fuera){
 const huecos=[]
 for(const s of ss){
  if(fuera&&semilla(s[0].id))continue
  const v=s.map((t,i)=>({...t,i})).filter(t=>!es3(t))
  for(let j=d;j+d<=v.length;j++){
   const a=v.slice(j-d,j),b=v.slice(j,j+d)
   if(new Set(a.concat(b).map(t=>t.f)).size<3)continue
   const iz=a.at(-1),de=b[0],r=s.slice(iz.i+1,de.i)
   assert(r.every(es3))
   huecos.push({id:iz.id,k:sec(a)+' _ '+sec(b),ref:pos(iz)+'>'+pos(de),n:r.length,
    tipo:r.length?r.map(clase).join('+'):'-',tiras:r.map(pos).join('+')||'-',
    forma:r.map(t=>t.f).join('+')||'-'})
  }
 }
 const total={c,d,fuera,comunes:0,con3:0,distintaCantidad:0,mismaCantidadOtraUnion:0,
  mismaCantidadYUnion:0,entreFamilias:0,diferenciasEntre:0}
 for(const [k,L] of agrupar(huecos,t=>t.k)){
  const w=unicos(L)
  if(w.length<2)continue
  total.comunes++
  if(!w.some(z=>z.n))continue
  total.con3++
  const dif=+(new Set(w.map(t=>t.n)).size>1),cambio=+(!dif&&new Set(w.map(t=>t.tipo)).size>1)
  const entre=+(familias(w)>1)
  total.distintaCantidad+=dif;total.mismaCantidadOtraUnion+=cambio;total.mismaCantidadYUnion+=1-dif-cambio
  total.entreFamilias+=entre;total.diferenciasEntre+=dif*entre
  registros.push({c,d,fuera,marco:k,intervalos:unir(w,t=>t.ref),tiras:unir(w,t=>t.tiras),
   formas:unir(w,t=>t.forma),tipo:unir(w,t=>t.tipo),dif,cambio,entre})
 }
 resumen.push(total)
}
// Sin borrar nada. Campos internos separados o ligados. Intervalo 2 exige X distinto de Y.
function duplicacion(c,ss,n,d,fuera){
 const a=[],b=[],claves=new Set()
 for(const s of ss){
  if(fuera&&semilla(s[0].id))continue
  for(let i=d;i+n<s.length;i++){
   const v=s.slice(i,i+n),x=sec(v)
   if(v.some(es3)||new Set(v.map(t=>t.f)).size!==n)continue
   const iz=sec(s.slice(i-d,i))
   for(const esDoble of [false,true]){
    const j=i+(esDoble?2*n:n+1)
    if(j+d>s.length)continue
    if(esDoble?sec(s.slice(i+n,j))!==x:!es3(s[i+n]))continue
    const de=sec(s.slice(j,j+d))
    const t={x,id:s[i].id,iz,de,k:iz+' ['+x+'] '+de,ref:pos(s[i])+'..'+pos(s[j-1]),
     sec:sec(s.slice(i,j)),marca:esDoble?'-':clase(s[i+n])}
    if(esDoble)b.push(t)
    else a.push(t)
   }
  }
 }
 const pares=[],misma=new Set(),externa=new Set(),conMarca=new Set()
 const porBase=agrupar(b,t=>t.x),porMarco=agrupar(a,t=>t.k)
 for(const t of a){
  if(porMarco.get(t.k).some(z=>z.id[0]!==t.id[0]))conMarca.add(t.k)
  for(const z of porBase.get(t.x)??[]){
   if(t.id[0]===z.id[0])continue
   misma.add(t.ref)
   if(t.k!==z.k)continue
   claves.add(t.k)
   if(familias([t,z])>1)externa.add(t.k)
   pares.push({c,n,d,fuera,marco:t.k,con3:t.ref,modo:t.marca,duplicado:z.ref,entre:+(familias([t,z])>1)})
  }
 }
 dobles.push({c,n,d,fuera,con3:a.length,duplicados:b.length,conDuplicadoEnOtraPieza:misma.size,
  marcosCon3Repetidos:conMarca.size,pares:pares.length,marcos:claves.size,entreFamilias:externa.size})
 pruebas.push(...pares)
}
if(require.main===module){
 for(const c of ed){
  const ss=datos[c].map(continuo)
  for(const fuera of [0,1]){
   for(const d of [4,3,2])medir(c,ss,d,fuera)
   for(const n of [1,2])for(const d of [2,1])duplicacion(c,ss,n,d,fuera)
  }
 }
 tabla('huecos85',resumen)
 tabla('lugares85',registros)
 tabla('duplicacion85',dobles)
 if(pruebas.length)tabla('testigosDobles85',pruebas)
 console.log('Coincidencias de duplicación, sumando controles anidados solo para verificar el archivo',pruebas.length)
}
module.exports={continuo,sec,es3,clase,pos}
