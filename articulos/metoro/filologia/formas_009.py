"""M20–M21. Recuentos dirigidos en las 83 líneas. Ejecutar con Python 3.10+ y NumPy."""
from collections import Counter
from pathlib import Path
import csv
import json
import sys
from functools import lru_cache

BASE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BASE / "replica"))
import pruebas_metoro as pm

AN = BASE / "analisis"
W = json.loads((AN / "recitado_98.json").read_text(encoding="utf8"))
with (AN / "vocabulario_cotejado.csv").open(encoding="utf-8-sig") as f:
    voc = {int(row[0]): row[2] for row in list(csv.reader(f))[1:]}
for c, word in {4:"ragi", 436:"rangi", 7:"e", 8:"rua", 336:"toru", 345:"erua",
                348:"etoru", 78:"nuku", 40:"manu", 132:"kake", 611:"hikuti"}.items():
    assert voc[c] == word
assert len(W) == 83 and sum(map(len, W.values())) == 4222
assert sum(len(s) for line in W.values() for s in line) == 14709


def concordancia(codes):
    """Cuenta posiciones en un mismo segmento. Numeración desde 1."""
    return [f"{name}.{i}.{k+1}" for name, line in W.items()
            for i, s in enumerate(line, 1) for k in range(len(s))
            if s[k:k+len(codes)] == codes]


def pares(G, S, ng, ns, margen):
    """Máximo de pares en orden. Minimiza distancia y luego elige por índice.
    G y S contienen índices desde 0. margen está en medias unidades gráficas.
    La distancia escalada en enteros evita ambigüedad de redondeo.
    """
    @lru_cache(None)
    def dp(i, j):
        if i == len(G) or j == len(S):
            return 0, 0, ()
        opts = [dp(i+1, j), dp(i, j+1)]
        d = abs((2*G[i]+1)*ns - (2*S[j]+1)*ng)
        if d <= margen*ns:
            neg, cost, path = dp(i+1, j+1)
            opts.append((neg-1, cost+d, ((G[i], S[j]),) + path))
        return min(opts)
    return dp(0, 0)[2]


def analizar(datos, codes, margen, detalle=False, inventario=(9,)):
    tot = Counter()
    lineas = {}
    by = {t:Counter() for t in "ABCE"}
    assert set(W) == {name for name, _, _ in datos}
    for name, _, grupos in datos:
        ns, ng = len(W[name]), len(grupos)
        G = [i for i, g in enumerate(grupos) if any(x in inventario for x in g)]
        S = [j for j, s in enumerate(W[name]) if any(w in codes for w in s)]
        if not G and not S:
            continue
        path = pares(G, S, ng, ns, margen)
        assert len({x for x,y in path}) == len(path) == len({y for x,y in path})
        assert list(path) == sorted(path)
        # Conserva los grupos con laguna en su posición. Un cero impide llamarlo simple.
        tipo = {i: ("incompleto" if 0 in grupos[i] else
                    "simple" if len(grupos[i]) == 1 else "compuesto") for i in G}
        r = Counter(grupos=len(G), segmentos=len(S), pares=len(path), techo=min(len(G), len(S)))
        r.update(tipo.values())
        r.update("par_"+tipo[i] for i,j in path)
        by[name[0]].update(r)
        tot.update(r)
        if detalle:
            # Esperanza exacta bajo giros independientes, incluida la identidad.
            giros = [len(pares(G, sorted((j+k) % ns for j in S), ng, ns, margen))
                     for k in range(ns)]
            assert giros[0] == len(path)
            tot["media_giro"] += sum(giros)/ns
            lineas[name] = dict(grupos=ng, segmentos=ns,
                g9={str(i+1):grupos[i] for i in G}, formas=[j+1 for j in S],
                pares=[[i+1,j+1] for i,j in path], hist_giros=dict(sorted(Counter(giros).items())))
    out = dict(total=dict(tot))
    if detalle:
        out["total"]["media_giro"] = round(tot["media_giro"], 6)
        out.update(por_pieza=by, por_linea=lineas)
    return out


def main():
    assert pares([1, 3], [2], 5, 5, 2) == ((1, 2),)
    assert pares([1, 2], [0, 1], 5, 5, 2) == ((1, 0), (2, 1))
    assert pares([0], [3], 5, 5, 5) == ()
    form = [[4],[436],[8],[7,8],[336],[7,336],[345],[348],[78,8],[78,345],
            [40,132,8],[611,345]]
    cc = {" ".join(voc[c] for c in seq):concordancia(seq) for seq in form}
    out = dict(frecuencias={k:len(v) for k,v in cc.items()}, localizadores=cc)
    out["extension"] = {}
    for t in "ABCE":
        seg = [s for name, line in W.items() if name.startswith(t) for s in line]
        out["extension"][t] = dict(segmentos=len(seg), palabras=sum(map(len,seg)),
                                    una_palabra=sum(len(s)==1 for s in seg))
    for d, datos in enumerate(pm.cargar(BASE.parents[1], pm.CONFIG), 1):
        out[f"D{d}"] = {"ambas_2.5":analizar(datos,{4,436},5,True),
                       "ragi_2.5":analizar(datos,{4},5),
                       "ambas_1":analizar(datos,{4,436},2),
                       "ambas_4":analizar(datos,{4,436},8)}
        # Barthel 1958, p. 162 n. 8 (continúa en p. 163). No sumar dos veces un grupo.
        ampliado = (9, *range(590, 600))
        for dist in (1, 2.5, 4):
            res = analizar(datos, {4,436}, int(2*dist), True, ampliado)
            if dist != 2.5:
                res.pop("por_linea")
            out[f"D{d}"][f"ampliado_{dist}"] = res
        print(d, {k:v["total"] for k,v in out[f"D{d}"].items()})
    print(out["frecuencias"], out["extension"])
    dest = BASE / "filologia" / "formas_009.json"
    dest.write_text(json.dumps(out, ensure_ascii=False, separators=(",",":"))+"\n",
                    encoding="utf8")


if __name__ == "__main__":
    main()
