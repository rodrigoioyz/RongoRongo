// B37 · node baston/relevo430.js [--verificar]
'use strict'
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const src=fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg=g=>Boolean(g?.length)&&g.every(x=>Number.isInteger(x)&&x>0&&x!==999)
const fmt=x=>String(x).padStart(3,'0')
const txt=g=>g?.map(fmt).join('.')||'_'
const fam=l=>'HPQ'.includes(l[0])?'HPQ':'GK'.includes(l[0])?'GK':l[0]
const apto=g=>leg(g)&&txt(g)!=='076'
const code=g=>apto(g)?txt(g):null
const add=(m,k,v)=>{if(!m.has(k))m.set(k,[]);m.get(k).push(v)}
const targets=[430,48]
function compuestos(ed,j){
  const excl=j?['Gb3','Tb10']:['Gv3']
  const masks=new Map(), derecha=[]
  for(const [l,G] of ed){
    if(excl.includes(l))continue
    for(const [i,g] of G.entries()){
      if(!leg(g)||g.length<2)continue
      const iz=code(G[i-1]), de=code(G[i+1]), sig=code(G[i+2]), id=l+'#'+(i+1)
      for(const [k,x] of g.entries()){
        const m=g.map((t,h)=>k===h?'X':fmt(t)).join('.')
        add(masks,m,{x,id,iz,de,sig})
        if(m==='X.076'&&targets.includes(x))derecha.push({id,x,de,sig})
      }
    }
  }
  const porSigno=targets.map(x=>{
    const tipos=[...masks].filter(([,v])=>v.some(t=>t.x===x))
    return {x,n:tipos.reduce((s,[,v])=>s+v.filter(t=>t.x===x).length,0),tipos:tipos.map(([k])=>k).sort()}
  })
  const comunes=[]
  for(const [modelo,v] of masks){
    const [a,b]=targets.map(x=>v.filter(t=>t.x===x))
    if(!a.length||!b.length)continue
    const coincidencias=[]
    for(const r of a)for(const s of b){
      const lados=['iz','de'].filter(k=>r[k]&&r[k]===s[k])
      if(lados.length)coincidencias.push({a:r.id,b:s.id,lados})
    }
    comunes.push({modelo,alternativas:new Set(v.map(t=>t.x)).size,n430:a.length,n048:b.length,
      ejemplos:modelo==='X.076'?b:[...a,...b],coincidencias})
  }
  const continuaciones=targets.map(x=>{
    const v=derecha.filter(t=>t.x===x)
    return {x,primero:v.filter(t=>t.de).length,con070:v.filter(t=>t.de==='070').map(t=>t.id),
      dos:v.filter(t=>t.de&&t.sig).length}
  })
  const pares=[]
  for(const a of derecha.filter(t=>t.x===430&&t.de&&t.sig))
    for(const b of derecha.filter(t=>t.x===48&&a.de===t.de&&a.sig===t.sig))
      pares.push([a.id,b.id,a.de,a.sig])
  return {excl,porSigno,comunes,continuaciones,pares}
}
// Comparar las cuatro posiciones posibles de X e Y en dos compuestos de dos elementos.
// La orientación de las posiciones se conserva dentro de cada edición.
function contraste(ed,j,quitarPr4=false){
  const excl=j?['Gb3','Tb10']:['Gv3']
  if(quitarPr4)excl.push(j?'Pa4':'Pr4')
  const modelos=new Map(),tri=new Map(),centros=new Map(),soportes=new Map()
  const formas={},dobles=[],entradas=[]
  const pareja=(a,b)=>fmt(a)+'/'+fmt(b)
  let n=0
  for(const [l,G] of ed){
    if(excl.includes(l))continue
    for(const [i,g] of G.entries()){
      const a=G[i+1],b=G[i+2],id=l+'#'+(i+1),f=fam(l)
      if(!apto(g)||!apto(a))continue
      if(a.length===1&&txt(g)===txt(b)){
        if(a[0]===17)dobles.push({id,x:txt(g)})
        if(g.length===1){
          add(tri,a[0],{id,x:g[0],f})
          if(targets.includes(g[0]))entradas.push({id,x:g[0],centro:a[0]})
        }
      }
      if(g.length!==2)continue
      for(const u of [0,1]){
        const k=g.map((v,t)=>u===t?'X':fmt(v)).join('.')
        if(['010.X',j?'042.X':'X.042'].includes(k))formas[k]=(formas[k]||0)+1
        if(a.length!==2)continue
        for(const v of [0,1]){
          const h=k+'-'+a.map((z,t)=>v===t?'Y':fmt(z)).join('.')
          add(modelos,h,{id,x:g[u],y:a[v],f,fijo:g[1-u]})
        }
      }
      if(a.length===2)n++
    }
  }
  const seleccion={}
  for(const [k,r] of modelos){
    for(const a of r)for(const b of r){
      if(a.x>=b.x||a.f===b.f||a.y===b.y)continue
      add(soportes,pareja(a.x,b.x),a.fijo)
      if(a.x===48&&b.x===430)seleccion[k]=r
    }
  }
  for(const [z,r] of tri)for(const a of r)for(const b of r)
    if(a.x<b.x&&a.f!==b.f)add(centros,pareja(a.x,b.x),z)
  const dos=[...soportes].filter(([,v])=>new Set(v).size>=2)
  const interseccion=dos.filter(([k])=>centros.has(k)).map(([k,v])=>({
    par:k,fijos:[...new Set(v)],centros:[...new Set(centros.get(k))]
  }))
  return {excl,n,formas,seleccion,dobles,entradas,pares:soportes.size,dos:dos.length,
    paresSimples:centros.size,interseccion,parObjetivo:[...new Set(soportes.get('048/430'))]}
}
// Exploración sin las restricciones a determinados compuestos de la primera prueba.
function series(ed,oral){
  const tipos=new Map(),orden=[],controles=[]
  let ventanas=0
  for(const [l,G] of ed)for(const [i,x] of G.entries()){
    const a=G[i+1],y=G[i+2],b=G[i+3],id=l+'#'+(i+1)
    if([x,a,y,b].every(apto)&&a.length===1&&b.length===1&&a[0]!==b[0]&&txt(x)===txt(y)){
      add(tipos,txt(a)+'-'+txt(b),{id,x:txt(x),familia:fam(l)})
      ventanas++
    }
    if(['016','017','019'].includes(txt(x)))for(const d of [1,2]){
      const z=G[i+d]
      if(!['016','017','019'].includes(txt(z))||x[0]===z[0]||(d===2&&!apto(a)))continue
      orden.push({id,par:txt(x)+'-'+txt(z),interior:d===1?null:txt(a)})
    }
    if(txt(x)==='011.010'&&txt(a)==='048'&&txt(b)==='011.010'&&apto(y))
      controles.push({id,centro:txt(y)})
  }
  const cruces=[...tipos].filter(([,v])=>new Set(v.map(t=>t.familia)).size>=2).sort(([a],[b])=>a.localeCompare(b))
  const [,w,g]=oral.find(t=>t[0]==='Bv7')
  const voz={linea:'Bv7',segmentos:w.length,g017:g.flatMap((t,i)=>t.includes(17)?[i+1]:[]),
    koti:w.filter(t=>t.includes(45)).length,kotia:w.filter(t=>t.includes(86)).length}
  return {ventanas,tipos:tipos.size,cruces:Object.fromEntries(cruces),orden,controles,voz}
}
const resultados=M.map((ed,j)=>({edicion:'D'+(j+1),compuestos:compuestos(ed,j),
  contraste:contraste(ed,j),sinPr4:contraste(ed,j,true).parObjetivo,series:series(ed,O[j])}))
const datos={sha256,resultados}
if(process.argv.includes('--verificar')){
  assert.deepEqual(datos,JSON.parse(fs.readFileSync(path.join(__dirname,'relevo430.json'),'utf8')))
  console.log('OK relevo430.json')
}else console.log(JSON.stringify(datos,null,2))
