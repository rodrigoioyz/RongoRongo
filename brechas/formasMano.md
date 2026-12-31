# B786 · Brazo bajo, mano abierta y mano bifurcada

31 de diciembre de 2026 · [Guía](guia69.md) · [Programa](formasMano.cjs) · [702 campos](formasMano.tsv) · [Cinco entornos](intercambioMano.tsv) · [Nueve controles de edición](controlDedos.tsv)

**En un paralelo de las aves cambia la altura del brazo. En otros dos de figuras humanas el brazo ya está arriba en ambas versiones y cambia la forma de los dedos.** Una misma etiqueta digital puede ocultar la segunda diferencia o no recoger como 6 una mano de la primera clase.

## Buscar desde T sin exigir una etiqueta RRC

[B784](cuerpo230.md) muestra por qué no hay una correspondencia única entre las figuras de cada catálogo. En T se buscan campos válidos de un solo componente en las series 200, 230, 300, 330, 400 y 600, con último dígito de 0 a 6 y conservando los sufijos en la tabla. Para 027 se admite el campo simple o con un único segundo componente 006. Los números de serie son un filtro de búsqueda. No se atribuye por defecto igual significado a cada terminación.

Se exige el mismo número inmediatamente antes y después del campo, dentro del renglón y sin saltar posiciones inválidas. Los vecinos se comparan sin sufijo y por el extremo contiguo, conservando aparte el grupo completo. Los cinco entornos que tienen tanto terminación 6 como otra terminación son los siguientes.

| Serie | Extremos vecinos en T | Resultado |
|---|---|---|
| 600 | 242 y 004 | Br10 y Pr8 difieren en los grupos completos. Coincidencia débil. |
| 027 | 600 y 700 | B frente a H, P y Q. Caso ya conocido de [B770](doble027.md). |
| 200 | 006 y 073 | En G y K se repite dentro de la secuencia la sucesión 206s y luego 200, separados por 073.006. |
| 600 | 446 y 034 | Pv4 frente a Hv2, 606s y 600. |
| 200 | 736 y 385 | Pv6 frente a Hv5, 206 y 204. |

Las figuras de G y K ocupan **lugares consecutivos de una lista**. Véanse [Gr2-005](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/G/Gr2-005.png) y [Gr2-007](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/G/Gr2-007.png), [Kr2-015](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/K/Kr2-015.png) y [Kr2-017](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/K/Kr2-017.png). Ambas copias conservan el orden de las dos posturas. Compartir los vecinos no equivale a ser intercambiables en un mismo lugar. Las series 230, 300 y 330 no producen contraste bajo este filtro.

## Las dos clases de diferencia en P y H

1. **Cambia el brazo.** El ave de [Pv4-023](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pv4-023.png) alza la mano. La de [Hv2-012](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv2-012.png) la tiene baja. Las etiquetas RRC son 600.381 y 600, de modo que el primero quedó fuera del recuento simple de B779. [Barthel, p. 66](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=76) coincide con T en el centro 606s frente a 600. Difiere en el grupo anterior, que comienza con 456 en el impreso y 446 en T. En RRC ese vecino lleva interrogante.
2. **Cambian los dedos.** RRC da exactamente 200.730.381 → **200.6** → 381.10 en [Pv6-054](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pv6-054.png) y [Hv5-003](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv5-003.png), ambos centros con confianza 5. En T y en [Barthel, p. 67](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=77) los centros son **206 y 204**. El impreso también distingue el componente anterior 736 de 734. P muestra dedos desplegados y H una terminación bifurcada. No se ha suprimido el brazo.
3. **Un segundo lugar fuera del filtro.** En la misma página, después de 451 y cerca de 346, se distinguen 206 en [Pv5-028](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pv5-028.png), 204 en [Hv3-023](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv3-023.png) y 304 en [Qv6-014](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qv6-014.png). RRC comienza los tres grupos con 200.6.256. Q tiene además un perfil distinto y la secuencia no es idéntica. Este ejemplo se encontró al consultar el cuadro impreso, sin reserva previa.
4. **Control en dirección contraria a una regla fija de escriba.** Entre 700 y 755, [Pv6-029](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pv6-029.png) y [Hv4-030](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv4-030.png) llevan los dos terminación 4 en T y en el impreso. RRC da 226 en ambos con confianza 2. P también admite la mano bifurcada.

En [Barthel, pp. 270–271, A5 y A6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_259-291.pdf#page=12), el autor propuso que la mano bifurcada podría abreviar la que apunta hacia afuera. La correspondencia 206/204 es compatible con esa hipótesis. No demuestra que las formas tengan el mismo valor lingüístico. Tampoco permite decidir qué se pronunciaba al pasar del brazo bajo al alto.

Los números de los dibujos son localizadores RRC. Las asignaciones al impreso se consignan manualmente en el código. Se revisaron calcos y transcripciones, no superficies tridimensionales. Ejecutar `node brechas/formasMano.cjs cotejo --verificar`.
