"""Prueba de vecinos por registro, con la referencia calibrada de calibracion_vecinos.py.

Compara solo parejas de A y B (recitadas antes de que Jaussen redujera sus notas) y solo de C y E. La alineación usa siempre las cuatro tablillas.
  p:        parte de los recitados simulados sin efecto de vecinos con un aumento igual o mayor que el observado
  potencia: parte de los recitados con efecto (lambda, signo anterior) que superan el cuantil 95 % de los simulados sin efecto
Uso: python calibracion_registro.py RUTA_AL_REPO [--config c.json] [--salida s.json]
"""
import argparse, json, os, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pruebas_metoro as pm, sensibilidad_vecinos as sv

CONFIG = {"conjuntos": {"A y B": "AB", "C y E": "CE"}, "nulos": 400, "potencia": 100, "lambdas": [0.5, 0.75], "modelo": "anterior", "semilla": 2027, "procesos": 2, "cola": 0.05, "decimales_empate": 9}
V = ("bruto", "estricto"); BASE = {}

def mide(cfg, L, idf, conj):
    r, al = pm.efecto(cfg, L, idf, conj); return {k: {v: (x[v, 1][0] - x[v, 0][0], x[v, 1][1]) for v in V} for k, x in r.items()}, al

def base(repo, e, c):
    if e not in BASE:
        cfg = pm.CONFIG | {"decimales_empate": c["decimales_empate"]}; L, idf = sv.preparar(repo, e); o, al = mide(cfg, L, idf, c["conjuntos"]); BASE[e] = cfg, L, idf, o, sv.por_grupo(L, al)
    return BASE[e]

def sim(a):
    repo, e, lam, n, c = a; cfg, L, idf, _, S = base(repo, e, c); rng = np.random.default_rng([c["semilla"], e, int(100 * lam), n]); return e, lam, mide(cfg, sv.simular(L, S, lam, c["modelo"], rng), idf, c["conjuntos"])[0]

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); ap.add_argument("repo"); ap.add_argument("--config"); ap.add_argument("--salida", default="resultados_calibracion_registro.json"); a = ap.parse_args()
    c = CONFIG | (json.load(open(a.config, encoding="utf8")) if a.config else {})
    T = [(a.repo, e, 0, n, c) for e in (0, 1) for n in range(c["nulos"])] + [(a.repo, e, l, n, c) for e in (0, 1) for l in c["lambdas"] for n in range(c["potencia"])]
    with ProcessPoolExecutor(c["procesos"]) as ex: R = list(ex.map(sim, T, chunksize=8))
    out = {"config": c, "observado": [], "valores": []}
    for e in (0, 1):
        o = base(a.repo, e, c)[3]
        for k in c["conjuntos"]:
            for v in V:
                g = lambda l: np.array([r[2][k][v][0] for r in R if r[:2] == (e, l)]); z = g(0); x, n = o[k][v]; q = np.quantile(z, 1 - c["cola"])
                out["observado"].append({"edicion": e + 1, "conjunto": k, "version": v, "parejas": n, "aumento": round(x, 4), "esperado": round(float(z.mean()), 4), "ic95_nulo": np.quantile(z, [.025, .975]).round(4).tolist(), "p": round(float((1 + (z >= x).sum()) / (1 + len(z))), 4), "potencia": {str(l): round(float((g(l) > q).mean()), 2) for l in c["lambdas"]}})
                out["valores"].append({"edicion": e + 1, "conjunto": k, "version": v} | {str(l): g(l).round(5).tolist() for l in [0, *c["lambdas"]]})
    json.dump(out, open(a.salida, "w", encoding="utf8"), ensure_ascii=False, indent=1); print(*out["observado"], sep="\n")

if __name__ == "__main__":
    main()
