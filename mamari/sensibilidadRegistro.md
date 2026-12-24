# R221 · ¿Qué puede detectar la prueba si solo comparamos Tahua y Aruku-Kurenga?

24 de diciembre de 2026 · [Programa](auditarRegistro.js) · [Resultados compactos](controlRegistro.json) · [Criterio de R211](calibracionMetoro.md) · [Comparación con R218](empatesRegistro.md)

**Se recuperaron las 96 tasas de detección publicadas a partir de los 640 recitados simulados del archivo por registro.** El ensayo con las dos primeras tablillas tiene poca sensibilidad a algunas formas de dependencia. Una frecuencia baja de detección impide interpretar un resultado negativo como ausencia de contexto.

## Qué se repite y qué cambia

El archivo contiene dos ediciones, dos mecanismos de generación, cuatro niveles de dependencia y 40 repeticiones por combinación. Cada recitado aporta el contraste general y el de los pares internos a cada bloque, en versión completa y estricta. Se miden varias cosas sobre la misma simulación. Para las filas generales, los aumentos de las dos versiones, antes y después del intercambio, coinciden exactamente con los **2.560 valores** correspondientes de la serie histórica de R210, omitiendo λ = 1. Estas 640 corridas forman parte de las 800 anteriores.

Para cada edición, modelo, versión, conjunto y nivel se calcula el percentil 95 por interpolación lineal de los 40 aumentos posteriores al intercambio. Se cuenta cuántos de los 40 aumentos simulados superan estrictamente ese umbral. Como comprobación alternativa se agrupan los 80 aumentos simulados con λ = 0 para la misma edición, conjunto y versión. Con λ positivo se exige superar el cuarto mayor de esos 80 valores. Se verifica también mediante el rango con corrección de una unidad de R211.

## Solo pares de A y B

Las celdas son extremos de las cuatro combinaciones de edición y versión. Cada cifra cuenta detecciones en 40 simulaciones.

| λ | Anterior, umbral por celda | Anterior, rango | Cualquiera, umbral por celda | Cualquiera, rango |
|---|---:|---:|---:|---:|
| 0 % | 3–8 | — | 0–2 | — |
| 25 % | 4–13 | 5–7 | 4–6 | 1–7 |
| 50 % | 21–24 | 24–32 | 7–13 | 9–13 |
| 75 % | 34–40 | 40 | 22–29 | 14–33 |

La tasa exacta de 29 sobre 40 es 72,5 %. El valor 0,72 del archivo es la proporción redondeada con dos decimales. Para λ = 75 % y lado aleatorio, la regla alternativa produce 33, 30, 20 y 14 aciertos, respectivamente, en D1 completa, D1 estricta, D2 completa y D2 estricta. El intervalo 25–36 publicado en R211 corresponde a **todas** las tablillas. Al usar esa misma regla con A y B el intervalo se amplía a 14–33.

Los rangos describen el comportamiento de dos simuladores y dos reglas de decisión. No son intervalos de confianza. El cambio de regla afecta tanto a la naturaleza del control como al número de ejemplos para establecer el umbral. No se ha medido la sensibilidad del protocolo de reentrenamiento por período de R218 con estas simulaciones.

## Reproducibilidad

El archivo externo `resultados_registro.json` tiene SHA-256 `8da9f4207f64ba1585775eecb3f2d73f97efdaed745a4d3e7bfbc9a9d420405e`. El segundo insumo es `resultados_sensibilidad.json` de [R210](sensibilidadMetoro.md). Desde la raíz se puede ejecutar `node mamari/auditarRegistro.js RUTA_AL_REGISTRO RUTA_A_LA_SERIE_800`. Con un solo argumento se omite el cotejo de las series. Sin argumentos se comprueba la coherencia del resumen archivado. El repositorio conserva los agregados, sin publicar los archivos privados recibidos.

Se recalcularon los 96 promedios y las 96 tasas. En la columna `tan_bajo` el valor de Metoro solo aparece con tres decimales. Se calculan los recuentos extremos compatibles con ese redondeo. En 71 filas el recuento queda determinado y en las 25 restantes solo se comprueba que pertenece al intervalo posible. Los 200 valores de permutación de cada contraste histórico no están en el JSON. Sus valores p se distinguen de las simulaciones de sensibilidad.
