"""Reproduce las estimaciones desde una copia de los datos base. Nunca edita el corpus.
Python 3.12 + NumPy, y Node para los numerales. Motor opcional descrito en README.
"""
import argparse,sys,os,subprocess,hashlib,shutil,json
from pathlib import Path
A=Path(__file__).resolve().parent
S=A.parent
huellas={'experimentos/Viento_lluvia.js':'2f4d88aad1893527f3545a41bc3b659d9189a63e7bad43c17e54a00ba71f4c42',
         'mamari/numerales.js':'a50080806eb2e856dd3799caf7c467c3b049e56703323ce9bd7856e524ba84ac'}
def leer(p):return json.loads(p.read_text(encoding='utf8'))
def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('repo',type=Path)
    ap.add_argument('destino',type=Path)
    ap.add_argument('--edicion',choices=['original','revisado','intermedio','analisis'],default='analisis')
    ap.add_argument('--procesos',type=int,default=4)
    ap.add_argument('--modo',choices=['control','completo'],default='control')
    a=ap.parse_args()
    base=a.repo.resolve();dest=a.destino.resolve()
    assert a.procesos>=1
    for p,h in huellas.items():
        if hashlib.sha256((base/p).read_text(encoding='utf8').strip().encode()).hexdigest()!=h:
            raise ValueError(f'Copia base inesperada en {p}. Usar el corte 3ef2051 o los datos del suplemento.')
    dest.mkdir(parents=True,exist_ok=False)
    env=dict(os.environ,PROCESOS=str(a.procesos),PYTHONUTF8='1',OPENBLAS_NUM_THREADS='1')
    def run(script,*args):
        subprocess.run(['node' if script.endswith('.cjs') else sys.executable,str(A/script),*map(str,args)],cwd=dest,env=env,check=True)
    patches={'revisado':'correcciones_recitado.json','intermedio':'cotejado.json','analisis':'definitivo.json'}
    if a.edicion=='original':corpus=base
    else:
        corpus=dest/'corpus'
        run('corregir_recitado.py',base,corpus,'--correcciones',A/patches[a.edicion])
        (corpus/'mamari').mkdir()
        shutil.copyfile(base/'mamari/numerales.js',corpus/'mamari/numerales.js')
    run('inventario.py',base,corpus,S/'cotejo',A/'vocabulario_recitado.csv')
    run('replicar.py',corpus,'--control')
    run('ventanas.cjs',corpus)
    productos=['ventanas.json']
    if a.edicion=='analisis':productos+=['inventario.json']
    if a.modo=='completo':
        run('orden_independiente.py',corpus,'--guardar')
        run('complementos_metoro.py',corpus,'--salida','replica_complementos.json')
        run('replicar.py',corpus)
        run('ampliacion.py',corpus)
        productos += ['orden_D1.json','orden_D2.json','replica_vecinos.json','replica_registro.json','replica_complementos.json','ampliacion.json']
        if a.edicion=='analisis':
            run('precision.py',corpus)
            run('control_local.py',corpus)
            productos+=['precision.json','control_local.json']
    for n in productos:
        f=S/a.edicion/n
        if not f.exists():print('Referencia no incluida',n);continue
        x,y=leer(f),leer(dest/n)
        for q in [x,y]:
            if isinstance(q,dict):q.get('config',{}).pop('procesos',None)
        print(n, 'coincide' if x==y else 'diferencias, inspeccionar ambas salidas')
if __name__=='__main__':main()
