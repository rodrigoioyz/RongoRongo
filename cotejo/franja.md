# B555 · El brazo sin la parte superior de la figura

29 de diciembre de 2026 · [Plan anterior al cálculo](https://github.com/rodrigoioyz/RongoRongo/blob/e782e3e432c722c68dead2807100c79fb4f1a63a/cotejo/planFranja.md) · [Cálculo](franja.js) · [Ventanas y predicciones](franja.json)

**La posición del trazo permite separar los cuatro casos de A, pero el sentido de la diferencia cambia dentro del Bastón.** En la comparación más informativa, [I4 G55 y G86](mismaLineaI.md), ambos reciben la etiqueta contraria a la de la matriz cuando se estima la regla sin I4.

Se dejaron solo dos filas, una a 40 % de la altura de la figura desde arriba y la siguiente. En cada una se conservaron las columnas entre 20 % y 50 % de esa altura medidas a partir del eje de cabeza, del lado del brazo. Se obtuvo el promedio de la distancia horizontal ponderado por la oscuridad de cada píxel y dividido por la altura. Una cifra mayor significa que la tinta en esta zona queda más alejada del eje. El cálculo ignora los píxeles de la parte superior y no sigue conexiones con los dedos. En estas dimensiones el corte no garantiza que toda la tinta sea del brazo.

## Primero el Bastón, luego las otras tres piezas

Las medianas de los diez ejemplos de I son 0,3437 para 384 y 0,3902 para 386. Se eligió la más cercana, sin ajustar la regla a la pieza de destino. Las posiciones y sus etiquetas ya se conocían.

| Pieza y grupo | D1 | Centro de tinta / H | Predicción |
|---|---:|---:|---:|
| Aa1 G63 | 384 | 0,3145 | 384 |
| Aa1 G65 | 384 | 0,3463 | 384 |
| Aa6 G53 | 386 | 0,4032 | 386 |
| Aa6 G66 | 386 | 0,4145 | 386 |
| Hv6 G18 | 384 | 0,3409 | 384 |
| Hv10 G42 | 384 | 0,3759 | 386 |
| Pv7 G60 | 386 | 0,3445 | 384 |
| Pv7 G62 | 386 | 0,3326 | 384 |
| Pv11 G47 | 384 | 0,3577 | 384 |
| Pv11 G53 | 384 | — | Ventana incompleta |

En A se aciertan las cuatro, en H una de dos y en P una de cuatro con una abstención. Son seis aciertos, tres errores y una abstención en diez posiciones. Asignar 384 a todas daría seis aciertos y cuatro errores. El total de aciertos coincide con B553, pero cambian Hv6, Hv10 y Pv11 G53. No se han sumado las dos pruebas. En A la forma coincide con el renglón y en el paralelo de Hv6 con Pv7 las tres predicciones son 384. Solo se acierta el código de H.

## Apartar cada línea del Bastón antes de estimar la regla

| Línea retirada | Mediana de 384 en las otras dos | Mediana de 386 en las otras dos | Aciertos al devolver la línea |
|---|---:|---:|---:|
| I2 | 0,3724 | 0,3678 | 0/4 |
| I4 | 0,3379 | 0,3925 | 0/2 |
| I14 | 0,3490 | 0,3655 | 3/4 |

La relación se invierte si se deja fuera I2. Es una diferencia pequeña, 0,0046 de la altura, mucho menor que el desplazamiento unitario de un píxel en esa escala. En I4 G55, 384 tiene centro en 0,4012. En G86, 386 queda en 0,3409. Allí es 384 el que proyecta el trazo más lejos, aunque las dos puntas ocupen posiciones horizontales comparables. Los tres aciertos en diez figuras proceden todos de I14. Elegir siempre 384 habría dado cinco en esas diez.

Esta prueba limita una explicación general basada en la posición de la tinta bajo la palma. No mide la anatomía del grabador, no separa el estilo del copista y no decide si existe un significado vinculado al gesto.

Ejecutar `node cotejo/franja.js --verificar`. Utiliza las bandas de [I](bandasAnchasI.json) y de [A, H y P](bandasAHP.json) ya archivadas. No hace falta descargar los calcos para comprobar el cálculo.
