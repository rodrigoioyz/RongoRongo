# R048 · Lo que falló y lo que se conservó

[Predicción registrada en R047](protocolo.md) · [Programa](contraste.js) · [Salida](resultado.json)

**La fórmula oral estricta se encontró una vez.** La secuencia gráfica 670–008–078–711 se conserva tres veces en Ca7. En [la versión XXII del recitado](https://forschungskontor.hier-im-netz.de/8-Alt-Rapanui%20V8-1.4.pdf#page=53), la palabra *rima* cambia de posición o desaparece. W numera los segmentos orales y G los grupos gráficos, empezando por uno. El emparejamiento por orden de esta tabla es exploratorio.

| Tramo | G en D1 | G en D2 | W | Distribución oral | ¿Cumple? |
|---|---|---|---|---|---|
| I | 10–11 | 10–11 | 6–7 | *ahi* en W6. *rima* e *ika* en W7. | No |
| II | 19–20 | 19–21 | 17–18 | *ahi* en W17. *ika* en W18. Falta *rima*. | No |
| III | 28–30 | 29–31 | 27–28 | *ahi* y *rima* en W27. *ika* en W28. | Sí |

## Resultado con las reglas originales

- La predicción de tres falla. La alternativa de dos de D1 falla también. El error absoluto es dos y uno, respectivamente. Se mantiene sin resolución el contraste entre los dos modelos fijados.
- En D2 solo hay una unión completa y el total acierta por coincidencia. La única unión corresponde al primer tramo y el único estribillo estricto al tercero. La agrupación editorial no explica qué tramo cumple la condición.
- La prueba de *manu* no es evaluable bajo la condición inicial. No se encontraron tramos completos ni pares orales estrictos en las otras 80 líneas con voz. En las 161 y 255 líneas restantes de los inventarios D1 y D2 tampoco se encontró el tramo gráfico completo. Las dos ediciones comparten fuentes.

**Corrección de R052.** Antes figuraban 294 líneas adicionales en D2. Las caras de B y E se rotulan con a/b en el inventario y r/v en los datos con voz. Eso duplicaba 39 líneas en el control de cobertura. Tras unificar las etiquetas y comprobar el sentido de Ev, quedan 338 − 83 = 255. No cambió ningún caso positivo.

## Exploración posterior al error

Si se retira *rima* como requisito y se conserva *ahi* seguido de *ika* en la unidad siguiente, aparecen tres pares. No se ha transformado el fallo original en un acierto. El emparejamiento por orden sugiere una articulación recurrente. No hay *manu* en ninguno de los dos intervalos, tampoco en el que se esperaba por 600. En Ca7 la forma recitada contiene *tagata* cerca de esa posición. No permite leer 600 como *tagata*.

La forma abreviada da tres casos adicionales en Tahua, Aa3 W55–56, Aa4 W57–58 y Aa5 W70–71. Esas líneas ya se eligieron con la voz a la vista. No son una muestra ciega.

## Nueva pregunta registrada para R049

¿Se conserva en estos tres pasajes de Tahua un núcleo gráfico más corto? Antes de mirar sus entornos gráficos, se fija una prueba de los extremos de la secuencia de Mamari. Para cada par, buscar 670 seguido por 711, con cero, uno o dos componentes intermedios en la línea, admitiendo uniones. No se cruzan componentes 0 ni líneas. El centro de los dos grupos gráficos debe caer a una distancia de hasta 0,08 de la longitud de la línea respecto del centro proporcional del par oral. Los centros de las unidades se calculan en sus propias escalas. Se exige presencia en los tres pares en ambas ediciones para conservar la regla general. Se informarán también los extremos aislados en esa ventana, y se comparará con todas las posiciones adyacentes posibles de dos unidades orales en cada línea. Es un control descriptivo de localización, sin independencia entre posiciones solapadas.

## Reproducción

Desde la raíz, ejecutar `node mamari/contraste.js`. El programa lee las matrices incluidas en [Viento_lluvia.js](../experimentos/Viento_lluvia.js) sin ejecutar ese análisis. Las unidades orales son las que conserva el proyecto. Los identificadores se comprueban en [Ca6](https://kohaumotu.org/rongorongo_org/metoro/ca06.html) y [Ca8](https://kohaumotu.org/rongorongo_org/metoro/ca08.html). En Ca7, la transcripción gráfica de referencia corresponde a [la serie publicada](https://kohaumotu.org/rongorongo_org/mamari/ca0708.html). Los números de glifos y los índices internos de palabras son sistemas distintos.
