+'use strict'
// B874. W y vocabulario de M22. División de las páginas indicada por Barthel, sección XV.
const {tabla,assert}=require('./base.cjs')
const {filas,glosa}=require('./tupu.cjs')
const M=w=>w.some(z=>z===47||z===211)
const x=t=>t.includes(285)
const L=filas.find(t=>t.id==='Aa7').y
const vocales=s=>(s.match(/[aeiou]/gi)||[]).length
const texto=w=>glosa(w).trim().replace(/\s+/g,' ')
const suma=(a,f)=>a.reduce((s,w)=>s+f(w),0)
const w=(a)=>a.map(texto).join(' | ')
const q=[47,211,285,370,95,544,219,515]
const corto=a=>({segmentos:a.length,palabras:suma(a,t=>texto(t).split(' ').length),vocales:suma(a,t=>vocales(texto(t))),una:a.filter(t=>t.length===1).length,hasta_dos:a.filter(t=>t.length<=2).length,maitaki:a.filter(M).length,maharoga:a.filter(x).length,ihe_doble:a.filter(t=>texto(t)==='ihe ihe tau').length})
const paginas=[],cambios=[],formas=[],entornos=[],pares=[]
for(const [p,ini,fin] of [[216,1,10],[218,11,61],[220,62,112]]){
 const a=L.slice(ini-1,fin)
 for(const [modo,b] of [['todo',a],['sin_objetivos',a.filter(t=>!t.some(z=>q.includes(z)))]]){
  paginas.push({p,ini,fin,modo,...corto(b)})
 }
}
for(const [i,t] of L.entries())if(t.includes(184)&&t.includes(370)){
 const j=i-(x(L[i-1])?2:1)
 assert(M(L[j]))
 const a=L.slice(j,i+2)
 formas.push({k:formas.length+1,ini:j+1,fin:i+2,voz:w(a),...corto(a),ihe:L[i+1].filter(z=>z===95).length})
}
assert.equal(formas.length,6)
// Evaluar todos los cortes de Aa7 entre dos W, sin presuponer el de la página.
for(let i=1;i<L.length;i++){
 const a=L.slice(0,i),b=L.slice(i)
 const cuenta=(a,p)=>a.reduce((s,t,j)=>s+ +(M(t)&&x(a[j+1]||[])===p),0)
 const errores=L.reduce((s,t,j)=>s+ +(M(t)&&x(L[j+1]||[])!==(j<i)),0)
 cambios.push({ultimoW:i,errores_maitaki:errores,maharoga_der:b.filter(x).length,doble_izq:a.filter(t=>texto(t)==='ihe ihe tau').length,maitaki_izq:cuenta(a,true)+cuenta(a,false),maitaki_der:cuenta(b,true)+cuenta(b,false)})
}
for(const {id,y} of filas){
 for(const [i,t] of y.entries()){
  const normal=texto(t)
  if(x(t)){
   const j=y.findLastIndex((v,k)=>k<i&&M(v))
   const marco=normal.replace(/\bmaharoga\b/g,'X')
   entornos.push({id,W:i+1,voz:normal,maitaki:j<0?'-':j+1,previo:j<0?'-':texto(y[j]),distancia:j<0?'-':i-j,marco,identico:+(j>=0&&texto(y[j]).replace(/\bmaitaki\b/g,'X')===marco)})
  }
  if(i===0)continue
  const a=texto(y[i-1]).split(' '),b=normal.split(' ')
  if(a.length!==b.length||a.length<2)continue
  const dif=a.flatMap((v,k)=>v===b[k]?[]:[k])
  if(dif.length!==1)continue
  const z=dif[0]
  pares.push({id,W:i,W2:i+1,primera:a[z],segunda:b[z],marco:a.map((u,k)=>k===z?'X':u).join(' ')})
 }
}
const r=new Map()
for(const {id,primera,segunda,marco} of pares){
 const k=primera+' '+segunda
 if(!r.has(k))r.set(k,{primera,segunda,n:0,marcos:new Set(),ids:new Set()})
 const t=r.get(k)
 t.n++;t.marcos.add(marco);t.ids.add(id)
}
const tipos=[...r.values()].map(t=>({primera:t.primera,segunda:t.segunda,n:t.n,marcos:t.marcos.size,lineas:t.ids.size,ids:[...t.ids].join('/')})).sort((a,b)=>b.marcos-a.marcos||b.n-a.n)
tabla('paginasAa7',paginas)
tabla('cortesAa7',cambios)
tabla('frasesAa7',formas)
tabla('marcosMaharoga',entornos)
tabla('sustitucionesW',pares)
tabla('tiposSustitucionW',tipos)
