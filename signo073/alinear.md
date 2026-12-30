# B671 · Incluso admitiendo variaciones, los paralelos largos conservan la clase de 073

29 de diciembre de 2026 · [Familia f](../familiaF/README.md) · [Diseño](plan.md)

Se enmascaró el centro de cada lugar, incluidos los grupos mayores. A cada lado se permiten hasta ocho componentes y una edición. Los otros 073 no dan puntos. El mínimo registrado era de seis coincidencias entre los dos lados y al menos dos por lado.

|Comparación|Pares posibles|Al menos dos por lado|Cumplen los seis|
|---|---:|---:|---:|
|073f con 073.006|646|0|0|
|073f con 073.064|153|0|0|
|073.006 con 073.064|342|0|0|
|073f con 073f|136|1|1|
|073.006 con 073.006|703|3|1|
|073.064 con 073.064|36|0|0|

El universo de 799 combinaciones cruzadas se forma con solo 17 casos de f y 47 con mano. Muchos renglones no permiten seis coincidencias. **No son 799 ensayos independientes.** El método tampoco recupera con este umbral los cambios de mano ya conocidos en [I](../cotejo/bastonGesto.md) y [D](../cotejo/da4Gesto.md). Un cero no excluye una abreviación infrecuente.

- En Qr8#37 y Qv3#28 se conserva 003a–028x.095j–**073f**–001–057c–001. Si se admiten otras letras, Qv4#38 repite el principio con **073af** y varía más adelante. La f permanece.
- En Gr2#8 y Kr2#18 se conserva **073.006** entre 200 y 222. Al admitir otras letras entra además el siguiente par con **073V.006**. Las dos comparaciones comparten texto.
- Los dos acercamientos de f a una mano con algún apoyo bilateral pasan por **Ia13#26**, entre 011 y 027. Para obtener un número a cada lado se saltan esos dos componentes y solo se recupera 076 en ambos bordes. Los números intermedios cambian y 076 es recurrente en el Bastón.

En la [tabla de todos los pares](pares.tsv), F identifica f, S el acompañante 006, D el 064, O el resto. La columna exactas distingue los casos principales de los ampliados. Los caminos se leen desde el centro hacia el exterior. El signo igual da un punto, x consume una posición por lado sin dar punto, a o b consume solo una de las dos secuencias. Se priorizan el umbral, el menor apoyo de los dos flancos, la suma y por último el menor número de ediciones. Las columnas izq y der son máximos unilaterales.

[Programa](alinear.cjs) · [Controles y mejores intentos](alinear.json).
