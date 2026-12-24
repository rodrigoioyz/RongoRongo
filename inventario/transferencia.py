"""R223–R227. ¿Se conserva el contexto al cambiar de centena?
Python 3.12, NumPy 2.3.5. Desde la raíz, python inventario/transferencia.py --verificar
"""
import argparse
import base64
import difflib
import hashlib
import itertools
import json
import re
import zlib
from collections import Counter, defaultdict
from pathlib import Path

import numpy as np

BASE = Path(__file__).resolve().parent
FUENTE = BASE.parent / 'experimentos/Viento_lluvia.js'
DESTINO = BASE / 'transferencia.json'
B = 9999
SEMILLA = 223
NULOS = (0, 999)
CONFIG = {
    'un_testigo': ('HQK', 'grupo', 2, True),
    'sin_familias': ('HPQGK', 'grupo', 2, True),
    'cinco_apariciones': ('HQK', 'grupo', 5, True),
    'componentes': ('HQK', 'componente', 2, True),
    'sin_franjas': ('HQK', 'grupo', 2, False),
    'todas_las_piezas': ('', 'grupo', 2, True),
    'dentro_del_grupo': ('HQK', 'interno', 2, True),
    'rasgos_descritos': ('HQK', 'grupo', 2, True),
}


def leer():
    s = FUENTE.read_bytes().replace(b'\r\n', b'\n')
    datos = re.search(rb'[a-zA-Z0-9+/=]{500,}', s).group()
    M = json.loads(zlib.decompress(base64.b64decode(datos)))[0]
    return hashlib.sha256(s).hexdigest(), [
        [(l, [list(map(abs, g)) for g in G]) for l, G in ed] for ed in M]


def medir(z):
    ref = z[1:]
    return dict(observado=round(float(z[0]), 8), azar=round(float(ref.mean()), 8),
                p=round((1 + int(np.sum(ref >= z[0]-1e-12))) / len(z), 6))


