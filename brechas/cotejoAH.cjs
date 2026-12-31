'use strict'
// B751. La tabla publicada se transcribe en privado. No se distribuyen las glosas ni el corpus.
function subset(s) {
  const records = []
  let quoted=false,line=[],field=''
  for(let i=0;i<s.length;i++){
    const c=s[i]
    if(c==='"'){
      if(quoted && s[i+1]==='"'){field+='"';i++}else quoted=!quoted
    }else if(!quoted&&(c===','||c==='\n')){
      line.push(field.replace(/\r$/,''));field=''
      if(c==='\n'){records.push(line);line=[]}
    } else field+=c
  }
  if(line.length||field.length)records.push([...line,field])
  const cols=records.shift().map(s=>s.replace(/^\uFEFF/,''))
  const ids=['ariki01','ariki02','ariki03','ethnology01','tradiciones07','ethnology02','tradiciones11','tradiciones18','ethnology04']
  const rows=records.map(c=>Object.fromEntries(cols.map((name,i)=>[name,c[i]]))).filter(r=>ids.includes(r.texto))
  if(rows.length!==568||new Set(rows.map(x=>x.texto)).size!==9)throw Error('version CSV inesperada '+rows.length)
  return rows
}
function norm(s,flex=false){
 let words=s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/ŋ/g,'ng').replace(/['‘’ʼʻꞌ]/g,'').match(/[a-z]+/g)||[]
 if(flex)words=words.flatMap(w=>({iroto:['i','roto'],kiroto:['ki','roto'],ite:['i','te'],kite:['ki','te'],ote:['o','te'],hakaopo:['haka','opo'],uruuru:['uru','uru']})[w]||[w])
 return words
}
function readE(s) {
 const pages=s.replace(/^\uFEFF/,'').replace(/\r/g,'').trim().split('\f')
 if(pages.length!==17)throw Error('Se esperaban 17 páginas')
 const out=[]
 pages.forEach((p,i)=>{
  const folio=58+i
  let a=p.toLowerCase().split('\n').map(l=>l.trim().replace(/\s+/g,' ')).filter(l=>l&&l!==String(folio))
  if(!i)a=a.slice(a.indexOf('evaru kainga'))
  if(i===16){const n=a.findIndex(l=>l.includes('text2thomson'));if(n>=0)a=a.slice(0,n)}
  if(a.length!==(i===0?3:i===16?64:102))throw Error('Revisar página '+folio)
  a.forEach((rapanui,k)=>out.push({texto:'E',fila_original:folio+'.'+(k+1),rapanui}))
 })
 if(out.reduce((s,row)=>s+row.rapanui.split(' ').length,0)!==16200)throw Error('Revisar E')
 return out
}
function labels(s){
 const a=s.replace(/^\uFEFF/,'').trim().split(/\r?\n/)
 if(a.length!==21)throw Error('Se requieren 21 pares')
 return a.flatMap((l,i)=>{
  const [p,h,b]=l.split('\t')
  if(+p!==i+1||!h||!b)throw Error('Revisar glosa '+(i+1))
  return [h,b].map((x,j)=>({id:(j?'A':'H')+p,words:x.split(' ')}))
 })
}
function indexRows(rows,flex) {
 const table=new Map()
 const refs=rows.map(({texto,fila_original,rapanui})=>({sid:texto,ref:texto+'.'+fila_original,w:norm(rapanui,flex)}))
 for(const [k,{w}] of refs.entries())for(let a=0;a<w.length;a++){
  for(let len=1;len<=12&&a+len<=w.length;len++){
   const seq=w.slice(a,a+len).join(' ')
   if(!table.has(seq))table.set(seq,[])
   table.get(seq).push([k,a])
  }
 }
 return {refs,table}
}
function test(words,{refs,table}){
 const matches=arr=>table.get(arr.join(' '))||[]
 const position=([k,j])=>refs[k].ref+'.'+(j+1)
 const n=words.length
 let longest=0,where=[],full=matches(words)
 for(let d=n;d>0&&!longest;d--){
  for(let i=0;i<=n-d;i++){
   const found=matches(words.slice(i,i+d))
   if(found.length){longest=d;where.push((i+1)+'@'+position(found[0])+'x'+found.length)}
  }
 }
 // Misma fila o dos filas consecutivas del mismo texto, sin solapar ni cruzar el límite de fila dentro de un bloque.
 const split=[]
 if(!words.includes('?'))for(let omit=0;omit<=2;omit++){
  for(let cut=omit+2;cut<=n-2;cut++){
   const left=matches(words.slice(omit,cut)),right=matches(words.slice(cut))
   for(const a of left)for(const b of right){
    if(refs[a[0]].sid!==refs[b[0]].sid||Math.abs(a[0]-b[0])>1)continue
    const forward=a[0]<b[0]||(a[0]===b[0]&&a[1]+cut-omit<=b[1])
    const reverse=b[0]<a[0]||(a[0]===b[0]&&b[1]+n-cut<=a[1])
    if(!forward&&!reverse)continue
    split.push([omit,cut-omit,n-cut,forward?'D':'I',position(a),position(b)])
   }
  }
 }
 return {longest,where,full:full.length,split}
}
function analyze(csv,etext,tsv) {
 const groups={R:subset(csv),E:readE(etext)}
 const gl=labels(tsv)
 const score=[['muestra','segmentacion','glosa','n','con_laguna','maximo','inicios_de_maximos_y_frecuencia','completas','divisiones']]
 const blocks=[['muestra','segmentacion','glosa','omitidas','largo_1','largo_2','orden','inicio_1','inicio_2']]
 const rua=[['muestra','formula','n','inicios']]
 for(const [letter,rows] of Object.entries(groups)){
  for(const flex of [false,true]){
   const ix=indexRows(rows,flex)
   for(const {id,words} of gl){
    const {longest,where,full,split}=test(words,ix)
    score.push([letter,Number(flex),id,words.length,Number(words.includes('?')),longest,longest>=2?where.join('|'):'-',full,words.includes('?')?'-':split.length])
    split.forEach(pair=>blocks.push([letter,Number(flex),id,...pair]))
   }
   if(!flex)for(const q of ['erua','e rua','karua','ka rua','herua','he rua','te rua','rua maika','te taropa o te uhi','te taropa o te kumara','te taropa o te huri maika','taropa uhi']){
    const at=(ix.table.get(q)||[]).map(([k,j])=>ix.refs[k].ref+'.'+(j+1))
    rua.push([letter,q,at.length,at.join(',')||'-'])
   }
  }
 }
 const tab=a=>a.map(row=>row.join('\t')).join('\n')+'\n'
 return {'tramosAH.tsv':tab(score),'divisionesAH.tsv':tab(blocks),'formasRua.tsv':tab(rua)}
}

function selfTest(){
 const demo=(id,text)=>({texto:id,fila_original:1,rapanui:text})
 const fixtures=[demo('T','fa fe fi fo'),demo('T','ba be bi bo'),demo('U','pa pe pi po')]
 const ix=indexRows(fixtures,false)
 const check=(a,msg)=>{if(!a)throw Error(msg)}
 check(test('ba be bi bo'.split(' '),ix).full===1,'continua')
 const r=test('x y ba be bi fe fi fo'.split(' '),ix)
 check(r.split.some(a=>a.slice(0,4).join(' ')==='2 3 3 I'),'inversa')
 check(!test('fi fo ba be'.split(' '),ix).full,'cambio de fila')
 check(!test('bi bo pa pe'.split(' '),ix).split.length,'cambio de texto')
 check(!test('fa fe fe fi'.split(' '),ix).split.length,'solapamiento')
 check(!test('fe fi ? be bi'.split(' '),ix).split.length,'laguna')
 check(!test('fa fe fi fo'.split(' '),indexRows([demo('T','fa fe'),demo('T','x'),demo('T','fi fo')],false)).split.length,'distancia')
 check(norm('Kiroto i te pú',true).join(' ')==='ki roto i te pu','separacion')
}
selfTest()
if(typeof module!=='undefined')module.exports={analyze,subset,labels,test,norm,indexRows}
if(typeof require!=='undefined'&&require.main===module){
 const fs=require('node:fs'),path=require('node:path'),args=process.argv.slice(2)
 if(args[0]==='--pruebas'){console.log('8 pruebas correctas');process.exit(0)}
 if(args.length<3)throw Error('Uso: node cotejoAH.cjs corpus_rapanui.csv paginas58-74.txt columnas.tsv [--verificar]')
 const output=analyze(...args.slice(0,3).map(p=>fs.readFileSync(p,'utf8')))
 for(const [file,s] of Object.entries(output)){
  const filename=path.join(__dirname,file)
  if(args.includes('--verificar')){
    if(fs.readFileSync(filename,'utf8').replace(/\r/g,'')!==s)throw Error('Revisar '+file)
  }else fs.writeFileSync(filename,s)
  console.log(file,s.trim().split('\n').length-1)
 }
}
