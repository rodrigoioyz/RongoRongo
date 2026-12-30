"""Sensibilidad de la prueba de vecinos (sección 3.2 del artículo).

Uso:  python sensibilidad_vecinos.py RUTA_AL_REPO [--config c.json] [--salida s.json]
Necesita pruebas_metoro.py en la misma carpeta.

Recitador simulado: ante cada grupo dice, con probabilidad `lambda`, una expresión fija que
depende del grupo y de un vecino; en otro caso, una expresión tomada al azar entre las
que Metoro usó con ese grupo en la misma tablilla. lambda = 0 nombra signos; lambda = 1 depende
por completo del vecino. En el modelo "anterior" influye siempre el vecino previo; en "cualquiera"
se sortea cada vez el previo o el siguiente. Cada recitado simulado pasa por la misma alineación y el mismo
intercambio de control que el recitado real.
"""
import argparse, json, os, sys
from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor
from math import log
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pruebas_metoro as pm

CONFIG = {"lambdas": [0, .25, .5, .75, 1], "modelos": ["anterior", "cualquiera"], "simulaciones": 40, "semilla": 20, "procesos": 2, "cola": 0.05}

def razon_rapida(cfg, t, fondo, signos, w):
    b, lam = fondo.get(w, cfg["suavizado"]["piso"]), cfg["suavizado"]["peso"]
    s = 0.
    for c in signos:
        d = t.get(c)
        s += b if d is None else lam * d.get(w, 0) + (1 - lam) * b
    return log(s / len(signos) / b)
pm.razon = razon_rapida

def tabla_rapida(lineas, iteraciones):
    """Mismo EM que pm.tabla, con acumulación vectorizada."""
    ic, iw, C, W_, P, F, n = {}, {}, [], [], [], [], 0
    fondo = Counter()
    for _, W, G in lineas:
        cs = [c for g in G for c in g]
        ids = np.array([ic.setdefault(c, len(ic)) for c in cs], int)
        pos = np.array([(k + .5) / len(G) for k, g in enumerate(G) for _ in g])
        for j, seg in enumerate(W):
            d = (pos - (j + .5) / len(W)) * len(W); m = np.abs(d) < 5
            a, c = np.exp(-.5 * (d[m] / 2) ** 2), ids[m]
            for w in seg:
                fondo[w] += 1; C.append(c); P.append(a); F.append(np.full(len(c), n)); n += 1
                W_.append(np.full(len(c), iw.setdefault(w, len(iw))))
    C, W_, P, F = map(np.concatenate, (C, W_, P, F)); nw = len(iw)
    pares, inv = np.unique(C * nw + W_, return_inverse=True); dueno = pares // nw
    t = np.ones(len(pares))
    for _ in range(iteraciones):
        v = P * t[inv]; z = np.bincount(F, v, n)[F]
        cuenta = np.bincount(inv, np.divide(v, z, out=np.zeros_like(v), where=z > 0), len(pares))
        t = cuenta / np.bincount(dueno, cuenta, len(ic))[dueno]
    lc, lw = list(ic), list(iw); out = defaultdict(dict)
    for c, w, x in zip(dueno.tolist(), (pares % nw).tolist(), t.tolist()): out[lc[c]][lw[w]] = x
    N = sum(fondo.values())
    return dict(out), {w: c / N for w, c in fondo.items()}
pm.tabla = tabla_rapida

def preparar(repo, e):
    lineas = pm.sin_lagunas(pm.cargar(repo, pm.CONFIG)[e])
    df = Counter(w for _, W, _ in lineas for s in W for w in set(s)); N = sum(len(W) for _, W, _ in lineas)
    return lineas, {w: log(N / c) for w, c in df.items()}

def por_grupo(lineas, al):
    segs = []
    for li, (_, W, _) in enumerate(lineas):
        s = defaultdict(list)
        for j, k in enumerate(al[li]): s[k].append(W[j])
        segs.append({k: s[k] for k in sorted(s)})
    return segs

