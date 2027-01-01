'use strict'
// B999. Fijar los pronósticos sin cargar la transcripción oral de Metoro.
const {m,keys,val}=require('./basesAccion.cjs'),{tabla,assert}=require('./base.cjs')
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const hash=k=>crypto.createHash('sha256').update('B998/'+k).digest('hex')
const png=process.argv.find(t=>t.startsWith('--png='))?.slice(6)||path.join(process.argv[2],'RRC-64%')
const git=b=>crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')
const objetivo=k=>/^[ABE]/.test(k)&&/(^|\.)256[a-z]*(\.|$)/i.test(val(k))
const control=k=>!/[ABCE]/.test(k[0])&&/^(?:256\.(?:62|63)|(?:62|63)\.256)$/.test(val(k))
const lista=keys.filter(k=>objetivo(k)||control(k)).sort((a,b)=>hash(a).localeCompare(hash(b)))
const [uno,dos]=["DDDXDPDDPCDDXDCDXDXDXDDXXXCDCXCDDDXXDDXDDXDDDXDXXPDDDDDCDCXDDXDXPDDDX","DDDXDPDDPCDDPDCDXDDDPDDXXXCDCXCDDPXXDDXDDXDDDPDXXPCDDDDCDCXDDXPXPDDCP"]
const pred={P:'hoi hatu / hoi haatu',C:'toki',D:'iri',X:'-'}
const filas=lista.map((ref,i)=>{
 const raw=val(ref),s=raw.split('.'),unico=s.filter(k=>k==='256').length===1
 const simple=+s.every(z=>['256','62','63','6'].includes(z))
 const u=uno[i],v=dos[i],acuerdo=+(u===v)
 const clase=acuerdo&&unico?u:'X',p=s.includes('62'),q=s.includes('63')
 const cod=!unico||p&&q?'X':p?'P':q?'C':'D'
 assert(/^[PCDX]{2}$/.test(u+v))
 return {n:i+1,ref,raw,conf:m[ref].confidence??'-',muestra:objetivo(ref)?ref[0]:'control',unico:+unico,simple,u,v,acuerdo,clase,cod,visual:pred[clase],catalogo:pred[cod]}
})
assert.equal(lista.length,69)
assert.equal(uno.length,69)
assert.equal(dos.length,69)
assert.equal(lista.filter(objetivo).length,63)
module.exports={filas,pred}
if(require.main===module){
 const b=[]
 for(const muestra of ['A','B','E','control','externa'])for(const via of ['clase','cod']){
  const s=filas.filter(t=>muestra==='externa'?t.muestra!=='control':t.muestra===muestra)
  b.push({muestra,via,n:s.length,acuerdos:s.filter(t=>t.acuerdo).length,...Object.fromEntries(Object.keys(pred).map(k=>[k,s.filter(t=>t[via]===k).length]))})
 }
 tabla('pronosticos256',filas)
 tabla('grupos256',b)
 tabla('calcos256',filas.map(({n,ref})=>({n,ref,git:git(fs.readFileSync(path.join(png,ref[0],ref+'.png')))})))
}
