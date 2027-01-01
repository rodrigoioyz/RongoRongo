'use strict'
// B1036–B1039, exploratorio. node brechas/londres86.cjs cotejo [--verificar]
const {datos,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,pos}=require('./intervalos85.cjs')
const {keys,val}=require('./basesAccion.cjs')
const ed=['RRC','T','D1','D2']
const detalle=[],resumen=[],prueba=[],figuras=[],ventanas=[],control=[],extension=[]
for(const c of ed){
 const inicio=c==='RRC'?'381':'380'
 for(const L of datos[c]){
  const {id}=L[0],o=id[0]
  for(const [i,t] of L.entries()){
   for(const f of ['246','256'])if(t.a.some(x=>num(x)===f))figuras.push({c,f,ref:t.ref,grupo:t.raw,
    con3:+t.a.some(x=>num(x)==='3'),iz:L[i-1]?.raw??'-',de:L[i+1]?.raw??'-'})
   if(!'GK'.includes(o)||t.a[0]!==inicio||t.a[1]!=='1')continue
   const cola=t.a.slice(2),siguiente=L[i+1],separada=siguiente?.a.length===1&&num(siguiente.a[0])==='3'
   const estado=cola.length?(cola.every(x=>num(x)==='3')?(cola.length>1?'doble':'ligada'):'otra'):
     !siguiente?'corte':separada?'suelta':'sin'
   detalle.push({c,o,id,tramo:L[0].ref,ref:t.ref,forma:t.raw,conf:t.conf,estado,
    despues:siguiente?.raw??'-',refDespues:siguiente?.ref??'-'})
  }
 }
 for(const o of ['G','K']){
  const w=detalle.filter(t=>t.c===c&&t.o===o)
  const cnt=estado=>w.filter(t=>t.estado===estado).length
  const ligada=cnt('ligada'),suelta=cnt('suelta'),doble=cnt('doble'),sin=cnt('sin'),corte=cnt('corte'),otra=cnt('otra')
  assert.equal(w.length,ligada+suelta+doble+sin+corte+otra)
  resumen.push({c,o,total:w.length,ligada,suelta,doble,sin,corte,otra,presencia:ligada+suelta+doble,evaluables:ligada+suelta+doble+sin})
  for(const incluirDoble of [0,1]){
   const r={c,o,incluirDoble,tras2:0,presente2:0,sin2:0,trasDosSin:0,reaparece:0,trasMixto:0,sinMixto:0,casosSin2:[]}
   for(const a of agrupar(w,t=>t.tramo).values()){
    let ult=[]
    for(const t of a){
     if(['otra','corte'].includes(t.estado)||(!incluirDoble&&t.estado==='doble')){ult=[];continue}
     const bit=+(t.estado!=='sin')
     if(ult.length===2){
      if(ult[0]+ult[1]===2){
       r.tras2++;r.presente2+=bit;r.sin2+=1-bit
       if(!bit)r.casosSin2.push(t.ref)
      }else if(ult[0]+ult[1]===0){r.trasDosSin++;r.reaparece+=bit}
      else{r.trasMixto++;r.sinMixto+=1-bit}
     }
     ult=[...ult,bit].slice(-2)
    }
   }
   r.casosSin2=r.casosSin2.join(' ')||'-'
   prueba.push(r)
  }
 }
 for(const f of ['246','256']){
  const w=figuras.filter(t=>t.c===c&&t.f===f)
  control.push({c,f,grupos:w.length,con3:w.filter(t=>t.con3).length,
   refsCon3:w.filter(t=>t.con3).map(t=>t.ref).join(' ')||'-'})
 }
 // Tríada centrada en la figura. Se cuentan por separado la tira previa y la del propio grupo.
 const par=[],pasajes=[]
 for(const o of ['G','K']){
  const id=o==='G'?(c==='D2'?'Ga6':'Gr6'):(c==='D2'?'Kb3':'Kv3'),g=o==='G'?17:7
  const L=datos[c].find(L=>L[0].id===id&&L.some(t=>t.g===g)),i=L.findIndex(t=>t.g===g)
  const [a,b,z]=L.slice(i-1,i+2)
  assert.equal(b.g,g)
  assert([a,z].every(t=>t.a[0]===inicio&&t.a[1]==='1'&&num(t.a[2])==='3'))
  const centro=b.a.filter(f=>num(f)!=='3')
  assert.equal(centro.length,1)
  const r={c,o,ref:b.ref,iz:a.raw,grupo:b.raw,de:z.raw,nTirasEnTres:[...a.a,...b.a,...z.a].filter(f=>num(f)==='3').length,
   base:centro[0],contactoIz:sec(continuo([a,b]).slice(2,3+b.a.indexOf(centro[0]))),
   quitaInicial:sec(continuo([a,b,z]).filter(t=>!(t.ref===b.ref&&t.k===1&&num(t.f)==='3')))}
  ventanas.push(r);par.push(r)
  pasajes.push(L.slice(i-1))
 }
 assert.deepEqual(par.map(t=>t.nTirasEnTres),[3,4])
 assert.equal(par[0].quitaInicial===par[1].quitaInicial,c==='RRC')
 // Seguir hasta el primer corte, sin normalizar ni 246 con 256 ni 400 con 633.
 const [G,K]=pasajes
 const emparejar=(L,k)=>L.flatMap((t,j)=>t.a.slice(+(k&&j===1)).map(f=>f))
 assert.equal(num(K[1].a[0]),'3')
 const g=emparejar(G,0),k=emparejar(K,1)
 const prefijo=(a,b)=>{let n=0;while(n<a.length&&n<b.length&&a[n]===b[n])n++;return n}
 const comun=prefijo(g,k)
 for(let j=0;j<Math.min(G.length,K.length);j++){
  const a=G[j],b=K[j]
  extension.push({c,ordinal:j+1,G:a.ref,formaG:a.raw,confG:a.conf,K:b.ref,formaK:b.raw,confK:b.conf,
   igualNumerosYSufijosRRC:+(a.a.join('.')===b.a.join('.')),
   igualTrasRetirar:+(a.a.join('.')===b.a.slice(+(j===1)).join('.')),
   prefijoComponentesTrasRetirar:comun,primerDesacuerdo:(g[comun]??'fin')+' / '+(k[comun]??'fin')})
 }
}
const separadas=detalle.filter(t=>t.c==='RRC'&&t.estado==='suelta')
assert.equal(val('Gv8-002'),'381.1')
for(const c of ['T','D1','D2'])assert.deepEqual(datos[c].flat().find(t=>t.id===(c==='D2'?'Gb8':'Gv8')&&t.g===2).a,['380','13'])
for(const c of ed){
 const w=extension.filter(t=>t.c===c)
 assert.equal(w[0].prefijoComponentesTrasRetirar,c==='RRC'?19:3)
 assert.deepEqual(w.slice(0,8).filter(t=>!t.igualTrasRetirar).map(t=>t.ordinal),c==='RRC'?[]:[2,4])
}
assert.deepEqual(separadas.map(t=>t.refDespues).sort(),keys.filter(k=>k[0]==='K'&&val(k)==='3u').sort())
assert.equal(separadas.length,4)
assert.equal(detalle.filter(t=>t.c==='RRC'&&t.estado==='ligada').length,44)
const extendidos=[]
for(const L of datos.RRC){
 if(!'GK'.includes(L[0].id[0]))continue
 const s=continuo(L)
 for(let j=0;j+1<s.length;j++){
  if(s[j].f!=='381'||s[j+1].f!=='1')continue
  const iz=s[j+1],marcas=[]
  let k=j+2
  while(k<s.length&&num(s[k].f)==='3')marcas.push(s[k++])
  extendidos.push({inicio:pos(s[j]),base:val(iz.ref),consecutivas:marcas.length,formas:sec(marcas)||'-',
   ubicacion:marcas.map(pos).join(' ')||'-',sig:s[k]?.f??'-',grupoSig:s[k]?val(s[k].ref):'-'})
 }
}
assert.equal(extendidos.length,detalle.filter(t=>t.c==='RRC').length)
// Diagnóstico posterior a la inspección de Kr5. Ventanas solapadas de tres marcadores.
const triples=[]
for(const L of datos.RRC){
 const v=detalle.filter(t=>t.c==='RRC'&&t.tramo===L[0].ref)
 for(let i=2;i<v.length;i++){
  const a=v.slice(i-2,i+1)
  if(a.some(t=>['corte','otra'].includes(t.estado))||a.slice(0,2).some(t=>t.estado==='sin'))continue
  const fin=a[2].estado==='suelta'?a[2].refDespues:a[2].ref
  const b=L.slice(L.findIndex(t=>t.ref===a[0].ref),L.findIndex(t=>t.ref===fin)+1)
  const ok=t=>typeof t.conf==='number'&&t.conf>=3
  triples.push({o:a[0].o,refs:a.map(t=>t.ref).join(' '),formas:a.map(t=>t.forma).join(' '),
   estados:a.map(t=>t.estado).join(' '),terceroCon:+(a[2].estado!=='sin'),conDoble:+a.some(t=>t.estado==='doble'),
   tresMarcadores3:+a.every(ok),todoTramo3:+b.every(ok),bajosODesconocidos:b.filter(t=>!ok(t)).map(t=>t.ref+'='+t.conf).join(' ')||'-'})
 }
}
assert.equal(triples.length,prueba.filter(t=>t.c==='RRC'&&t.incluirDoble===1).reduce((r,t)=>r+t.tras2,0))
tabla('triples86',triples)
tabla('extension86',extension)
tabla('marcadores86',detalle);tabla('recuento86',resumen);tabla('orden86',prueba)
tabla('cadenas86',extendidos);tabla('postura86',figuras);tabla('controles86',control);tabla('flancos86',ventanas)
console.log('Series de dos o más tiras',extendidos.filter(t=>t.consecutivas>1))
