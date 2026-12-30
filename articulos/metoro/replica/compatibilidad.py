"""Reconstrucción de auditoría. No es el módulo original del autor de la calibración."""
import sensibilidad_vecinos as sv
import pruebas_metoro as pm
from pruebas_metoro import *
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
        P[j] = c.round(cfg["decimales_empate"]).argmax(0); F[j] = S[j] + c.max(0)
    k = int(np.argmax((F[-1] - .5 * (m - 1 - np.arange(m))).round(cfg["decimales_empate"]))); ruta = [0] * n
    for j in range(n - 1, -1, -1):
        ruta[j] = k
        if j: k -= P[j, k]
    return ruta

def efecto(cfg, lineas, idf, conjuntos=None):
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
    otros={nombre:defaultdict(list) for nombre in (conjuntos or {})}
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
            acc=[res]+[otros[nombre] for nombre,ab in (conjuntos or {}).items() if lineas[a][0][0] in ab and lineas[b][0][0] in ab]
            for d_ in acc: d_["bruto", n].append(sim(s, u))
            quita = set().union(*(vec[lineas[a][0][0]].get(c, ()) for c in A[i - 1] + A[i + 1]),
                                *(vec[lineas[b][0][0]].get(c, ()) for c in B[j - 1] + B[j + 1]))
            s2, u2 = set(s) - quita, set(u) - quita
            if s2 and u2:
                for d_ in acc: d_["estricto", n].append(sim(s2, u2))
    def salida(r): return {k: (float(np.mean(v)),len(v)) for k,v in r.items()}
    return ({n:salida(r) for n,r in otros.items()} if conjuntos else salida(res)),al


