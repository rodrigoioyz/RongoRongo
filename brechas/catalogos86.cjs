'use strict'
// B1031–B1032. node brechas/catalogos86.cjs cotejo [--verificar]
const {datos,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {keys,val,m}=require('./basesAccion.cjs')
const {todos,campos}=require('../variantes/literal.cjs')
const externo=k=>!'ABCE'.includes(k[0])
const objetivo=f=>['3','120'].includes(num(f))
const filas=[],resumen=[],cotejo=[],sueltos=[]
const ancho=f=>String(+num(f)).padStart(3,'0')+f.replace(/^\d+/,'')
const add=(ed,modo,ref,k,forma)=>filas.push({ed,modo,ref,k,forma,o:ref[0]})
for(const k of keys.filter(externo)){
 for(const [i,f] of val(k).split('.').entries())if(/^\d+[A-Za-z]*$/.test(f)&&objetivo(f))add('RRC','bruto',k,i+1,ancho(f))
}
for(const c of ['RRC','D1','D2'])for(const t of datos[c].flat()){
 for(const [i,f] of t.a.entries())if(objetivo(f))add(c,'util',t.ref,i+1,ancho(f))
}
const admT=new Set(datos.T.flat().map(t=>t.ref))
for(const t of todos)if(externo(t.id)&&[3,120].includes(t.num)&&admT.has(t.id+'#'+t.g))add('T','util',t.id+'#'+t.g,t.k,t.forma)
for(const [,L] of agrupar(filas,t=>[t.ed,t.modo,t.forma].join('/'))){
 const {ed,modo,forma}=L[0],porPieza=[...agrupar(L,t=>t.o)].sort(([a],[b])=>a<b?-1:1)
 const porLinea=[...agrupar(L,t=>t.ref.split(/[-#]/)[0])].sort(([a],[b])=>a<b?-1:1)
 resumen.push({ed,modo,forma,n:L.length,piezas:porPieza.length,porPieza:porPieza.map(([k,v])=>k+'='+v.length).join(' '),
 porLinea:porLinea.map(([k,v])=>k+'='+v.length).join(' ')})
}
const excepciones=filas.filter(t=>t.modo==='bruto'&&!filas.some(z=>z.ed==='RRC'&&z.modo==='util'&&z.ref===t.ref&&z.k===t.k))
 .map(t=>({ref:t.ref,k:t.k,forma:t.forma,grupo:val(t.ref)}))
// Asociación manual por secuencia. Índices del artículo, del JSON y de T, respectivamente.
function asociar(serie,id,art,g,h){
 const ref=id+'-'+String(g).padStart(3,'0'),loc=id+'#'+h,t=campos.find(z=>z.loc===loc)
 assert(t&&m[ref]&&externo(id))
 cotejo.push({serie,Davletshin:art?id+':'+art:'-',RRC:ref,formaRRC:val(ref),conf:m[ref].confidence??'-',
  T:loc,formaT:t.txt,estado:t.motivo,izRRC:val(ref,-1),deRRC:val(ref,1),
  izT:campos.find(z=>z.loc===id+'#'+(h-1))?.txt??'-',deT:campos.find(z=>z.loc===id+'#'+(h+1))?.txt??'-'})
}
for(const [i,[h,p,q,r,s,t,a,b]] of [
 [35,17,26,35,18,24,18,26],[36,18,27,36,19,25,19,27],[39,21,31,38,22,28,22,31],
 [41,23,34,40,24,30,24,34],[51,15,16,48,15,17,15,17]].entries()){
 const n=i===4?6:5,j='E'+(i+1)
 asociar(j,'Hr'+n,h,h,r);asociar(j,'Pr'+n,a,p,s);asociar(j,'Qr'+n,b,q,t)
}
asociar('Eextra','Hr4',13,13,13)
for(const [id,g,h] of [['Hr3',16,15],['Pr3',8,8],['Qr3',2,2]])asociar('S65',id,g,g,h)
for(const [id,g] of [['Hv7',24],['Pv8',60]])for(const d of [0,3])asociar(d?'S6':'S6u',id,g+d,g+d,g+d)
for(const [id,g] of [['Hv9',14],['Pv10',26]])for(const d of [0,1])asociar(d?'120y':'120',id,0,g+d,g+d)
assert.deepEqual(cotejo.filter(t=>t.serie.startsWith('E')).map(t=>t.RRC).sort(),keys.filter(k=>'HPQ'.includes(k[0])&&val(k).split('.').includes('3u')))
assert.equal(cotejo.filter(t=>t.serie.startsWith('E')&&t.estado==='valido'&&t.formaT.endsWith('3ax')).length,11)
for(const ref of keys.filter(k=>externo(k)&&['3','3u','3a'].includes(val(k)))){
 const z=cotejo.find(t=>t.RRC===ref)
 sueltos.push({ref,forma:val(ref),conf:m[ref].confidence??'-',antes:val(ref,-1),despues:val(ref,1),par120:z?.serie??'-'})
}
assert.equal(sueltos.length,22)
assert.equal(sueltos.filter(t=>t.par120!=='-').length,4)
tabla('inventario86',resumen);tabla('descartes86',excepciones);tabla('cotejo86',cotejo);tabla('sueltos86',sueltos)
console.log('Cotejos',cotejo.length,'exclusiones RRC',excepciones.length,'sueltos',sueltos.length)
