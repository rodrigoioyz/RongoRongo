// Rapa Nui. Asociación entre los grupos escritos y la segmentación oral de Metoro.
// Node 18+ sin red. Fuentes numéricas de Contraste_144_059.js (D1 y los grupos de voz).
// El número de cada palabra es el entero de su índice en base 36 en rongorongo_transferencia.js.
// Se ocultan las palabras no necesarias, conservando las fronteras y el orden.
// Grupos de la cara Ev ya invertidos en los datos del proyecto.
'use strict'
// D1, corpus numérico del proyecto basado en rongopy b08f391fbd305705fb2942ba9f8ca54d5826290a.
// D2 usa Tahua en corpus_006_corregido.jsonl. Se anulan componentes uncertain, no bordes unknown.
// Los índices aw y 29 corresponden a hahaú y hahau en la segmentación de trabajo de Barthel.
// Ejecutar con node Prueba_144_Tahua.js. Salida JSON por consola.
const [o,alt]=JSON.parse(require('node:zlib').inflateSync(Buffer.from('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','base64')))
const num=x=>parseInt(x,36)
const dic={ka:'0',ku:'22',kua:'g',te:'3',tea:'59',hau:'1u','haú':'1j',hahaua:'fy',hauhaua:'e7',hauhau:'co',manu:'14',ika:'4p',honu:'5k',tagata:'s',maro:'24',rei:'5e',ragi:'4',marama:'25',rima:'1y',henua:'6',maitaki:'1b',poporo:'80',mauga:'96',ariki:'1c',moa:'18',haga:'17',vero:'1a',moko:'64',pure:'4g','hahaú':'aw',hahau:'29',hia:'20',erua:'9l',etoru:'9o',hetu:'54',agaagata:'6t',inoino:'6c',hipu:'7u',kiore:'hn'}
const lex=Object.fromEntries(Object.entries(dic).map(([k,v])=>[num(v),k]))
const inicial=['hau','haú','hahaua','hauhau','hauhaua']
let grupos=[...inicial,'hahaú','hahau']
const particulas=['ka','ku','kua']
const seleccion=z=>z.map(x=>lex[x]||'_')
function tipo(z){
 const a=seleccion(z)
 if(a.some((x,i)=>x==='hau'&&a[i+1]==='tea'))return 'tea'
 if(a.some((x,i)=>grupos.includes(x)&&particulas.includes(a[i-1])))return 'pred'
 if(a.some(x=>grupos.includes(x)))return 'otro'
 return '-'
}
const A=o.filter(([id])=>id[0]==='A')
// Valores propuestos para alinear, sin convertir las glosas en traducciones.
// La versión mínima se restringe a seis correspondencias.
const matriz={1:'henua',2:'maitaki',3:'maro',6:'rima',7:'rei',9:'ragi',11:'henua',34:'poporo',40:'marama',48:'mauga',69:'moko',200:'tagata',280:'honu',600:'manu',700:'ika'}
const minima=[3,6,9,40,600,700]
const suprimir=z=>z.some(s=>[144,59,5].includes(s))
function alinear(id,w,g,bono=4,conjunto=matriz){
 let n=g.length,m=w.length
 let a=g.map(z=>suprimir(z)?[]:z.map(x=>conjunto[x]).filter(Boolean))
 let b=w.map(seleccion)
 function tabla(a,b){
 const D=Array.from({length:n+1},()=>new Int16Array(m+1))
 for(let i=0;i<=n;i++)D[i][0]=-i
 for(let j=0;j<=m;j++)D[0][j]=-j
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)
 D[i][j]=Math.max(D[i-1][j]-1,D[i][j-1]-1,D[i-1][j-1]+(a[i-1].some(x=>b[j-1].includes(x))?bono:0))
 return D
 }
 const F=tabla(a,b),R=tabla(a.slice().reverse(),b.slice().reverse()),best=F[n][m]
 let resultados=[]
 for(let i=0;i<n;i++){
 let pos=[],salta=false
 for(let j=0;j<=m;j++){
 if(F[i][j]-1+R[n-i-1][m-j]===best)salta=true
 if(j<m&&F[i][j]+R[n-i-1][m-j-1]===best)pos.push(j+1)
 }
 let univoca=!salta&&pos.length===1
 let tipos=pos.map(j=>tipo(w[j-1]))
 resultados.push({id,i:i+1,g:g[i],pos,salta,univoca,tipos})
 }
 return resultados
}

