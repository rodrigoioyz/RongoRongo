"""Pruebas sobre el recitado de Metoro y la serie 022.

Uso:  python pruebas_metoro.py RUTA_AL_REPO [--config config.json] [--salida resultados.json]
Requiere Python 3.10+ y numpy. Lee las matrices D1 y D2 de experimentos/Viento_lluvia.js.
Todos los parámetros están en CONFIG y se pueden cambiar con --config.
"""
import argparse, base64, itertools, json, os, re, zlib
from collections import Counter, defaultdict
from math import log
import numpy as np

CONFIG = {
    "matrices": "experimentos/Viento_lluvia.js",
    "tablillas": "ABCE",
    "semilla": 0,
    "em_iteraciones": {"identificacion": 8, "alineacion": 5},
    "suavizado": {"peso": 0.7, "piso": 2e-5},
    "ventana_grupos": 2.5,
    "glosario": {"barajados": 400, "margen": 1, "min_lineas": 6, "alfa": 0.05},
    "contexto": {"permutaciones": 100, "tramo_max": 3, "lift_vecino": 2.0, "p_min_vecino": 0.01},
    "numerales": {"palabras": {"2": [345, 8], "3": [348, 336]}, "margen": 2, "barajados": 5000,
                  "lineas_origen": ["Ca10", "Ca11"]},
    "listas": {"permutaciones": 2000,
               "particulas": ["a", "o", "te", "ko", "ki", "e", "he", "kia", "to"]},
}

# Serie 022 en P, por componentes (081 se trata como variante de 008; ver R199 y R200).
SERIE_P = [{8, 386, 110}, {8, 61, 27}, {8, 61, 13}, {8, 61, 200}, {8, 451}, {8, 5}, {8, 6}, {8, 4, 64}, {553}]
LISTAS = {
    "Noches de Rapa Nui": "Tireo|Hiro|Oata|Ari|Kokore tahi|Kokore rua|Kokore toru|Kokore ha|Kokore rima|Kokore ono|Maharu|Hua|Atua|Hotu|Maure|Ina ira|Rakau|Motohi|Kokore tahi|Kokore rua|Kokore toru|Kokore ha|Kokore rima|Tapume|Matua|Rongo|Rongo tane|Mauri nui|Mauri kero|Mutu",
    "Meses (Thomson)": "Anekena|Hora iti|Hora nui|Tangarouri|Kotuti|Ruti|Koro|Tuaharo|Tetuupu|Tarahau|Vaitu nui|Vaitu poto|Maro",
    "Reyes (Thomson)": "Hotu Matua|Tuumaeheke|Nuku|Miru|Hinariru|Aturaugi|Raa|Atarauga|Hakapuna|Oihu|Ruhoi|Tukauga te Mamaru|Takahita",
    "Atua Matariri, primer progenitor": "Atua Matariri|Ahimahima Marao|Aoevai|Matua anua|Augingieai|Hiti|Atura|Ahen|Agekai|Viri Kone|Atua Metua|Atua Metua|Atua Metua|Heuru|Taveke|Hahamea|Aukia|Via Moko|Tereheue|Heroe|Tahatoi|Irapupue|Mangeongeo|Ahen|Heima|Huruan|Hikua|Tingahae|Hikue|Tikitehatu|Tikitehatu|Tikitehatu|Tikitehatu|Takoua|Uku|Kuhikia|Kuhikia|Taaria|Haiuge|Pauaroroko|Hiuitirerire",
    "Lugares (Englert)": "Vai Tara Kai Ua Ngao|Opata Roa Mana Aia|Ahu Tanga Rea|Hanga Kua Vave Renga|Aro Koreu Pari Maeha|Hatu Ngoio Tao Ika|Hereke Kino Ariki|Vai Poko Ara Mata Turu|Roro Hau Mana|Rua Ngau Nua Ngiro|Vai Mei Uhi Kapo|Renga Tini Toto Renga|Ahu Kihi Rau Mea Rapa Rau Renga|Ahu Kapu Mata Kura|Ra Tahai Uo|Okahu Uka Ui Hetuu|Ahu Tuu Ria Rongo|Ahu Hooa Take|Hanga Roa Tuki Tukau|Hanga Ua Vave Renga|Apina Iti Rapa Kura",
    "Reyes (Manuscrito A, tramo)": "Tuu Maheke|Miru|Ataranga|Ihu|Tuu Kanga|Mahaki|Ngauka|Hau Moana|Anakena|Hanga Rau|Tupa Ariki|Marama Ariki|Riu Tupa Hotu|Toko Rangi|Kao Aroaro|Mata Ivi|Kao Hoto|Rahai|Ravarava|Hetuke|Tuu Mata Nui|Hotu Iti",
    "Reyes de Hiva (Manuscrito E)": "Oto Uta|Tangaroa|Tiki Hati|Roroi|Tuu Kuma|Ataranga|Harai|Taana|Matua|Hotu",
    "Ñames de Ma'eha (Englert)": "hatuke|tarakura|pua rau oho uri|makere|papaki|vehivehi|papaki uri|onaku takatore|kunekune|ravei|apuka heu|apuka raurau|pako|uhi uri|uhi tea|tupere uri|tupere tea|ravi hakurakura",
    "CONTROL noches de Hawái": "Hilo|Hoaka|Ku Kahi|Ku Lua|Ku Kolu|Ku Pau|Ole Ku Kahi|Ole Ku Lua|Ole Ku Kolu|Ole Ku Pau|Huna|Mohalu|Hua|Akua|Hoku|Malani|Kulu|Laau Ku Kahi|Laau Ku Lua|Laau Ku Pau|Ole Ku Kahi|Ole Ku Lua|Ole Ku Pau|Kanaloa Ku Kahi|Kanaloa Ku Lua|Kanaloa Pau|Kane|Lono|Mauli|Muku",
    "CONTROL noches maoríes": "Whiro|Tirea|Hoata|Oue|Okoro|Tamatea tutahi|Tamatea turua|Tamatea tutoru|Tamatea tuwha|Huna|Ari|Maure|Mawharu|Ohua|Atua|Oturu|Rakau nui|Rakau matohi|Takirau|Oike|Korekore tutahi|Korekore turua|Korekore piri ki nga Tangaroa|Tangaroa roto|Tangaroa kiokio|Tangaroa whakapau|Otane|Orongonui|Mauri|Mutuwhenua",
    "CONTROL noches de Tahití": "Tireo|Hiro hiti|Hoata|Hamiama mua|Hamiama roto|Hamiama muri|Tamatea mua|Tamatea roto|Tamatea muri|Huna|Ari|Maharu|Hua|Maitu|Hotu|Marai|Turu|Raau mua|Raau roto|Raau muri|Oreore mua|Oreore roto|Oreore muri|Taaroa mua|Taaroa roto|Taaroa muri|Tane|Roo nui|Roo mauri|Mutu",
}


