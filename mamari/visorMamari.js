'use strict'
// R197. El visor encuadra una franja del JPEG conservado, sin alterar sus píxeles.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const {anotar,pautas,jpg,imgUrl}=require('./lecturaMamari.js')
const {leer}=require('./baseMamari.js')
const repo='https://github.com/rodrigoioyz/RongoRongo/blob/main/'
const raw='https://raw.githubusercontent.com/rodrigoioyz/RongoRongo/8b910c46656e96453422545cce64ad0af2b9c7ef/mamari/'
const fotos={
 a:{ancho:2040,alto:1424,centros:[1307,1244,1153,1055,960,867,771,670,558,449,343,249,159,96],banda:166},
 b:{ancho:2504,alto:1720,centros:[1623,1520,1400,1279,1158,1035,921,809,693,585,470,362,235,132],banda:194}
}
function escapar(s){return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function apa(){
 const lista=leer('../docs/BIBLIOGRAFIA.md').split('## Referencias\n\n')[1].split('\n\n## Fuentes por informe')[0].split('\n\n')
 const claves=['Barthel, T. S. (1958)','Guy, J. B. M. (1990)','Guy, J. B. M. (1999)','Horley, P. (2009)','Horley, P. (2011)','*Metoro’s readings*','Ministerio de Desarrollo Social y Familia.','*Rongorongo C-a','*Rongorongo C-b','Spaelti, P.','Valério, M. (2024)']
 const filas=lista.filter(s=>claves.some(k=>s.startsWith(k)))
 assert.equal(filas.length,claves.length)
 return filas.map(s=>'<p style="text-indent:-1.2em;padding-left:1.2em">'+escapar(s).replace(/\*([^*]+)\*/g,'<em>$1</em>')+'</p>').join('\n')
}
function ficha(x){
 const {l,n,cara:c,titulo,grado,lee,infi,falta,turno,bloques,g1,g2,ref}=x
 const {ancho,alto,centros,banda}=fotos[c],y=Math.max(0,Math.min(alto-banda,centros[n-1]-banda/2))
 const items=g=>g.map((v,i)=>'<span class="grupo"><small>'+(i+1)+'</small>'+v+'</span>').join(' ')
 const palabras=b=>b.segmentos.map((s,i)=>'<span class="voz"><small>'+(i+b.ini)+'</small>'+(s.includes('[tachado]')?'<s>'+s+'</s>':s)+'</span>').join(' · ')
 return `<article id="${l}" data-turno="${turno}">
 <div class="ficha"><div class="meta">${l} &nbsp; / &nbsp; ${grado} &nbsp; / &nbsp; Turno ${turno} de Metoro</div>
 <h2>${titulo}</h2>
 <div class="banda" tabindex="0" aria-label="Franja desplazable de ${l}"><div class="marco" style="aspect-ratio:${ancho}/${banda};transform:rotate(${n%2?0:180}deg)">
 <img src="${jpg(c)}" data-fuente="${raw+jpg(c)}" loading="lazy" style="top:-${(y/banda*100).toFixed(4)}%" width="${ancho}" height="${alto}" alt="Franja aproximada de ${l}"></div></div>
 <div class="pie"><span>Detalle orientativo · ${n%2?'orientación de la foto':'giro de 180°'} · incluye márgenes vecinos</span>
 <a href="${raw+jpg(c)}">Cara ${c} completa ↗</a> <a href="${x.dibujo}">Calco ↗</a></div>
 <h3>Qué podemos leer en la transcripción gráfica</h3><p>${lee}</p>
 <details class="series"><summary>Grupos de D1 (${g1.length}) y D2 (${g2.length})</summary>
 <div class="grupos"><b>D1</b> ${items(g1)}</div>
 <div class="grupos"><b>D2</b> ${items(g2)}</div></details>
 <div class="dos"><div><h3>Qué podemos inferir</h3><p>${infi}</p></div>
 <div><h3>Qué desconocemos</h3><p>${falta}</p></div></div>
 <h3>El recitado de Metoro <span>· ${x.w.length} segmentos</span></h3>
 <p class="aviso">La columna en español resume el testimonio oral. La lectura de los glifos sigue abierta.</p>
 <div class="fila titulos"><b>Tramo</b><b>Voz registrada</b><b>Glosa en español</b></div>
 ${bloques.map(b=>'<div class="fila"><b>'+b.etiqueta+'</b><div lang="rap">'+palabras(b)+'</div><div>'+b.glosa+'</div></div>').join('\n')}
 <div class="pie"><a href="${x.recitado}">Fuente oral ↗</a>${ref?'<a href="'+repo+'mamari/'+ref+'">Estudio del pasaje ↗</a>':''}<a href="#inicio">Volver al índice ↑</a></div></div></article>`
}
function pagina(){
 const lineas=[...anotar('a'),...anotar('b')]
 return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mamari · Veintiocho líneas</title>
<style>
*{box-sizing:border-box}html{scroll-padding-top:5rem}body{margin:0;color:#182f32;background:#f5f2ea;font:17px/1.52 system-ui,sans-serif}
header{background:#103c3d;color:#fffcf2;padding:2.1rem 0}
main,header>div,nav>div,footer{width:min(1120px,92%);margin:auto}
h1,h2{font:normal clamp(32px,4.6vw,55px)/1.1 Georgia,serif;letter-spacing:-.03em;margin:.5rem 0 1.2rem}
h1{font-size:clamp(52px,8vw,88px)}header p{max-width:760px;margin:0 0 18px;color:#def0e7}
.meta{font:bold 13px/1.5 system-ui;letter-spacing:.09em;text-transform:uppercase;color:#9d4327}header .meta{color:#fac8a2}
a{color:#056865;text-underline-offset:4px}header a{color:#fff}
.enlaces{display:grid;grid-template-columns:repeat(14,1fr);gap:4px;margin-top:5px}
.enlaces a{font-weight:bold;border:1px solid #649289;padding:6px 2px;text-align:center;text-decoration:none;border-radius:4px}
.enlaces a:hover,.enlaces .activo{color:#133938;background:#fbd2af}
nav{position:sticky;top:0;z-index:2;background:#fffdf8;border-bottom:1px solid #d1cbc0}
nav>div{padding:.6rem 0;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
input,select,button{font:inherit;max-width:100%;color:inherit}
input[type=search],select,button{border:1px solid #9aacaa;border-radius:5px;background:white;padding:.38rem .6rem}input[type=search]{flex:1;min-width:9em}
input[type=range]{width:110px;vertical-align:middle;accent-color:#116664}
button{cursor:pointer}nav label,output{font-size:.88rem}
details{margin:1rem 0}summary{font-weight:650;color:#10605b;cursor:pointer}
article{background:#fffdf9;margin:1.6rem auto 2.2rem;border:1px solid #d9d4ca;border-radius:10px}
.ficha{padding:clamp(15px,3.8vw,44px)}
h3{font-size:1.17rem;line-height:1.3;margin:1.2rem 0 .4rem}p{margin:0 0 .7rem}
.banda{overflow:auto;background:#e0dbd2;border-radius:6px}
.marco{position:relative;width:var(--zoom,100%);min-width:calc(var(--factor,1)*930px);overflow:hidden}
.marco img{position:absolute;width:100%;left:0;height:auto}
.pie,.aviso{display:flex;flex-wrap:wrap;gap:.5rem 1rem;margin:.6rem 0;color:#4e6262;font-size:.9rem}.pie span{margin-right:auto}
.grupos{margin:.8rem 0;font:16px/2.3 ui-monospace,monospace}.grupo{white-space:nowrap;padding:4px;background:#f2efe7;border-radius:3px}
small{font:12px system-ui;vertical-align:super;color:#9d4327;margin-right:3px}
.dos{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:#fff;overflow:hidden;border-radius:6px}
.dos>div{background:#e4f1ec;padding:1rem 1.25rem}.dos>div+div{background:#f8ede2}.dos h3{margin-top:0}
.fila{display:grid;grid-template-columns:75px 1.3fr 1fr;gap:18px;padding:.85rem 0;border-bottom:1px solid #dcdad1}
.fila b,.titulos{font-size:.88rem;color:#12635e}.fila [lang=rap]{font:19px/1.5 Georgia,serif}
.fila+.pie{margin-top:1.4rem}.hit{background:#ffe292;color:#1c272a}
footer{overflow-wrap:anywhere;padding-bottom:4em;font-size:.93rem}.rr-apa{font-size:.9rem}
@media(max-width:850px){.enlaces{grid-template-columns:repeat(7,1fr)}.fila,.dos{grid-template-columns:1fr;gap:.45rem}.titulos{display:none}html{scroll-padding-top:9rem}nav>div{gap:.4rem}body{font-size:16px}nav output{margin-left:auto}.marco{min-width:calc(var(--factor,1)*1000px)}nav input[type=range]{width:84px}}
@media(max-width:500px){nav{position:static}html{scroll-padding-top:6px}.enlaces a{font-size:14px}input[type=search]{width:100%;flex-basis:100%}}
@media print{nav,.enlaces,.pie,.ayuda{display:none}body,header{background:white;color:#111}header p{color:#111}article{break-before:page;border:none;margin:0}.ficha{padding:0}.marco{min-width:0;width:100%}.fila{break-inside:avoid}body,.fila [lang=rap]{font-size:11pt}}
</style></head>
<body id="inicio"><header><div><div class="meta">Rapa Nui &nbsp; / &nbsp; Tablilla C &nbsp; / &nbsp; Edición de estudio</div>
<h1>Mamari</h1>
<p>28 líneas en dos caras. Sigue las incisiones, lee las palabras atribuidas a Metoro y comprueba hasta dónde llega cada hipótesis. El sentido continuo del texto sigue abierto.</p>
${['a','b'].map(c=>'<div class="enlaces">'+lineas.filter(x=>x.cara===c).map(x=>'<a href="#'+x.l+'">'+x.l+'</a>').join('')+'</div>').join('')}
</div></header>
<nav aria-label="Herramientas de lectura"><div>
<input type="search" id="q" aria-label="Buscar una palabra o un código" placeholder="Busca honu, 290, Ca7…">
<select id="orden" aria-label="Orden de las líneas"><option value="tabla">Ca1 a Cb14</option><option value="voz">Orden de Metoro</option></select>
<label>Foto <input id="zoom" type="range" min="100" max="320" value="100" step="20" aria-label="Ampliar las franjas"></label>
<button id="limpiar">Restablecer</button><output id="total" aria-live="polite">28 líneas</output></div></nav>
<main><details class="ayuda"><summary>Cómo seguir una línea y consultar la fotografía</summary>
${pautas.map(p=>'<p>'+p+'</p>').join('')}
<p>Busca una palabra de la voz, un código de tres cifras o una línea. En la búsqueda por código se abren las dos transcripciones. El número pequeño indica la posición. Puedes desplazar la foto hacia los lados. Las franjas son aproximadas y las incisiones siguen la curva del borde. Para los extremos revisa también la cara completa.</p>
<p><a href="${repo}mamari/baseMamari.md">Recuentos</a> · <a href="${repo}mamari/vozMamari.md">Convenciones</a> · <a href="${repo}mamari/serieMoko.md">Las seis vueltas de Ca10 a Ca12</a></p></details>
<div id="lista">${lineas.map(ficha).join('\n')}</div>
<p id="vacio" hidden>Sin coincidencias. Prueba con una palabra del recitado o un código como 040.</p>
</main><footer><h3>Procedencia</h3>
<p>Voz atribuida a Metoro Tau‘a Ure y anotada por Jaussen. Edición de trabajo del proyecto <a href="${repo}README.md">RongoRongo</a> · 23 de diciembre de 2026. Las glosas en español son propuestas editoriales.</p>
<p>Fotografías históricas reproducidas por S.-C. Chauvet en 1935, vía Wikimedia Commons. <a href="${imgUrl('a')}">Cara a</a> · <a href="${imgUrl('b')}">Cara b</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Los encuadres y giros de este visor se ofrecen con la misma licencia. Para usarlas sin conexión, conserva los dos archivos JPEG de Mamari en la misma carpeta que el visor.</p>
<details class="rr-apa"><summary>Fuentes y bibliografía · APA 7</summary>${apa()}</details></footer>
<script>
const el=id=>document.getElementById(id),todos=Array.from(document.querySelectorAll('article'))
const fotos=document.querySelectorAll('.marco img')
fotos.forEach(i=>{
 function remoto(){
  if(i.dataset.fuente){i.src=i.dataset.fuente;delete i.dataset.fuente}
 }
 i.addEventListener('error',remoto)
 if(i.complete&&!i.naturalWidth)remoto()
})
const veces=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const info=todos.map(a=>({a,items:Array.from(a.querySelectorAll('.grupo,.voz')).map(p=>({p,s:veces(Array.from(p.childNodes).slice(1).map(n=>n.textContent).join(''))}))}))
function filtrar(){
 const q=veces(el('q').value.trim()),codigo=/^[0-9]{3}x?$/.test(q)
 let n=0
 info.forEach(({a,items})=>{
  let si=!q||q===a.id.toLowerCase()
  items.forEach(({p,s})=>{
   const ok=q!==''&&(codigo?p.classList.contains('grupo')&&s.split('.').some(v=>v===q||q==='700'&&v==='700x'):p.classList.contains('voz')&&(' '+s+' ').includes(' '+q+' '))
   p.classList.toggle('hit',ok)
   if(ok)si=true
  })
  a.hidden=!si
  a.querySelector('.series').open=si&&codigo
  if(si)n++
 })
 el('total').textContent=n+(n===1?' línea':' líneas')
 el('vacio').hidden=!!n
}
function ordenar(){
 const a=todos.slice()
 if(el('orden').value==='voz')a.sort((x,y)=>Number(x.dataset.turno)-Number(y.dataset.turno))
 el('lista').append(...a)
}
function ampliar(){document.documentElement.style.setProperty('--factor',String(el('zoom').value/100));document.documentElement.style.setProperty('--zoom',el('zoom').value+'%')}
el('orden').addEventListener('change',ordenar)
el('zoom').addEventListener('input',ampliar)
el('q').addEventListener('input',()=>{filtrar();if(window.scrollY>document.querySelector('header').offsetHeight)document.querySelector('nav').scrollIntoView()})
el('limpiar').addEventListener('click',()=>{
 el('q').value='';el('orden').value='tabla';el('zoom').value=100
 filtrar();ordenar();ampliar();window.scrollTo(0,0)
})
document.querySelectorAll('.enlaces a').forEach(a=>a.addEventListener('click',()=>{
 el('q').value='';filtrar()
}))
function actual(){
 document.querySelectorAll('.enlaces a').forEach(a=>a.classList.toggle('activo',a.hash===location.hash))
}
window.addEventListener('hashchange',actual);actual()
</script></body></html>
`
}
if(require.main===module){
 const nombre='lecturaMamari.html',html=pagina()
 if(process.argv.includes('--escribir'))fs.writeFileSync(path.join(__dirname,nombre),html)
 assert.equal(leer(nombre),html)
 console.log(nombre,html.length)
}
module.exports={pagina,fotos}
