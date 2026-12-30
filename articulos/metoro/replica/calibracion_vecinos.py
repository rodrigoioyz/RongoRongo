"""Calibración de la prueba de vecinos.

La versión anterior comparaba el aumento observado con el que se obtiene al intercambiar lo recitado entre apariciones de un mismo grupo. Con
recitados simulados sin efecto de vecinos, esa comparación da positivos entre el 5 y el 30 % de las veces cuando debería dar el 5 %. Aquí la
referencia son recitados simulados bajo la hipótesis de nombramiento (lo dicho ante un grupo se toma al azar de lo que Metoro dijo ante ese grupo
en la misma tablilla), que pasan por la misma alineación que el recitado real.
  p:        parte de esos recitados con un aumento igual o mayor que el observado
  tamaño:   cada recitado simulado sin efecto se trata como si fuera el real y se repite todo el procedimiento; p <= 0,05 debería salir el 5 % de las veces
  potencia: parte de los recitados con efecto de vecinos (lambda) que superan el cuantil 95 % de los recitados sin efecto
Uso: python calibracion_vecinos.py RUTA_AL_REPO [--config c.json] [--salida s.json]
"""
import argparse, json, os, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pruebas_metoro as pm, sensibilidad_vecinos as sv

CONFIG = {"nulos": 400, "externos": 40, "internos": 39, "potencia": 100, "lambdas": [0.25, 0.5, 0.75, 1], "modelos": ["anterior", "cualquiera"], "semilla": 2026, "procesos": 2, "cola": 0.05, "decimales_empate": 9}
V = ("bruto", "estricto"); BASE = {}

def mide(cfg, lineas, idf):
    r, al = pm.efecto(cfg, lineas, idf); return {v: r[v, 1][0] - r[v, 0][0] for v in V}, al

def base(repo, e, dec):
    if e not in BASE:
        cfg = pm.CONFIG | {"decimales_empate": dec}; L, idf = sv.preparar(repo, e); o, al = mide(cfg, L, idf); BASE[e] = cfg, L, idf, o, sv.por_grupo(L, al)
    return BASE[e]

def sim(a):
    repo, e, m, lam, n, c = a; cfg, L, idf, _, S = base(repo, e, c["decimales_empate"]); rng = np.random.default_rng([c["semilla"], e, len(m), int(100 * lam), n]); return e, m, lam, mide(cfg, sv.simular(L, S, lam, m, rng), idf)[0]

def doble(a):
    repo, e, n, c = a; cfg, L, idf, _, S = base(repo, e, c["decimales_empate"]); rng = np.random.default_rng([c["semilla"], e, 999, n]); X = sv.simular(L, S, 0, "anterior", rng); o, al = mide(cfg, X, idf); S2 = sv.por_grupo(X, al)
    Z = [mide(cfg, sv.simular(X, S2, 0, "anterior", rng), idf)[0] for _ in range(c["internos"])]; return e, {v: (1 + sum(z[v] >= o[v] for z in Z)) / (1 + len(Z)) for v in V}

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); ap.add_argument("repo"); ap.add_argument("--config"); ap.add_argument("--salida", default="resultados_calibracion.json"); a = ap.parse_args()
    c = CONFIG | (json.load(open(a.config, encoding="utf8")) if a.config else {}); out = {"config": c, "observado": [], "tamaño": [], "potencia": []}; g = lambda: json.dump(out, open(a.salida, "w", encoding="utf8"), ensure_ascii=False, indent=1)
    with ProcessPoolExecutor(c["procesos"]) as ex:
        N = list(ex.map(sim, [(a.repo, e, "anterior", 0, n, c) for e in (0, 1) for n in range(c["nulos"])], chunksize=8)); Z = {(e, v): np.array([r[3][v] for r in N if r[0] == e]) for e in (0, 1) for v in V}
        for e in (0, 1):
            o = base(a.repo, e, c["decimales_empate"])[3]
            for v in V: z = Z[e, v]; out["observado"].append({"edicion": e + 1, "version": v, "aumento": round(o[v], 4), "esperado": round(float(z.mean()), 4), "de": round(float(z.std()), 4), "ic95_nulo": np.quantile(z, [.025, .975]).round(4).tolist(), "p": round(float((1 + (z >= o[v]).sum()) / (1 + len(z))), 4)})
        out["nulos"] = {f"D{e + 1} {v}": z.round(5).tolist() for (e, v), z in Z.items()}; g(); print(*out["observado"], sep="\n", flush=True)
        P = list(ex.map(sim, [(a.repo, e, m, l, n, c) for e in (0, 1) for m in c["modelos"] for l in c["lambdas"] for n in range(c["potencia"])], chunksize=8))
        for e in (0, 1):
            for m in c["modelos"]:
                for l in c["lambdas"]:
                    for v in V: x = np.array([r[3][v] for r in P if r[:3] == (e, m, l)]); k = np.quantile(Z[e, v], 1 - c["cola"]); o = base(a.repo, e, c["decimales_empate"])[3][v]; out["potencia"].append({"edicion": e + 1, "modelo": m, "lambda": l, "version": v, "aumento": round(float(x.mean()), 4), "potencia": round(float((x > k).mean()), 2), "tan_bajo_como_metoro": round(float((x <= o).mean()), 3), "valores": x.round(5).tolist()})
        g(); print(*[{k: w for k, w in q.items() if k != "valores"} for q in out["potencia"]], sep="\n", flush=True)
        D = list(ex.map(doble, [(a.repo, e, n, c) for e in (0, 1) for n in range(c["externos"])], chunksize=1))
        for e in (0, 1):
            for v in V: q = np.array([r[1][v] for r in D if r[0] == e]); out["tamaño"].append({"edicion": e + 1, "version": v, "repeticiones": len(q), "p<=0,05": round(float((q <= .05).mean()), 3), "p<=0,20": round(float((q <= .2).mean()), 3), "p media": round(float(q.mean()), 3), "p": q.round(3).tolist()})
    g(); print(*[{k: w for k, w in q.items() if k != "p"} for q in out["tamaño"]], sep="\n")

if __name__ == "__main__":
    main()