def armar(lineas, nuevo):
    return [(i, [s for k in sorted(nuevo[li]) for s in nuevo[li][k]], G) for li, (i, _, G) in enumerate(lineas)]

def simular(lineas, segs, lam, modelo, rng):
    bolsa, general, fija = defaultdict(list), defaultdict(list), {}
    for li, (i, _, G) in enumerate(lineas):
        for k, v in segs[li].items(): bolsa[G[k], i[0]].append(v); general[G[k]].append(v)
    nuevo = []
    for li, (i, _, G) in enumerate(lineas):
        d = {}
        for k in segs[li]:
            g = G[k]
            lado = -1 if modelo == "anterior" or rng.random() < .5 else 1
            if 0 <= k + lado < len(G) and G[k + lado] and rng.random() < lam:
                clave = (g, lado, G[k + lado])
                if clave not in fija: fija[clave] = general[g][rng.integers(len(general[g]))]
                d[k] = fija[clave]
            else:
                b = bolsa[g, i[0]]; d[k] = b[rng.integers(len(b))]
        nuevo.append(d)
    return armar(lineas, nuevo)

def intercambiar(lineas, segs, rng):
    clases = defaultdict(list)
    for li, (i, _, G) in enumerate(lineas):
        for k in segs[li]: clases[G[k], i[0]].append((li, k))
    nuevo = [{} for _ in lineas]
    for ps in clases.values():
        for (l1, k1), x in zip(ps, rng.permutation(len(ps))): l2, k2 = ps[x]; nuevo[l1][k1] = segs[l2][k2]
    return armar(lineas, nuevo)

def aumento(res): return {v: res[v, 1][0] - res[v, 0][0] for v in ("bruto", "estricto")}

BASE = {}
def una(a):
    repo, e, modelo, lam, n, semilla = a
    if e not in BASE:
        lineas, idf = preparar(repo, e); BASE[e] = lineas, idf, por_grupo(lineas, pm.efecto(pm.CONFIG, lineas, idf)[1])
    lineas, idf, segs = BASE[e]; rng = np.random.default_rng([semilla, e, len(modelo), int(lam * 100), n])
    sim = simular(lineas, segs, lam, modelo, rng)
    r, al2 = pm.efecto(pm.CONFIG, sim, idf)
    r0, _ = pm.efecto(pm.CONFIG, intercambiar(sim, por_grupo(sim, al2), rng), idf)
    return e, modelo, lam, aumento(r), aumento(r0)

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("repo"); ap.add_argument("--config"); ap.add_argument("--salida", default="resultados_sensibilidad.json")
    a = ap.parse_args(); c = CONFIG | (json.load(open(a.config, encoding="utf8")) if a.config else {})
    tareas = [(a.repo, e, m, l, n, c["semilla"]) for e in (0, 1) for m in c["modelos"] for l in c["lambdas"] for n in range(c["simulaciones"])]
    with ProcessPoolExecutor(c["procesos"]) as ex: R = list(ex.map(una, tareas, chunksize=4))
    filas = []
    for e, m, l in dict.fromkeys(r[:3] for r in R):
        for v in ("bruto", "estricto"):
            x, y = (np.array([r[q][v] for r in R if r[:3] == (e, m, l)]) for q in (3, 4))
            corte = float(np.quantile(y, 1 - c["cola"]))
            filas.append({"edicion": e + 1, "modelo": m, "lambda": l, "version": v, "aumento": round(float(x.mean()), 3),
                          "sd": round(float(x.std()), 3), "aumento_intercambio": round(float(y.mean()), 3),
                          "corte": round(corte, 3), "deteccion": round(float((x > corte).mean()), 2)})
    json.dump({"config": c, "resumen": filas, "simulaciones": R}, open(a.salida, "w", encoding="utf8"), ensure_ascii=False)
    for f in filas: print(f)

if __name__ == "__main__":
    main()
