"""Identificación de líneas sin posición, ni en el ajuste ni en la evaluación.

Desde la raíz del repositorio, ejecutar con OPENBLAS_NUM_THREADS=1
python -B articulos/metoro/replica/sin_posicion.py
"""
from pathlib import Path
import json
import numpy as np
import pruebas_metoro as pm

BASE = Path(__file__).resolve().parents[1]
RAIZ = BASE.parents[1]
REPETICIONES = 20_000
ITERACIONES = pm.CONFIG["em_iteraciones"]["identificacion"]
SUAVIZADO = pm.CONFIG["suavizado"]


def conteos(filas, columna):
    vectores = [[c for grupo in fila[columna] for c in grupo] for fila in filas]
    n = max(map(max, vectores)) + 1
    return np.array([np.bincount(v, minlength=n) for v in vectores], dtype=float)


def dividir(a, b):
    return np.divide(a, b, out=np.zeros_like(a), where=b > 0)


def ajustar(x, y, pasos):
    """IBM 1. Cada palabra puede provenir de cualquier componente de su línea."""
    t = np.ones((x.shape[1], y.shape[1]))
    for _ in range(pasos):
        esperados = t * (x.T @ dividir(y, x @ t))
        t = dividir(esperados, esperados.sum(1, keepdims=True))
    fondo = y.sum(0) / y.sum()
    fondo[fondo == 0] = SUAVIZADO["piso"]
    return t, fondo


def puntuar(x, y, t, fondo):
    """Cada fila es una inscripción y cada columna, un recitado candidato."""
    peso = SUAVIZADO["peso"]
    mezcla = peso * t + (1 - peso) * fondo
    mezcla[t.sum(1) == 0] = fondo
    lograzon = np.log(((x / x.sum(1, keepdims=True)) @ mezcla) / fondo)
    bruto = lograzon @ (y / y.sum(1, keepdims=True)).T
    return bruto - bruto.mean(0)


def autocontrol():
    # Algoritmo escalar que enumera cada aparición, incluidas las repetidas.
    signos = [[1, 1, 2], [2, 3]]
    palabras = [[0, 0, 1], [0, 2]]
    x = np.array([[0., 2, 1, 0], [0., 0, 1, 1]])
    y = np.array([[2., 1, 0, 0], [1., 0, 1, 0]])
    t = np.ones((4, 4))
    for paso in range(1, ITERACIONES + 1):
        n = np.zeros_like(t)
        for g, w in zip(signos, palabras):
            for v in w:
                z = sum(t[c, v] for c in g)
                for c in g:
                    n[c, v] += t[c, v] / z
        for c in range(1, 4):
            t[c] = n[c] / sum(n[c])
        t[0] = 0
        modelo, fondo = ajustar(x, y, paso)
        np.testing.assert_allclose(modelo, t, atol=1e-14, rtol=0)
    dic = {c: dict(enumerate(t[c])) for c in range(1, 4)}
    # Incluye un componente y una palabra inéditos. El 0 verbal sí es real.
    manual = np.array([[np.mean([pm.razon(pm.CONFIG, dic, {0: .6, 1: .2, 2: .2},
                                           g, v) for v in w])
                        for w in palabras + [[3]]] for g in signos + [[0]]])
    prueba = puntuar(np.vstack([x, [1, 0, 0, 0]]), np.vstack([y, [0, 0, 0, 1]]),
                      modelo, fondo)
    np.testing.assert_allclose(prueba, manual - manual.mean(0), atol=1e-14, rtol=0)


def nulo(azar, obs):
    valores, veces = np.unique(azar, return_counts=True)
    extremos = int((azar >= obs).sum())
    return dict(media=float(azar.mean()), maximo=int(azar.max()),
                histograma=dict(zip(map(str, valores), veces.tolist())),
                iguales_o_mayores=extremos, p=(1 + extremos) / (1 + len(azar)))


