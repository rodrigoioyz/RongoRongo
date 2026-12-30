"""Sensibilidad de R223 y R224 al orden de las copias y a los limites.
Desde la raiz: python auditoria/controlAlineacion.py
Solo biblioteca estandar. El argumento opcional indica la raiz del repositorio.
"""
import base64
import difflib
import hashlib
import itertools
import json
from pathlib import Path
import re
import sys
import zlib
from collections import Counter, defaultdict

RAIZ = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parents[1]
archivo = RAIZ / "inventario" / "transferencia.json"
referencia = json.loads(archivo.read_text(encoding="utf8"))
fuente = (RAIZ / "experimentos" / "Viento_lluvia.js").read_bytes().replace(b"\r\n", b"\n")
assert hashlib.sha256(fuente).hexdigest() == referencia["sha256_matrices"]
bloque = re.search(rb"[a-zA-Z0-9+/=]{500,}", fuente)[0]
matrices = json.loads(zlib.decompress(base64.b64decode(bloque)))[0]
nulos = {0, 999}


def comparar(ed, cambiar=False, legibles=False, misma_linea=False):
    filas = defaultdict(list)
    for linea, grupos in ed:
        filas[linea[0]].extend((abs(x), linea, j + 1)
                               for j, g in enumerate(grupos) for x in (g or [0]))
    inventario = {x for t in filas if t not in "HQK" for x, _, _ in filas[t]} - nulos
    pares = defaultdict(list)
    centros = []
    for familia in ("HPQ", "GK"):
        for a, b in itertools.combinations(familia, 2):
            if cambiar:
                a, b = b, a  # Solo los argumentos, sin invertir ninguna secuencia.
            A, B = [[v[0] for v in filas[t]] for t in (a, b)]
            ops = difflib.SequenceMatcher(None, A, B, autojunk=False).get_opcodes()

            def admitir(i, j):
                if legibles and nulos.intersection(A[i-2:i+3] + B[j-2:j+3]):
                    return False
                if misma_linea:
                    return all(len({v[1] for v in filas[t][z-2:z+3]}) == 1
                               for t, z in ((a, i), (b, j)))
                return True

            for k, (accion, i, h, j, m) in enumerate(ops):
                if accion == "equal" and h - i > 4:
                    centros.extend(A[q] for q in range(i + 2, h - 2)
                                   if A[q] not in nulos and admitir(q, j + q - i))
                    continue
                if accion != "replace" or h - i != 1 or m - j != 1 or not 0 < k < len(ops) - 1:
                    continue
                if any(o[0] != "equal" or o[2] - o[1] < 2 for o in (ops[k-1], ops[k+1])):
                    continue
                if nulos.intersection(A[i-2:i+3] + [B[j]]) or not admitir(i, j):
                    continue
                par = tuple(sorted((A[i], B[j])))
                lugar = {a: i, b: j}
                if not any(t in p and abs(p[t] - v) <= 15
                           for p in pares[par] for t, v in lugar.items()):
                    pares[par].append(lugar)
    cubiertos = (set(centros) | set(itertools.chain(*pares))) & inventario
    conteos = [len(centros), len(cubiertos), len(inventario), len(pares), sum(map(len, pares.values()))]
    return conteos, cubiertos, pares


for i, edicion in enumerate(matrices, 1):
    clave = "D" + str(i)
    ref = referencia[clave]["paralelos"]
    r = ref["resumen"]
    base, tipos, originales = comparar(edicion)
    assert base == [ref["posiciones_iguales"], r["con_paralelo"], r["codigos"], r["pares"], r["lugares"]]
    assert [[x, y, len(originales[x, y])] for x, y in sorted(originales)] == ref["pares_y_lugares"]
    print(clave, "centros iguales, codigos cubiertos, inventario, pares, lugares")
    print("Base", base)
    for titulo, ajustes in [
        ("Intercambiar argumentos", dict(cambiar=True)),
        ("Flancos legibles", dict(legibles=True)),
        ("Flancos legibles sin cruzar linea", dict(legibles=True, misma_linea=True)),
    ]:
        cifras, vistos, pares = comparar(edicion, **ajustes)
        print(titulo, cifras)
        print("  Codigos que salen / entran", sorted(tipos - vistos), sorted(vistos - tipos))
        print("  Pares que salen / entran", sorted(originales.keys() - pares.keys()),
              sorted(pares.keys() - originales.keys()))
        assert {(430, 630), (431, 631)} <= pares.keys()


def codigos(ed, piezas):
    return Counter(abs(x) for l, grupos in ed if l[0] in piezas
                   for g in grupos for x in g if abs(x) not in nulos)


# El inventario de R223 conserva P y G en representacion de las dos familias.
# Se igualan las iniciales de pieza sin suponer que todos los renglones coincidan.
objetos = [{l[0] for l, _ in ed} - set("HQK") for ed in matrices]
comunes = objetos[0] & objetos[1]
print("Piezas comunes", sorted(comunes))
for i, ed in enumerate(matrices):
    total = codigos(ed, objetos[i])
    reducida = codigos(ed, comunes)
    print("D" + str(i + 1), "piezas, codigos, apariciones")
    print("  Completa", len(objetos[i]), len(total), sum(total.values()))
    print("  Comunes", len(comunes), len(reducida), sum(reducida.values()))
    print("  Exclusivos de piezas adicionales", sorted(total.keys() - reducida.keys()))
a, b = [codigos(ed, comunes).keys() for ed in matrices]
print("Codigos compartidos", len(a & b), "solo D1", sorted(a - b), "solo D2", sorted(b - a))
