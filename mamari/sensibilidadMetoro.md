# R210 · Comparar a Metoro con 800 recitados simulados

24 de diciembre de 2026 · [Programa](auditarVecinos.js) · [Referencia](sensibilidadMetoro.json) · [Repetición local](sensibilidadReplica.json) · [Control del umbral](calibracionMetoro.md)

**La comparación con Metoro cambia cuando se usa la misma alineación que en las simulaciones.** Aplicando el algoritmo rápido a la voz histórica y conservando las 800 simulaciones recibidas, el máximo de casos tan bajos como el observado pasa de 18 a 20 sin dependencia y de 21 a 22 a λ = 0,25. Los demás extremos se mantienen en ese archivo. Una repetición de las 800 simulaciones arroja cifras distintas y se documenta aparte.

## Qué se cuenta

Para cada edición y versión se resta la similitud media de los pares sin vecinos compartidos de la de los pares con exactamente un vecino compartido. El aumento X de cada recitado simulado se compara con el aumento histórico de la misma edición y versión. Se cuenta X menor o igual que el observado antes de redondear. Los extremos se toman sobre ocho celdas por λ, cada una con 40 recitados. Se evalúan dos versiones por recitado, de modo que las 40 filas de resumen corresponden a 800 corridas, no a 1.600 independientes.

| λ | Texto previo | Archivo recibido y referencia rápida local | Repetición completa local |
|---:|---:|---:|---:|
| 0 % | 3–18 | **3–20** | 2–19 |
| 25 % | 3–21 | **3–22** | 4–20 |
| 50 % | 0–8 | 0–8 | 0–7 |
| 75 % | 0–1 | 0–1 | 0–1 |
| 100 % | 0 | 0 | 0 |

En ambas filas corregidas el máximo procede de D1, versión completa, con elección aleatoria del lado. Los mínimos de tres proceden de D2, versión estricta, con vecino anterior. El intervalo expresa diferencias entre celdas. No es un intervalo de confianza.

## Dos algoritmos y dos entornos

| Serie | Programa base, JSON recibido | Programa base local | Algoritmo rápido local |
|---|---:|---:|---:|
| D1 completa | 0,036 | 0,035857 | 0,038084 |
| D1 estricta | 0,029 | 0,030912 | 0,032654 |
| D2 completa | 0,037 | 0,036032 | 0,036580 |
| D2 estricta | 0,024 | 0,022959 | 0,023605 |

El simulador sustituye las funciones `tabla` y `razon` de `pruebas_metoro.py`. El JSON de las simulaciones contiene configuración, resúmenes y corridas, pero no los cuatro aumentos históricos de la implementación rápida del entorno de origen. En la máquina de revisión, al alternar las dos implementaciones cambian ocho asignaciones de segmento en D1 y tres en D2. En D2 cambian Aa1 W5, Cb8 W9 y Er5 W6. Esta sensibilidad es compatible con diferencias al resolver empates. No se ha aislado la causa de todas las discrepancias.

La ejecución de origen se comunicó con Python 3.13 y NumPy 2.5.3. La revisión usó Python 3.12.16 y NumPy 2.3.5, la misma matriz, semillas 0 y 20 y los parámetros predeterminados. Los dos archivos de configuración coinciden con los valores incluidos en los programas. El simulador toma el modelo de `pruebas_metoro.CONFIG`, sin leer `config_metoro.json` directamente.

Los 40 resúmenes del archivo original se reconstruyeron íntegramente con el bucle original de Python y con una implementación en JavaScript. La repetición local usó siete procesos en lugar de dos. Ninguna de sus 800 filas completas coincide exactamente con su pareja original y coinciden 17 de las 40 tasas redondeadas de detección. La semilla por tarea incluye la edición, la longitud del nombre del modelo, λ y el índice de repetición. Como control, se repitieron con dos procesos las corridas 0 y 1 de cada una de las veinte combinaciones. Las 40 coincidieron exactamente con la ejecución local de siete procesos y ninguna coincidió íntegramente con el archivo original. En esa muestra cambiar los procesos no explica la discrepancia.

## Prueba del recitado histórico

Se ejecutó también el programa base completo, con los 100 intercambios de cada edición. Coincidieron los resultados de identificación (78 de 83 en D1, 77 en D2), el glosario (39,5 % frente al 14,4 % de referencia en ambas), las listas y el antiguo recuento de numerales. La comparación de vecinos sí registró diferencias. El conteo de pares requiere exactamente un vecino compartido.

| Contraste | Pares de referencia | Pares locales | p de referencia | p local |
|---|---:|---:|---:|---:|
| D1 completa | 1.158 | 1.158 | 0,337 | 0,356 |
| D1 estricta | 1.004 | 996 | 0,465 | 0,455 |
| D2 completa | 1.257 | 1.256 | 0,337 | 0,356 |
| D2 estricta | 1.078 | 1.077 | 0,614 | 0,604 |

Ni una ejecución ni la otra detectan un exceso claro de similitud por compartir exactamente un vecino. No se probó la ausencia de dependencia lingüística. El 39,5 % mide palabras previstas cerca de apariciones cubiertas por un glosario. La comparación [de numerales](diferenciaNumerales.md) explica por qué la sección 3.3 conserva el análisis de R205.

## Reproducción

En [la revisión b53cd97](https://github.com/rodrigoioyz/RongoRongo/tree/b53cd97ea751864299773fd9ce45ccf4bf0cad4f) el SHA-256 de `experimentos/Viento_lluvia.js` es `2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d`. Las huellas de los dos JSON de simulaciones constan en sus respectivos agregados. Los scripts de origen son `pruebas_metoro.py` (SHA-256 `f8f2382829994ae2166bd0e24a389c3363f6019f8c2eaf03c6d026a2cbfaa3a1`) y `sensibilidad_vecinos.py` (`8c6e85a87b8f87d1f3e5a19d93b433863da27523aa38962487fdb192ac943c23`).

- `node mamari/auditarVecinos.js` verifica los registros agregados publicados para ambas series de corridas.
- `node mamari/auditarVecinos.js ruta/al/resultados_sensibilidad.json` recalcula los 40 resúmenes desde las 800 filas del archivo de referencia. También acepta el archivo de la repetición local por su huella. Los dos archivos de corridas individuales y los programas Python de origen se conservan fuera del repositorio.
- Para obtener la referencia rápida en un entorno que disponga de ambos programas, situarlos en la misma carpeta y ejecutar desde la raíz del repositorio con esa carpeta en la ruta de importación.

```python
import sensibilidad_vecinos as sv
for e in (0, 1):
    lineas, idf = sv.preparar(".", e)
    estadisticos, _ = sv.pm.efecto(sv.pm.CONFIG, lineas, idf)
    print(e + 1, sv.aumento(estadisticos))
```

Las diferencias pequeñas entre umbrales pueden cambiar un recuento entero. En una futura ejecución conviene guardar estos cuatro números sin redondear, las asignaciones de cada segmento y el entorno junto con las simulaciones. Los resultados describen dos modelos concretos de dependencia local. No permiten determinar si Metoro leía frases.