# ---------- datos ----------
def cargar(repo, cfg):
    s = open(os.path.join(repo, cfg["matrices"]), encoding="utf8").read()
    oral = json.loads(zlib.decompress(base64.b64decode(re.search(r"[a-zA-Z0-9+/=]{500,}", s)[0])))[1]
    return [[(i, [tuple(x) for x in W], [tuple(abs(c) for c in g) for g in G]) for i, W, G in ed] for ed in oral]

def sin_lagunas(lineas):
    return [(i, W, [tuple(c for c in g if c != 0) for g in G]) for i, W, G in lineas]


# ---------- modelo de traducción (IBM 1 con ventana posicional) ----------
def tabla(lineas, iteraciones):
    datos = []
    for _, W, G in lineas:
        pos = [((k + .5) / len(G), c) for k, g in enumerate(G) for c in g]
        for j, seg in enumerate(W):
            p = (j + .5) / len(W)
            cand = [(c, np.exp(-.5 * ((q - p) * len(W) / 2) ** 2)) for q, c in pos if abs(q - p) * len(W) < 5]
            datos += [(w, cand) for w in seg]
    t = None
    for _ in range(iteraciones):
        n = defaultdict(lambda: defaultdict(float))
        for w, cand in datos:
            v = [a * (1 if t is None else t.get(c, {}).get(w, 0)) for c, a in cand]
            z = sum(v)
            if z > 0:
                for (c, _), x in zip(cand, v): n[c][w] += x / z
        t = {c: {w: x / sum(d.values()) for w, x in d.items()} for c, d in n.items()}
    fondo = Counter(w for w, _ in datos); N = sum(fondo.values())
    return t, {w: c / N for w, c in fondo.items()}

def razon(cfg, t, fondo, signos, w):
    b, lam = fondo.get(w, cfg["suavizado"]["piso"]), cfg["suavizado"]["peso"]
    return log(np.mean([lam * t[c].get(w, 0) + (1 - lam) * b if c in t else b for c in signos]) / b)


