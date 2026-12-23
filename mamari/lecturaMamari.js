'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const {fichas,cuenta,leer}=require('./baseMamari.js')
const {oral}=require('./vozMamari.js')
const dos=n=>String(n).padStart(2,'0')
const jpg=c=>'Rongorongo_C-'+c+'_Mamari.jpg'
const imgUrl=c=>'https://commons.wikimedia.org/wiki/File:'+jpg(c)
const sitio='https://kohaumotu.org/rongorongo_org/'
function glifo(n){return n===0?'?':n===-700?'700x':String(n).padStart(3,'0')}
function anotar(c){
 const notas=JSON.parse(leer('notasC'+c+'.json'))
 const cara=fichas.filter(x=>x.cara===c)
 assert.deepEqual(Object.keys(notas),cara.map(x=>x.l))
 return cara.map(x=>{
  const {l,n}=x,{titulo,grado,lee,infi,falta,tramos,ref}=notas[l]
  assert([titulo,grado,lee,infi,falta].every(Boolean))
  const w=oral(x),impar=n-(1-n%2)
  let pos=0
  const bloques=tramos.map(([fin,glosa])=>{
   assert(Number.isInteger(fin)&&fin>pos&&fin<=w.length&&glosa,l+' '+fin)
   const ini=pos+1
   pos=fin
   return {ini,fin,glosa,segmentos:w.slice(ini-1,fin),etiqueta:'W'+ini+(ini===fin?'':'–'+fin)}
  })
  assert.equal(pos,w.length,l)
  const grupos=d=>x[d].map(g=>g.map(glifo).join('.'))
  return {...x,titulo,grado,lee,infi,falta,ref,bloques,w,g1:grupos('D1'),g2:grupos('D2'),
   dibujo:sitio+'mamari/c'+c+dos(impar)+dos(impar+1)+'.html#c'+c+n,
   recitado:sitio+'metoro/c'+c+dos(n)+'.html'}
 })
}
const nav=arr=>arr.map(x=>'['+x.l+'](#'+x.l.toLowerCase()+')').join(' · ')
const pautas=[
 'G indica un grupo del dibujo. Las observaciones usan D1 salvo indicación expresa. W indica un segmento del recitado. Las glosas condensan la voz en español por intervalos completos y dejan visibles los términos de sentido incierto.',
 'Las dos series se numeran por separado. Un mismo número G y W no garantiza una correspondencia. D1 y D2 son versiones normalizadas con fuentes comunes. Los puntos unen componentes, los espacios separan grupos y ? marca una posición sin identificar. Se conserva 700x en Cb4 para el valor −700 de D1. Las letras y las dudas del original se consultan en el calco.',
 'El turno reproduce el recorrido del recitador, de Cb1 a Cb14 y de Ca14 a Ca1. La anotación histórica es selectiva. Los títulos y los límites de cada resumen son editoriales. Ninguna ficha atribuye una oración completa al escriba.'
]
function detalles(a){
 let tabla=['| Grupos | Serie |','|---|---|']
 for(let i=0;i<a.length;i+=6)tabla.push('| G'+(i+1)+'–'+Math.min(i+6,a.length)+' | '+a.slice(i,i+6).map((s,j)=>'`'+(i+j+1)+'·'+s+'`').join(' ')+' |')
 return tabla.join('\n')
}
function md(c){
 const a=anotar(c),[n,m]=cuenta(a)
 const inicio=['# Mamari · '+a[0].l+' a '+a.at(-1).l,'',
  '[Índice de Mamari](README.md) · [Recuentos](baseMamari.md) · [Clave y variantes de la voz](vozMamari.md) · [Bibliografía](../docs/BIBLIOGRAFIA.md)','',
  c==='a'?'**Cara a.** El tramo lunar va desde parte de Ca6 hasta parte de Ca8. Fuera de él se pueden seguir seis variaciones de una fórmula en Ca10–Ca12 y cotejar el final de Ca14 con el pez y el ave de Ca1.':'**Cara b.** La voz alterna fórmulas de tierra, aves y personas. En Cb4 dos marcas encierran cinco posiciones. Cb10 y Cb12 permiten comparar el orden de dos expresiones. El hilo narrativo de la cara sigue sin determinar.','',
  '**14 líneas · '+n.grupos+' grupos D1 · '+m.grupos+' grupos D2 · '+n.segmentos+' segmentos orales**','','## Cómo leer las fichas','',nav(a),'',pautas.join('\n\n'),'',
  '[Fotografía completa]('+jpg(c)+') · [Procedencia]('+imgUrl(c)+') · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) · [Transliteración con variantes]('+sitio+'translit/mamari.html)','']
 for(const x of a){
  const {l,titulo,grado,lee,infi,falta,turno,bloques,g1,g2,ref}=x
  inicio.push('## '+l,'','### '+titulo,'',
   '*'+grado+' · Turno '+turno+' de Metoro · '+g1.length+' grupos D1 · '+g2.length+' grupos D2 · '+x.w.length+' segmentos*','',
   '**Qué podemos leer en la transcripción gráfica**','',lee,'',
   '| Pasaje | Qué consigna el recitado | Glosa orientativa de la voz |','|---|---|---|',
   ...bloques.map(b=>'| '+b.etiqueta+' | '+b.segmentos.map((s,i)=>'**'+(i+b.ini)+'** '+(s.includes('[tachado]')?'~~'+s+'~~':s)).join(' · ')+' | '+b.glosa+' |'),'',
   '**Qué podemos inferir**','',infi,'','**Qué desconocemos**','',falta,'',
   '<details><summary>Ver todos los grupos de '+l+' en las dos transcripciones</summary>','','**D1** · El índice precede al punto medio.','',detalles(g1),'',
   g1.join(' ')===g2.join(' ')?'**D2** coincide con D1 en los grupos normalizados.':'**D2**\n\n'+detalles(g2),'','</details>','',
   '[Calco]('+x.dibujo+') · [Recitado]('+x.recitado+')'+(ref?' · [Análisis del pasaje]('+ref+')':'')+' · [Volver al índice](#cómo-leer-las-fichas)','')
 }
 return inicio.join('\n')
}
if(require.main===module){
 const caras=process.argv[2]||'ab'
 for(const c of caras){
  const p='lecturaC'+c+'.md',s=md(c)
  if(process.argv.includes('--escribir'))fs.writeFileSync(path.join(__dirname,p),s)
  assert.equal(leer(p),s)
  console.log(p,s.length)
 }
}
module.exports={anotar,md,pautas,jpg,imgUrl}
