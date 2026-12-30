"""Contrasta las cifras de orden externas y reconstruye las dos referencias posicionales.

Ejemplo desde la raíz del repositorio (cada argumento contiene experimentos/Viento_lluvia.js):
python articulos/metoro/contraste/orden.py propuesto version3 --salida control.json

Los directorios contienen, respectivamente, las matrices del parche de 61 segmentos
y del de 98. El archivo externo queda junto a este programa. No se modifica el corpus.
"""
import argparse
import json
import sys
from pathlib import Path

import numpy as np

sys.dont_write_bytecode = True
AQUI = Path(__file__).resolve().parent
REPLICA = AQUI.parent / "replica"
sys.path.insert(0, str(REPLICA if REPLICA.is_dir() else AQUI.parent))
import pruebas_metoro as pm

TOL = 1e-12
SEMILLA = 20261230
N = 20000
CARAS = ("Ca", "Cb", "Ev", "Er")


def medir(w, g, tabla, fondo, minimo):
    """Puntuación por palabra de cada rotación de los segmentos verbales."""
    n, m = len(w), len(g)
    if n < 2 * minimo:
        raise ValueError("Línea demasiado corta para esta referencia")
    total = sum(map(len, w))
    todos = tuple(c for grupo in g for c in grupo)

    def vectores(grupos):
        ventanas = [tuple(c for k, grupo in enumerate(grupos)
                          if abs((k + .5) / m - (i + .5) / n) * m <= 2.5
                          for c in grupo) or todos for i in range(n)]
        return {v: np.array([pm.razon(pm.CONFIG, tabla, fondo, ventana, v)
                             for ventana in ventanas])
                for v in sorted({v for segmento in w for v in segmento})}

    pos = vectores(g)
    # La entrada k compara el segmento verbal i con la ventana en (i + k) mod n.
    giros = sum(np.roll(pos[v], -i) for i, seg in enumerate(w) for v in seg) / total
    inv = vectores(g[::-1])
    inversa = sum(inv[v][i] for i, seg in enumerate(w) for v in seg) / total
    return {"local": float(giros[0] - giros[minimo:n-minimo+1].mean()),
            "todos": float(giros[0] - giros.mean()),
            "sentido": float(giros[0] - inversa)}


def datos(oral, minimo, completo):
    originales = {i: g for i, _, g in oral}
    lineas = pm.sin_lagunas(oral)
    caras = {}
    for pieza in ("ABCE" if completo else "CE"):
        tabla, fondo = pm.tabla([x for x in lineas if x[0][0] != pieza], 8)
        for i, w, g in lineas:
            if i[0] != pieza:
                continue
            fila = medir(w, g, tabla, fondo, minimo)
            fila["linea"] = i
            fila["lagunas"] = sum(0 in grupo for grupo in originales[i]) / len(g)
            caras.setdefault(i[:2], []).append(fila)
    return caras


def vector(filas, campo):
    return np.array([f[campo] for f in filas])


def ic(x):
    return np.quantile(x, [.025, .975]).tolist()


def reestimar(caras, campo, semilla, cantidad):
    """Mismo orden de caras, generador y pesos que en orden_independiente.py."""
    rng = np.random.default_rng(semilla)
    obs = {}
    sims = {}
    for cara in CARAS:
        x = vector(caras[cara], campo)
        obs[cara] = float(x.mean())
        sims[cara] = rng.choice(x, (cantidad, len(x)), replace=True).mean(axis=1)
    r = {}
    for a, b in [("Ca", "Cb"), ("Ev", "Er")]:
        r[a] = {"diferencia": obs[a] - obs[b], "ic95": ic(sims[a] - sims[b])}
    r["conjunto"] = {"diferencia": sum((.5, -.5)[j % 2] * obs[c] for j, c in enumerate(CARAS)),
                     "ic95": ic(sum((.5, -.5)[j % 2] * sims[c] for j, c in enumerate(CARAS)))}
    return r


def signo_exacto(x):
    distribucion = np.array([0.])
    for v in x:
        distribucion = np.r_[distribucion + v, distribucion - v]
    return float(np.mean(distribucion >= x.sum() - TOL))


def pendiente(caras, nombres, rng, repeticiones):
    """Regresión con interceptos por cara. Permutaciones de líneas separadas por cara."""
    suma = 0.
    norma = 0.
    nulos = np.zeros(repeticiones)
    for nombre in nombres:
        x = vector(caras[nombre], "local")
        t = np.arange(len(x)) - (len(x) - 1) / 2
        suma += float(t @ x)
        norma += float(t @ t)
        perm = rng.permuted(np.tile(x, (repeticiones, 1)), axis=1)
        nulos += (perm * t).sum(axis=1)
    return suma / norma, p_menor(nulos, suma)


def p_menor(nulos, observado):
    return (1 + int(np.sum(nulos <= observado + TOL))) / (len(nulos) + 1)


def reasignacion(caras, rng, repeticiones):
    """Nulo exploratorio de intercambiabilidad entre las dos caras de cada pieza."""
    nulos = {}
    for a, b in [("Ca", "Cb"), ("Ev", "Er")]:
        x = np.r_[vector(caras[a], "local"), vector(caras[b], "local")]
        n = len(caras[a])
        perm = rng.permuted(np.tile(x, (repeticiones, 1)), axis=1)
        nulos[a] = perm[:, :n].mean(axis=1) - perm[:, n:].mean(axis=1)
    nulos["conjunto"] = .5 * (nulos["Ca"] + nulos["Ev"])
    return nulos


