# El mismo par cambia de orden y una misma cifra esconde diferencias

**B154 · 27 de diciembre de 2026** · [I12 y la propuesta de Fischer](avesYSol.md) · [Tres lados del conflicto](cotejoClases.md) · [Recortes reproducibles](calcosIdentidad.js)

Todos los detalles proceden del [calco de Thomas S. Barthel, 1958, lámina I](https://commons.wikimedia.org/wiki/File:Barthel_I.png), [PNG de 2.835 por 617 píxeles](https://upload.wikimedia.org/wikipedia/commons/5/54/Barthel_I.png), marcado como dominio público en Commons. Se verificó la huella de B75. Se conservan el orden, los márgenes adyacentes y los píxeles de la reproducción, ampliados por repetición. Son recortes de un dibujo publicado, no fotografías independientes de la madera.

## I12#56

![El pasaje del ave con un brazo elevado, el perfil de pez y la figura radial, entre los vecinos de I12](marcas/I12-aves.png)

Después del perfil estrecho de 049f se distingue un ave con la extremidad levantada, un perfil vertical de pez y una figura con centro circular y salientes. A continuación vuelve una figura con la terminación levantada. No hay una barra que separe al pez de la figura radial. El dibujo permite localizar la secuencia de [B153](avesYSol.md). No decide si la figura radial es el sol, un nombre u otra cosa. Para el artículo de Esen-Baur se comprobó el texto con las referencias a las figuras. No se dispuso de una segunda reproducción ampliada de su figura para contarla como otro control gráfico.

## Las tres parejas, con los inicios a la izquierda

**I12#13 · 440.076 – 071 – 090.** El extremo superior de 071 se abre en dos. A la izquierda del cuerpo no se ve la rama lateral prominente que aparece en la versión de I14.

![I12 con 071 y 090](marcas/I12-071-090.png)

**I10#13 · 005.076 – 600 – 090.** Al ave de frente le sigue el perfil de 090 con los extremos superiores redondeados. El inicio siguiente se ve a la derecha.

![I10 con 600 y 090](marcas/I10-600-090.png)

**I14#74 · 090.076 – 071 – 600.** En esta realización de 071 se distingue una pequeña prolongación a la izquierda. El ave remata el par.

![I14 con 071 y 600](marcas/I14-071-600.png)

## Dos controles de la última pareja

**I1#70 · 606.076 – 600 – 071.** Se invierte el orden de los dos últimos códigos respecto de I14. Es, además, un ejemplo del comienzo de I12#56 con otra continuación. Aquí 071 conserva una prolongación izquierda y la derecha sube más.

![I1 con 600 y 071](marcas/I1-600-071.png)

**I2#73 · 633.076 – 071 – 600.** En este 071 se ve el apéndice corto hacia la derecha y no la prolongación de la izquierda de I14. El perfil de 600 también merece control, en especial su extremo superior. La pareja de códigos se conserva.

![I2 con 071 y 600](marcas/I2-071-600.png)

Separar 071 solo por la presencia de la prolongación izquierda no basta para eliminar el conflicto. I12 e I2 ofrecen la opción sin esa prolongación y I10 proporciona el otro lado, si se mantiene la identidad numérica de 600 y 090. La comparación no permite garantizar una misma lectura de todas las variantes ni clasificar el apéndice como un morfema. Examinar la madera podría cambiar la clasificación.

## Qué se va a contrastar

I1 e I14 permiten una nueva búsqueda. Pedir las dos orientaciones de una misma pareja Y y Z en líneas distintas **con X.076 diferente**, sin inferir el resultado por la forma del ave. B133 mantuvo las tres bases, incluida X. Aquí X cambia por definición. Registrar las parejas reversibles, su supervivencia entre los 168 controles de B149 y cuántas tienen el mismo grupo de continuación. Para calibrar el resultado conservar por línea las frecuencias de cada grupo en Y y en Z. Usar las 999 permutaciones literales de B150, computando sobre ellas el nuevo estadístico sin repetir la optimización de clases. Descontar la pareja ya observada 071 y 600 al informar los casos nuevos. La inversión aislada no identifica a una persona.

Para reconstruir los recortes desde la raíz, ejecutar `node baston/calcosIdentidad.js Barthel_I.png`. Con `--verificar` se comparan los seis archivos sin reescribirlos. La huella del PNG fuente es `e5d118765309d84c2b35b69d0cc93fa35bc8ce88b41770db6199ce2968d9c90a`.
