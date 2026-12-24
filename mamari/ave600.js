// R241–R244. node mamari/ave600.js [--verificar]. Solo se lee la matriz gráfica.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const leer=p=>fs.readFileSync(path.join(__dirname,p),'utf8').replace(/\r\n/g,'\n')
const huella=s=>require('node:crypto').createHash('sha256').update(s).digest('hex')
const csv=leer('journal.pone.0353287.s002.csv')
assert.equal(huella(csv),'14088bf2458d180a4bda1b8f8e0a6dd671745c5627bfeee7feac1cf98a9a8b3b')
const fuente=leer('../experimentos/Viento_lluvia.js')
assert.equal(huella(fuente),'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(fuente.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const [cab,...filas]=csv.trimEnd().split('\n').map(x=>x.split(','))
assert.equal(cab.length,49)
assert(filas.length===31&&filas.every((f,i)=>+f[0]===i+1&&f.length===49))
const raiz=(x,r)=>(x||'').split(/[#_/]/).includes(r)

// R241. Intervalos circulares. No se consideran vacías las celdas internas al contar.
function ciclo(id,j){
 const nombres=filas.map(row=>row[j+1])
 while(nombres.length&&!nombres.at(-1))nombres.pop()
 const cadenas=[]
 nombres.forEach((s,k)=>{
  if(!raiz(s,'kore'))return
  if(!raiz(nombres[k-1],'kore'))cadenas.push({inicio:k+1,n:0})
  cadenas.at(-1).n++
 })
 const series=cadenas.filter(x=>x.n>=2),[a,b]=series
 const base={id,n:nombres.length,series,huecos:nombres.flatMap((s,k)=>s?[]:[k+1])}
 if(!b)return base
 const dentro=nombres.slice(a.inicio-1+a.n,b.inicio-1)
 const vuelta=nombres.slice(b.inicio-1+b.n).concat(nombres.slice(0,a.inicio-1))
 assert.equal(dentro.length+vuelta.length+a.n+b.n,nombres.length)
 return {...base,seisCinco:a.n===6&&b.n===5,dentro:dentro.length,vuelta:vuelta.length,
   huecosVuelta:vuelta.filter(s=>!s).length,...(id.startsWith('RPN')?{orden:vuelta,interior:dentro}:{})}
}
const listas=cab.slice(1).map(ciclo)
const locales=listas.filter(x=>x.id.startsWith('RPN')&&x.seisCinco)
const externas=listas.filter(x=>!x.id.startsWith('RPN')&&x.series.length>=2)
const dist=a=>Object.fromEntries([...new Set(a)].sort((x,y)=>x-y).map(k=>[k,a.filter(s=>k===s).length]))
const grupos=(ed,l)=>ed.find(x=>x[0]===l)[1]
function extraer(ed){
 const seis=grupos(ed,'Ca6'),siete=grupos(ed,'Ca7'),ocho=grupos(ed,'Ca8'),nueve=grupos(ed,'Ca9')
 const fin=seis.findIndex(g=>g.includes(711))
 const I=seis.slice(fin+1,seis.findIndex((g,i)=>i>fin&&g.includes(390)))
 const peces=a=>a.flatMap((g,i)=>g.includes(711)?[i]:[])
 const [iii,iv,v]=peces(siete),[vi,vii,viii]=peces(ocho)
 const hasta=(a,i,j)=>a.slice(i+1,a.findIndex((g,k)=>k>i&&k<j&&g.includes(390)))
 const III=hasta(siete,iii,iv),IV=hasta(siete,iv,v),VI=hasta(ocho,vi,vii),VII=hasta(ocho,vii,viii)
 const VIII=ocho.slice(viii+1)
 assert.deepEqual(I,[[40,10],[40],[30]])
 assert.deepEqual(III,[[40],[74,40],[59],[40]])
 assert.deepEqual(IV,[[44,40],[40],[143],[152]])
 assert.deepEqual(VI,[[40],[40],[3,40]])
 assert.deepEqual(VII,[[600],[40],[40],[40],[40],[40]])
 assert.deepEqual(VIII,[[280],[385],[385]])
 const inicioCa9=nueve.slice(0,2)
 assert.deepEqual(inicioCa9,[[40],[40]])
 return {I,III,IV,VI,VII,VIII,inicioCa9}
}
const madera=M.map(extraer)
assert.deepEqual(madera[0],madera[1])
const {I,III,IV,VI,VII}=madera[0]
const ajustes=[]
for(const ave of [0,1])for(const treinta of [0,1])for(const ca9 of [0,1,2])for(const final of [0,1]){
 const n=VI.length+VII.length-1+ave+I.length-1+treinta+ca9+final
 ajustes.push({ave,treinta,ca9,final,n,encajan:locales.filter(x=>x.vuelta===n).map(x=>x.id)})
}
const cuenta={listas,ajustes,madera:madera[0],exteriores:dist(externas.map(x=>x.vuelta)),
 controlInterior:locales.map(x=>({id:x.id,dentro:x.dentro,grupos:III.length+IV.length,
  diferencia:III.length+IV.length-x.dentro}))}

// R242. Se conserva cada 711 y su sufijo. No se asigna un número de grupo al canto.
const lunar=(l,g)=>l==='Ca7'||l==='Ca8'||(l==='Ca6'&&g>=19)||(l==='Ca9'&&g<=2)
function limites(ed){
 const cierres=[],fuera=[]
 for(const [l,G] of ed){
  const plano=G.flatMap((g,i)=>g.map((z,j)=>({z,g:i+1,c:j+1})))
  plano.forEach(({z,g,c},i)=>{
   if(z!==711)return
   const antes=plano.slice(Math.max(0,i-7),i+1).map(t=>t.z)
   const sig=plano[i+1]
   const caso={l,g,c,antes,despues:sig?.z??null,grupoSiguiente:G[g]??null}
   if(lunar(l,g))cierres.push(caso)
   else fuera.push(caso)
  })
 }
 const orden=['I','III','IV','V','VI','VII','VIII']
 assert.equal(cierres.length,orden.length)
 cierres.forEach((x,i)=>{x.id=orden[i]})
 const comunes=arr=>{
   const r=[]
   for(let i=1;i<=Math.min(...arr.map(x=>x.antes.length));i++){
    const z=arr[0].antes.at(-i)
    if(arr.some(x=>x.antes.at(-i)!==z))break
    r.unshift(z)
   }
   return r
 }
 const sinVII=cierres.filter(x=>x.id!=='VII')
 const sufijo=comunes(sinVII)
 const termina=x=>x.antes.slice(-sufijo.length).join()===sufijo.join()
 const con600=x=>x.despues===600
 return {sufijo,recuperaVII:termina(cierres.find(x=>x.id==='VII')),cierres,fuera,
   conVecinoLegible:fuera.filter(x=>x.despues!==null&&x.despues!==0&&x.despues!==999).length,
   otrosCon600:sinVII.filter(con600).length,fueraCon600:fuera.filter(con600).length,
   sufijoFuera:fuera.filter(termina).length}
}

// R243. Medir huecos en el realce de Chauvet, no en la geometría 3D.
// Las parejas de bandas se fijaron visualmente. El umbral es un análisis de sensibilidad.
const perfiles=leer('perfiles600.csv')
assert.equal(huella(perfiles),'aef07ec58dee98ca3dfe09b3a1f9f0226aad05df19cc722e9a8203f43ffbab29')
const foto=fs.readFileSync(path.join(__dirname,'Ca8-600.png'))
assert.equal(huella(foto),'97ed0e783b7541d603287d0b494ff68ed43570913aac9635eca9cd6450b81a6f')
const pixel=perfiles.trimEnd().split('\n').map(r=>r.split(',').map(Number))
assert(pixel.length===29&&pixel.every((a,i)=>a[0]===i+62&&a.length===233))
const med=v=>{
 const a=v.filter(x=>x!==null).sort((x,y)=>x-y)
 return a.length?(a[Math.floor(a.length/2)]+a[Math.floor((a.length-1)/2)])/2:null
}
const bandas=[[43,61],[68,85],[120,141],[144,156],[157,169],[172,185],[186,199],[204,216],[217,231],[236,248],[249,260],[265,274]]
function medir(umbral){
 return Array.from({length:6},(_,i)=>{
  const [a,b]=bandas.slice(i*2,i*2+2)
  const filas=pixel.map(f=>{
   let l=a[1],r=b[0]
   while(l>=a[0]&&f[l-42]<umbral)l--
   while(r<=b[1]&&f[r-42]<umbral)r++
   return l<a[0]||r>b[1]?null:r-l-1
  })
  return {n:filas.filter(x=>x!==null).length,mediana:med(filas),filas}
 })
}
const foto600={bandas,umbrales:Object.fromEntries([120,140,160].map(u=>[u,medir(u)]))}

// R244. Componentes adyacentes y rachas de grupos simples. Las lagunas dividen las series.
function contexto(ed){
 const contactos=[],series=[],aves=[]
 for(const [l,G] of ed){
  const simple=i=>G[i]?.length===1&&G[i][0]>0&&G[i][0]!==999?G[i][0]:null
  G.forEach((g,i)=>{
   if(simple(i)===600)aves.push({l,g:i+1})
   g.forEach((a,k)=>{
    const dentro=k+1<g.length,b=dentro?g[k+1]:G[i+1]?.[0]
    if((a===600&&b===40)||(a===40&&b===600)){
     contactos.push({l,g:i+1,c:k+1,orden:[a,b],dentro,grupos:G.slice(i,i+(dentro?1:2)),lunar:lunar(l,i+1)||(!dentro&&lunar(l,i+2))})
    }
   })
  })
  for(let i=0;i<G.length;){
   const a=simple(i)
   if(!a||a===600){i++;continue}
   let j=i+1
   while(j<G.length&&simple(j)===a)j++
   if(j-i>=2){
    const izq=simple(i-1)===600,der=simple(j)===600
    const interior=i>0&&j<G.length&&[G[i-1],G[j]].every(g=>g.length&&g.every(z=>z>0&&z!==999))
    series.push({l,g:i+1,n:j-i,a,izq,der,interior,lunar:lunar(l,i+1)||lunar(l,j)})
   }
   i=j
  }
 }
 function resumen(r){
  return {series:r.length,precedidas:r.filter(x=>x.izq).length,seguidas:r.filter(x=>x.der).length,
   precedidasEn:[...new Set(r.filter(x=>x.izq).map(x=>x.l[0]))],seguidasEn:[...new Set(r.filter(x=>x.der).map(x=>x.l[0]))]}
 }
 const noC=series.filter(x=>x.l[0]!=='C')
 return {lineas:ed.length,avesSimples:aves.length,contactos,casos:series.filter(x=>x.izq||x.der),
  umbrales:[2,3].map(n=>({n,externas:resumen(series.filter(x=>!x.lunar&&x.n>=n)),sinC:resumen(noC.filter(x=>x.n>=n)),
   sinCInterior:resumen(noC.filter(x=>x.n>=n&&x.interior))}))}
}
const salida={cuenta,limites:M.map(limites),foto600,contexto:M.map(contexto)}
assert.deepEqual(locales.map(x=>x.vuelta),[10,11,11])
assert.equal(externas.length,25)
for(const d of salida.limites){
 assert.deepEqual(d.sufijo,[41,670,8,78,711])
 assert(d.recuperaVII&&d.otrosCon600===0)
}
assert.deepEqual(foto600.umbrales[140].map(x=>x.mediana),[16,11,12,13,14,10.5])
assert.deepEqual(salida.contexto.map(d=>d.umbrales.map(z=>[z.sinC.precedidas,z.sinC.seguidas])),[[[3,3],[0,1]],[[2,4],[0,2]]])
if(process.argv.includes('--verificar')){
 assert.deepEqual(salida,JSON.parse(leer('ave600.json')))
 console.log('R241–R244 OK')
}else process.stdout.write(JSON.stringify(salida,null,1)+'\n')
