# B480 · Cinco menciones de *ika* y un sexto lugar sin ella en Tahua

29 de diciembre de 2026 · [Programa](anclasSerieHP.js) · [Bloques y controles](anclasSerieHP.json) · [El doble 711 en Cb14](pecesSerieHP.md)

**Al alinear seis repeticiones de Aa7 por señales distintas del pez, los cinco primeros bloques contienen 710 o 711 donde se oye *ika*. El sexto cambia a 049 y desaparece *ika*.** Este contraste apoya la asociación con peces de la familia gráfica. No determina qué especie, referente ni palabra se escribió en Hv9.

## Cómo se situaron los bloques

La [prueba anterior sobre seis grupos](../experimentos/Prueba_seis_grupos.js) examinó otros elementos del pasaje. Se conservan la línea y sus dos versiones. El criterio de esta prueba es el siguiente.

1. Buscar en las 83 líneas el par de componentes gráficos 080 – 004 y los segmentos cuyo final es *pipiri te hetu* (370, 3, 184). Aa7 es la única con seis de cada tipo. Se emparejan por orden sin usar ningún pez. No se presupone que 080 o 004 se pronuncien de esa manera.
2. Retroceder tres componentes desde 080, pasando dos posiciones que aquí ocupan 002 o 020. En la voz, antes del segmento con *pipiri*, retroceder por *maharoga* si aparece y por *maitaki*, siempre presente. Leer el segmento inmediatamente anterior a *maitaki*.
3. Comparar el reparto de 710 y 711 con *ika* y registrar por separado *tui*. No se presupone sinonimia entre 710 y 711. Se presentan también los resultados con 711 solo.

| Orden | G de 080 en D1 / D2 | Grupo de interés en D1 | W de *pipiri* | W anterior a *maitaki* | *ika* | *tui* |
|---:|---|---|---:|---:|---|---|
| 1 | 18 / 19 | 254.711 | 24 | 21 | Sí | Sí |
| 2 | 25 / 26 | 386.710 | 34 | 31 | Sí | Sí |
| 3 | 37 / 37 | 386.711 | 46 | 43 | Sí | Sí |
| 4 | 49 / 49 | 256b.711 | 59 | 56 | Sí | No |
| 5 | 59 / 59 | 254c.060a.711 | 72 | 70 | Sí | Sí |
| 6 | 71 / 70 | 049f tras 256b | 84 | 82 | No | No |

[Recitado de Aa7, Barthel, pp. 188–189, referencias marginales 218–220](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=20) y [transcripción con letras](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json). Los dos casos más informativos son el 2 y el 3. Comparten 386 y *tui* con *ika* pese a cambiar el número final. En el cuarto se oye *hanau* con *ika*. En el sexto también aparece *hanau* un segmento antes del examinado. La alusión a peces puede coexistir con otras expresiones.

## Robustez y límites

Si se usa una distancia estricta de tres en ambos lados, el quinto caso se pierde porque las dos últimas repeticiones carecen del segmento de *maharoga*. El acuerdo es 4/6 con 711 y 5/6 agrupando 710 y 711. El JSON muestra las dieciséis combinaciones de distancias de uno a cuatro para cada criterio. Ninguna distancia fija logra seis aciertos con algún pez presente. Al usar los dos segmentos previos a distancia dos y tres, o la regla de *maitaki*, el resultado es 5/6 con 711 y 6/6 con ambos. Las otras cinco rotaciones de la ventana ampliada dan 4/6 con ambos. Esto equivale a situar correctamente **una sola ausencia** y no a seis confirmaciones independientes.

Se trata de un ajuste exploratorio a una línea conocida. La regla se afinó al examinar el quinto caso y no se presenta como predicción ciega. El valor del control es separar la alusión común al pez de la acción concreta. *Tui* también aparece con 710 y falta con un 711. Ni la acción de ensartar ni el número de peces se recuperan automáticamente del número de signo. No se transfiere a H la lectura del encabezamiento ni se trata a Metoro como informante de H.

Ejecutar `node cotejo/anclasSerieHP.js --verificar`.