'use strict'
// B993. Tomar como borde derecho el comienzo de las dos lunas alternadas.
const {L,voz}=require('./rastroHoi.cjs'),{tabla,assert}=require('./base.cjs'),{ed}=require('./tercera003.cjs')
const {repartir}=require('./huaga226.cjs'),{S}=require('./tupu.cjs')
const a=[],b=[],r=[]
for(const c of ed)for(const {id,g,y}of L[c]){
 for(let j=0;j+3<g.length;j++){
  const [u,v,s,t]=g.slice(j,j+4)
  if(u.x!==40||s.x!==40||u.n!==1||s.n!==1||v.x!==4||t.x!==4||u.corte!==t.corte)continue
  a.push({c,id,G:u.g,dosAnteriores:g.slice(Math.max(j-2,0),j).map(t=>t.raw).join(' ')||'-',cuatro:g.slice(j,j+4).map(t=>t.raw).join(' ')})
 }
 if(!['Aa4','Ab7'].includes(id))continue
 const ab=id==='Ab7',de=ab?(c==='T'||c==='D1'?16:17):80,fin=ab?17:89
 const cuadros=g.filter(t=>t.g>=de-2&&t.g<de+4)
 assert(cuadros.length===6&&cuadros[2].x===40&&cuadros[4].x===40)
 b.push({c,id,G:de,pre:cuadros.slice(0,2).map(t=>t.raw).join(' '),cola:cuadros.slice(2).map(t=>t.raw).join(' '),W:fin,antes:y.slice(fin-5,fin-1).map(voz).join(' / '),despues:y.slice(fin-1,fin+(ab?3:5)).map(voz).join(' / ')})
 for(const [iz,ini] of ab?[[de-3,14],[de-5,12],[de-7,10]]:[[70,82],[68,80],[72,85]]){
  for(const [min,max] of [[1,2],[0,1],[0,2],[0,3]]){
   let n=0,dos=0,ultimo=0,barra=0,suma=0,par=0,solo=0,antes=0
   repartir(iz,ini,de,fin,min,max,w=>{
    n++
    const x=de-2,z=de-1,u=ab?15:86,v=ab?16:88
    if(w[u]===x&&w[v]===z)dos++
    if(w[v]===z)ultimo++
    if(w[87]===z&&!ab)barra++
    if(!ab&&w[87]===z&&w[86]===x&&w[88]===z)suma++
    if(w.includes(x)&&w.includes(z))par++
    if(!ab&&w[87]===x&&w[88]===z)solo++
    if(ab&&[x,z].includes(w[14]))antes++
   })
   r.push({c,id,iz,ini,de,fin,min,max,n,ambosConVoz:par,dos,ultimo,barraG79:ab?'-':barra,ambosYBarra:ab?'-':suma,barraG78yTopaG79:ab?'-':solo,mauEnPar:ab?antes:'-'})
  }
 }
}
tabla('colasLuna',a)
tabla('dobleTahua',b)
tabla('repartosTahua',r)
// Segundo recorrido. Todo el corpus, sin unir líneas ni saltar cortes.
const pares=[],control=[]
for(const c of ed){
 let n=0,luna=0,doble=0,cruce=0
 for(const [id,serie]of S[c]){
  let h=[]
  for(const t of serie){
   if(!t.k){h=[];continue}
   if(t.k!==1)continue
   h.push(t)
   if(h.length<6)continue
   h=h.slice(-6)
   const [m,p,u,v,s,t2]=h
   const fin=t=>/(^|[.:])0*74[a-zA-Z]*$/.test(t.raw)
   const a=fin(m)&&fin(p),b=u.x===40&&s.x===40&&u.n===1&&s.n===1&&v.x===4&&t2.x===4
   n++;luna+=+b;doble+=+a;cruce+=+(a&&b)
   if(a||b)pares.push({c,id,ref:m.ref,doble:+a,lunas:+b,seis:h.map(k=>k.raw).join(' ')})
  }
 }
 control.push({c,n,luna,doble,cruce})
}
tabla('prefijosTahua',pares)
tabla('seisTahua',control)
