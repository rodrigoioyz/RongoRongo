'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')

const T=Object.assign({},...Object.values(JSON.parse(require('./base.js').leer('tablets.json'))))
const series=[]
for(const [id,l] of Object.entries(T)){
 const a=l.replace(/\*$/,'').split('-')
 const es=t=>/^0*22bfy\??$/.test(t)
 for(let i=0;i<a.length;i++){
  if(!es(a[i])||es(a[i-1]))continue
  let j=i+1
  while(es(a[j]))j++
  if(j-i>1)series.push({id,G:i+1,n:j-i,duda:a.slice(i,j).some(t=>t.includes('?')),vecinos:[a[i-1],a[j]]})
 }
}
function prueba(o){
 const {g,filas:f}=capa(o).find(t=>t.id==='Ab3')
 const idx=(a,p)=>a.flatMap((t,i)=>p(t,i)?[i+1]:[])
 const xx=idx(g,(a,i)=>a.join('.')==='22'&&g[i+1]?.join('.')==='22')
 assert.equal(xx.length,1)
 const i=xx[0],objetivos=[i,i+1]
 const VII=idx(g,t=>t.join('.')==='7')
 const rei=f.filter(t=>t.voz.includes(194)).map(t=>t.W)
 const agua=idx(g,t=>t.join('.')==='70')
 const ave=idx(g,t=>t.includes(600))
 const vai=f.filter(t=>t.voz.includes(111)).map(t=>t.W)
 const manu=f.filter(t=>t.voz.includes(40)).map(t=>t.W)
 const anclas=[[agua[0],vai[0]],[ave.at(-1),manu.at(-1)],[agua[1],vai[1]]]
 const deltas=anclas.map(([G,W])=>W-G)
 assert.equal(new Set(deltas).size,1)
 const moku=f.filter(t=>t.voz.filter(x=>x===493).length===2).map(t=>t.W)
 return {objetivos,moku,VII,rei,agua,vai,ave,manu,anclas,deltas,
  centro:objetivos.map(G=>f[Math.floor((G-.5)*f.length/g.length)].W),
  desdeFinal:objetivos.map(G=>G+deltas[0]),
  antes:rei.filter(w=>w<vai[0]).map(w=>({G:VII.at(-1),W:w,admite83:w<moku[0]}))}
}
salida('terceraSerieHP',{hash,series,datos:O.map(prueba)})
