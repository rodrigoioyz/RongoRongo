# B715 · ¿Se puede predecir la unión gráfica en otra pieza?

[Plan fijado en B712](plan.md) · [Programa](union.cjs) · [Resultados por unidad](union.tsv) · [Promedios](resumenUnion.tsv) · [Ab2, Qr8 y Qv4](casosUnion.tsv)

**El modelo por parejas falla el criterio prefijado.** Mejora sobre la tasa constante, pero pierde en promedio frente a las tendencias de cada extremo por separado. La diferencia importa porque aprender que ciertas figuras suelen combinarse basta para explicar parte de los aciertos.

| Reserva | Pares evaluados | Sin antecedente | Error por pareja | Constante | Por extremos | Supera a ambas |
|---|---:|---:|---:|---:|---:|---:|
| Familias de T | 12 290 | 6 922 | 0,151008 | 0,203458 | 0,138820 | 3/11 |
| Familias de T sin cruce | 12 290 | 6 954 | 0,151713 | 0,203461 | 0,138906 | 3/11 |
| Objetos adicionales de D2 | 301 | 139 | 0,123178 | 0,154193 | 0,112982 | 3/9 |

Un error menor es mejor. Se retira una familia a la vez, agrupando G/K y H/P/Q. En la segunda fila se excluye todo par de entrenamiento que toque una ventana de seis bases compartida con la reserva y con al menos cuatro distintas. No se unen los extremos que dejan las exclusiones. En la tercera fila el entrenamiento es siempre T. No se detectan esas ventanas compartidas con los diez códigos adicionales de D2. W no ofrece un par evaluable. J aporta uno solo. Las unidades pequeñas pesan igual que las grandes según el plan. Las ediciones y familias ya se habían estudiado. La prueba mide transferencia interna entre textos y ediciones.

## Qué se sostiene en la fórmula

Control exploratorio posterior al cálculo global. La exclusión de seis no basta para aislar una secuencia de cuatro. Se retiran **A y H/P/Q juntas** y, en un segundo paso, todas las apariciones de 306–003–028–095 en lo que queda, aquí Rb1. En la tabla, cada fracción cuenta cuántas uniones hay entre los encuentros del par de números. Las letras no intervienen.

| Par | Sin A/H/P/Q | Además sin la fórmula de Rb1 |
|---|---:|---:|
| 306–003 | 10/10 | **9/9** |
| 003–028 | 0/1 | Sin casos |
| 028–095 | 1/1 | Sin casos |
| 095–300, 095–073, 300–074 y 073–001 | Sin casos | Sin casos |

Quedan Ca13#4, Bv4#23, Ra1#7, Ev1#8 y #11, Sa1#12, Sa2#29, Sa5#35 y Sa6#6. Son nueve campos en cinco piezas. Ninguno conserva la letra específica de 003a. El resultado apoya la agrupación de **las bases** 306 y 003 en esta edición. La evidencia independiente para separar 003 de 028 y unir 028 a 095 se agota al excluir Rb1. No se determina una frontera de palabra, ni por qué alternan 300.074fy y 073f. [Serie y grafías](../signo028/README.md).

## Cómo leer los archivos

Cada enlace contiguo en un tramo válido de [B714](red.md) recibe 1 si pertenece al mismo campo, 0 en otro caso. Si hay s uniones en n ejemplos de entrenamiento, la probabilidad es (s + 2p)/(n + 2), con p igual a la proporción global de uniones de ese entrenamiento. La referencia marginal promedia las dos probabilidades suavizadas del número izquierdo en esa posición y del derecho en la suya.

Los pares inéditos se marcan como abstenciones y aportan al error la tasa constante de respaldo. Se calcula el error cuadrático medio por unidad, luego se promedian las unidades con datos. Para contar errores discretos se usa un corte superior a 0,5. Las columnas de respaldo separan los errores de los pares inéditos. Los casos locales no se suman al contraste.

Ejecutar `node brechas/union.cjs DATOS --verificar` con las [entradas de B710](../signo028/metodo.md). Añadir `--detalle` para inspeccionar las probabilidades por posición.