# ---------- prueba 1: identificación ----------
def identificacion(cfg, lineas):
    out = Counter()
    for T in cfg["tablillas"]:
        t, f = tabla([l for l in lineas if l[0][0] != T], cfg["em_iteraciones"]["identificacion"])
        te = [l for l in lineas if l[0][0] == T]; n = len(te)
        largo, modelo = np.zeros((n, n)), np.zeros((n, n))
        for a, (_, _, G) in enumerate(te):
            todos = [c for g in G for c in g]
            pos = [((k + .5) / len(G), c) for k, g in enumerate(G) for c in g]
            for b, (_, W, _) in enumerate(te):
                x = []
                for j, seg in enumerate(W):
                    p = (j + .5) / len(W)
                    cerca = [c for q, c in pos if abs(q - p) * len(G) <= cfg["ventana_grupos"]] or todos
                    x += [razon(cfg, t, f, cerca, w) for w in seg]
                modelo[a, b] = np.mean(x); largo[a, b] = -abs(log(len(W) / len(G)))
        modelo -= modelo.mean(0)
        for nombre, Q in (("solo_longitud", largo), ("vocabulario_y_posicion", modelo)):
            for i in range(n): out[nombre] += (Q[i, i] == Q[i].max()) / (Q[i] == Q[i].max()).sum()
    return {k: round(float(v), 1) for k, v in out.items()} | {"lineas": len(lineas), "azar": len(cfg["tablillas"])}


# ---------- prueba 2: glosario aprendido en tres tablillas y probado en la cuarta ----------
def extender(m, r):
    d = m.copy()
    for k in range(1, r + 1): d[k:] |= m[:-k]; d[:-k] |= m[k:]
    return d

def pares(cfg, lineas, rng):
    q = cfg["glosario"]; wl, gl = defaultdict(set), defaultdict(set)
    for i, W, G in lineas:
        for s in W:
            for w in s: wl[w].add(i)
        for g in G:
            for c in g: gl[c].add(i)
    ws = [w for w in wl if len(wl[w]) >= q["min_lineas"]]
    gs = [g for g in gl if len(gl[g]) >= q["min_lineas"] and g != 999]
    wi, gi = {w: k for k, w in enumerate(ws)}, {g: k for k, g in enumerate(gs)}
    A, H = [], []
    for _, W, G in lineas:
        a, h = np.zeros((len(W), len(ws)), bool), np.zeros((len(W), len(gs)), np.float32)
        for j, s in enumerate(W):
            for w in s:
                if w in wi: a[j, wi[w]] = True
        for k, g in enumerate(G):
            for c in g:
                if c in gi: h[int((k + .5) * len(W) / len(G)), gi[c]] += 1
        A.append(extender(a, q["margen"]).astype(np.float32)); H.append(h)
    obs = sum(h.T @ a for h, a in zip(H, A))
    sims = np.stack([sum(h.T @ np.roll(a, rng.integers(4, max(5, len(a) - 3)), 0) for h, a in zip(H, A))
                     for _ in range(q["barajados"])]).astype(np.float32)
    mu, sd = sims.mean(0), np.sqrt(sims.var(0) + .25)
    corte = np.quantile(((sims - mu) / sd).max((1, 2)), 1 - q["alfa"])
    z = (obs - mu) / sd; mejor = {}
    for a, b in zip(*np.where(z > corte)):
        if gs[a] not in mejor or z[a, b] > mejor[gs[a]][1]: mejor[gs[a]] = (ws[b], z[a, b])
    return {g: w for g, (w, _) in mejor.items()}, int((z > corte).sum())

def glosario(cfg, lineas, rng):
    n = h = 0; esp = 0.
    for T in cfg["tablillas"]:
        dic, _ = pares(cfg, [l for l in lineas if l[0][0] != T], rng)
        for i, W, G in lineas:
            if i[0] != T: continue
            for c, w in dic.items():
                d = extender(np.array([w in s for s in W]), cfg["glosario"]["margen"])
                for k, g in enumerate(G):
                    if c in g: n += 1; h += int(d[int((k + .5) * len(W) / len(G))]); esp += d.mean()
    return {"apariciones": n, "tasa": round(h / n, 3), "azar": round(float(esp) / n, 3),
            "pares_significativos_corpus": pares(cfg, lineas, rng)[1]}


