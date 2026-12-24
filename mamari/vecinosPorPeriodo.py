"""R218. Repetir el contraste por períodos con la implementación de referencia.
Requiere pruebas_metoro.py en la ruta indicada. Ejecutar desde la raíz con Python 3.10+ y NumPy.
"""
import argparse
import copy
import hashlib
import importlib.util
import json
import platform
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np

HUELLA = "f8f2382829994ae2166bd0e24a389c3363f6019f8c2eaf03c6d026a2cbfaa3a1"


def ejecutar(args):
    ruta, edicion, piezas = args
    if hashlib.sha256(ruta.read_bytes()).hexdigest() != HUELLA:
        raise ValueError("La versión local del módulo difiere de la usada en R215.")
    spec = importlib.util.spec_from_file_location("pm", ruta)
    pm = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(pm)
    cfg = copy.deepcopy(pm.CONFIG)
    cfg["tablillas"] = piezas
    datos = pm.sin_lagunas(pm.cargar(".", cfg)[edicion])
    lineas = [z for z in datos if z[0][0] in piezas and z[0] != "Cb1"]
    assert len(lineas) == (38 if piezas == "BA" else 44)
    secuencia = [218, edicion, int(piezas == "CE")]
    rng = np.random.default_rng(secuencia)
    salida = pm.contexto(cfg, lineas, rng)
    return dict(edicion=f"D{edicion+1}", piezas=piezas, lineas=len(lineas),
                semilla=secuencia, permutaciones=cfg["contexto"]["permutaciones"], **salida)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("modulo", type=Path)
    parser.add_argument("--procesos", default=4, type=int)
    a = parser.parse_args()
    tareas = [(a.modulo.resolve(), i, grupo) for i in range(2) for grupo in ("BA", "CE")]
    with ProcessPoolExecutor(max_workers=a.procesos) as pool:
        filas = list(pool.map(ejecutar, tareas))
    print(json.dumps(dict(python=platform.python_version(), numpy=np.__version__,
                          sha256=HUELLA, filas=filas), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
