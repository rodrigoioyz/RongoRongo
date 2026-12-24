# ¿Se conserva el contexto al cambiar de cabeza?

**R225–R227 · 24 de diciembre de 2026**

[Auditoría y pasajes](cotejo.md) · [Programa](transferencia.py) · [Resultados por edición](transferencia.json)

**La terminación común no predice de manera general los vecinos en otra pieza.** El mismo código completo sí tiene vecinos más parecidos de lo esperado. Se mantienen los códigos separados mientras se investigan posibles variantes concretas. Esta prueba utiliza las matrices escritas sin recurrir a Metoro.

## R225

### Cómo se hizo la comparación

Para 254, por ejemplo, se toma el grupo anterior y el siguiente en cada línea que lo contiene. Se compara ese perfil con el de 354 en piezas distintas. Se repite para todas las parejas elegibles, incluyendo las que jamás aparecen como sustitutas en las copias. También se contrasta qué ocurre cuando solo comparten una de las cifras finales.

1. En el análisis principal se conservan P y G en representación de H/P/Q y G/K, como en [R223](cotejo.md#r223). Las piezas se distinguen por la inicial de la línea. Se usan las filas de ambas matrices por separado.
2. Cada aparición de un código de 200 a 699 aporta hasta un voto por lado. Se divide el voto por igual entre los componentes legibles del grupo contiguo. Se distinguen izquierda y derecha en el orden de la transcripción. Se excluyen 0 y 999, sin saltar grupos vacíos ni cruzar líneas. Los componentes del propio grupo quedan fuera.
3. Se exige contexto en al menos dos piezas por código. Se normaliza cada vector de frecuencias por su longitud euclídea. Para cada pareja de códigos se promedia el coseno de los perfiles entre todas las combinaciones de piezas **distintas**. Cada pareja de códigos pesa lo mismo en la media final.
4. Se permutan 9.999 veces los perfiles completos dentro de la misma centena y franja de apariciones (2–3, 4–7, 8–15 y sucesivas potencias de dos). Cada permutación es común a todas las parejas. Así se preserva la reutilización de códigos. Un estrato con un solo código permanece fijo. La cola superior incluye los empates con tolerancia de 10⁻¹² y suma la observación a los sorteos.
5. El control compara cada código consigo mismo en otras piezas y baraja solo el segundo lado. En los demás contrastes se barajan los dos lados con la misma asignación. El ajuste de Holm se aplica por edición a las nueve comparaciones principales, con análisis de sensibilidad aparte. Las ediciones no constituyen réplicas independientes.

### Comparación principal

Se muestran los valores p unilaterales sin ajuste. La columna «pares» cuenta parejas distintas de códigos. «Íntegro» contrasta un código con el mismo código. «Final» exige dos cifras iguales. «Decena» exige unidades distintas y «unidad» exige decenas distintas.

| Series y coincidencia | Pares D1 / D2 | Coseno D1 / azar | Coseno D2 / azar | p D1 | p D2 |
|---|---:|---:|---:|---:|---:|
| Control íntegro | 198 / 198 | 0,04474 / 0,02747 | 0,04770 / 0,02673 | 0,0001 | 0,0001 |
| 2xx con 3xx · final | 32 / 33 | 0,03188 / 0,03202 | 0,03187 / 0,02916 | 0,4873 | 0,2294 |
| 2xx con 3xx · decena | 206 / 212 | 0,03063 / 0,03023 | 0,02728 / 0,02820 | 0,4184 | 0,6850 |
| 2xx con 3xx · unidad | 219 / 218 | 0,03022 / 0,02931 | 0,02647 / 0,02752 | 0,3097 | 0,7152 |
| 2xx con 6xx · final | 17 / 17 | 0,03199 / 0,03740 | 0,03224 / 0,03623 | 0,8353 | 0,7353 |
| 2xx con 6xx · decena | 145 / 141 | 0,03059 / 0,03330 | 0,03105 / 0,03263 | 0,8536 | 0,7231 |
| 2xx con 6xx · unidad | 166 / 165 | 0,02896 / 0,03041 | 0,02653 / 0,02937 | 0,7486 | 0,9108 |
| Todas las centenas distintas · final | 205 / 208 | 0,02685 / 0,02698 | 0,02572 / 0,02591 | 0,5135 | 0,5324 |
| Todas las centenas distintas · decena | 1.447 / 1.463 | 0,02411 / 0,02485 | 0,02307 / 0,02414 | 0,7828 | 0,8922 |
| Todas las centenas distintas · unidad | 1.692 / 1.703 | 0,02612 / 0,02538 | 0,02475 / 0,02433 | 0,1690 | 0,2799 |

En cada edición quedan ocho códigos fijos. Entre 2xx y 6xx, 200–600 tiene ambos extremos fijos y no aporta variación a la prueba del final. Las nueve p ajustadas valen 1 en ambas ediciones. El control acredita sensibilidad a la identidad completa. Con pocas parejas se pueden perder efectos menores o limitados a determinados dibujos.

## R226

### Separar una postura de una terminación numérica

La [tabla de códigos](https://www.kohaumotu.org/rongorongo_org/corpus/codes.html) describe explícitamente las posturas 0–6 y las manos 1–6 en 2xx y 3xx. Al restringir el análisis y las permutaciones a esas categorías quedan 43 y 42 códigos. Hay 15 parejas con ambas cifras comunes en cada edición.

| Contraste restringido | Pares D1 / D2 | p D1 / D2 |
|---|---:|---:|
| Final completo | 15 / 15 | 0,3434 / 0,1580 |
| Misma postura, distinta mano | 62 / 62 | 0,7293 / 0,9741 |
| Misma mano, distinta postura | 61 / 58 | 0,2179 / 0,3239 |

La coincidencia de postura por sí sola no destaca. El contraste 2xx–6xx de R225 es numérico. La regla para cabeza, postura y mano tiene un ámbito documentado más limitado.

### Qué ocurre al cambiar las reglas

| Cambio frente a R225 | Códigos D1 / D2 | p para final común entre 2xx y 3xx, D1 / D2 |
|---|---:|---:|
| Excluir por completo H, P, Q, G y K | 160 / 160 | 0,7979 / 0,5654 |
| Exigir al menos cinco apariciones | 108 / 109 | 0,0456 / 0,1618 |
| Usar componentes inmediatos, incluso dentro del grupo | 198 / 198 | 0,0304 / 0,0183 |
| Permutar sin franjas de frecuencia | 198 / 198 | 0,2110 / 0,1036 |
| Usar todas las piezas, agrupando H/P/Q y G/K por familia | 209 / 212 | 0,4738 / 0,2984 |
| Usar solo componentes contiguos del mismo grupo | 98 / 101 | 0,1085 / 0,0307 |

Con componentes contiguos aparecen señales nominales. La propia segmentación del dibujo puede influir en esa medida. Ningún contraste de rasgos supera Holm al 5 % dentro de su variante y edición, incluso antes de considerar la búsqueda entre variantes. Se ajustan tres comparaciones para el recorte anatómico y nueve para cada otro diseño. El control de identidad queda aparte.

## R227

### ¿Y si solo importan los sustitutos reales?

Se seleccionan todas las parejas de figuras de [R224](cotejo.md#r224) a partir de H, P, Q, G y K. Se reconstruyen los perfiles y las franjas usando exclusivamente las demás piezas. Se conserva el requisito de dos piezas por código. Aquí se contrasta un conjunto elegido por sustitución frente a códigos de la misma centena y frecuencia comparable. La pregunta difiere de la comparación global del inventario original, que incluye otros rangos, un coseno ponderado y otra regla de selección.

| Conjunto en 200–699 | Pares D1 / D2 | p D1 / D2 | p Holm D1 / D2 |
|---|---:|---:|---:|
| Todas las sustituciones evaluables | 19 / 22 | 0,0706 / 0,1088 | 0,2118 / 0,2176 |
| Se conserva la centena | 15 / 15 | 0,1523 / 0,0624 | 0,3046 / 0,1872 |
| Se conserva la terminación | 3 / 5 | 0,2364 / 0,8823 | 0,3046 / 0,8823 |

Para la última fila se pueden evaluar 400–600, 430–630 y 431–631 en ambas ediciones. D2 añade 200–300 y 220–320. Los dos extremos de 400–600 quedan fijos en sus franjas. **Solo dos y cuatro parejas aportan variación**. Al excluir también Mamari, el valor p sin ajustar por final común es 0,0634 y 0,5043. Al retirar solo la pareja 280–290 de la primera fila, manteniendo Mamari, es 0,0880 y 0,1588.

El siguiente cotejo con más interés es el de los dibujos de 430/630 y 431/631 en los [lugares localizados](cotejo.md#dónde-se-mantiene-la-terminación). Se debe fijar en imágenes, antes de consultar los números, qué cambia en la cabeza y en el trazo inferior. Así se distinguirá la convención del catálogo de los rasgos observables en cada testigo. Estas pruebas dejan abierta la posibilidad de variantes puntuales y de partes con función interna sin contexto externo propio.

## Reproducción

Desde la raíz, con Python 3.12 y NumPy 2.3.5 en la ejecución de referencia, se puede verificar todo el cálculo nuevo con el primer comando o escribir otra copia con el segundo.

```sh
python inventario/transferencia.py --verificar
python inventario/transferencia.py --salida replica.json
```

El programa lee las matrices sin ejecutar JavaScript. El argumento opcional `--referencia RUTA` coteja los tamaños, cobertura, centros y las listas de parejas y lugares del inventario recibido o corregido. El módulo externo y el JSON de origen son innecesarios para las pruebas nuevas. El cálculo de los valores p originales de R223 pertenece a la réplica del programa recibido.

En el [JSON](transferencia.json), `paralelos.misma_terminacion` agrupa lugares por pareja y lista línea, grupo y código. Las filas de `finales` y `detalle` contienen ambos códigos, sus dos frecuencias, el coseno entre piezas y un indicador de si los dos extremos permanecen fijos. `node verificar.js` comprueba la fuente, los lugares, los recuentos y la coherencia de la salida guardada. Para repetir las permutaciones se usa Python.
