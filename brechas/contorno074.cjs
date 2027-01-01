'use strict'
// B986. La secuencia de cada observador corresponde al orden anónimo de las viñetas.
const {tabla,assert}=require('./base.cjs'),{imagen,git}=require('./calcosMoko.cjs')
const {m}=require('./basesAccion.cjs'),{datos}=require('./cierresIhe.cjs')
const {createHash}=require('node:crypto'),fs=require('node:fs'),path=require('node:path')
const obs1='LLDLLLLLLDDDDDLDLDDDLDLLDDLLDDLDDDXDDDLLDDDLLDD',obs2='LLDLLLLLLDDDDDLDLDDDLDLLDDLLDDLDDDXDDDLLDDDLLDD'
const refs=["Ba8-039","Ba8-040","Ba8-041","Ba8-042","Ba8-043","Ba9-007","Ba9-010","Ba9-011","Ba9-012","Ba9-013","Ba9-017","Ba9-018","Ba9-019","Bb8-037","Bb8-038","Bb8-039","Bb8-040","Bb8-041","Bb8-042","Cv1-019","Cv1-020","Cv1-021","Cv1-022","Cv5-017","Cv5-018","Cv5-019","Cv5-020","Cv5-021","Cv5-022","Cv5-023","Cr2-016","Cr2-017","Cr2-018","Cr2-019","Cr2-020","Cr2-021","Cv7-018","Cv7-019","Cv7-020","Cv7-021","Bb7-017","Bb7-018","Bb7-019","Bb7-020","Av6-051","Av6-052","Av6-053","Av6-054","Av6-055","Av6-056","Av6-057","Av6-058","Er4-034","Er4-035","Er4-036","Er4-037","Er4-038","Er4-039","Ev7-001","Ev7-002","Ev7-003","Ev7-004","Ev7-005","Ev7-034","Ev7-035","Ev7-036","Ev7-037","Bb11-010","Bb11-011","Bb11-012","Er4-023","Er4-024","Er4-025","Er4-026","Ma7-006","Ma7-007","Ma7-008","Ma7-009","Ma7-010","Ma7-011","Ar8-045","Ar8-046","Ar8-047","Cr3-013","Cr3-014","Cr3-015","Rr9-011","Rr9-012","Rr9-013","Ev1-023","Ev1-024","Ev1-025","Ev1-026","Ev1-027","Ev1-031","Ev1-032","Ev1-033","Ar8-029","Ar8-030","Ar8-031","Ar8-032","Ba6-038","Ba6-039","Ba6-040","Ba6-041","Ba6-044","Ba6-045","Ba6-046","Ba6-047","Ba1-042","Ba1-043","Ba1-044","Ba1-048","Cr1-015","Cr1-016","Cr1-017","Cr1-018","Cr1-019","Bb3-003","Bb3-004","Bb3-005","Bb3-013","Bb3-014","Bb3-015","Cv8-027","Cv8-028","Cv8-029","Bb2-043","Bb2-044","Bb2-045","Ba3-016","Ba3-017","Ba3-018","Ba3-019","Er4-027","Er4-028","Er4-029","Ar4-073","Ar4-078","Av7-012","Av7-015","Ba1-045","Ba1-046","Ba1-047","Ev6-016","Ev6-017","Hr8-035","Pr7-055","Ar4-079","Ar4-080","Ar4-076","Ar4-077","Bb11-013","Bb11-014","Bb11-015","Bb11-027","Ba6-042","Ba6-043","Cv5-016","Cv8-026","Cv8-030","Bb8-036","Av6-050","Ba9-014","Ba9-015","Cv4-012","Cv4-013","Cv4-014","Cv4-015","Cv4-016","Cv4-017","Cv4-018","Cv4-019","Cv4-020","Cv4-021","Bb11-018","Bb11-019","Bb11-020","Bb11-021","Bb11-022","Bb11-023","Bb11-024","Bb11-025","Er4-030","Er4-031","Er4-032","Er4-033","Ba6-037","Cr3-010","Cr3-011","Cr3-012","Cr3-016","Av6-049","Bb4-022","Bb4-023","Bb4-024","Bb4-025","Bb4-026","Bb4-027","Bb4-028","Bb4-029","Bb4-030","Bb4-031","Bb4-032","Bb5-009","Bb5-010","Bb5-011","Er2-033","Er2-034","Er2-035","Er2-036","Er2-037","Er5-030","Er5-031","Er5-032","Ar1-014","Ar1-015","Bb8-035","Ba9-041","Ba9-042","Ev1-034","Ev1-035","Ar2-007","Ar4-025","Ar4-026","Ar4-063","Ar6-012","Av4-035","Av5-001","Av7-016","Cr5-001","Cr7-015","Cv3-009","Ba9-044","Bb1-009","Bb2-021","Bb5-029","Bb4-001","Bb4-002","Bb4-003","Bb4-004","Bb4-005","Bb4-006","Ev6-036","Ev6-037","Ev6-038","Ba9-039","Ba9-040","Ba9-043","Bb1-008","Bb1-010"]
const hash=k=>createHash('sha256').update('B986/'+k).digest('hex')
const [cab,...P]=fs.readFileSync(path.join(__dirname,'proyeccion074.tsv'),'utf8').trimEnd().split(/\r?\n/).map(l=>l.split('\t'))
const proy=P.map(r=>Object.fromEntries(cab.map((s,j)=>[s,r[j]]))).filter(t=>t.c==='RRC'&&!['37','79'].includes(t.clase))
const claves=datos('RRC').flatMap(({g})=>g.filter(t=>t.xs.includes(74)).map(t=>t.ref)).sort((a,b)=>hash(a).localeCompare(hash(b)))
assert.equal(new Set(refs).size,251)
assert.equal(claves.length,47)
assert.deepEqual([...claves].sort(),proy.map(t=>t.ref).sort())
const voces=['hua','huaga','huaaga','kahui','calabaza','kiTe','rima']
const a=claves.map((ref,i)=>{
 const t=proy.find(r=>r.ref===ref),o1=obs1[i],o2=obs2[i],d=o1===o2?o1:'X'
 assert(refs.includes(ref)&&/^[DLX]{2}$/.test(o1+o2))
 const grupo=t.clase==='aislado'?'solo':t.raw.split('.').includes('6')?'con006':'sin006'
 return {n:i+1,ref,id:t.id,raw:t.raw,grupo,conf:m[ref].confidence??'-',o1,o2,d,...Object.fromEntries(voces.map(k=>[k,+t[k]])),voz:t.voz}
})
const saldo=[]
for(const tab of ['*','A','B','C','E'])for(const grupo of ['todos','solo','compuesto','con006','sin006'])for(const d of ['D','L','X']){
 const b=a.filter(t=>(tab==='*'||t.id[0]===tab)&&(grupo==='todos'||(grupo==='compuesto'?t.grupo!=='solo':grupo===t.grupo))&&t.d===d)
 if(b.length)saldo.push({tab,grupo,d,n:b.length,lineas:new Set(b.map(t=>t.id)).size,...Object.fromEntries(voces.map(k=>[k,b.filter(t=>t[k]).length]))})
}
tabla('contorno074',a)
tabla('saldoContorno',saldo)
tabla('calcos074',refs.map(ref=>({ref,raw:m[ref]?.transliteration||'-',git:git(imagen(ref))})))
