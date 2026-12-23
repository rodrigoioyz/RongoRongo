// R160–R164. Solo los datos ya transcritos, sin ejecutar generadores previos.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const {inflateSync}=require('node:zlib')
const {createHash}=require('node:crypto')
const assert = require('node:assert/strict')
const read=p=>fs.readFileSync(path.join(__dirname,p),'utf8')
const packed=read('../experimentos/Viento_lluvia.js').match(/[a-zA-Z0-9+/=]{500,}/)[0]
const [matrices]=JSON.parse(inflateSync(Buffer.from(packed,'base64')))
const luna=n=>n===40||n===41
const conocidos=a=>a.length>0&&a.every(x=>x>0)
const count=seq=>seq.reduce((r,s)=>{r[s]=(r[s]||0)+1;return r},{})
function signos(lines,i){
  const ventanas=[], entre=[], enlaces=[], contactos=[]
  for(const [linea,grupos] of lines){
    const a=grupos.flatMap((g,j)=>g.map((n,k)=>({n,g:j+1,k})))
    const ns=a.map(x=>x.n)
    for(const [t,{n,g,k}] of a.entries()){
      const iz=ns[t-1],de=ns[t+1]
      if(n===74 && (luna(iz)||luna(de))){
        const zona=grupos.slice(Math.max(0,g-3),g+2)
        contactos.push({linea,g,componente:t+1,iz,de,conAnterior:a[t-1]?.g===g&&luna(iz),
          conSiguiente:a[t+1]?.g===g&&luna(de),zona})
      }
      if(n>0&&!luna(n)&&luna(iz)&&luna(de)){
        const lado=(a[t-1].g===g?'I':'')+(a[t+1].g===g?'D':'')||'ninguno'
        entre.push({linea,g,terna:[iz,n,de],lado})
      }
      if(!luna(n))continue
      const grupo=grupos[g-1]
      if(grupo.length===2 && conocidos(grupo)&&!luna(grupo[1-k]))
        enlaces.push({linea,g,grupo,otro:grupo[1-k],lado:k===0?'I':'D'})
      if(!conocidos(grupo))continue
      // Dos análisis separados: coincidencia de grupos y coincidencia sin fronteras.
      for(const r of [1,2])for(const nivel of ['grupos','componentes']){
        const unidades=nivel==='grupos'?grupos:ns.map(v=>[v])
        const p=nivel==='grupos'?g-1:t
        if(p<r||p+r>=unidades.length)continue
        const zona=unidades.slice(p-r,p+r+1)
        if(!conocidos(zona.flat()))continue
        if(!zona.slice(0,r).flat().some(v=>!luna(v))||!zona.slice(r+1).flat().some(v=>!luna(v)))continue
        const clave=zona.map((u,j)=>u.map((v,b)=>j===r&&b===(nivel==='grupos'?k:0)?'*':luna(v)?'L':v).join('.')).join(' ')
        ventanas.push({nivel,r,clave,linea,g,n,componente:t+1,original:zona.map(u=>u.join('.')).join(' ')})
      }
    }
  }
  const pruebas=[]
  for(const nivel of ['grupos','componentes'])for(const r of [1,2]){
    const u=ventanas.filter(v=>v.nivel===nivel&&v.r===r)
    const comunes=[]
    for(const clave of new Set(u.map(x=>x.clave))){
      const casos=u.filter(v=>v.clave===clave)
      if(new Set(casos.map(v=>v.linea[0])).size<2)continue
      comunes.push({clave,cambia:new Set(casos.map(v=>v.n)).size>1,casos})
    }
    pruebas.push({nivel,r,elegibles:u.length,compartidas:comunes.length,cambian:comunes.filter(v=>v.cambia).length,comunes})
  }
  const motivos=[]
  for(const otro of new Set(enlaces.map(v=>v.otro))){
    const casos=enlaces.filter(v=>v.otro===otro)
    if(new Set(casos.map(v=>v.linea[0])).size<2)continue
    motivos.push({otro,orden:new Set(casos.map(x=>x.lado)).size>1,orientacion:new Set(casos.map(x=>x.grupo.find(luna))).size>1,casos})
  }
  const borde=[],fuera=[],otras=[]
  const figuras=[315,375,378]
  for(const [linea,grupos] of lines){
    const a=grupos.flat()
    for(const [j,n] of a.entries()){
      const dentro=(linea==='Ca6'&&j>=a.indexOf(390))||linea==='Ca7'||linea==='Ca8'||(linea==='Ca9'&&j<a.indexOf(520))
      if(figuras.includes(n)){
        const v={linea,posicion:j+1,centro:n,iz:a[j-1]??null,de:a[j+1]??null}
        if(dentro)borde.push(v)
        else fuera.push(v)
      }
      if(dentro&&luna(n)&&!figuras.includes(a[j-1])&&!figuras.includes(a[j+1]))otras.push({linea,posicion:j+1,n})
    }
  }
  const formula={borde,fuera,otras,vecinos:count(borde.flatMap(x=>[x.iz,x.de]).filter(luna)),resto:count(otras.map(x=>x.n))}
  return {edicion:'D'+(i+1),lineas:lines.length,contactos,entre,pruebas,motivos,formula}
}
const archivo='journal.pone.0353287.s002.csv'
const csv=read(archivo).replace(/\r\n/g,'\n')
const sha256=createHash('sha256').update(csv).digest('hex')
assert.equal(sha256,'14088bf2458d180a4bda1b8f8e0a6dd671745c5627bfeee7feac1cf98a9a8b3b')
const [ids,...filas]=csv.trimEnd().split('\n').map(x=>x.split(','))
assert.equal(ids.length,49)
assert.equal(filas.length,31)
assert.ok(filas.every((f,i)=>f.length===49&&Number(f[0])===i+1))
const listas=ids.slice(1).map((id,i)=>{
  const run=filas.map(f=>f[i+1])
  const zona=id.match(/^[A-Z]+/)[0]
  const m=run.indexOf('maharu'), h=run.indexOf('fua'), a=run.indexOf('atua')
  for(const n of ['maharu','fua','atua'])assert.ok(run.filter(x=>x===n).length<=1)
  const huecos=[]
  for(let k=1;k<run.length-1;k++)if(run[k-1]&&run[k]&&run[k+1])huecos.push([run[k-1],run[k+1],run[k]])
  const maure=run.indexOf('maure')
  const trasPar=m>=0&&h===m+1?run.slice(h+1,h+3):null
  const finalKokore=run.some(t=>/(^|[#_])kore([#_]|$)/.test(t)&&/(^|[#_])ono([#_]|$)/.test(t))
  return {id,zona,maharu:m<0?null:m+1,fua:h<0?null:h+1,atua:a<0?null:a+1,trasPar,finalKokore,
    entreM:maure>m&&m>=0?run.slice(m+1,maure):null,
    trasM:m<0?null:run[m+1]||null,antesA:a<1?null:run[a-1]||null,
    hueco:huecos.find(([l,r])=>l==='maharu'&&r==='atua')?.[2]||null,
    alrededor:h<0?null:run.slice(h-1,h+2),compuestos:run.filter(s=>s.includes('fua')&&s!=='fua'),
    huecos}
})
function balance(rows){
  const resultado={}
  for(const campo of ['trasM','antesA','hueco']){
    const validos=rows.filter(x=>x[campo]!==null)
    const aciertos=validos.filter(x=>x[campo]==='fua')
    resultado[campo]={aplicables:validos.length,aciertos:aciertos.length,otros:count(validos.filter(x=>x[campo]!=='fua').map(x=>x[campo]))}
  }
  return {n:rows.length,conFua:rows.filter(x=>x.fua!==null).length,posiciones:count(rows.map(x=>x.fua).filter(Boolean)),...resultado}
}
const fuera=listas.filter(x=>x.zona!=='RPN')
const local=listas.filter(x=>x.zona==='RPN')
assert.equal(fuera.length,44)
const regiones=[...new Set(fuera.map(x=>x.zona))]
const codigos=[...new Set(fuera.flatMap(x=>x.huecos.map(u=>u.slice(0,2).join(' '))))]
// Control: ¿es excepcional un hueco con una única solución entre listas?
const patrones=codigos.map(par=>{
  const casos=fuera.flatMap(x=>x.huecos.filter(u=>u.slice(0,2).join(' ')===par).map(u=>({id:x.id,valor:u[2]})))
  return {par,listas:new Set(casos.map(c=>c.id)).size,soluciones:count(casos.map(c=>c.valor))}
})
const objetivo=patrones.find(p=>p.par==='maharu atua')
const comparables=patrones.filter(p=>p.listas>=objetivo.listas&&p.par!==objetivo.par)
function continuacion(rows){
  const pares=rows.filter(x=>x.trasPar)
  const extremos=rows.filter(x=>[2,3].includes(x.entreM?.length))
  return {sextoKore:rows.filter(x=>x.finalKokore).map(x=>x.id),pares:pares.length,
    siguiente:count(pares.map(x=>x.trasPar[0])),dos:count(pares.map(x=>x.trasPar.join(' '))),
    extremos:extremos.map(x=>[x.id,x.entreM])}
}
const resultado={graficas:matrices.map(signos),calendarios:{archivo,sha256,doi:'10.1371/journal.pone.0353287.s002',
  continuacion:{fuera:continuacion(fuera),local:continuacion(local)},
  externo:balance(fuera),porPrefijo:Object.fromEntries(regiones.map(z=>[z,balance(fuera.filter(x=>x.zona===z))])),
  sinMarquesas:balance(fuera.filter(x=>x.zona!=='MRQ')),local:balance(local),objetivo,
  control:{otros:comparables.length,unicos:comparables.filter(p=>Object.keys(p.soluciones).length===1).length,comparables},
  listas:listas.map(({huecos,...row})=>row)}}
if(require.main===module) console.log(JSON.stringify(resultado,null,2))
module.exports=resultado
