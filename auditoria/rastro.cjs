'use strict'
// Desde la revisión indicada en el informe, node auditoria/rastro.cjs [--tabla].
// El localizador B señala una mención, no certifica que el pasaje sea la prueba primaria.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const root=path.resolve(__dirname,'..')
const read=p=>fs.readFileSync(path.join(root,p),'utf8')
const docs=[],archivos=[],rotos=[],dudas=[],ids=new Map(),enlaces=new Map()
const dirs=['baston','cotejo','datos','docs','experimentos','informes','inventario','iteraciones','mamari','serie022']
for(const d of dirs)for(const f of fs.readdirSync(path.join(root,d),{recursive:true,withFileTypes:true})){
 if(f.isFile()){
  const p=path.relative(root,path.join(f.parentPath,f.name)).replaceAll('\\','/')
  if(p!=='cotejo/tablets.json')archivos.push(p)
 }
}
archivos.push('.gitattributes','.gitignore','README.md','INDICE.md','verificar.js')
const extensiones={},refs=new Set(archivos)
let nLocales=0,nExternos=0
for(const p of archivos.sort()){
 const e=path.extname(p)||'oculto'
 extensiones[e]=(extensiones[e]||0)+1
 const b=fs.readFileSync(path.join(root,p))
 if(['.png','.jpg'].includes(e))continue
 const s=b.toString('utf8')
 if(e==='.json')JSON.parse(s)
 if(e==='.js')new vm.Script(s,{filename:p})
 if(/[\uFFFD├╡]/.test(s))dudas.push([p,(s.match(/[\uFFFD├╡]/g)||[]).length])
 if(e!=='.md')continue
 docs.push(p)
 const lineas=s.split(/\r?\n/)
 for(const [i,l] of lineas.entries()){
  for(const [,n] of l.matchAll(/\bB0*([1-9]\d{0,2})\b/g)){
   if(+n>618)continue
   const prioridad=(/^#/.test(l)?60:0)+(/^(\*\*)?B\d/.test(l)?45:0)+
     (/^(baston|cotejo)\//.test(p)?20:0)+(i<4?12:0)+(/(INDICE|README)\.md$/.test(p)?0:4)
   if(!ids.has(+n)||ids.get(+n).prioridad<prioridad)ids.set(+n,{p,linea:i+1,prioridad})
  }
  for(const [,url] of l.matchAll(/\]\(([^)\s]+)\)/g)){
   if(/^(https?:|mailto:)/.test(url)){nExternos++;continue}
   const [r]=url.split('#')
   if(!r)continue
   nLocales++
   const destino=path.posix.normalize(path.posix.join(path.posix.dirname(p),decodeURIComponent(r)))
   if(!refs.has(destino)&&!fs.existsSync(path.join(root,destino)))rotos.push([p,i+1,url])
   if(!enlaces.has(destino))enlaces.set(destino,new Set())
   enlaces.get(destino).add(p)
  }
 }
}
const inv=JSON.parse(read('datos/inventario.json'))
const indice=new Map(inv.map(f=>[f.name,f.ruta]))
const {versiones,hitos}=JSON.parse(read('datos/iteraciones.json'))
const historico=[...versiones,...hitos].map(v=>{
 const incluidas=v.fuentes.filter(k=>indice.get(k)&&refs.has(indice.get(k)))
 const ausentes=v.fuentes.filter(k=>!incluidas.includes(k))
 return {id:v.id,tema:v.pregunta||v.tema,n:v.fuentes.length,rutas:incluidas.map(k=>indice.get(k)),ausentes}
})
const resumen=tipo=>{
 const a=historico.filter(t=>t.id.startsWith(tipo))
 return {total:a.length,ninguna:a.filter(t=>!t.rutas.length).length,
  sinReferencia:a.filter(t=>!t.n).map(t=>t.id),
  parcial:a.filter(t=>t.rutas.length&&t.ausentes.length).map(t=>t.id),
  todas:a.filter(t=>t.n&&!t.ausentes.length).length,conPrograma:a.filter(t=>t.rutas.some(p=>/\.(py|js)$/.test(p))).length}
}
const faltaB=Array.from({length:618},(_,i)=>i+1).filter(i=>!ids.has(i))
if(process.argv.includes('--tabla')){
 const filas=[['id','tipo','tema_o_localizador','rutas_inventariadas','n_fuentes','referencias_sin_ruta']]
 for(const a of historico)filas.push([a.id,'inventario',a.tema,a.rutas.join(' | '),a.n,a.ausentes.join(' | ')])
 for(let i=1;i<=618;i++){
  const t=ids.get(i)
  filas.push(['B'+String(i).padStart(2,'0'),'mención',t?t.p+'#L'+t.linea:'sin mención','','',''])
 }
 console.log(filas.map(a=>a.map(v=>String(v).replace(/[\t\r\n]/g,' ')).join('\t')).join('\n'))
}else{
 console.log(JSON.stringify({archivos:archivos.length,extensiones,documentos:docs.length,nLocales,nExternos,rotos,dudas,
  inventario:inv.length,sinRuta:inv.filter(v=>!v.ruta).length,V:resumen('V'),R:resumen('R'),B:ids.size,faltaB},null,2))
}