def identificar(ids, x, y, e):
    # Las dos variantes usan las mismas permutaciones de etiquetas.
    rng = np.random.default_rng([11, e])
    total = np.zeros(REPETICIONES, dtype=int)
    aciertos = empates = 0
    por_pieza = {}
    for pieza in pm.CONFIG["tablillas"]:
        test = np.array([i[0] == pieza for i in ids])
        nombres = np.array(ids)[test].tolist()
        n = len(nombres)
        t, fondo = ajustar(x[~test], y[~test], ITERACIONES)
        m = puntuar(x[test], y[test], t, fondo)
        pred = m.argmax(1)
        ac = int((pred == np.arange(n)).sum())
        filas = []
        for a, b in enumerate(pred):
            candidatos = np.flatnonzero(np.isclose(m[a], m[a, b], atol=1e-12, rtol=0))
            filas.append(dict(linea=nombres[a], prediccion=nombres[b],
                              empates=[nombres[j] for j in candidatos if j != b],
                              margen=round(float(m[a, b] - np.delete(m[a], b).max()), 12)))
        emp = sum(bool(f["empates"]) for f in filas)
        azar = np.array([(pred == rng.permutation(n)).sum() for _ in range(REPETICIONES)])
        por_pieza[pieza] = dict(aciertos=ac, lineas=n, empates=emp,
                               nulo=nulo(azar, ac), predicciones=filas)
        aciertos += ac
        empates += emp
        total += azar
    return dict(aciertos=aciertos, lineas=len(ids), empates=empates,
                nulo=nulo(total, aciertos), por_pieza=por_pieza)


def analizar(oral, recitado, e):
    filas = [(i, recitado[i], g) for i, _, g in pm.sin_lagunas(oral)]
    ids = [fila[0] for fila in filas]
    assert len(ids) == len(set(ids)) == 83 and set(ids) == set(recitado)
    x, y = conteos(filas, 2), conteos(filas, 1)
    assert y.sum() == 14709 and y[:, 0].sum() == 227 and x[:, 0].sum() == 0
    # Ambos cálculos posteriores dependen solo de estas dos matrices.
    for columna, matriz in ((1, y), (2, x)):
        invertidas = [(i, [v[::-1] for v in w[::-1]], [v[::-1] for v in g[::-1]])
                      for i, w, g in filas]
        unidas = [(i, [sum(w, [])], [sum(g, ())]) for i, w, g in filas]
        for transformadas in (invertidas, unidas):
            np.testing.assert_array_equal(conteos(transformadas, columna), matriz)
    return dict(componentes=int(x.sum()), palabras=int(y.sum()), codigo_verbal_0=int(y[:, 0].sum()),
                frecuencias=identificar(ids, x, y, e),
                presencia=identificar(ids, np.minimum(x, 1), np.minimum(y, 1), e))


if __name__ == "__main__":
    autocontrol()
    ruta = BASE / "analisis"
    recitado = json.loads((ruta / "recitado_98.json").read_text(encoding="utf8"))
    resultado = dict(recitado="recitado_98.json", iteraciones=ITERACIONES, suavizado=SUAVIZADO,
                     semilla="default_rng([11, e]), e=0 para D1 y e=1 para D2",
                     permutaciones=REPETICIONES, orden=pm.CONFIG["tablillas"],
                     nulo="Etiquetas dentro de cada pieza con predicciones fijas. Cola superior con corrección +1.",
                     empates="Margen absoluto hasta 1e-12. Se elige el primer máximo exacto.",
                     autocontroles=["EM escalar en cada iteración", "razón escalar con códigos inéditos",
                                    "inversión y unión de grupos en ambas matrices"])
    for e, oral in enumerate(pm.cargar(RAIZ, pm.CONFIG)):
        nombre = f"D{e + 1}"
        resultado[nombre] = r = analizar(oral, recitado, e)
        for variante in ("frecuencias", "presencia"):
            v = r[variante]
            print(nombre, variante, v["aciertos"], v["empates"], v["nulo"],
                  {k: (a["aciertos"], a["lineas"]) for k, a in v["por_pieza"].items()})
    (ruta / "sin_posicion.json").write_text(
        json.dumps(resultado, ensure_ascii=False, indent=2, allow_nan=False) + "\n",
        encoding="utf8", newline="\n")
