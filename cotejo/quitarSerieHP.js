'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))

const leg=a=>a.length>0&&a.every(x=>x>0&&x!==999),txt=a=>a.join('.')
function medir(mat){
 const grupos=new Map(),componentes=new Map(),casos=[]
 function add(m,k,v){if(!m.has(k))m.set(k,[]);m.get(k).push(v)}
 for(const [id,g] of mat)for(let i=1;i+1<g.length;i++){
  const a=g[i],l=g[i-1],r=g[i+1],num=i+1
  if(!leg(a)||!leg([l.at(-1),r[0]]))continue
  const clave=x=>[txt(l),txt(x),txt(r)].join('-')
  const corta=x=>[l.at(-1),txt(x),r[0]].join('-')
  const v={id,num}
  if(leg(l)&&leg(r))add(grupos,clave(a),v)
  add(componentes,corta(a),v)
  if(a.length<2||!a.includes(10))continue
  a.forEach((x,k)=>{
   if(x!==10)return
   const b=a.filter((_,j)=>j!==k)
   casos.push({id,num,k:k+1,grupo:txt(a),con:clave(a),sin:leg(l)&&leg(r)?clave(b):null,breve:corta(b)})
  })
 }
 function rivales(t,m,k){
  return (m.get(k)||[]).filter(v=>v.id!==t.id||Math.abs(v.num-t.num)>2)
   .map(v=>[v.id,v.num,v.id[0]!==t.id[0]?'objeto':v.id!==t.id?'linea':'local'])
 }
 const pares=casos.map(t=>({...t,exactos:rivales(t,grupos,t.sin),cortos:rivales(t,componentes,t.breve)}))
 const resumen=a=>[a.length,a.filter(t=>t.sin).length,...['exactos','cortos'].map(k=>a.filter(t=>t[k].length).length)]
 const reportar=p=>({total:resumen(p),once:resumen(p.filter(t=>t.grupo==='11.10')),uno:resumen(p.filter(t=>t.grupo==='1.10'))})
 // Auditoría de cobertura, incluidas las líneas truncadas en un extremo.
 const once=mat.flatMap(([id,g])=>g.flatMap((a,i)=>txt(a)==='11.10'?
  [{id,G:i+1,izq:g[i-1]??null,der:g[i+1]??null,elegible:pares.some(t=>t.id===id&&t.num===i+1)}]:[]))
 return {lineas:mat.length,onceConBordes:once,...reportar(pares),pares:pares.filter(t=>t.cortos.length||t.grupo==='11.10'||t.grupo==='1.10')}
}

const T=Object.assign({},...Object.values(JSON.parse(require('./base.js').leer('tablets.json'))))
const etiquetas=(id,n)=>T[id].replace(/\*$/,'').split('-').slice(n-2,n+1).map(x=>x.replace(/(^|[.:;])0+(?=\d)/g,'$1'))
const datos=M.map(medir)
const formas=datos[0].pares.flatMap(t=>t.exactos.map(([id,n])=>{
 const a=etiquetas(t.id,t.num),b=etiquetas(id,n),c=a.slice()
 const u=c[1].split('.')
 const diez=u.splice(t.k-1,1)[0]
 c[1]=u.join('.')
 return {con:[t.id,t.num,...a],sin:[id,n,...b],diez,igual:diez==='10'&&c.join('-')===b.join('-')}
}))
assert.equal(formas.length,datos[0].total[2])
salida('quitarSerieHP',{hash,datos,formas})
