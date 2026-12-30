'use strict';
// B728. Los desplazamientos cuentan caracteres sin blancos, desde 1.
// Las fórmulas y las piezas siguen rotuladas con las letras de la página.
const limpia = s => s.replace(/\s/g, '');
const numeros = s => (s.match(/[0-9]+/g) || []).length;
function exige(ok, texto) { if (!ok) throw Error(texto); }
function compara(db, fichas, nueva) {
  const t = Object.fromEntries(Object.entries({...db.P, ...db.Q}).map(([k,v])=>[k, limpia(v)]));
  exige(Object.keys(t).length === 40, 'Se esperan las 40 líneas de P y Q');
  const grupos = new Map(), fragmentos = [];
  for (const f of fichas) {
    const [id, origen, desde, hasta, cambio] = f;
    const [k,j] = id.split('-');
    exige(k in t && /^[PQ][rv]\d+-\d+$/.test(id), id);
    if (!grupos.has(k)) grupos.set(k, []);
    const g = grupos.get(k);
    exige(g.length+1 === Number(j), 'Orden de ' + id);
    let s = '';
    if (nueva) {
      exige(f.length===2, 'Dos columnas en ' + id);
      s = limpia(f[1]);
    } else if (origen !== '-') {
      exige(origen in t && +desde>=1 && +hasta<=t[origen].length && +desde<=+hasta, id);
      s = t[origen].slice(+desde-1, +hasta);
      if (cambio === 'punto_y_coma') s = s.replace(':',';');
      else if (cambio === 'cuatro_dudas') s = '?-'.repeat(4) + s;
      else exige(cambio==='igual', id);
    } else exige(cambio === 'sin_texto', id);
    if (!nueva) exige(s.length===+f[5] && numeros(s)===+f[6], 'Longitud o números en '+id);
    g.push(s);
    fragmentos.push([id,s]);
  }
  const lineas = ['linea\tfragmentos\tcar_web\tcar_T\tnumeros_web\tnumeros_T\tcomparacion'];
  for (const [k,g] of grupos) {
    const s=g.join(''), r=t[k];
    let estado='distinta';
    if (!s) estado='sin_texto';
    else if (s===r) estado='igual';
    else if (s.replaceAll(';',':')===r.replaceAll(';',':')) estado='separador';
    else if (s.replace(/^(\?-)+/,'')===r.replace(/^(\?-)+/,'')) estado='dudas_iniciales';
    else {
      const cruces=[];
      for(let j=1;j<g.length;j++) {
        const a=g.slice(0,j).join(''), b=g.slice(j).join('');
        if (!numeros(a) || !numeros(b)) continue;
        const u=Object.keys(t).filter(x=>t[x].startsWith(a));
        const v=Object.keys(t).filter(x=>t[x].endsWith(b));
        if(u.length===1 && v.length===1 && u[0]!==v[0])
          cruces.push('inicio_'+u[0]+'_'+a.length+'+fin_'+v[0]+'_'+b.length);
      }
      if (cruces.length) estado=cruces.join('|');
    }
    lineas.push([k,g.length,s.length,r.length,numeros(s),numeros(r),estado].join('\t'));
  }
  return {tabla: lineas.join('\n')+'\n', fragmentos};
}

const fs = require('node:fs'), path = require('node:path');
const leer = p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n');
const junto = p=>leer(path.join(__dirname,p));
const [, , archivo, copia] = process.argv;
exige(archivo,'Uso: node brechas/garshin.cjs DATOS/tablets.json [copia.tsv]');
const db=JSON.parse(leer(archivo));
const fichas=junto('garshin_tramos.tsv').trimEnd().split('\n').slice(1).map(l=>l.split('\t'));
const registrado=compara(db,fichas,false);
exige(fichas.length===120 && registrado.tabla===junto('garshin_lineas.tsv'),'Cambió el cotejo registrado');
if (copia) {
  const nueva=compara(db,leer(copia).split('\n').filter(Boolean).map(l=>l.split('\t')),true);
  const antes=new Map(registrado.fragmentos), ahora=new Map(nueva.fragmentos);
  const ids=new Set([...antes.keys(),...ahora.keys()]);
  const dif=[...ids].filter(k=>antes.get(k)!==ahora.get(k));
  if (dif.length) {
    console.error('Revisar fragmentos: '+dif.join(', '));
    process.exitCode=1;
  }
  process.stdout.write(nueva.tabla);
} else process.stdout.write(registrado.tabla);