def paralelos(ed, original):
    T = defaultdict(list)
    for l, G in ed:
        T[l[0]].extend((x, l, j+1) for j, g in enumerate(G) for x in (g or [0]))
    n = Counter(x for t in T if t not in 'HQK' for x, _, _ in T[t] if x not in NULOS)
    F = {x for x in n if 200 <= x < 700}
    apar = sum(n.values())
    noventa = next(i for i, a in enumerate(itertools.accumulate(sorted(n.values(), reverse=True)), 1)
                   if 10*a >= 9*apar)
    # Las coincidencias se buscan en cadenas por testigo como en el archivo recibido.
    sitios = defaultdict(list)
    cubiertos = set()
    iguales = 0
    sobrantes = []
    for familia in ('HPQ', 'GK'):
        for a, b in itertools.combinations(familia, 2):
            A, C = [[v[0] for v in T[t]] for t in (a, b)]
            op = difflib.SequenceMatcher(None, A, C, autojunk=False).get_opcodes()
            for k, (accion, i, h, j, m) in enumerate(op):
                if accion == 'equal':
                    if h-i > 4:
                        centro = [x for x in A[i+2:h-2] if x not in NULOS]
                        cubiertos.update(centro)
                        iguales += len(centro)
                    elif h < 2:
                        # Reproducir por separado el recorte con extremo negativo de R223.
                        sobrantes.extend(x for x in A[i+2:h-2] if x not in NULOS)
                    continue
                if accion != 'replace' or h-i != 1 or m-j != 1 or not 0 < k < len(op)-1:
                    continue
                if any(o[0] != 'equal' or o[2]-o[1] < 2 for o in (op[k-1], op[k+1])):
                    continue
                if any(x in NULOS for x in A[i-2:i+3] + [C[j]]):
                    continue
                par = tuple(sorted((A[i], C[j])))
                cubiertos.update(par)
                loc = {a: i, b: j}
                if not any(t in p and abs(p[t]-v) <= 15 for p in sitios[par] for t, v in loc.items()):
                    sitios[par].append(loc)
    casos = [[a, b, len(sitios[a, b])] for a, b in sorted(sitios)]
    fig = [(a, b) for a, b in sitios if a >= 200 and b < 700]
    internos = [(a, b) for a, b in fig if a//100 == b//100]
    cruzados = [(a, b) for a, b in fig if a//100 != b//100]
    mismos = sorted((a, b) for a, b in cruzados if a % 100 == b % 100)
    # Condicionar en los dos inventarios de extremos de cada par de centenas.
    # Se admiten aristas repetidas en la redistribución, cada par observado pesa uno.
    dist = Counter({0: 1})
    bloques = []
    for r, s in itertools.combinations(range(2, 7), 2):
        pares = [(a, b) for a, b in cruzados if (a//100, b//100) == (r, s)]
        if not pares:
            continue
        u, v = np.array(pares).T % 100
        bloque = Counter(int(np.sum(u == p)) for p in itertools.permutations(v))
        nueva = Counter()
        for i, m in dist.items():
            for j, h in bloque.items():
                nueva[i+j] += m*h
        dist = nueva
        bloques.append(dict(series=[r, s], pares=len(u), mismos=int(np.sum(u == v)),
                            esperados=round(sum(int((v == i).sum()) for i in u)/len(u), 8)))
    # Mantener la multiplicidad de cada ordenación incluso si se repite un extremo.
    total = sum(dist.values())
    cola = sum(h for i, h in dist.items() if i >= len(mismos))
    cond = dict(observado=len(mismos), azar=round(sum(i*h for i, h in dist.items())/total, 8),
                favorables=cola, total=total, p=round(cola/total, 8))
    def ubicar(par):
        return [[[T[t][i][1], T[t][i][2], T[t][i][0]] for t, i in p.items()] for p in sitios[par]]
    trozos = len(n)-len(F)+len({x//100 for x in F})+len({x % 100 for x in F})
    resumen = dict(codigos=len(n), apariciones=apar, unicos=sum(v == 1 for v in n.values()),
                   cobertura90=noventa, con_paralelo=len(cubiertos.intersection(n)),
                   tipos_al_partir=trozos, unidades_al_partir=apar+sum(n[x] for x in F),
                   pares=len(sitios), lugares=sum(map(len, sitios.values())))
    recibido = dict(posiciones_iguales=iguales+len(sobrantes),
                    con_paralelo=len((cubiertos | set(sobrantes)).intersection(n)))
    if original:
        a = original['inventario']
        b = original['por_rasgos']
        assert list(resumen.values()) == [a['signos'], a['apariciones'], a['una_sola_vez'],
            a['cobertura']['0.9'], len(cubiertos.intersection(n)), b['signos'], b['apariciones'],
            original['parejas'], original['lugares']]
        assert (original['codigos_con_paralelo'], original['posiciones_iguales']) in (
            (recibido['con_paralelo'], recibido['posiciones_iguales']), (resumen['con_paralelo'], iguales))
        assert casos == [row[:3] for row in original['todas']]
    return dict(resumen=resumen, posiciones_iguales=iguales, sin_corregir=recibido,
                pares_y_lugares=casos, figuras=len(fig), misma_centena=len(internos),
                cambia_solo_unidad=sum(a//10 == b//10 for a, b in internos),
                cambia_solo_decena=sum(a % 10 == b % 10 for a, b in internos),
                centena_distinta=len(cruzados), misma_terminacion=[ubicar(par) for par in mismos],
                prueba_condicional=cond, bloques=bloques)

def perfiles(ed, omitir, unidad, minimo):
    """Un perfil L2 por código y pieza. Nunca se cruzan líneas ni se saltan huecos."""
    V = defaultdict(Counter)
    n = Counter()
    for l, G in ed:
        if l[0] in omitir:
            continue
        pieza = next((f for f in ('HPQ', 'GK') if l[0] in f), l[0])
        if unidad == 'componente':
            G = [[x] for g in G for x in (g or [0])]
        for j, g in enumerate(G):
            for h, x in enumerate(g):
                if not 200 <= x <= 699:
                    continue
                n[x] += 1
                for lado in (-1, 1):
                    if unidad == 'interno':
                        if 0 <= h+lado < len(g) and g[h+lado] not in NULOS:
                            V[pieza, x][lado, g[h+lado]] += 1
                        continue
                    if 0 <= j+lado < len(G):
                        vecinos = [y for y in G[j+lado] if y not in NULOS]
                        for y in vecinos:
                            V[pieza, x][lado, y] += 1/len(vecinos)
    cuentas = Counter(x for p, x in V)
    S = np.array(sorted(x for x in cuentas if cuentas[x] >= 2 and n[x] >= minimo))
    col = {k: i for i, k in enumerate(sorted({k for v in V.values() for k in v}))}
    suma = np.zeros((len(S), len(col)))
    propios = np.zeros((len(S), len(S)))
    comunes = np.zeros_like(propios)
    for p in sorted({p for p, _ in V}):
        X = np.zeros_like(suma)
        for i, x in enumerate(S):
            for k, a in V.get((p, x), {}).items():
                X[i, col[k]] = a
        norma = np.linalg.norm(X, axis=1)
        ok = norma > 0
        X[ok] /= norma[ok, None]
        suma += X
        propios += X @ X.T
        comunes += np.outer(ok, ok)
    c = np.array([cuentas[x] for x in S])
    den = np.outer(c, c)-comunes
    assert den.min() > 0
    # Promedio de cosenos entre piezas distintas. Cada pareja de códigos pesa igual.
    sim = (suma @ suma.T - propios)/den
    assert np.min(sim) >= -1e-12 and np.max(sim) <= 1+1e-12
    return S, n, sim


def ajustar(filas):
    valor = 0.
    for i, f in enumerate(sorted(filas, key=lambda f: f['p'])):
        valor = min(1., max(valor, f['p']*(len(filas)-i)))
        f['p_holm'] = round(valor, 6)


def evaluar(ed, d, k, modo, sustituciones=None):
    omitir, unidad, minimo, franjas = CONFIG['sin_familias' if sustituciones else modo]
    if modo == 'sin_mamari':
        omitir += 'C'
    S, n, sim = perfiles(ed, omitir, unidad, minimo)
    if modo == 'rasgos_descritos':
        # Solo categorías expresamente descritas en la tabla del CEIPP.
        ok = (S < 400) & (S//10 % 10 <= 6) & (S % 10 >= 1) & (S % 10 <= 6)
        S, sim = S[ok], sim[np.ix_(ok, ok)]
    estratos = defaultdict(list)
    for i, x in enumerate(S):
        estratos[x//100, n[x].bit_length() if franjas else 0].append(i)
    perm = np.tile(np.arange(len(S), dtype=np.int32), (B+1, 1))
    rng = np.random.default_rng([SEMILLA, d, k])
    fijo = np.zeros(len(S), dtype=bool)
    for indices in estratos.values():
        if len(indices) == 1:
            fijo[indices] = True
        else:
            perm[1:, indices] = rng.permuted(perm[1:, indices], axis=1)

    def prueba(a, b, control=False):
        total = np.zeros(B+1)
        for j in range(0, len(a), 128):
            u, v = a[j:j+128], b[j:j+128]
            total += sim[u if control else perm[:, u], perm[:, v]].sum(1)
        return dict(pares=len(a), fijos=int((fijo[a] & fijo[b]).sum()), **medir(total/len(a)))

    todos = np.arange(len(S))
    control = prueba(todos, todos, True)
    if sustituciones:
        # Selección exclusivamente en HPQ y GK. Contextos exclusivamente en otras piezas.
        pos = {x: i for i, x in enumerate(S)}
        pares = [(a, b) for a, b, _ in sustituciones if a in pos and b in pos]
        filas = []
        for etiqueta, lista in (
                ('todas', pares),
                ('misma_centena', [(a,b) for a,b in pares if a//100 == b//100]),
                ('mismo_final', [(a,b) for a,b in pares if a % 100 == b % 100])):
            u, v = np.array([(pos[a],pos[b]) for a,b in lista]).T
            filas.append(dict(conjunto=etiqueta, **prueba(u, v)))
        ajustar(filas)
        u, v = np.array([(pos[a],pos[b]) for a,b in pares if (a,b) != (280,290)]).T
        return dict(omitir=omitir, pruebas=filas, sin_280_290=prueba(u, v),
                    detalle=[[a,b,n[a],n[b],round(float(sim[pos[a],pos[b]]),8),
                              bool(fijo[pos[a]] and fijo[pos[b]])] for a,b in pares])
    i, j = np.triu_indices(len(S), 1)
    a, b = S[i], S[j]
    misma_d = a//10 % 10 == b//10 % 10
    misma_u = a % 10 == b % 10
    filas = []
    detalle = []
    for nombre, filtro in [('2-3', (a//100 == 2) & (b//100 == 3)),
                           ('2-6', (a//100 == 2) & (b//100 == 6)),
                           ('2-6_todas', a//100 != b//100)]:
        if modo == 'rasgos_descritos' and nombre != '2-3':
            continue
        for rasgo, patron in [('final', misma_d & misma_u), ('decena', misma_d & ~misma_u),
                              ('unidad', misma_u & ~misma_d)]:
            us = filtro & patron
            u, v = i[us], j[us]
            filas.append(dict(series=nombre, comparte=rasgo, **prueba(u, v)))
            if modo == 'un_testigo' and nombre == '2-6_todas' and rasgo == 'final':
                detalle = [[int(S[r]), int(S[s]), n[S[r]], n[S[s]], round(float(sim[r, s]), 8),
                            bool(fijo[r] and fijo[s])] for r, s in zip(u, v)]
    ajustar(filas)
    out = dict(elegibles=len(S), codigos_fijos=int(fijo.sum()), control=control, pruebas=filas)
    if detalle:
        out['finales'] = detalle
    return out


def calcular(referencia):
    huella, M = leer()
    doc = dict(sha256_matrices=huella, semilla=SEMILLA, barajados=B, variantes=CONFIG)
    for d, ed in enumerate(M, 1):
        clave = 'D'+str(d)
        p = paralelos(ed, referencia.get(clave))
        doc[clave] = dict(paralelos=p,
                          sustituciones={m: evaluar(ed,d,k,m,p['pares_y_lugares'])
                                         for k,m in enumerate(('fuera','sin_mamari'), 20)},
                          contextos={modo: evaluar(ed, d, k, modo)
                                     for k, modo in enumerate(CONFIG, 1)})
    return doc


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--referencia', type=Path, help='JSON opcional del inventario recibido')
    g = cli.add_mutually_exclusive_group()
    g.add_argument('--verificar', action='store_true')
    g.add_argument('--salida', type=Path)
    a = cli.parse_args()
    r = calcular(json.loads(a.referencia.read_text(encoding='utf8')) if a.referencia else {})
    if a.verificar:
        assert json.loads(DESTINO.read_text(encoding='utf8')) == json.loads(json.dumps(r))
        print('Coinciden los recuentos, los pasajes y las permutaciones en ambas ediciones.')
    elif a.salida:
        a.salida.write_text(json.dumps(r, ensure_ascii=False, indent=2)+'\n', encoding='utf8', newline='\n')
    else:
        print(json.dumps(r, ensure_ascii=False, indent=2))
