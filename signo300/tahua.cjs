'use strict'
const {fs,path,assert,escribir}=require('./base.cjs')
const {cargar,cos,red}=require('../variantes/trazos.cjs')
const dir=process.argv[3]
const {todos}=cargar(dir)
const dibujo=fs.readFileSync(path.join(dir,'A.xml'),'utf8')
const grupos=[],rutas=[],colores=['#162f47','#aa431c','#00796c']
for(const [,ref,g] of dibujo.matchAll(/<glyph id="(Ab02-0(?:5[56789]|6[0123]))">([\s\S]*?)<\/glyph>/g)){
 const codigo=g.match(/<code>(.*?)<\/code>/)[1]
 for(const [,serie,z] of g.matchAll(/<image [^>]*type="([bf])">([\s\S]*?)<\/image>/g)){
  const [x,y,w,h]=Array.from(z.matchAll(/<(?:x|y|width|height)>(.*?)<\//g),m=>+m[1])
  const d=z.match(/<path [^>]* d="([^"]+)"/)[1]
  const color=colores[codigo==='074fy'?1:codigo==='021'?2:0]
  grupos.push({ref,codigo,serie,x,y,w,h})
  rutas.push({serie,d,color,ref,codigo})
 }
}
assert.equal(grupos.length,18)
const a=todos.find(t=>t.ref==='Ab02-060'),b=todos.find(t=>t.ref==='Ab02-061')
const comparaciones=[a,b].flatMap(x=>[a,b].map(y=>({B:x.code,F:y.code,similitud:red(cos(x.b,y.f))})))
const detalle=['b','f'].map(serie=>{
 const [base,p,q]=grupos.filter(t=>t.serie===serie&&['Ab02-059','Ab02-060','Ab02-061'].includes(t.ref))
 return {serie,alto074:red(p.h/base.h),alto021:red(q.h/base.h),
  diferenciaCentros074menos021:red((p.y+p.h/2-q.y-q.h/2)/base.h),superior:p.y<q.y?p.codigo:q.codigo,
  total: red((Math.max(p.y+p.h,q.y+q.h)-Math.min(p.y,q.y))/base.h)}
})
if(process.argv.includes('--svg')){
 console.log('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" width="1440" height="900"><rect width="480" height="300" fill="white"/>')
 console.log('<g font-family="sans-serif" font-size="10" fill="#162f47"><text x="15" y="18">Tahua   ·   Ab02-055 a 063    /    Barthel</text><text x="15" y="145">Fischer</text>')
 for(const serie of ['b','f']){
  console.log('<g transform="translate('+(serie==='b'?'-2405 14':'-3118 146')+')">')
  for(const t of rutas.filter(t=>t.serie===serie))console.log('<path d="'+t.d+'" fill="'+t.color+'"><title>'+t.ref+' '+t.codigo+'</title></path>')
  console.log('</g>')
 }
 console.log('<text x="15" y="271" fill="#aa431c">074fy · Ab02-060</text><text x="136" y="271" fill="#00796c">021 · Ab02-061</text><text x="15" y="290">Contornos de A.xml · Ph. Spälti, RR-corpus, revisión a347e3d. Sin reasignar etiquetas.</text></g></svg>')
}else escribir({detalle,comparaciones},{tahua:grupos})
