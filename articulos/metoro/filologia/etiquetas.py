"""Control de sensibilidad a códigos distintos con etiqueta idéntica.

En el suplemento, ejecutar python articulos/metoro/filologia/etiquetas.py
La salida JSON va a la consola. --salida RUTA crea un archivo nuevo.
Se requiere el mismo entorno Python y NumPy que para la réplica.
"""
import argparse
import csv
import json
import os
import sys
from collections import Counter, defaultdict
from pathlib import Path

sys.dont_write_bytecode = True
os.environ["OPENBLAS_NUM_THREADS"] = "1"
BASE = Path(__file__).resolve().parents[1]
CODIGO = BASE / "replica"
DATOS = BASE / "analisis"
REPO = BASE.parents[1]
sys.path.insert(0, str(CODIGO))
import numpy as np
import complementos_metoro as cm
import pruebas_metoro as pm


def leer(ruta):
    return json.loads(ruta.read_text(encoding="utf8"))


def corregir(lineas, parches):
    """Aplica definitivo.json en memoria con índices del original."""
    pendientes = {(p["linea"], p["segmento"]): p for p in parches}
    if len(pendientes) != len(parches):
        raise ValueError("Corrección duplicada")
    salida = []
    for linea, recitado, signos in lineas:
        nuevo = []
        for i, s in enumerate(recitado, 1):
            p = pendientes.pop((linea, i), None)
            if p is None:
                nuevo.append(s)
            elif list(s) == p["antes"]:
                nuevo.extend(tuple(t) for t in p["despues"])
            else:
                raise ValueError(f"Segmento inesperado en {linea}.{i}")
        salida.append((linea, nuevo, signos))
    if pendientes:
        raise ValueError("Quedan correcciones sin aplicar")
    return salida


def inventario():
    simples = defaultdict(list)
    multiples = {}
    recuento = {}
    with (DATOS / "vocabulario_cotejado.csv").open(encoding="utf-8-sig", newline="") as f:
        for fila in csv.DictReader(f):
            codigo = int(fila["codigo"])
            n = int(fila["n_analisis"])
            if not n:
                continue
            forma = fila["lectura_del_unico_o_forma_operativa"]
            if not forma or codigo in recuento:
                raise ValueError(f"Etiqueta ausente o código duplicado {codigo}")
            recuento[codigo] = n
            if "/" in forma:
                # No desdoblar observaciones ni atribuir una variante a cada caso.
                multiples[str(codigo)] = {"formas": [t.strip() for t in forma.split("/")], "n": n}
            else:
                simples[forma].append(codigo)
    grupos = {}
    mapa = {}
    for forma, codigos in sorted(simples.items()):
        if len(codigos) < 2:
            continue
        primero = min(codigos, key=lambda c: (-recuento[c], c))
        grupos[forma] = {"representante": primero,
                         "recuentos": {str(c): recuento[c] for c in sorted(codigos)}}
        mapa.update({c: primero for c in codigos if c != primero})
    resumen = {
        "posiciones": sum(recuento.values()), "codigos_activos": len(recuento),
        "etiquetas_simples_distintas": len(simples), "multiples_sin_modificar": multiples,
        "etiquetas_con_varios_codigos": len(grupos),
        "posiciones_en_grupos": sum(sum(g["recuentos"].values()) for g in grupos.values()),
        "posiciones_recodificadas": sum(recuento[k] for k in mapa),
        "codigos_tras_agrupar": len(recuento) - len(mapa),
        "grupos": grupos,
    }
    return resumen, recuento, mapa


def analizar(edicion, lineas):
    # Mismos parámetros, semillas y orden de llamadas que en complementos_metoro.py.
    cfg, c = pm.CONFIG, cm.CONFIG
    limpias = pm.sin_lagunas(lineas)
    ri = np.random.default_rng([c["semilla"], edicion])
    rg = np.random.default_rng([c["semilla"], edicion, 1])
    return {"identificación": cm.identifica(cfg, c, limpias, ri),
            "glosario": cm.glosario(cfg, c, limpias, rg)}


def ejecutar():
    resumen, recuento, mapa = inventario()
    parches = leer(CODIGO / "definitivo.json")["correcciones"]
    referencia = leer(DATOS / "replica_complementos.json")
    if referencia["config"] != cm.CONFIG:
        raise ValueError("Configuración de referencia inesperada")
    resultados = {
        "regla": "Igualdad literal de la etiqueta simple. Código más frecuente con desempate por el menor número.",
        "control": "Se mantiene cada código con etiqueta múltiple. El código de palabra 0 se conserva.",
        "inventario": resumen, "config": cm.CONFIG, "glosario": pm.CONFIG["glosario"],
    }
    for e, original in enumerate(pm.cargar(REPO, pm.CONFIG)):
        clave = f"D{e + 1}"
        lineas = corregir(original, parches)
        cuentas = Counter(w for _, W, _ in lineas for s in W for w in s)
        if cuentas != recuento:
            raise ValueError(f"Frecuencias incompatibles con el vocabulario en {clave}")
        fusion = [(i, [tuple(mapa.get(w, w) for w in s) for s in W], G)
                  for i, W, G in lineas]
        # La referencia ya publicada se usa sin repetir el experimento original.
        resultados[clave] = {"referencia": referencia[clave], "agrupado": analizar(e, fusion)}
    return resultados


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--salida", type=Path)
    args = parser.parse_args()
    texto = json.dumps(ejecutar(), indent=2, ensure_ascii=False, allow_nan=False)
    if args.salida:
        with args.salida.open("x", encoding="utf8", newline="\n") as f:
            print(texto, file=f)
    else:
        print(texto)