def verificar(caras, externo, config):
    """La tolerancia se aplica a números de línea completos. Los agregados vienen redondeados."""
    errores = {c: [] for c in ("local", "sentido", "lagunas")}
    filas = [f for grupo in caras.values() for f in grupo]
    if len(filas) != 83 or [f["linea"] for f in filas] != [r["linea"] for r in externo["lineas"]]:
        raise ValueError("Líneas distintas o en orden distinto al archivo externo")
    for f, correspondiente in zip(filas, externo["lineas"]):
        if correspondiente["lado"] != f["linea"][:2]:
            raise ValueError(f["linea"])
        for c, dif in errores.items():
            dif.append(abs(f[c] - correspondiente[c]))
            if not dif[-1] <= TOL:
                raise ValueError((f["linea"], c, dif[-1]))

    p_sentido = {}
    for cara, grupo in caras.items():
        y = vector(grupo, "sentido")
        salida = externo["lados"][cara]
        if salida["lineas"] != len(y) or int(sum(y > 0)) != salida["a_favor"]:
            raise ValueError(("Conteo por cara", cara))
        if any(round(float(vector(grupo, c).mean()), dig) != salida[c]
               for c, dig in [("local", 3), ("sentido", 3), ("lagunas", 2)]):
            raise ValueError(("Medias por cara", cara))
        p_sentido[cara] = {"externo": salida["p_sentido"], "exacto": signo_exacto(y)}

    # Comparación independiente. Fijamos una convención para el orden de sorteos.
    # El JSON no documenta en qué orden consumió el generador el programa de origen.
    par = reestimar(caras, "local", config["semilla"], config["remuestreos"])
    rng = np.random.default_rng(config["semilla"])
    perm = reasignacion(caras, rng, config["permutaciones"])
    for lado, valores in par.items():
        dato = externo["desorden_menos_orden"][lado]
        if round(valores["diferencia"], 3) != dato["diferencia"]:
            raise ValueError(("Diferencia entre caras", lado))
        valores["ic95_externo"] = dato["ic95"]
        valores["p_menor_externo"] = dato["p_menor"]
        valores["p_menor_reasignacion"] = p_menor(perm[lado], valores["diferencia"])

    avance = {}
    for clave, lados in [("todos_los_lados", list(caras)), ("lados_en_desorden", ["Ca", "Ev"])]:
        valor, p = pendiente(caras, lados, rng, config["permutaciones"])
        dato = externo["avance"][clave]
        if round(valor, 4) != dato["pendiente_por_linea"]:
            raise ValueError(("Pendiente", clave))
        avance[clave] = {"pendiente": valor, "p_baja_externo": dato["p_baja"], "p_baja_permutacion": p}

    return {"valores_verificados": sum(map(len, errores.values())),
            "error_maximo": {c: max(dif) for c, dif in errores.items()},
            "p_sentido": p_sentido, "referencia_independiente": par, "avance": avance}


def principal():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("revisado", type=Path, help="Raíz del corpus con 61 intervenciones")
    parser.add_argument("analisis", type=Path, help="Raíz del corpus con 98 intervenciones")
    parser.add_argument("--salida", type=Path, help="Archivo nuevo. Sin este argumento usa la salida estándar.")
    args = parser.parse_args()
    ext = json.loads((AQUI / "resultados_orden_corregido.json").read_text(encoding="utf-8-sig"))
    config = ext["config"]
    minimo = config["desplazamiento_min"]
    if minimo != 4:
        raise ValueError("Se esperaba un desplazamiento mínimo de cuatro segmentos")
    res = {
        "config_externa": config,
        "tolerancia_absoluta": TOL,
        "config_comun": {"semilla": SEMILLA, "remuestreos": N},
        "lectura": [
            "El artículo usa todos los giros, incluido el observado. La referencia externa usa los de 4 a n−4.",
            "Sentido compara la media observada con la inversión de grupos. Lagunas cuenta grupos con al menos un cero.",
            "Las dos referencias usan idénticos remuestreos de líneas por cara y el mismo peso para las dos piezas.",
            "Los intervalos describen líneas de estas caras. Reordenar juntos una línea y su recitado conserva la media.",
            "Los valores p de sentido exactos suponen simetría independiente de las diferencias por línea.",
            "La referencia independiente usa la semilla indicada en el archivo externo. Reinicia el generador por edición y por tipo de ensayo (remuestreo o permutación).",
            "Se permutan caras dentro de pieza con tamaños constantes, después líneas dentro de cara para las pendientes. Se usa la corrección de una unidad.",
            "El archivo original de resultados no documenta todos los sorteos. Sus intervalos y valores p se comparan sin exigir identidad numérica."
        ],
        "contraste_externo": {}, "revisado": {}, "analisis": {}
    }
    for nombre, raiz in [("revisado", args.revisado), ("analisis", args.analisis)]:
        for k, oral in enumerate(pm.cargar(raiz, pm.CONFIG), 1):
            ed = "D" + str(k)
            caras = datos(oral, minimo, nombre == "revisado")
            if nombre == "revisado":
                res["contraste_externo"][ed] = verificar(caras, ext[ed], config)
            res[nombre][ed] = {clave: reestimar(caras, campo, SEMILLA, N)
                               for clave, campo in [("todos", "todos"), ("minimo_4", "local")]}
    res["valores_verificados"] = sum(d["valores_verificados"] for d in res["contraste_externo"].values())
    texto = json.dumps(res, indent=2, ensure_ascii=False, allow_nan=False)
    if args.salida:
        with args.salida.open("x", encoding="utf8", newline="\n") as out:
            out.write(texto + "\n")
    else:
        print(texto)


if __name__ == "__main__":
    principal()
