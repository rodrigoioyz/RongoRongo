"""Contraste independiente sobre los dos módulos históricos de R210.
Desde la raíz del repositorio, pasar la carpeta que contiene los módulos.
El redondeo afecta a la comparación. La suma conserva el valor elegido.
"""
from pathlib import Path
import hashlib
import json
import os
import sys
import subprocess

FIRMAS = {
    'pruebas_metoro.py': 'f8f2382829994ae2166bd0e24a389c3363f6019f8c2eaf03c6d026a2cbfaa3a1',
    'sensibilidad_vecinos.py': '8c6e85a87b8f87d1f3e5a19d93b433863da27523aa38962487fdb192ac943c23',
}


def ruta9(cfg, W, G, t, f):
    import numpy as np
    import pruebas_metoro as pm
    n, m = len(W), len(G)
    memo = {}
    def puntuar(s, g):
        if not s or not g:
            return 0.
        if (s, g) not in memo:
            memo[s, g] = sum(pm.razon(cfg, t, f, g, w) for w in s)
        return memo[s, g]
    S = np.array([[puntuar(s, g) for g in G] for s in W])
    paso = np.zeros((n, m), dtype=int)
    z = np.full(m, -1e9)
    z[:3] = S[0, :3] - np.arange(min(3, m))
    for j in range(1, n):
        alt = np.full((4, m), -1e9)
        for d, coste in enumerate((.7, 0., 1., 2.)):
            if d < m:
                alt[d, d:] = z[:m-d] - coste
        paso[j] = np.round(alt, 9).argmax(axis=0)
        z = S[j] + alt[paso[j], np.arange(m)]
    k = int(np.round(z - .5 * np.arange(m-1, -1, -1), 9).argmax())
    ruta = [0] * n
    for j in reversed(range(n)):
        ruta[j] = int(k)
        k -= paso[j, k]
    return ruta


def ensayo(d):
    for nombre, esperado in FIRMAS.items():
        if hashlib.sha256((d/nombre).read_bytes()).hexdigest() != esperado:
            raise ValueError('Versión histórica no reconocida en ' + nombre)
    sys.path.insert(0, str(d))
    import numpy as np
    import pruebas_metoro as pm
    lenta = pm.tabla, pm.razon
    import sensibilidad_vecinos as sv
    rapida = pm.tabla, pm.razon
    original = pm.alinear
    def resumen(r):
        return {v: [r[v, 1][1], round(r[v, 1][0] - r[v, 0][0], 9)]
                for v in ('bruto', 'estricto')}
    def submuestra(L, idf, tablas, piezas, excluir=False):
        lineas = [z for z in L if z[0][0] in piezas and not (excluir and z[0] == 'Cb1')]
        modelo = pm.tabla
        # Reutilizar los parámetros estimados dejando fuera una tablilla de las cuatro.
        # Al evaluar cada par, efecto() pide los modelos en el orden de cfg['tablillas'].
        serie = iter(tablas[c] for c in piezas)
        try:
            pm.tabla = lambda *args: next(serie)
            r, _ = pm.efecto(dict(pm.CONFIG, tablillas=piezas), lineas, idf)
            return resumen(r)
        finally:
            pm.tabla = modelo
    filas = []
    for e in [0, 1]:
        L, idf = sv.preparar('.', e)
        tablas = {c: pm.tabla([z for z in L if z[0][0] != c], 5) for c in 'ABCE'}
        for dec in [None, 9]:
            pm.alinear = original if dec is None else ruta9
            r, al = pm.efecto(pm.CONFIG, L, idf)
            pm.tabla, pm.razon = lenta
            try:
                otro, lento = pm.efecto(pm.CONFIG, L, idf)
            finally:
                pm.tabla, pm.razon = rapida
            diferencias = sum(x != y for u,v in zip(al,lento,strict=True)
                              for x,y in zip(u,v,strict=True))
            filas.append(dict(edicion=e+1, decimales=dec, todas=resumen(r),
                              baseHistorica=resumen(otro), diferenciasEntreMetodos=int(diferencias),
                              AB=submuestra(L, idf, tablas, 'AB'),
                              CE=submuestra(L, idf, tablas, 'CE'),
                              CE_sin_Cb1=submuestra(L, idf, tablas, 'CE', True),
                              ruta=[int(k) for a in al for k in a]))
    return dict(numpy=np.__version__, funciones=sorted(k for k,v in
                np._core._multiarray_umath.__cpu_features__.items() if v), filas=filas)


def main():
    d = Path(sys.argv[1]).resolve()
    if '--hijo' in sys.argv:
        print(json.dumps(ensayo(d)))
        return
    def ejecutar(omitir):
        env = dict(os.environ, OPENBLAS_NUM_THREADS='1', OMP_NUM_THREADS='1', MKL_NUM_THREADS='1')
        env.pop('NPY_DISABLE_CPU_FEATURES', None)
        if omitir:
            env['NPY_DISABLE_CPU_FEATURES'] = ','.join(omitir)
        return json.loads(subprocess.check_output([sys.executable, __file__, str(d), '--hijo'], env=env))
    base = ejecutar([])
    quitar = [c for c in base['funciones'] if c.startswith('AVX') or c in ('FMA3', 'F16C')]
    if not quitar:
        raise RuntimeError('El contraste requiere instrucciones AVX disponibles.')
    reducido = ejecutar(quitar)
    cambios = []
    entreReglas = []
    for i in (0, 2):
        r, s = base['filas'][i:i+2]
        entreReglas.append(sum(u != v for u,v in zip(r['ruta'],s['ruta'],strict=True)))
    for a, b in zip(base['filas'], reducido['filas'], strict=True):
        x, y = a.pop('ruta'), b.pop('ruta')
        cambios.append(dict(edicion=a['edicion'], decimales=a['decimales'], segmentos=len(x),
                            distintos=sum(u != v for u, v in zip(x, y, strict=True))))
    print(json.dumps(dict(firmas=FIRMAS, base=base, reducido=reducido,
                          cambios=cambios, entreReglas=entreReglas), indent=2))


if __name__ == '__main__':
    main()