function mapa(d,cond){
 return d.reduce((mask,[id,w,g],i)=>mask|(cond(w,g)?1<<i:0),0)
}
function pop(x){let k=0;while(x){x&=x-1;k++}return k}
// Comparaciones descriptivas. Los filtros se eligieron al observar los datos.
function prueba(d,criterio='pred'){
 const target=mapa(d,w=>w.some(z=>tipo(z)===criterio))
 const sig=[...new Set(d.flatMap(x=>x[2].flat()))].filter(s=>s>0&&s<999)
 const modos={inicio:(x,s)=>x[0]===s,cualquiera:(x,s)=>x.includes(s),solo:(x,s)=>x.length===1&&x[0]===s,final:(x,s)=>x.at(-1)===s}
 let candidatos=[]
 for(let [modo,fn] of Object.entries(modos)){
 let arr=sig.map(s=>[s,mapa(d,(w,g)=>g.some(z=>fn(z,s)))])
 candidatos.push([modo,arr])
 }
 const info=candidatos.map(([modo,arr])=>{
 let ta=arr.map(([s,m])=>[s,pop(m^target)]).sort((x,y)=>x[1]-y[1])
 return [modo,ta.slice(0,5),ta.filter(x=>x[0]===144)]
 })
 const combinaciones=[]
 for(let x=0;x<65536;x++)if(pop(x)===pop(target))combinaciones.push(x)
 const filtra=x=>pop(x&255)===pop(target&255)
 const perm=[candidatos.slice(0,1),candidatos].map(L=>{
 const ms=new Set(L.flatMap(([modo,a])=>a.map(x=>x[1])))
 const ensayos=combinaciones.filter(x=>ms.has(x))
 return {universo:combinaciones.length,exactos:ensayos.length,porCara:combinaciones.filter(filtra).length,exactosCara:ensayos.filter(filtra).length}
 })
 const aciertos=candidatos[0][1]
 const caras=[255,65280].map(mask=>{let q=aciertos.filter(([s,m])=>(m&mask)===(target&mask));return {muestra:mask===255?'Ab':'Aa',ajustan:q.length,ambas:q.filter(([s,m])=>m===target).map(x=>x[0])}})
 const cerca=Array.from({length:16},(_,i)=>aciertos.filter(([s,m])=>((m^target)&~(1<<i))===0).length)
 return {target,signos:sig.length,info,perm,caras,cerca}
}
function perfil(d){
 return d.map(([id,w,g])=>[id,...['pred','tea','otro'].map(t=>w.flatMap((z,i)=>tipo(z)===t?[i+1]:[])),g.flatMap((z,i)=>z.includes(144)?[[i+1,z]]:[])])
}

// En todos los caminos de puntaje óptimo, extremos del número de parejas objetivo.
// Si una línea no tiene el signo o la expresión ambos extremos son cero.
function juntas([id,w,g],signos,etiqueta='pred',conjunto=matriz,bono=4){
 const T=w.map(z=>etiqueta==='inclusiva'?contiene(z):tipo(z)===etiqueta),G=g.map(z=>z.some(x=>signos.includes(x)))
 const tg=T.filter(Boolean).length,gg=G.filter(Boolean).length
 if(!tg||!gg)return {id,tg,gg,min:0,max:0}
 const a=g.map(z=>suprimir(z)?[]:z.map(x=>conjunto[x]).filter(Boolean)),b=w.map(seleccion)
 let D=Array.from({length:b.length+1},(_,j)=>[-j,0,0])
 for(let i=1;i<=a.length;i++){
 const E=[[-i,0,0]]
 for(let j=1;j<=b.length;j++){
 const s=D[j-1][0]+(a[i-1].some(x=>b[j-1].includes(x))?bono:0)
 const h=+(T[j-1]&&G[i-1]),l=E[j-1][0]-1,r=D[j][0]-1
 const p=Math.max(s,l,r)
 E.push([p,Math.min(s===p?D[j-1][1]+h:1e6,l===p?E[j-1][1]:1e6,r===p?D[j][1]:1e6),
 Math.max(s===p?D[j-1][2]+h:0,l===p?E[j-1][2]:0,r===p?D[j][2]:0)])
 }
 D=E
 }
 return {id,tg,gg,min:D.at(-1)[1],max:D.at(-1)[2]}
}
const minimos=Object.fromEntries(minima.map(x=>[x,matriz[x]]))
function cuenta(d,s,t='pred',m=matriz,bono=4){
 const r=d.map(row=>juntas(row,s,t,m,bono))
 return Object.fromEntries(['tg','gg','min','max'].map(k=>[k,r.reduce((a,x)=>a+x[k],0)]))
}
const ext=o.filter(x=>x[0][0]!=='A')
const a2=A.map(([id,w])=>[id,w,new Map(alt).get(id)])

// Competidores bajo el mismo alineamiento, sin cambiar los puntos de referencia.
// Entre códigos sin glosa en la matriz, tampoco se usa el candidato para puntuar.
function rivales(d,t){
 let cod=[...new Set(d.flatMap(x=>x[2].flat()))].filter(s=>s>0&&s<999)
 let r=cod.map(s=>({s,...cuenta(d,[s],t)})).sort((x,y)=>y.max-x.max||y.min-x.min||x.gg-y.gg)
 return {n:r.length,top:r.slice(0,5),sinAncla:r.filter(x=>!matriz[x.s]).slice(0,4)}
}
function tablero(d,m=matriz,bono=4){
 return [[144,59],[5]].map(s=>['pred','tea'].map(t=>cuenta(d,s,t,m,bono)))
}
function resumen(d){
 let modelos=[matriz,minimos,{}, {...matriz,605:'manu'},...Object.keys(matriz).map(k=>Object.fromEntries(Object.entries(matriz).filter(([j])=>k!==j)))]
 return {principal:tablero(d),sensibilidad:modelos.map((m,i)=>({cambio:['base','seis','ninguna','sumar605'][i]||'quitar'+Object.keys(matriz)[i-4],tabla:tablero(d,m)})),bonos:[2,8].map(b=>tablero(d,matriz,b)),lineas:d.map(x=>juntas(x,[144,59])).filter(x=>x.tg||x.gg)}
}

