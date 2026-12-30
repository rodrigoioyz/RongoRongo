"""Aplica al recitado codificado las correcciones encontradas al cotejarlo con Barthel (1958, pp. 173-199).

Lee experimentos/Viento_lluvia.js y una lista de correcciones (línea, segmento, códigos antes y después) y escribe una copia corregida
en otra carpeta. No modifica el original. Se detiene si un segmento no coincide con el que la lista espera.
Uso: python corregir_recitado.py RUTA_AL_REPO CARPETA_DE_SALIDA [--correcciones correcciones_recitado.json] [--matrices experimentos/Viento_lluvia.js]
"""
import argparse, base64, json, os, re, zlib

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    for x in ("repo", "destino"): ap.add_argument(x)
    ap.add_argument("--correcciones", default="correcciones_recitado.json"); ap.add_argument("--matrices", default="experimentos/Viento_lluvia.js"); a = ap.parse_args()
    s = open(os.path.join(a.repo, a.matrices), encoding="utf8").read(); m = re.search(r"[\w+/=]{500,}", s); M, O = json.loads(zlib.decompress(base64.b64decode(m[0])))
    C = {(r["linea"], r["segmento"]): r for r in json.load(open(a.correcciones, encoding="utf8"))["correcciones"]}; hechas = set()
    for edicion in O:
        for linea in edicion:
            nuevo = []
            for n, seg in enumerate(linea[1], 1):
                r = C.get((linea[0], n))
                if r and r["antes"] != seg: raise SystemExit(f"{linea[0]} segmento {n}: el original no coincide con la lista")
                nuevo += r["despues"] if r else [seg]; hechas |= {(linea[0], n)} if r else set()
            linea[1] = nuevo
    if hechas != set(C): raise SystemExit(f"sin aplicar: {sorted(set(C) - hechas)}")
    t = base64.b64encode(zlib.compress(json.dumps([M, O], separators=(",", ":")).encode(), 9)).decode(); f = os.path.join(a.destino, a.matrices); os.makedirs(os.path.dirname(f), exist_ok=True)
    open(f, "w", encoding="utf8").write(s[:m.start()] + t + s[m.end():]); print(len(C), "segmentos corregidos en", f)

if __name__ == "__main__":
    main()
