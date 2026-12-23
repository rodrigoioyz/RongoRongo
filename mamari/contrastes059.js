// R166–R173. Lectura de las matrices, sin ejecutar experimentos anteriores.
'use strict'
const fs=require('node:fs')
const path=require('node:path')
const assert=require('node:assert/strict')
const {inflateSync}=require('node:zlib')
function read(p){return fs.readFileSync(path.join(__dirname,p),'utf8')}
const [M,O]=JSON.parse(inflateSync(Buffer.from(read('../experimentos/Viento_lluvia.js').match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(read('../experimentos/Diccionario_HPQ.js').match(/const dic=(\{[^\n]+\})/)[1])
for(const [k,v] of [[147,'atua'],[154,'hatu'],[77,'marama'],[91,'ahi'],[6,'henua'],[103,'mata'],[200,'honu']])assert.equal(dic[k],v)
const index=(a,f)=>a.flatMap((v,i)=>f(v,i)?[i]:[])
const between=(a,f,h)=>index(a,(g,i)=>f(g)&&i+1<a.length&&h(a[i+1]))
const one=v=>a=>a.length===1&&a[0]===v
const hook=a=>one(59)(a)||one(144)(a)
const moon=one(40)
const increment=a=>a.map(v=>v+1)
const near=(i,j,G,W,pct)=>100*Math.abs((2*i+1)*W-(2*j+1)*G)<=2*pct*G*W
const pad=(a,G,W)=>a.map(i=>Math.floor((i+.5)*W/G)+1)
// Los identificadores de palabras son de la matriz oral O. 384 tiene lectura discutida.
// R022 distingue 55,66,81,392,456,511,574. Se trata 384 solo en la variante amplia.
const serie=[55,66,81,392,456,511,574]
const mentioned=(a,ids)=>a.some(x=>ids.includes(x))
function grafica(lines){
 const pares=[],sueltos=[],inversos=[],girados=[]
 for(const [linea,g] of lines){
   const a=g.flatMap((v,i)=>v.map(n=>[n,i+1]))
   for(let i=1;i<a.length;i++){
     const [l,gl]=a[i-1],[r,gr]=a[i]
     const ficha={linea,grupos:[gl,gr],componentes:[l,r],unidos:gl===gr}
     if([59,144].includes(l)&&r===40){
       sueltos.push(ficha)
       if(hook(g[gl-1])&&moon(g[gr-1])&&gr===gl+1)pares.push(ficha)
     }
     if(l===40&&[59,144].includes(r))inversos.push(ficha)
     if(([59,144].includes(l)&&r===42)||(l===42&&[59,144].includes(r)))girados.push(ficha)
   }
 }
 return {lineas:lines.length,pares,contiguos:sueltos,inversos,girados}
}
function eco(lines,incluir384){
 const vocab=incluir384?[...serie,384]:serie
 const candidato=z=>mentioned(z,vocab),m=z=>z.includes(77)
 const entradas=[],ordenInverso=[]
 for(const [linea,w,g] of lines){
   const a=between(g,hook,moon),b=between(w,candidato,m),rev=between(w,m,candidato)
   if(rev.length)ordenInverso.push({linea,W:increment(rev)})
   if(!a.length&&!b.length)continue
   const pares=a.flatMap(i=>b.map(j=>{
     const centros=pad([i,i+1],g.length,w.length)
     const desfases=[j+1-centros[0],j+2-centros[1]]
     const admitido=[4,8].map(t=>[0,1].every(k=>near(i+k,j+k,g.length,w.length,t)))
     return {G:i+1,W:j+1,centros,desfases,ambos4:admitido[0],ambos8:admitido[1]}
   }))
   entradas.push({linea,grupos:g.length,segmentos:w.length,G:increment(a),W:increment(b),pares,
     secuencias:b.map(j=>w.slice(j,j+2)),ganchos:increment(index(g,hook)),crecientes:increment(index(g,moon))})
 }
 return {vocab,entradas,ordenInverso}
}
// Máximo número de parejas ordenadas sin reutilizar un grupo o una unidad oral.
// Si los primeros son incompatibles se descarta el más temprano, pues los centros aumentan.
function emparejar(a,b,G,W,pct){
 const salida=[]
 let x=0,y=0
 while(x<a.length&&y<b.length){
   const i=a[x],j=b[y]
   if(near(i,j,G,W,pct)){salida.push([i+1,j+1]);x++;y++}
   else if((2*i+1)*W<(2*j+1)*G)x++
   else y++
 }
 return salida
}
function control(lines,signos,word,pct,conHuri=false,sin=null){
 const filas=[]
 for(const [linea,w,g] of lines){
   const a=index(g,z=>mentioned(z,signos)),b=index(w,z=>z.includes(word)&&(!conHuri||z.includes(153))&&(!sin||!z.includes(sin)))
   if(!a.length&&!b.length)continue
   const sim=s=>emparejar(a,b.map(x=>(x+s)%w.length).sort((i,j)=>i-j),g.length,w.length,pct)
   const fondo=w.reduce((t,_,j)=>t+sim(j).length,0)/w.length
   filas.push({linea,G:increment(a),W:increment(b),pares:sim(0),fondo})
 }
 const total=f=>filas.reduce((n,r)=>n+f(r),0)
 const comunes=filas.filter(f=>f.G.length&&f.W.length)
 return {signos,palabra:conHuri?'hatu + huri':(dic[word]||'huri'),sin,margen:pct,n:lines.length,grupos:total(f=>f.G.length),segmentos:total(f=>f.W.length),
    lineasConPalabra:total(f=>Number(f.W.length>0)),coincidenEnLinea:comunes.length,aciertos:total(f=>f.pares.length),
    fondo:+total(f=>f.fondo).toFixed(3),detalle:comunes}
}
function contraste(lines){
 const excluidas=lines.filter(([l])=>/^Ca[6-9]$/.test(l)).map(x=>x[0])
 const otras=lines.filter(([l])=>!excluidas.includes(l))
 assert.equal(otras.length,79)
 const sal=[]
 for(const sig of [[59],[59,144]])for(const palabra of [147,154])for(const pct of [4,8])
   sal.push(control(otras,sig,palabra,pct))
 return {excluidas,pruebas:sal}
}
function triples(d,i){
 const q=[['Cb10',9],[i?'Ha4':'Hr4',11],[i?'Pa3':'Pr3',i?53:55]]
 const centros=q.map(([linea,k])=>{
    const g=d.find(x=>x[0]===linea)[1].slice(k-1,k+2)
    return {linea,inicio:k,g}
 })
 const externos=[]
 for(const [l,g] of d)for(const [j,v] of g.entries()){
    if(q.some(([linea,k])=>linea===l&&j+1===k+1))continue
    if(mentioned(v,[59,144,451,455,456])&&mentioned(v,[8,81]))
      externos.push({linea:l,G:j+1,grupo:v})
 }
 return {centros,externos}
}
function aa1(lines){
 const [,w,g]=lines.find(x=>x[0]==='Aa1')
 const sec=index(w,x=>mentioned(x,serie)),fire=index(w,x=>x.includes(91))
 const otros=index(w,x=>mentioned(x,[427,174]))
 const evaluacion=[4,8].map(margen=>{
   const grupos=index(g,x=>x.includes(8)).map(k=>{
     const cerca=j=>near(k,j,g.length,w.length,margen)
     const hau=sec.filter(cerca),ahi=fire.filter(cerca)
     const doble=hau.some(h=>ahi.some(j=>Math.abs(h-j)<=1))
     return {G:k+1,grupo:g[k],hau:increment(hau),ahi:increment(ahi),otras:increment(otros.filter(cerca)),doble}
   })
   return {margen,grupos}
 })
 return {linea:'Aa1',hau:increment(sec),ahi:increment(fire),evaluacion}
}
function huri(lines){
 const fuera=lines.filter(([l])=>!/^Ca[6-9]$/.test(l))
 const casos=fuera.filter(([l])=>l==='Bv4'||l==='Bv10')
 const resto=fuera.filter(t=>!casos.includes(t))
 const candidatos=[]
 for(const [l,w,g] of casos){
    for(const i of between(g,x=>x.includes(59),x=>x.includes(2))){
      const j=index(w,(z,h)=>z.includes(154)&&z.includes(153)&&near(i,h,g.length,w.length,8))
      candidatos.push({linea:l,G:i+1,par:g.slice(i,i+2),voces:j.map(h=>({W:h+1,segmento:w[h],
          distancia:[i,i+1].map(k=>+(100*Math.abs((k+.5)/g.length-(h+.5)/w.length)).toFixed(2))}))})
    }
 }
 const pruebas=[]
 for(const signos of [[59],[2]])for(const pct of [4,8])pruebas.push(control(resto,signos,154,pct,true))
 const sinPareja=[]
 for(const word of [153,154])for(const pct of [4,8]){
   const sin=word===153?154:153
   const solo=resto.filter(([,w])=>!w.some(z=>z.includes(153)&&z.includes(154)))
   const base=control(solo,[2],word,pct,false,sin)
   const candidatos=new Set(solo.flatMap(([,w,g])=>g.flat()).filter(n=>n>0&&n!==999))
   const rivales=[]
   for(const n of candidatos){
     const q=control(solo,[n],word,pct,false,sin)
     if(q.grupos<5)continue
     rivales.push({n,aciertos:q.aciertos,fondo:q.fondo,ventaja:+(q.aciertos-q.fondo).toFixed(3)})
   }
   rivales.sort((a,b)=>b.ventaja-a.ventaja||a.n-b.n)
   const objetivo=rivales.find(x=>x.n===2)
   sinPareja.push({base,signos:rivales.length,objetivo,mejores:rivales.filter(x=>x.ventaja>objetivo.ventaja).length,
     empatados:rivales.filter(x=>x.ventaja===objetivo.ventaja).length,primeros:rivales.slice(0,6)})
 }
 return {candidatos,pruebas,sinPareja}
}
// R170. En cada ronda se desplaza la misma línea para todas las hipótesis.
// Al buscar el máximo se incluyen los dos términos y los dos márgenes.
function maximo(lines){
 const solo=lines.filter(([l,w])=>!/^Ca[6-9]$/.test(l)&&l!=='Bv4'&&l!=='Bv10'&&!w.some(z=>z.includes(153)&&z.includes(154)))
 const freq=new Map()
 for(const [,,g] of solo)for(const grupo of g)for(const x of new Set(grupo))
   if(x>0&&x!==999)freq.set(x,(freq.get(x)||0)+1)
 const signos=[...freq.keys()].filter(k=>freq.get(k)>=5).sort((a,b)=>a-b)
 const hip=[153,154].flatMap(palabra=>[4,8].flatMap(margen=>signos.map(n=>({palabra,margen,n}))))
 const fondo=new Float64Array(hip.length),objetivo=signos.indexOf(2)
 const tabla=[]
 for(const [linea,w,g] of solo){
   if(!w.some(t=>mentioned(t,[153,154])))continue
   const gi=signos.map(n=>index(g,t=>t.includes(n)))
   const voz=[153,154].map(p=>index(w,t=>t.includes(p)))
   const opciones=w.map((_,s)=>{
     const b=voz.map(seq=>seq.map(j=>(j+s)%w.length).sort((a,b)=>a-b))
     const hits=[]
     hip.forEach(({palabra,margen},k)=>{
       const a=gi[k%signos.length],u=b[palabra-153]
       if(!a.length||!u.length)return
       const v=emparejar(a,u,g.length,w.length,margen).length
       fondo[k]+=v/w.length
       for(let h=0;h<v;h++)hits.push(k)
     })
     return hits
   })
   tabla.push({linea,opciones})
 }
 const semilla=20261223,rondas=50000
 let seed=semilla
 function azar(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296}
 const puntos=new Uint8Array(hip.length)
 let umbral,solo002=0,signos4=0,ambosMargenes=0,ambosTerminos=0
 for(let r=0;r<=rondas;r++){
   puntos.fill(0)
   for(const {opciones} of tabla)for(const k of opciones[r===0?0:Math.floor(azar()*opciones.length)])puntos[k]++
   if(!r){umbral=puntos[objetivo]-fondo[objetivo];continue}
   let primero=hip.length
   for(let k=0;k<hip.length;k++)if(puntos[k]-fondo[k]>=umbral-1e-10){primero=k;break}
   if(puntos[objetivo]-fondo[objetivo]>=umbral-1e-10)solo002++
   if(primero<signos.length)signos4++
   if(primero<2*signos.length)ambosMargenes++
   if(primero<hip.length)ambosTerminos++
 }
 return {semilla,rondas,signos:signos.length,lineas:tabla.map(t=>t.linea),umbral:+umbral.toFixed(6),solo002,signos4,ambosMargenes,ambosTerminos}
}
function marcos(d,o){
 const secuencias=(a,valor)=>a.flatMap(([linea,g])=>index(g,(v,i)=>v.includes(valor)&&g[i+2]?.includes(valor))
   .map(i=>({linea,inicio:i+1,trio:g.slice(i,i+3),siguiente:g[i+3]||null})))
 const todos=secuencias(d,280)
 const simples=todos.filter(t=>t.trio.every(x=>x.length===1))
 const x=o.map(([l,,g])=>[l,g])
 return {todos,simples,centrados:simples.filter(t=>one(2)(t.trio[1])),
    recitadas:secuencias(x,280),control290:secuencias(x,290),honu:secuencias(o,200)}
}
function centros(lines){
 const excluir=new Set(O.flat().filter(([l,w,g])=>/^Ca[6-9]$/.test(l)||w.some(x=>x.includes(153)&&x.includes(154))||
   g.some(y=>mentioned(y,[280,290]))).map(x=>x[0]))
 // Se conservan las posiciones de grupos no elegibles para no desplazar los centros.
 const otras=lines.filter(([l])=>!excluir.has(l)).map(([l,w,g])=>[l,w,g.map(t=>t.length===1?t:[])])
 const matriz=[4,8].map(margen=>{
   const filas=[153,6,103].map(word=>[2,1,20].map(n=>{
      const c=control(otras,[n],word,margen)
      return {...c,ventaja:+(c.aciertos-c.fondo).toFixed(3)}
   }))
   const ordenes=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]
   const ranking=ordenes.map(v=>({orden:v.map(j=>[2,1,20][j]),puntos:+v.reduce((s,j,k)=>s+filas[k][j].ventaja,0).toFixed(3)}))
   ranking.sort((a,b)=>b.puntos-a.puntos)
   return {margen,filas,ranking}
 })
 return {lineas:otras.length,excluir:[...excluir],matriz}
}
function cola(lines){
 const [,w,g]=lines.find(t=>t[0]==='Ca14')
 const final=g.slice(-11),claves=new Map([[290,200],[1,6],[20,103]])
 const inicios=w.slice(0,w.length-final.length+1).map((_,j)=>{
   const filas=final.map((v,i)=>{
     const id=claves.get(v[0])
     return {G:g.length-10+i,W:j+i+1,grupo:v,segmento:w[j+i],ancla:id??null,acierto:id?w[j+i].includes(id):null}
   })
   return {inicio:j+1,n:filas.filter(t=>t.acierto).length,filas}
 })
 inicios.sort((a,b)=>b.n-a.n||a.inicio-b.inicio)
 const mejor=inicios[0]
 const resto=lines.filter(t=>t[0]!=='Ca14')
 const controles=[]
 for(const [signo,voz] of [[280,200],[290,200],[95,432],[683,40]])for(const margen of [4,8]){
   const v=control(resto,[signo],voz,margen)
   controles.push({...v,palabra:({200:'honu',432:'heheu',40:'manu'})[voz],id:voz})
 }
 const enmascarados=[[290],[1,20]].map(ocultos=>{
   const ranking=inicios.map(({inicio,filas})=>{
     const puntos=ocultar=>filas.filter(f=>ocultos.includes(f.grupo[0])===ocultar&&f.acierto).length
     return {inicio,visibles:puntos(false),ocultos:puntos(true)}
   }).sort((a,b)=>b.visibles-a.visibles||a.inicio-b.inicio)
   return {ocultos,ranking}
 })
 return {mejor,puntuaciones:inicios.map(t=>[t.inicio,t.n]),enmascarados,sobrantes:w.slice(mejor.inicio-1+final.length),controles}
}
const sal=M.map((d,i)=>{
 const o=O[i]
 assert.equal(o.length,83)
 const cb=o.find(x=>x[0]==='Cb10')[1]
 return {edicion:'D'+(i+1),grafica:grafica(d),con384:eco(o,true),sin384:eco(o,false),
   control:contraste(o),paralelos:triples(d,i),cb10voz:cb.slice(9,15),aa1:aa1(o),huri:huri(o),
   maximo:maximo(o),marcos:marcos(d,o),centros:centros(o),ca14:cola(o)}
})
module.exports=sal
if(require.main===module)console.log(JSON.stringify(sal,null,2))