const assert=require('node:assert/strict')
function posiciones(d,m=matriz){
 return d.flatMap(row=>{
 const a=alinear(...row,4,m)
 return row[1].flatMap((z,i)=>{
 if(tipo(z)!=='pred')return []
 const t=seleccion(z),j=t.findIndex((x,k)=>grupos.includes(x)&&particulas.includes(t[k-1]))
 return [{id:row[0],voz:i+1,formula:t.slice(j-1,j+1).join(' '),posibles:a.filter(x=>x.pos.includes(i+1)).map(x=>[x.i,x.g,x.univoca])}]
 })
 })
}
const amplia=grupos
grupos=inicial
const anterior=prueba(A)
grupos=amplia
const d2=o.map(row=>a2.find(r=>r[0]===row[0])||row)
// Verificación de las aperturas sin alinear ni ajustar distancias.
// Mamari Ca08, fuente externa https://kohaumotu.org/rongorongo_org/translit/mamari.html
// En D1 el registro arranca en 378y. Se conserva y se añade una alternativa separada.
const contenido=(z,p)=>seleccion(z).includes(p)
function contiene(z){const a=seleccion(z);return a.some((x,i)=>grupos.includes(x)&&particulas.includes(a[i-1]))}
const publicada=o.map(([id,w,g])=>[id,w,id==='Ca8'?[[40],[40],[40],[390,41],...g]:g])
function aperturas(d,fin=false){
 return d.map(([id,w,g])=>{
 let t=w.at(fin?-1:0)||[],v=fin?g.slice().reverse():g
 let n=contenido(t,'erua')?2:contenido(t,'etoru')?3:0
 let k=0
 if(v.length&&v[0].length&&!v[0].includes(0))while(k<v.length&&v[k].join()===v[0].join())k++
 return {id,n,k,inicio:v.slice(0,4),voz:seleccion(t)}
 })
}
const nums=aperturas(publicada)
const indicadores={numerales:nums.filter(x=>x.n),sinNumero:nums.filter(x=>x.k>=2&&!x.n),ca8base:aperturas(o).find(x=>x.id==='Ca8'),sinDato:nums.filter(x=>!x.k).length,final:aperturas(publicada,true).filter(x=>x.n)}
const cercaIka=o.flatMap(([id,w])=>w.flatMap((z,i)=>tipo(z)==='pred'&&w.slice(Math.max(0,i-1),i+2).some(v=>contenido(v,'ika'))?[[id,i+1]]:[]))
const solapamiento=o.flatMap(([id,w])=>w.flatMap((z,i)=>tipo(z)==='tea'&&contiene(z)?[[id,i+1]]:[]))
const revision={solapamiento,cercaIka,inclusiva:[cuenta(o,[59,144],'inclusiva'),cuenta(o,[5],'inclusiva')],conCa8:tablero(publicada),mamari:publicada.find(r=>r[0]==='Ca6').slice(1).map((a,i)=>i?a.slice(0,12):a.slice(0,7).map(seleccion))}
assert.equal(indicadores.numerales.length,6)
assert.ok(indicadores.numerales.every(x=>x.n===x.k))
assert.deepEqual(solapamiento,[['Ca6',3]])
assert.deepEqual(cercaIka,[])

const tabla={indicadores,revision,lineas:o.length,grupos:o.reduce((n,x)=>n+x[1].length,0),listas:{inicial,amplia},anclas:matriz,anterior,conAmpliacion:prueba(A),otraEdicion:prueba(a2),porLinea:perfil(A),d1:resumen(o),d2:tablero(d2),porObjeto:Object.fromEntries([...'ABCE'].map(k=>[k,tablero(o.filter(row=>row[0][0]===k))])),rangos:[A,ext,o].map(d=>rivales(d,'pred')),tea:rivales(o,'tea'),posiciones:posiciones(o),posiciones2:posiciones(d2),seis:posiciones(o,minimos),sinBr2:rivales(ext.filter(x=>x[0]!=='Br2'),'pred'),aa3alternativa:posiciones(A,{...matriz,605:'manu'}).find(x=>x.id==='Aa3')}
assert.equal(tabla.lineas,83)
assert.equal(tabla.posiciones.length,20)
assert.deepEqual(tabla.rangos.map(o=>o.top[0].s),[144,59,144])
assert.deepEqual(tabla.d1.principal.flat().map(x=>[x.min,x.max]),[[7,16],[0,0],[0,0],[22,62]])
assert.deepEqual(tabla.conAmpliacion.info[0][1][0],[144,1])
assert.equal(tabla.anterior.info[0][1][0][1],0)
assert.deepEqual(tabla.tea.top[0].s,5)
console.log(JSON.stringify(tabla))
