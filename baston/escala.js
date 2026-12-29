// B116. node baston/escala.js I.csv [--verificar] tras B115
'use strict'
const assert=require('node:assert/strict')
const base=require('./fronteras513.js').calcular()
assert.deepEqual(base,require('./fronteras513.json'))
const num=s=>s.match(/\d{3}/g)??[]
const cierto=s=>!/[?!()]/.test(s)&&!num(s).includes('000')
const ini=s=>cierto(s)&&num(s).length>1&&num(s).at(-1)==='076'
const estricta=t=>ini(t.s[0])&&ini(t.x)&&!t.otras.length&&t.s.slice(1).every(s=>cierto(s)&&!num(s).includes('076'))
const clave=t=>t.id+'#'+t.k
const limpias=base.limites.filter(estricta)
const trios=limpias.filter(t=>t.n===3)
const pares=limpias.filter(t=>t.n===4&&t.s[1]!==t.s[2]&&t.s[2]===t.s[3])
assert.equal(pares.length,6)
const censo=ns=>{const c={};for(const n of ns)c[n]=(c[n]||0)+1;return Object.fromEntries(Object.entries(c).sort(([a,x],[b,y])=>y-x||a.localeCompare(b)))}
function salida(nombre,datos){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(datos)),require('./'+nombre+'.json'))
  console.log('OK',nombre)
 }else console.log(JSON.stringify(datos))
}

const src=require('node:fs').readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
function cotejo(t,ed){
 const a=t.s.flatMap(num).map(Number),hits=[]
 for(const [id,g] of ed.filter(x=>x[0].startsWith('I'))){
  const f=g.flatMap((v,i)=>v.map((c,j)=>({i,j,c})))
  for(let z=0;z<=f.length-a.length;z++){
   if(!a.every((c,j)=>c===f[z+j].c))continue
   const ini=f[z].i,fin=f[z+a.length-1].i,v=g.slice(ini,fin+1).map(w=>w.map(x=>String(x).padStart(3,'0')).join('.'))
   hits.push({id,k:ini+1,v,exacto:v.join('-')===t.s.map(x=>num(x).join('.')).join('-')})
  }
 }
 return hits
}

const b70=require('./conciliarBarras.json')
const prev=require('./campoExtra.json').matrices.map(t=>t.k)
const posiciones=[]
for(const r of limpias)r.s.forEach((s,i)=>{
 if(/^\d{3}[ht]$/.test(s)||s==='022f')posiciones.push({k:clave(r),n:r.n,p:i+1,s,barra:!!r.impreso})
})
const formas=['021h','021t','022h'],total=[]
for(const l of require('node:fs').readFileSync(process.argv[2],'utf8').trim().split(/\r?\n/)){
 const [et,texto]=l.split(','),id='I'+Number(et.slice(2))
 const a=texto.split('-').flatMap((q,i)=>{
  const m=q.match(/^(999[ht]?)\.(.+)$/)
  return (m?[m[1],m[2]]:[q]).map(s=>({s,k:i+1}))
 })
 for(let i=0;i<a.length;i++){
  const {s,k}=a[i]
  if(!formas.includes(s))continue
  const pre=a[i-1]?.s??null,antes=pre!==null&&ini(pre)
  const conocida=prev.includes(id+'#'+a[i-1]?.k)
  const grupo=conocida?'B115':id==='I1'?'I1':'otros'
  let j=i+1
  while(j<a.length&&cierto(a[j].s)&&!num(a[j].s).some(z=>z==='076'||z==='999'))j++
  const sig=a[j],v=a.slice(i+1,j).map(q=>q.s)
  const fin=!sig?'margen':b70.coincidencias.some(x=>x.id===id&&x.pos===sig.k&&/^999/.test(sig.s))?'barra':
   ini(sig.s)?'X.076':/^999/.test(sig.s)?'noComun':!cierto(sig.s)?'duda':'otro076'
  const completo=['barra','X.076'].includes(fin)
  const acierto=completo&&v.length===2&&v[0]!==v[1]
  const datos={id,k,s,grupo,pre,antes,v,fin,marca:sig?.s??null,completo,acierto}
  if(grupo==='otros'&&acierto)datos.D2=cotejo({s:[...antes?[pre]:[],s,...v]},M[1])
  total.push(datos)
 }
}
const tramo=(i,k)=>M[i].find(t=>t[0]==='Ia13')[1].slice(k-1,k+4)
const m13=[tramo(0,11),tramo(1,11)]
assert.deepEqual(m13[0].slice(1),m13[1].slice(1))
assert.deepEqual(m13.map(q=>q[0]),[[21,90,76],[90,21,76]])
assert.equal(total.filter(t=>t.grupo==='B115').length,8)
const todos=total.filter(t=>t.grupo==='otros')
const cortes=a=>({n:a.length,legibles:a.filter(t=>t.completo).length,dos:a.filter(t=>t.acierto).length,limites:censo(a.map(t=>t.fin))})
salida('escala',{sha256:base.sha256,hashM,m13,posiciones,porLongitud:censo(limpias.map(t=>t.n)),total,
 anteriores:cortes(todos.filter(t=>t.antes)),sinInicio:cortes(todos.filter(t=>!t.antes))})
