'use strict'
// B867. Cada estrato conserva pieza, línea y familia numérica.
// Las ediciones se analizan por separado.
const {tabla,assert}=require('./base.cjs')
const {nombre}=require('./voz062.cjs')
const {filas,S,glosa}=require('./tupu.cjs')
const {ed,ok}=require('./tercera003.cjs')
function orden(id,c){
 const a=S[c].get(nombre(id,c)),b=[]
 let corte=0
 for(const t of a){
  if(!t.k){corte++;continue}
  if(t.k===1)b.push({...t,corte,xs:[]})
  b.at(-1).xs.push(t.x)
 }
 return id.startsWith('Ev')?b.reverse():b
}
function seriesPuras(id,c,admite=()=>true,juntar=true){
 const a=orden(id,c),L=[]
 for(let i=0;i<a.length;){
  const t=a[i],x=t.x
  const vale=u=>u&&u.corte===t.corte&&u.xs.every(z=>z===x)&&admite(u)
  if(!ok(x)||!vale(t)){i++;continue}
  let j=i+1
  if(juntar&&t.n===1)while(vale(a[j])&&a[j].n===1)j++
  const n=t.n===1?j-i:t.n
  L.push({x,i,j,G:a.slice(i,j).map(v=>v.g).join('/'),n,modo:n===1?'uno':t.n===1?'libres':'dentro',raw:a.slice(i,j).map(u=>u.raw).join(' '),total:a.length})
  i=j
 }
 return L
}
const tiene=(w,ns)=>w.some(z=>ns.includes(z))
function numeros(w,sep=true){
 const a=[]
 for(const [k,z] of w.entries()){
  const n=({345:2,348:3,671:5,672:6})[z]||(sep&&w[k-1]===7&&({8:2,336:3})[z])
  if(n)a.push(n)
 }
 return a
}
const marcas={
 erua:w=>w.includes(345),dos:w=>numeros(w).includes(2),etoru:w=>w.includes(348),tres:w=>numeros(w).includes(3),
 plural:w=>tiene(w,[104,236,369,633,165]),amplio:w=>tiene(w,[104,236,369,633,165,245]),
 tupu:w=>w.includes(125),derivados:w=>tiene(w,[598,199,687])
}
module.exports={orden,seriesPuras,numeros,marcas}
if(require.main===module){
 const r=[],detalle=[],factores=[],inspeccion=[]
 const media=a=>a.reduce((p,q)=>p+q,0)/a.length
 const red=z=>+z.toFixed(5)
 for(const {id,y} of filas){
  const L=y.flatMap((w,i)=>numeros(w).map(n=>({W:i+1,n})))
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
   const a=L[i],b=L[j],dif=b.W-a.W
   if(dif>6)continue
   const k=L.filter((t,h)=>h!==i&&h!==j&&t.n===a.n*b.n&&Math.max(t.W,b.W)-Math.min(t.W,a.W)<=6)
   factores.push({id,W1:a.W,W2:b.W,n:a.n,m:b.n,producto:a.n*b.n,resultados:k.map(t=>t.W).join('/'),texto:y.slice(a.W-1,b.W).map(glosa).join(' | ')})
  }
  y.forEach((w,i)=>{
   if(numeros(w).length||tiene(w,[8,336,150,259,496,215,405])||w.some((z,k)=>z===70&&w[k-1]===7))inspeccion.push({id,W:i+1,n:numeros(w).join('/'),texto:glosa(w)})
  })
 }
 for(const c of ed){
  const d=[]
  for(const {id,y} of filas){
   const L=seriesPuras(id,c)
   for(const modo of ['libres','dentro']){
    for(const x of new Set(L.filter(t=>t.modo===modo&&t.n===2).map(t=>t.x))){
     const U=L.filter(t=>t.x===x&&t.n===1),D=L.filter(t=>t.x===x&&t.n===2&&t.modo===modo)
     if(!U.length)continue
     const w=t=>Math.floor((t.i+t.j)*y.length/(2*t.total))
     const grupo={id,x,modo,U,D,y,w}
     d.push(grupo)
     for(const t of [...U,...D]){
      const i=w(t)
      assert(y[i],id+'/'+i)
      detalle.push({c,id,x,modo,G:t.G,raw:t.raw,n:t.n,W:i+1,menos2:glosa(y[i-2]||[]),menos1:glosa(y[i-1]||[]),centro:glosa(y[i]),mas1:glosa(y[i+1]||[]),mas2:glosa(y[i+2]||[])})
     }
    }
   }
  }
  for(const modo of ['libres','dentro'])for(const muestra of ['todas','C','ABE','sin_lunas']){
   const L=d.filter(t=>t.modo===modo&&(muestra==='todas'||(muestra==='C'?t.id[0]==='C':muestra==='ABE'?t.id[0]!=='C':t.x!==40)))
   if(!L.length)continue
   for(const [marca,prueba] of Object.entries(marcas))for(const radio of [0,1,2]){
    const a=L.map(({id,U,D,y,w})=>{
     const tasa=lista=>media(lista.map(t=>+y.slice(Math.max(0,w(t)-radio),w(t)+radio+1).some(prueba)))
     const u=tasa(U),b=tasa(D)
     return {id,u,b,dif:b-u}
    })
    const lineas=[...new Set(a.map(t=>t.id))]
    const ds=lineas.map(id=>media(a.filter(t=>t.id===id).map(t=>t.dif)))
    const signos=L=>[L.filter(z=>z>1e-10).length,L.filter(z=>z< -1e-10).length].join('/')
    r.push({c,modo,muestra,marca,radio,estratos:L.length,lineas:lineas.length,simples:L.flatMap(t=>t.U).length,dobles:L.flatMap(t=>t.D).length,media1:red(media(a.map(t=>t.u))),media2:red(media(a.map(t=>t.b))),dif:red(media(a.map(t=>t.dif))),favor_contra:signos(a.map(t=>t.dif)),lineas_favor_contra:signos(ds)})
   }
  }
 }
 tabla('numeroLocal',r)
 for(const c of ed)if(detalle.some(t=>t.c===c))tabla('posicionesNumero'+c,detalle.filter(t=>t.c===c))
 tabla('posiblesFactores',factores)
 tabla('formasNumero',inspeccion)
}
