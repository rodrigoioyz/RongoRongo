"""Cotejo de la p. 32 de Jaussen y recuentos filológicos. Solo biblioteca estándar.
Ejecutar python articulos/metoro/filologia/repertorio.py
Para comprobar una transcripción propia, pasar --lectura archivo.txt (véase README).
"""
import argparse
import csv
import hashlib
import json
from collections import Counter
from pathlib import Path

DIR = Path(__file__).resolve().parent
DATOS = DIR.parent / 'analisis'


def leer(p):
    return json.loads(p.read_text(encoding="utf-8"))


def huella(t):
    return hashlib.sha256(" ".join(t).encode("utf-8")).hexdigest()


def comprobacion(f, esperado):
    lineas = f.read_text(encoding="utf-8-sig").splitlines()
    if len(lineas) != 21 or lineas[8].strip() != "-":
        raise ValueError("Se requieren 21 filas, con guion en la novena")
    claves = {}
    for i, s in enumerate(lineas, 1):
        if i == 9:
            continue
        nombre = "A"+str(i) if i <= 10 else "I"+str(i-10)
        t = s.lower().strip().rstrip(".").split()
        claves[nombre] = [len(t), huella(t)]
    distintas = [k for k in esperado if claves.get(k) != esperado[k]]
    if distintas:
        raise ValueError("Revisar las filas "+str(distintas))


def datos():
    corpus = leer(DATOS / "recitado_98.json")
    with (DATOS / "vocabulario_cotejado.csv").open(encoding="utf-8-sig", newline="") as f:
        filas = list(csv.DictReader(f))
    palabras = {int(r['codigo']): r['lectura_del_unico_o_forma_operativa'].lower()
                for r in filas if int(r['n_analisis'])}
    c = Counter(t for L in corpus.values() for S in L for t in S)
    assert c == {int(r['codigo']): int(r['n_analisis']) for r in filas if int(r['n_analisis'])}
    assert sum(c.values()) == 14709 and len(corpus) == 83
    return [(l, i, tuple(palabras[t] for t in S))
            for l, L in corpus.items() for i, S in enumerate(L, 1)]


def resumen(segmentos, dig):
    assert len(segmentos) == 4222 and len(dig) == 20
    por_forma = Counter(t for _, _, s in segmentos for t in s)
    filas = {}
    for nombre, (n, h) in dig.items():
        total, interior = [], []
        for linea, i, s in segmentos:
            for j in range(len(s)-n+1):
                sub = s[j:j+n]
                if any("/" in t for t in sub) or huella(sub) != h:
                    continue
                pos = f"{linea}.{i}"
                if n == len(s):
                    total.append(pos)
                else:
                    interior.append(pos+"."+str(j+1))
        filas[nombre] = {"longitud": n, "segmentos_completos": total, "dentro_de_otro_segmento": interior}
    conteos = {}
    for pieza, cifra in zip('ABCE', (1547, 1135, 806, 822)):
        a = [(l, s) for l, _, s in segmentos if l[0] == pieza]
        conteos[pieza] = {"lineas": len(set(l for l, _ in a)), "caracteres_1893": cifra,
                          "segmentos": len(a), "diferencia": len(a)-cifra}
    def localizar(frase, completa=False):
        p = tuple(frase.split())
        return [f"{l}.{i}" for l, i, s in segmentos
                if (p == s if completa else any(s[j:j+len(p)] == p for j in range(len(s)-len(p)+1)))]
    return {"impreso": "Jaussen 1893, p. 32, A = izquierda, I = derecha. Se excluye A9.",
            "por_pieza": conteos, "filas": filas,
            "filas_con_segmento": [k for k, v in filas.items() if v["segmentos_completos"]],
            "filas_con_cadena": [k for k, v in filas.items() if v["segmentos_completos"] or v["dentro_de_otro_segmento"]],
            "frecuencias": {k: por_forma[k] for k in ("maitai", "maitaki", "hikuti", "erua", "etoru")},
            "segmento_exacto": {k: localizar(k, True) for k in ("te maitai", "te maitaki")},
            "secuencias": {k: localizar(k) for k in ("maitai", "hikuti", "e rua", "e toru", "ika hikuti erua")}}


if __name__ == "__main__":
    arg = argparse.ArgumentParser(description=__doc__)
    arg.add_argument("--lectura", type=Path)
    args = arg.parse_args()
    dig = leer(DIR / "huellas.json")
    if args.lectura:
        comprobacion(args.lectura, dig)
    print(json.dumps(resumen(datos(), dig), ensure_ascii=False, indent=2))