# ---------- prueba 3: efecto de los vecinos ----------
def alinear(cfg, W, G, t, f):
    n, m = len(W), len(G); S = np.zeros((n, m)); memo = {}
    for j, s in enumerate(W):
        for k, g in enumerate(G):
            if (s, g) not in memo: memo[s, g] = sum(razon(cfg, t, f, g, w) for w in s) if g and s else 0
            S[j, k] = memo[s, g]
    F, P, pen = np.full((n, m), -1e9), np.zeros((n, m), int), [.7, 0, 1., 2.]
    F[0, :3] = S[0, :3] - np.arange(min(3, m))
    for j in range(1, n):
        c = np.stack([np.concatenate([np.full(d, -1e9), F[j - 1, :m - d]]) - pen[d] if d < m else np.full(m, -1e9) for d in range(4)])
        P[j] = c.argmax(0); F[j] = S[j] + c.max(0)
    k = int(np.argmax(F[-1] - .5 * (m - 1 - np.arange(m)))); ruta = [0] * n
    for j in range(n - 1, -1, -1):
        ruta[j] = k
        if j: k -= P[j, k]
    return ruta

def efecto(cfg, lineas, idf):
    q = cfg["contexto"]
    tt = {T: tabla([l for l in lineas if l[0][0] != T], cfg["em_iteraciones"]["alineacion"]) for T in cfg["tablillas"]}
    al = [alinear(cfg, W, G, *tt[i[0]]) for i, W, G in lineas]
    vec = {T: {c: {w for w, p in d.items() if p / f.get(w, 2e-5) > q["lift_vecino"] and p > q["p_min_vecino"]}
               for c, d in t.items()} for T, (t, f) in tt.items()}
    def sim(a, b):
        a, b = set(a), set(b); na, nb = sum(idf[w] ** 2 for w in a), sum(idf[w] ** 2 for w in b)
        return sum(idf[w] ** 2 for w in a & b) / (na * nb) ** .5 if na and nb else 0
    ap = defaultdict(list)
    for li, (_, W, G) in enumerate(lineas):
        seg = defaultdict(list)
        for j, k in enumerate(al[li]): seg[k] += W[j]
        for k in sorted(seg):
            if G[k] and 999 not in G[k]: ap[G[k]].append((li, k, seg[k]))
    res = defaultdict(list)
    for o in ap.values():
        for (a, i, s), (b, j, u) in itertools.combinations(o, 2):
            A, B = lineas[a][2], lineas[b][2]
            if a == b or i < 1 or j < 1 or i + 1 >= len(A) or j + 1 >= len(B): continue
            tramo = 1
            for d in (-1, 1):
                x = d
                while 0 <= i + x < len(A) and 0 <= j + x < len(B) and A[i + x] == B[j + x]: x += d; tramo += 1
            if tramo > q["tramo_max"]: continue
            n = sum(bool(A[i + d]) and A[i + d] == B[j + d] for d in (-1, 1))
            res["bruto", n].append(sim(s, u))
            quita = set().union(*(vec[lineas[a][0][0]].get(c, ()) for c in A[i - 1] + A[i + 1]),
                                *(vec[lineas[b][0][0]].get(c, ()) for c in B[j - 1] + B[j + 1]))
            s2, u2 = set(s) - quita, set(u) - quita
            if s2 and u2: res["estricto", n].append(sim(s2, u2))
    return {k: (float(np.mean(v)), len(v)) for k, v in res.items()}, al

def contexto(cfg, lineas, rng):
    df = Counter(w for _, W, _ in lineas for s in W for w in set(s)); N = sum(len(W) for _, W, _ in lineas)
    idf = {w: log(N / c) for w, c in df.items()}
    obs, al = efecto(cfg, lineas, idf); nulos = []
    for _ in range(cfg["contexto"]["permutaciones"]):
        clases, segs = defaultdict(list), []
        for li, (i, W, G) in enumerate(lineas):
            s = defaultdict(list)
            for j, k in enumerate(al[li]): s[k].append(W[j])
            segs.append(s)
            for k in s: clases[G[k], i[0]].append((li, k))
        nuevo = [{} for _ in lineas]
        for ps in clases.values():
            for (l1, k1), x in zip(ps, rng.permutation(len(ps))): l2, k2 = ps[x]; nuevo[l1][k1] = segs[l2][k2]
        nulos.append(efecto(cfg, [(i, [s for k in sorted(nuevo[li]) for s in nuevo[li][k]], G)
                                  for li, (i, _, G) in enumerate(lineas)], idf)[0])
    out = {}
    for v in ("bruto", "estricto"):
        o = obs[v, 1][0] - obs[v, 0][0]; x = np.array([n[v, 1][0] - n[v, 0][0] for n in nulos])
        out[v] = {"pares": obs[v, 1][1], "sim_sin_vecino": round(obs[v, 0][0], 3), "sim_un_vecino": round(obs[v, 1][0], 3),
                  "dif": round(o, 3), "dif_nulo": round(float(x.mean()), 3), "sd_nulo": round(float(x.std()), 3),
                  "p": round((1 + int((x >= o).sum())) / (1 + len(x)), 3)}
    return out


