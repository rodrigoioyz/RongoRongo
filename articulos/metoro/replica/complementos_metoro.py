"""Complementos del artículo sobre Metoro: identificación con y sin posición, por tablilla, y glosario por tablilla con intervalo por líneas.
Uso: python complementos_metoro.py RUTA_AL_REPO [--config c.json] [--salida s.json]
"""
import argparse, json, os, sys
from collections import Counter, defaultdict
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pruebas_metoro as pm

CONFIG = {"semilla": 11, "remuestreos": 5000, "permutaciones": 20000}

def matriz(cfg, lineas, T, ventana):
    """puntaje medio por palabra de cada recitado (columna) ante los signos de cada línea (fila), centrado por recitado"""
    t, f = pm.tabla([l for l in lineas if l[0][0] != T], cfg["em_iteraciones"]["identificacion"]); te = [l for l in lineas if l[0][0] == T]; n = len(te); M = np.zeros((n, n))
    for a, (_, _, G) in enumerate(te):
        todos = [c for g in G for c in g]; pos = [((k + .5) / len(G), c) for k, g in enumerate(G) for c in g]
        for b, (_, W, _) in enumerate(te):
            x = []
            for j, s in enumerate(W): p = (j + .5) / len(W); cerca = todos if ventana is None else [c for q, c in pos if abs(q - p) * len(G) <= ventana] or todos; x += [pm.razon(cfg, t, f, cerca, w) for w in s]
            M[a, b] = np.mean(x)
    return M - M.mean(0)

def identifica(cfg, c, lineas, rng):
    out = {}
    for nom, v in (("vocabulario y posición", cfg["ventana_grupos"]), ("solo vocabulario", None)):
        r, az = {}, np.zeros(c["permutaciones"])
        for T in cfg["tablillas"]:
            M = matriz(cfg, lineas, T, v); g = M.argmax(1); n = len(M); r[T] = [int((g == np.arange(n)).sum()), n]; az += np.array([(g == rng.permutation(n)).sum() for _ in range(c["permutaciones"])])
        o = sum(a for a, _ in r.values()); out[nom] = {"aciertos": o, "por tablilla": r, "azar": round(float(az.mean()), 1), "máximo al azar": int(az.max()), "p": float((1 + (az >= o).sum()) / (1 + len(az)))}
    return out

def glosario(cfg, c, lineas, rng):
    filas, tam = [], {}
    for T in cfg["tablillas"]:
        dic, _ = pm.pares(cfg, [l for l in lineas if l[0][0] != T], rng); tam[T] = len(dic)
        for i, W, G in lineas:
            if i[0] != T: continue
            n = h = 0; e = 0.
            for s, w in dic.items():
                d = pm.extender(np.array([w in x for x in W]), cfg["glosario"]["margen"])
                for k, g in enumerate(G):
                    if s in g: n += 1; h += int(d[int((k + .5) * len(W) / len(G))]); e += d.mean()
            filas.append((T, n, h, e))
    F = np.array([[f[1], f[2], f[3]] for f in filas], float); q = np.array([f[0] for f in filas]); r = {}
    for nom, m in [(T, q == T) for T in cfg["tablillas"]] + [("todas", q == q)]:
        X = F[m]; b = []
        for _ in range(c["remuestreos"]):
            s = X[np.concatenate([rng.choice(np.flatnonzero(q[m] == T), (q[m] == T).sum()) for T in sorted(set(q[m]))])].sum(0); b.append((s[1] / s[0], s[2] / s[0]))
        b = np.array(b); r[nom] = {"apariciones": int(X[:, 0].sum()), "acierto": round(float(X[:, 1].sum() / X[:, 0].sum()), 3), "azar": round(float(X[:, 2].sum() / X[:, 0].sum()), 3), "ic95 acierto": np.quantile(b[:, 0], [.025, .975]).round(3).tolist(), "ic95 diferencia": np.quantile(b[:, 0] - b[:, 1], [.025, .975]).round(3).tolist(), "pares del glosario": tam.get(nom)}
    return r

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); ap.add_argument("repo"); ap.add_argument("--config"); ap.add_argument("--salida", default="resultados_complementos.json"); a = ap.parse_args()
    c = CONFIG | (json.load(open(a.config, encoding="utf8")) if a.config else {}); out = {"config": c}
    for e, cr in enumerate(pm.cargar(a.repo, pm.CONFIG)):
        L = pm.sin_lagunas(cr); out[f"D{e + 1}"] = {"identificación": identifica(pm.CONFIG, c, L, np.random.default_rng([c["semilla"], e])), "glosario": glosario(pm.CONFIG, c, L, np.random.default_rng([c["semilla"], e, 1]))}; print(f"D{e + 1}", json.dumps(out[f"D{e + 1}"], ensure_ascii=False, indent=0), flush=True)
    json.dump(out, open(a.salida, "w", encoding="utf8"), ensure_ascii=False, indent=1)

if __name__ == "__main__":
    main()
