'use strict'
const {datos,ed,unicos,familias,unir,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,clase,pos}=require('./intervalos85.cjs')
const {keys,m,val,key,familia}=require('./basesAccion.cjs')
const externos=keys.filter(k=>!'ABCE'.includes(k[0]))
// B1047–1049. Las formas de T se recuperan por posición, sin reinterpretar las de RRC.
const {todos}=require('../variantes/literal.cjs')
const formas=new Map(todos.filter(t=>!'ABCE'.includes(t.o)).map(t=>[t.ref,t]))
const resumen=[],casos=[],sensor=[],amplio=[],repite=[],salida=[],sust=[]
const esLista=t=>/^(H[vb]9|P[vb]10)$/.test(t.id)&&[23,25,33,35].includes(Number(t.ref.split(/[-#]/)[1]))
const contar=(L,fn)=>L.filter(fn).length
const objetivos=['48','270','530','532','63','730','790','260','95']
for(const c of ed){
 const tablaC=[]
 const simple=[],doble=[]
 for(const L of datos[c]){
  const s=continuo(L)
  for(const [i,t] of s.entries()){
   let a=s[i-1],b=s[i+1],f=t.f
   if(c==='T'&&['530','532'].includes(f)){
    const v=formas.get(t.ref+'.'+t.k);assert.equal(v.num,+t.f);f=v.forma
   }
   if(objetivos.includes(t.f)){
    const z={c,x:f,id:t.id,ref:pos(t),tipo:clase(t),iz:a?.f??'-',de:b?.f??'-',union:b?.f==='1'?(b.ref===t.ref?'misma':clase(b)):'-',lista:+(esLista(t)&&['730','790'].includes(f))}
    tablaC.push(z)
    if(c==='RRC'&&(['790','730'].includes(f)||z.de==='1'||z.iz==='1')||c==='T'&&/^53/.test(f))casos.push(z)
   }
   if(t.f!=='1'&&b?.f==='1'&&s[i+2]?.f===t.f){
    const u=s.slice(i,i+4)
    repite.push({c,x:t.f,ref:pos(t),segundaBarra:s[i+3]?.f??'-',grupos:unir(u,v=>pos(v)),secuencia:sec(u)})
   }
   if(!a||!b)continue
   if(t.f==='260')simple.push({k:a.f+' '+b.f,ref:pos(t)})
   if(t.f==='1'&&b.f==='1'&&s[i+2])doble.push({k:a.f+' '+s[i+2].f,ref:pos(t)})
  }
 }
 for(const x of [...objetivos,...c==='T'?['530y','532a']:[]]){
  for(const grupo of ['todos',.../^53/.test(x)?['IT']:[],...['790','730'].includes(x)?['sinLista']:[]]){
   const w=tablaC.filter(z=>z.x===x&&(grupo!=='IT'||'IT'.includes(z.id[0]))&&(grupo!=='sinLista'||!z.lista))
   resumen.push({c,x,grupo,n:w.length,previo:contar(w,z=>z.iz!=='-'),antes1:contar(w,z=>z.iz==='1'),despues:contar(w,z=>z.de!=='-'),despues1:contar(w,z=>z.de==='1'),unido:contar(w,z=>z.union==='misma'),antes21:contar(w,z=>z.iz==='21'),antes76:contar(w,z=>z.iz==='76'),sueltos:contar(w,z=>z.tipo==='suelto')})
  }
 }
 const p=simple.flatMap(t=>doble.filter(u=>u.k===t.k&&u.ref[0]!==t.ref[0]).map(u=>t.ref+'='+u.ref))
 const r=repite.filter(t=>t.c===c&&t.segundaBarra==='1')
 sust.push({c,con260:simple.length,con11:doble.length,pares:p.length,ejemplos:p.join(' | ')||'-',xyxy:r.length,bases:unir(r,t=>t.x)})
}
// Auditoría de sensibilidad sin descartar el resto del grupo. Un grupo siguiente no equivale a un componente siguiente.
for(const k of externos){
 const a=val(k).split('.')
 for(const x of ['532','530','730','790'])if(a.includes(x)){
  const v=val(k,1)
  amplio.push({k,x,grupo:val(k),contiene1:+a.includes('1'),siguiente:v,siguienteIncluye1:+v.split('.').includes('1')})
 }
}
for(const x of ['532','530','730','790'])for(const grupo of ['todos','IT']){
 const w=amplio.filter(t=>t.x===x&&(grupo==='todos'||'IT'.includes(t.k[0])))
 sensor.push({x,grupo,n:w.length,aislados:contar(w,t=>t.grupo===x),con1:contar(w,t=>t.contiene1),conSiguiente:contar(w,t=>t.siguiente!=='-'),siguienteCon1:contar(w,t=>t.siguienteIncluye1)})
}
for(const k of ['Hv9-023','Pv10-033','Gv6-021','Da5-004','Ia3-074','Oa7-065','Ia8-037','Ia13-042','Sv3-007','Sv5-010']){
 salida.push({k,antes:[-2,-1].map(i=>val(k,i)).join(' '),inicia:Array.from({length:7},(_,i)=>val(k,i)).join(' ')})
}
tabla('destinos87',resumen)
tabla('posiciones87',casos)
tabla('sinFiltro87',amplio)
tabla('grupos87',sensor)
tabla('repetidos87',repite)
tabla('sustitucion87',sust)
tabla('fragmentos87',salida)