# ---------- prueba 4: numerales y repeticiones ----------
def numerales(cfg, lineas, rng, incluir):
    q = cfg["numerales"]; pal = {int(k): set(v) for k, v in q["palabras"].items()}; r = q["margen"]; datos = []
    for i, W, G in lineas:
        if not incluir(i): continue
        k, rep = 0, []
        for clave, g in itertools.groupby(G):
            n = len(list(g))
            if n in pal and clave and 0 not in clave and 999 not in clave: rep.append(((k + n / 2) * len(W) / len(G), n))
            k += n
        datos.append((len(W), rep, [(j + .5, v) for j, s in enumerate(W) for v in pal if pal[v] & set(s)]))
    def cuenta(mov):
        return sum(any(v == n and abs(((x - .5 + d) % L + .5) - p) <= r + .5 for x, v in num)
                   for (L, rep, num), d in zip(datos, mov) for p, n in rep)
    obs = cuenta([0] * len(datos))
    nul = np.array([cuenta([rng.integers(0, d[0]) for d in datos]) for _ in range(q["barajados"])])
    return {"repeticiones": sum(len(d[1]) for d in datos), "aciertos": obs, "azar": round(float(nul.mean()), 1),
            "p": round((1 + int((nul >= obs).sum())) / (1 + len(nul)), 4)}


# ---------- prueba 5: serie 022 contra listas ----------
def listas(cfg, rng):
    q = cfg["listas"]; par = set(q["particulas"])
    comp = lambda E: np.array([[min(2, len(a & b)) if i < j else 0 for j, b in enumerate(E)] for i, a in enumerate(E)], float)
    racha = lambda E: max(sum(1 for _ in g) for w in set.union(*E) for v, g in itertools.groupby(w in x for x in E) if v)
    def ajuste(E, L):
        n = len(E)
        if len(L) < n: return None
        S, D, iu = comp(E), comp(L), np.triu_indices(n, 1); S = S + S.T
        V = np.stack([D[k:k + n, k:k + n][iu] for k in range(len(L) - n + 1)]); V = V - V.mean(1, keepdims=True)
        nv = np.sqrt((V ** 2).sum(1)); nv[nv == 0] = np.inf
        def tope(p):
            a = S[np.ix_(p, p)][iu]; a = a - a.mean(); return float((V @ a / (nv * np.sqrt((a ** 2).sum()))).max())
        o = tope(np.arange(n)); c = sum(tope(rng.permutation(n)) >= o - 1e-9 for _ in range(q["permutaciones"]))
        return round(o, 2), round((c + 1) / (q["permutaciones"] + 1), 4)
    out = {"SERIE 022 (P)": {"entradas": len(SERIE_P), "racha": racha(SERIE_P)}}
    for nombre, s in LISTAS.items():
        L = [set(x.lower().split()) - par for x in s.split("|")]
        r = [ajuste(E, L) for E in (SERIE_P, SERIE_P[::-1])]
        out[nombre] = {"entradas": len(L), "racha": racha(L), "directo": r[0], "inverso": r[1]}
    return out


def edicion(cfg, lineas, e):
    rng = np.random.default_rng([cfg["semilla"], e]); limpias = sin_lagunas(lineas)
    origen = set(cfg["numerales"]["lineas_origen"])
    return {"identificacion": identificacion(cfg, limpias), "glosario": glosario(cfg, limpias, rng),
            "numerales": {"sin_lineas_origen": numerales(cfg, lineas, rng, lambda i: i not in origen),
                          "solo_C_sin_origen": numerales(cfg, lineas, rng, lambda i: i[0] == "C" and i not in origen),
                          "sin_C": numerales(cfg, lineas, rng, lambda i: i[0] != "C")},
            "contexto": contexto(cfg, limpias, rng)}

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("repo"); ap.add_argument("--config"); ap.add_argument("--salida", default="resultados_metoro.json")
    a = ap.parse_args(); cfg = CONFIG | (json.load(open(a.config, encoding="utf8")) if a.config else {})
    datos = cargar(a.repo, cfg)
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(2) as ex:
        r = list(ex.map(edicion, [cfg] * 2, datos, range(2)))
    res = {"config": cfg, "D1": r[0], "D2": r[1], "listas": listas(cfg, np.random.default_rng([cfg["semilla"], 9]))}
    json.dump(res, open(a.salida, "w", encoding="utf8"), ensure_ascii=False, indent=1)
    print(json.dumps({k: v for k, v in res.items() if k != "config"}, ensure_ascii=False, indent=1))

if __name__ == "__main__":
    main()
