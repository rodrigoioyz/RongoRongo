#!/usr/bin/env python3
"""Bastón y tablillas. Comparar perfiles de seis signos de la lista de H, P y Q.

python baston/trazosHQ.py --verificar
python baston/trazosHQ.py --calcos plateHr.png platePr.png plateQr.png --verificar
python baston/trazosHQ.py --medir otro.png x0 y0 x1 y1
La verificación sobre el JSON solo necesita la biblioteca estándar.
"""
import argparse
import hashlib
import json
from fractions import Fraction
from pathlib import Path
from statistics import median

ARCHIVO = Path(__file__).with_suffix(".json")
IMAGENES = {
    "H": ((1000, 316), "a9e45ff208e24f15c8e405f91fce77dc3062352ee58afefdc5fc407dbf41c3cd"),
    "P": ((1000, 262), "b55050278a3e221afe0ff1a22c091b292ec44bec29e14dd7d0c3a4a0aeadb020"),
    "Q": ((1000, 301), "928ebd5218acde7e8ea0a7ff3dac08093e086601a40e06dd7d600e0bbd107701"),
}
# x0, y0 incluidos, x1, y1 excluidos. Origen arriba a la izquierda.
VENTANAS = {
    "Pr5#36": ("110", [437, 95, 446, 118]),
    "Pr5#44": ("13", [515, 95, 526, 118]),
    "Qr5#43": ("110a", [734, 137, 747, 168]),
    "Qr5#47": ("13", [789, 137, 805, 168]),
    "Hr5#52": ("141h:59x", [781, 106, 791, 133]),
    "Hr5#56": ("110y", [824, 106, 835, 133]),
}
UMBRALES = (100, 140, 180)
FRACCIONES = (4, 5, 3, 2)


def revisar(condicion, mensaje):
    if not condicion:
        raise ValueError(mensaje)


def en_franja(i, alto, den):
    # Prueba exacta de (1-1/den)/2 <= (i+0.5)/alto < (1+1/den)/2.
    return (den - 1) * alto <= (2 * i + 1) * den < (den + 1) * alto


def extraer(im, ventana, t):
    x0, y0, x1, y1 = ventana
    revisar(0 <= x0 < x1 <= im.width and 0 <= y0 < y1 <= im.height, "Ventana inválida")
    filas = []
    for y in range(y0, y1):
        xs = [x for x in range(x0, x1) if im.getpixel((x, y)) < t]
        if xs:
            filas.append((y, min(xs), max(xs)))
    revisar(filas, "No hay tinta en la ventana")
    iz, der = min(f[1] for f in filas), max(f[2] for f in filas) + 1
    sup, inf = filas[0][0], filas[-1][0] + 1
    # Para cualquier franja considerada solo hacen falta los extremos
    # de las filas no vacías de la mitad central y la caja de tinta.
    centro = [[y - sup, a - iz, b - iz] for y, a, b in filas if en_franja(y - sup, inf - sup, 2)]
    return {"t": t, "caja": [iz, sup, der, inf], "perfil": centro}


def medir(perfil, den):
    iz, sup, der, inf = perfil["caja"]
    w, h = der - iz, inf - sup
    revisar(w > 0 and h > 0, "Caja vacía")
    filas = perfil["perfil"]
    ys = [i for i, _, _ in filas]
    revisar(ys == sorted(set(ys)), "Orden o duplicación de filas")
    revisar(all(0 <= a <= b < w and en_franja(i, h, 2) for i, a, b in filas), "Perfil inválido")
    pares = [(a, b) for i, a, b in filas if en_franja(i, h, den)]
    if not pares:
        return {"n": 0, "C": None, "D": None, "ancho": None}
    c = median(Fraction(a+b+1, 2*w) for a, b in pares)
    ancho = median(Fraction(b-a+1, w) for a, b in pares)
    return {"n": len(pares), "C": float(c), "D": float(abs(c - Fraction(1, 2))), "ancho": float(ancho)}


