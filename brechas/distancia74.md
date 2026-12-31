# B811 · La propuesta de ahu y la distancia entre el ave y 004

31 de diciembre de 2026 · [Antecedente inmediato](ave74.md) · [Programa](distancia74.cjs) · [Totales](distancia74.tsv) · [Ventanas](distanciaCasos.tsv) · [Grupos intermedios](intermedios74.tsv) · [Bordes](bordesIguales.tsv)

[Barthel 1958, p. 290, nota 5](https://kohaumotu.org/Rongorongo/Barthel/Barthel_259-291.pdf#page=33) propone *ahu* para 004 en dos pasajes, Rb7 y Qv3. En R escribe 606.74 en esa nota y 606.74f en el repertorio. En Q escribe 607.74f y hay otro grupo antes del 004. En su interpretación, los dos 004 podrían recibir la misma palabra con distinta distancia respecto del ave. Esa propuesta permite formular una prueba de posición sin adoptar la traducción de la nota.

| Lugar | Grupo con 074 | Primero | Segundo | Tercero |
|---|---|---|---|---|
| Ab7#11 | 606.074af | **004** | 600f | 004ax.074a |
| Rb7#26 | 606.74f | **4** | 771 | **4** |
| Qv3#34 | 607.74f | 69.10.578a | **4** | 69b |
| Qr8#41 | 607.74f | 34d | 670.10 | 74 |

Con la regla «tras 606 viene 004 y tras 607 hay un grupo intermedio antes de 004», **Qr8 falla**. En RRC se ven [Qr8-041](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr8-041.png), [Qr8-042](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr8-042.png) y [Qr8-043](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr8-043.png). El cuarto lugar también impide usar la presencia de 004 en cualquiera de las dos posiciones como propiedad obligatoria de las dos clases de ave.

En T se comparan solo los 100 de 107 finales en 074 que tienen los dos grupos siguientes disponibles. Tres llevan inmediatamente un 004 y otros tres lo llevan en la segunda posición. Los tres añadidos son Aa4#73, Ab7#15 y Qv3#34. Para 050 se pasa de uno a dos por Hv11#51 con 50bt. Ra4 tiene sucesor inmediato pero queda fuera de este cálculo porque el segundo es dudoso. D1 coincide. D2 añade también dos 004 en la segunda posición de otros contextos. La regla flexible incorpora casos que nada tienen que ver con el ave. Los números miden el alcance de la regla, no la probabilidad de una coincidencia casual.

### Qué hay entre el ave y el 004 de Q

En RRC, [Qv3-033](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qv3-033.png) va seguido de [Qv3-034](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qv3-034.png), [Qv3-035](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qv3-035.png) y [Qv3-036](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qv3-036.png). La división es 600.w.74 — **69.10.200.200.69** — 4 — 69. Con esa división los bordes inmediatos de 004 son dos 069 si se permiten componentes dentro del grupo anterior. T escribe 69.10.578a a la izquierda y 69b a la derecha. La aparente simetría depende de cómo se descompone 578. No se debe borrar todo lo que hay entre 607.74f y 004 como si fuera una variante de postura.

En T solo se registran cuatro grupos que contienen 578. En dos de ellos, Ab7#20 y Pv3#3, el 004 aislado está a la izquierda. En Qv3#35 está a la derecha. En Hv12#11 precede 4.64a y falta un sucesor utilizable. La coincidencia de Pv3 y Qv3 en lo que sigue a este tramo permite examinar el orden por separado. Este seguimiento es exploratorio.

Ejecutar `node brechas/distancia74.cjs cotejo --verificar`. En la tabla de ventanas, cero significa que el grupo existe y no es un 004 ni un 050 aislado. NA indica que no hay grupo disponible en el mismo tramo. En la tabla de bordes RRC se conserva el último componente literal a la izquierda y el primero a la derecha para comprobar igualdad.
