# R222 · Separar el efecto del entrenamiento, los empates y el procesador

24 de diciembre de 2026 · [Ensayo independiente](contrastarRegistro.py) · [Resultados](empatesRegistro.json) · [Prueba por registro](sensibilidadRegistro.md) · [Protocolo anterior](vecinosPorPeriodo.md)

**El cambio de algoritmo altera algunas asignaciones aun usando el mismo equipo.** Al comparar los candidatos con nueve decimales, la versión de referencia y la rápida producen el mismo recorrido en las dos ediciones del recitado histórico. Al desactivar las instrucciones avanzadas de NumPy disponibles aquí, no se observaron cambios adicionales.

## Por qué aparecen dos rangos de p para A y B

En [R218](vecinosPorPeriodo.md) se reentrenó el modelo dentro de cada par de tablillas. Al evaluar A solo intervenía B en el entrenamiento, y viceversa. Se recalcularon las frecuencias y se hicieron 100 intercambios. El ensayo de registro conserva el análisis de las cuatro piezas y separa las parejas por procedencia. Su archivo declara 200 intercambios. Se ensayó esta segunda reconstrucción con las funciones rápidas anteriores, reservando cada tablilla y conservando las frecuencias globales. Para A se entrena en B, C y E. Para B se entrena en A, C y E.

| Muestra de A y B | R218, pares y aumento | Archivo de registro, pares y aumento | Reconstrucción global local | p de R218 | p del archivo |
|---|---|---|---|---:|---:|
| D1 completa | 315 · 0,013 | 316 · 0,023 | 316 · 0,022 | 0,347 | 0,577 |
| D1 estricta | 304 · 0,031 | 298 · 0,025 | 297 · 0,025 | 0,277 | 0,642 |
| D2 completa | 350 · 0,016 | 346 · 0,057 | 346 · 0,057 | 0,911 | 0,498 |
| D2 estricta | 338 · 0,025 | 327 · 0,065 | 327 · 0,065 | 0,921 | 0,512 |

La reconstrucción global recupera en D2 los recuentos y aumentos redondeados de todas las muestras y en D1 los correspondientes a C y E. La inclusión de Cb1 también importa. Con Cb1 se obtienen 445 y 500 parejas en la versión completa de C y E, como en el archivo. Sin Cb1 se obtienen 422 y 490 manteniendo el mismo entrenamiento. En R218 Cb1 se reservó antes de entrenar.

Los valores p de la columna final proceden de los doce resúmenes recibidos. El control comprueba los estadísticos observados, sin reconstruir la secuencia exacta de los 200 intercambios del programa nuevo. No conviene elegir uno de los dos rangos ni promediarlos. Ninguno proporciona evidencia clara de un aumento en las dos primeras tablillas. El análisis que conserva las cuatro piezas aún aprende de C y E, por lo que R218 sigue siendo útil para comprobar qué ocurre excluyendo por completo esas fuentes.

## Control con la misma matriz, equipo e instalación

Se emplearon los dos módulos históricos de [R210](sensibilidadMetoro.md), NumPy 2.3.5 y las 83 líneas. La referencia estima y acumula las probabilidades con bucles. La rápida vectoriza parte del entrenamiento y modifica la suma de las probabilidades. Se comparó cada ruta de 4.224 segmentos, tanto con la resolución original como con una regla de desempate reconstruida. Al elegir cada predecesor y el estado final se comparan los valores redondeados a nueve decimales y se toma el primer máximo. La suma conserva el valor original del candidato elegido.

| Medición | D1 | D2 |
|---|---:|---:|
| Segmentos con asignación diferente entre implementaciones, comparación original | 8 | 3 |
| Segmentos distintos entre implementaciones, comparación a nueve decimales | 0 | 0 |
| Segmentos que cambian al redondear en la versión rápida | 12 | 6 |
| Cambio al retirar AVX, AVX2, F16C y FMA3 en NumPy, versión rápida sin redondear | 0 | 0 |
| Cambio al retirar esas instrucciones, versión rápida con nueve decimales | 0 | 0 |

Con nueve decimales las dos implementaciones dan estos aumentos, redondeados a seis cifras.

| Edición | Completa | Estricta |
|---|---:|---:|
| D1 | 0,035696 | 0,028252 |
| D2 | 0,035935 | 0,022832 |

La coincidencia de los cuatro aumentos a tres decimales con los comunicados respalda la utilidad de estabilizar los empates. No identifica la causa exclusiva de la diferencia entre dos computadores. El control local cambia las instrucciones que NumPy puede seleccionar dentro de un proceso, sin sustituir el procesador ni todas las bibliotecas. Tampoco equivale a repetir las 800 simulaciones o a recalcular valores p con el nuevo criterio.

## Reproducción

Desde la raíz ejecutar `python mamari/contrastarRegistro.py CARPETA_MODULOS_R210`. Se requieren los originales de `pruebas_metoro.py` y `sensibilidad_vecinos.py` de R210. El programa verifica sus huellas antes de cargarlos. Los dos procesos de prueba solo modifican sus propias variables de entorno. La opción de nueve decimales se implementó por separado sobre esos módulos. No se modificaron los originales ni se sustituyeron los resultados históricos. El archivo de salida identifica las extensiones disponibles, los recuentos y los aumentos para cada ejecución.
