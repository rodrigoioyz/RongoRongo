'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const base=process.argv[2]&&!process.argv[2].startsWith('--')?process.argv[2]:__dirname
const sumas={
 'I.csv':'b8d0db836598ac6709f2c39ce4e5a7c59ad5f4da12ee099c5b6507b4b6550e0d',
 'staff_stretches.csv':'de6a40c812fa054c90fa48d92a1ba349fa65806fe10cf5e7f75b0fe0a6f4f108',
 'staff_triads.csv':'ad80a7e33515a66372cd41b173b72c7de285ad176e424c4aeeb398a0428e5f76',
 'allograph_pairs.csv':'4924ad5b4b40a2ef4df6ebf66c2bb479da667fb2a44b23294b0d04515485b2d6',
 'Ev.json':'abd487ebe15fc26fa0f9ec59d2c1ce04f301a36e7377642b90940b71b9783ecc',
 'list_entries.csv':'173a71592d75e68ddd990b469a2470100d736ea3e070d5b33641b2fd89a49956',
 'parallel_runs_fuzzy.csv':'580cea1c3fa811d46cba87dee293f867ae4b71d22672e7c362eb2601e862655c',
 'registration_score.csv':'91f142e161aa6fe5859dfabf29dfc2907d031d46ba448f604f914ac5f0bc6bd8',
 'two_islanders.csv':'e35d4b7fc1c818b3448b27ded8f349c56ab377dabf2064a2f5c10e401712fb4d',
 'tablets.json':'92d1a2946e7325ad61345dc49706e74a0181dac6991b4c2a62e878c6f2cd098c'
}
function leer(f){
 const s=fs.readFileSync(path.join(base,f),'utf8').replace(/\r\n/g,'\n').trimEnd()
 assert.equal(require('node:crypto').createHash('sha256').update(s).digest('hex'),sumas[f],f)
 return s
}
function csv(f){
 const [h,...l]=leer(f).split('\n'),k=h.split(',')
 return l.map((s,i)=>{
  assert.ok(!s.includes('"'))
  const v=s.split(',')
  assert.equal(v.length,k.length)
  return {fila:i+2,...Object.fromEntries(k.map((x,j)=>[x,v[j]]))}
 })
}
function salida(nombre,d){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(d)),require('./'+nombre+'.json'))
  console.log('OK',nombre)
 }else console.log(JSON.stringify(d))
}
const limpiar=x=>x.replace(/[?!]/g,'').split(/[.:;']/).map(c=>c.replace(/[a-zA-Z]+$/,'')).join('.')
const tabla=l=>Object.fromEntries([...new Set(l)].sort().map(k=>[k,l.filter(t=>t===k).length]))
module.exports={leer,csv,salida,limpiar,tabla}
