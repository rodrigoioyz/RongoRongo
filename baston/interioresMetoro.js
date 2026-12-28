// B225 · node baston/interioresMetoro.js tablets.json [--verificar]
'use strict'
const assert=require('node:assert/strict')
function salida(nombre,datos){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(datos)),require('./'+nombre+'.json'))
  console.log('OK',nombre)
 }else console.log(JSON.stringify(datos))
}

const fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))

const raw=fs.readFileSync(process.argv[2],'utf8').replace(/\r\n/g,'\n').trimEnd()
assert.equal(require('node:crypto').createHash('sha256').update(raw).digest('hex'),'92d1a2946e7325ad61345dc49706e74a0181dac6991b4c2a62e878c6f2cd098c')
const t=JSON.parse(raw)
const ref={1:6,2:47,5:[66,189],6:70,7:194,8:174,9:4,22:[77,176],53:227,60:209,63:87,70:111,80:184,280:200,600:40,670:109,700:169,739:168,755:108,770:180}
const omitir=[0,2,3,5,7,13,15,16,20,21,24,33,36,49,83]
function test(g,w){
 if(g===5)return w.some((x,i)=>x===66&&w[i+1]===189)
 if(g===22)return ref[g].some(x=>w.includes(x))
 return w.includes(ref[g])
}
function letras(id,g){
 const a=t[id[0]][id].replace(/\*$/,'').split('-').map(x=>x.replace(/\d+/g,k=>String(+k)))
 const opciones=[]
 for(const b of [a,[...a].reverse()])for(let i=0;i+g.length<=b.length;i++){
  const v=b.slice(i,i+g.length)
  if(v.every((s,j)=>/^\d+[a-zA-Z]*(?:[.:]\d+[a-zA-Z]*)*$/.test(s)&&s.replace(/[a-zA-Z]+/g,'').replaceAll(':','.')===g[j]))opciones.push(v.join('-'))
 }
 return [...new Set(opciones)]
}
function medir(e){
 const porLinea=new Map(),totales=[]
 for(const [id,W,G] of e){
  const grupos=new Map()
  for(let l=3;l<=7;l++)for(let k=0;k+l<=G.length;k++){
   let h=G.slice(k,k+l)
   if(h.some(x=>!x.length||x.some(y=>!y||y===999)))continue
   if(h[0].length!==1||h.at(-1).length!==1)continue
   let a=h[0][0],b=h.at(-1)[0]
   if(!ref[a]||!ref[b])continue
   const cadena=h.map(v=>v.join('.')).join('-')
   if(grupos.has(cadena)){grupos.set(cadena,null);continue}
   const inicios=[]
   for(let p=0;p+l<=W.length;p++)if(test(a,W[p])&&test(b,W[p+l-1]))inicios.push(p+1)
   grupos.set(cadena,{id,g:k+1,l,inicios,W})
  }
  for(const [cadena,a] of grupos)if(a){
   if(!porLinea.has(cadena))porLinea.set(cadena,[])
   porLinea.get(cadena).push(a)
  }
 }
 const candidatos=[]
 for(const [cadena,lista] of porLinea){
  if(lista.length<2)continue
  const l=cadena.split('-').length
  const elegibles=lista.filter(x=>x.inicios.length===1)
  totales.push({cadena,lineas:lista.map(x=>[x.id,x.g,x.inicios.length]),n:elegibles.length})
  const rec=elegibles.map(({id,g,inicios,W})=>({id,g,w:inicios[0],voz:W.slice(inicios[0],inicios[0]+l-2),lit:letras(id,cadena.split('-'))})).sort((x,y)=>x.id<y.id?-1:1)
  for(let i=0;i<rec.length;i++)for(let j=i+1;j<rec.length;j++){
   const a=rec[i],b=rec[j],misma=a.id[0]===b.id[0]
   const literal=a.lit.length===1&&b.lit.length===1?a.lit[0]===b.lit[0]:null
   const pares=a.voz.map((v,m)=>{
    const u=b.voz[m],comun=[...new Set(v.filter(y=>y&&u.includes(y)))]
    return {exacta:!v.includes(0)&&v.length>0&&v.join('.')===u.join('.'),comun,filtrada:comun.filter(y=>!omitir.includes(y))}
   })
   candidatos.push({cadena,l,a,b,misma,literal,pares})
  }
 }
 const unicos=new Map()
 for(let r of candidatos.sort((x,y)=>y.l-x.l||x.a.g-y.a.g||x.b.g-y.b.g)){
  let clave=r.a.id+'-'+r.b.id
  if(!unicos.has(clave))unicos.set(clave,r)
 }
 return {totales,candidatos,pares:[...unicos.values()]}
}
salida('interioresMetoro',{hashM,ref,omitir,matrices:O.map(medir)})