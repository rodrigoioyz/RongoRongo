'use strict'
// B765. node brechas/limite076.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto')
const s=fs.readFileSync(path.join(process.argv[2],'corpus_transliterations.json'),'utf8').replace(/\r\n/g,'\n').trimEnd()
assert.equal(createHash('sha1').update('blob '+Buffer.byteLength(s)+'\x00'+s).digest('hex'),'8beade0bb47b0484cb2ebc332241a80f85c9151b')
const m=JSON.parse(s),keys=Object.keys(m).sort()
const key=(k,d)=>k.slice(0,-3)+String(+k.slice(-3)+d).padStart(3,'0')
const val=(k,d=0)=>m[key(k,d)]?.transliteration||'-'
const I=keys.filter(k=>/^Ia\d+-\d+$/.test(k)&&val(k)!=='999')
const fin=(k,d)=>+/(^|\.)76$/.test(val(k,d))
const marca=k=>[-1,0,1].map(d=>fin(k,d)).join('')
const nueve=k=>/(^|\.)9(\.|$)/.test(val(k))
const termina=k=>/\.9(\.u)?$/.test(val(k))
const estricta=k=>/(^|\.)700(\.|$)/.test(val(k))
const amplia=k=>/(^|\.)700[a-zA-Z]*(\.|$)/.test(val(k))
const contacto=(k,f)=>+[-1,1].some(d=>f(key(k,d)))
const cinco=['Ia1-010','Ia1-035','Ia2-128','Ia13-002','Ia14-076']
const t=I.filter(nueve).map(k=>({k,confianza:m[k].confidence??'-',iz:val(k,-1),campo:val(k),de:val(k,1),
 centroTermina9:+termina(k),deB764:+cinco.includes(k),posicion:marca(k),iz76:fin(k,-1),de76:fin(k,1),
 vecino700:contacto(k,estricta),vecino700ConLetras:contacto(k,amplia)}))
const a=t.filter(z=>z.centroTermina9)
assert.equal(a.length,12)
assert.equal(a.filter(z=>z.deB764&&z.iz76).length,5)
assert.equal(a.filter(z=>z.iz76).length,7)
assert.equal(a.filter(z=>z.vecino700ConLetras).length,4)
const grupos=[]
function fila(grupo,c){
 const cuenta=f=>c.filter(f).length
 grupos.push({grupo,n:c.length,iz76:cuenta(k=>fin(k,-1)),centro76:cuenta(k=>fin(k,0)),de76:cuenta(k=>fin(k,1)),
  algun76:cuenta(k=>marca(k)!=='000'),vecino700:cuenta(k=>contacto(k,estricta)),
  vecino700ConLetras:cuenta(k=>contacto(k,amplia))})
}
fila('todo_salvo_999',I)
fila('contiene_9',I.filter(nueve))
fila('final_9',I.filter(termina))
fila('final_9_u',I.filter(k=>val(k).endsWith('.9.u')))
fila('final_9_sin_u',I.filter(k=>val(k).endsWith('.9')))
fila('final_9_otros',I.filter(k=>termina(k)&&!cinco.includes(k)))
fila('final_9_conf_4_o_mas',I.filter(k=>termina(k)&&m[k].confidence>=4))
fila('final_6_o_6u',I.filter(k=>/\.6u?$/.test(val(k))))
fila('otros_con_punto_sin_final_76',I.filter(k=>!nueve(k)&&!fin(k,0)&&val(k).includes('.')))
tabla('limite076',t)
tabla('controles076',grupos)