def leer(ruta):
    from PIL import Image
    with Image.open(ruta) as im:
        if "A" in im.getbands():
            revisar(im.getchannel("A").getextrema() == (255, 255), "Se requiere un fondo opaco")
        return im.convert("RGB").getchannel("R")


def calcos(nombres):
    imagen = {}
    for clave, ruta in zip(("H", "P", "Q"), nombres):
        tam, huella = IMAGENES[clave]
        revisar(hashlib.sha256(Path(ruta).read_bytes()).hexdigest() == huella, "Copia no idéntica de " + clave)
        imagen[clave] = leer(ruta)
        revisar(imagen[clave].size == tam, "Dimensiones no válidas")
    return {k: [extraer(imagen[k[0]], v, t) for t in UMBRALES] for k, (_, v) in VENTANAS.items()}


def comprobar(datos):
    revisar(set(datos) == set(VENTANAS), "Selección de grupos incorrecta")
    referencia = {
        "Pr5#36": [0, 1/12, 1/12],
        "Pr5#44": [1/3, 1/3, 1/7],
        "Qr5#43": [1/10, 3/40, 1/20],
        "Qr5#47": [4/13, 4/13, 7/26],
        "Hr5#52": [1/12, 1/14, 1/16],
        "Hr5#56": [3/16, 2/9, 1/4],
    }
    for clave, perfiles in datos.items():
        revisar([p["t"] for p in perfiles] == list(UMBRALES), "Umbrales incorrectos")
        x0, y0, x1, y1 = VENTANAS[clave][1]
        for p in perfiles:
            a, b, c, d = p["caja"]
            revisar(x0 <= a < c <= x1 and y0 <= b < d <= y1, "Coordenadas no válidas")
            for den in FRACCIONES:
                medir(p, den)
        revisar([medir(p, 4)["D"] for p in perfiles] == referencia[clave], clave + " difiere")
    revisar(medir(datos["Hr5#56"][0], 5)["n"] == 0, "Control de filas vacías")
    revisar(medir(datos["Pr5#44"][2], 3)["D"] < 1/8, "Control de sensibilidad")
    print("OK trazosHQ · 6 grupos y 3 umbrales. Control de sensibilidad y de filas vacías.")


def tabla(datos):
    def fmt(v):
        return "  —  " if v is None else f"{v:.3f}"
    print("grupo       t   n     C     D    ancho    D(1/5) D(1/3) D(1/2)")
    for nombre, perfiles in datos.items():
        for p in perfiles:
            r = medir(p, 4)
            s = [fmt(r[k]) for k in ("C", "D", "ancho")]
            s.extend(fmt(medir(p, d)["D"]) for d in FRACCIONES[1:])
            print(f"{nombre:10} {p['t']:3} {r['n']:3}  " + "  ".join(s))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    fuente = parser.add_mutually_exclusive_group()
    fuente.add_argument("--calcos", nargs=3, metavar=("H", "P", "Q"))
    fuente.add_argument("--medir", nargs=5, metavar=("IMAGEN", "X0", "Y0", "X1", "Y1"))
    parser.add_argument("--verificar", action="store_true")
    parser.add_argument("--json", action="store_true", help="Mostrar los perfiles sin modificar archivos")
    a = parser.parse_args()
    if a.medir:
        revisar(not a.verificar, "No se valida contra la tabla al medir una ventana nueva")
        im, ventana = leer(a.medir[0]), list(map(int, a.medir[1:]))
        datos = {"control": [extraer(im, ventana, t) for t in UMBRALES]}
    elif a.calcos:
        datos = calcos(a.calcos)
    else:
        datos = json.loads(ARCHIVO.read_text(encoding="utf-8"))
    if a.verificar:
        revisar(not a.json, "Elegir verificación o JSON")
        if a.calcos:
            revisar(datos == json.loads(ARCHIVO.read_text(encoding="utf-8")), "Perfiles no reproducidos")
        comprobar(datos)
    elif a.json:
        print(json.dumps(datos, ensure_ascii=False, indent=1))
    else:
        tabla(datos)


if __name__ == "__main__":
    main()
