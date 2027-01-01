# B1030–B1039 · ¿Cuándo cambia una tira en rongorongo?

1 de enero de 2027 · [Resultado anterior sobre 670](guia85.md) · [Protocolo registrado antes de los recuentos](https://github.com/rodrigoioyz/RongoRongo/commit/ea499d5538a18a60068231e16db27d593ae687fa)

**No se confirma una regla de omitir la tira después de escribirla dos veces.** La Pequeña Santiago y la tablilla de Londres permiten observar por qué. Al comparar la misma serie de tres marcadores, ambos objetos mantienen las tres tiras de los marcadores. La diferencia se concentra en la figura entre el primero y el segundo. La postura del brazo también cambia.

| Pasaje | Primer marcador | Figura intermedia | Segundo marcador | Tiras en tres grupos |
|---|---|---|---|---:|
| Pequeña Santiago, Gr6-016 a 018 | ![Gr6-016](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/G/Gr6-016.png) | ![Gr6-017](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/G/Gr6-017.png) | ![Gr6-018](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/G/Gr6-018.png) | 3 |
| Londres, Kv3-006 a 008 | ![Kv3-006](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/K/Kv3-006.png) | ![Kv3-007](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/K/Kv3-007.png) | ![Kv3-008](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/K/Kv3-008.png) | 4 |

En la figura central los códigos RRC son `256.3` y `3u.256.3`. Al comparar sin el primer 3u de la figura de K se igualan 19 componentes seguidos desde el inicio del primer marcador, ignorando los límites de grupo. El contraste **256.3 frente a 3.246.3** ya estaba publicado en [Barthel, 1958, p. 58](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=68). Su código distingue la postura del brazo. La cuenta de tiras se mantiene entre ediciones. La coincidencia de 19 depende de la clasificación de RRC. No hay dirección de copia demostrada.

## Qué se pudo separar

| Pregunta | Resultado verificable | Registro |
|---|---|---|
| ¿Cómo se designan las ramas? | En las 16 posiciones ascendentes cotejadas en H/P/Q, RRC escribe 3u. En T, once llevan 3ax sin reservas, cuatro tienen dudas y Pr6 lleva 3a. | [B1031, catálogo visual](catalogos86.md) |
| ¿Qué ocurre con 120? | Cuatro recortes de confianza 1 representan dos pares enfrentados de un solo pasaje de H y P. Se aislaron antes del contraste principal. | [B1032, inventario de sueltos](sueltos86.tsv) |
| ¿Alternan las orientaciones? | Cero cambios en 38 entornos con dos vecinos a cada lado. Ningún entorno de ese tamaño cruza de una familia a otra. Con un vecino, la única aparente alternancia G/R depende de la segmentación de R. | [B1033–B1034, comparación](marcos86.md) |
| ¿La base decide el sentido? | 001, 004 y 065 admiten ambos sentidos en RRC. Al dejar cada familia fuera se aciertan 67 de 76 casos cubiertos sobre 229. No se acierta ninguna de las siete ascendentes cubiertas. | [B1035, predicción](aciertos86.tsv) |
| ¿Puede perderse una tira al contar? | Las cuatro tiras 3u sueltas de K van después de 381.1. Al permitir la adyacencia se pasa de 15 a 19 presencias en los mismos 25 lugares evaluables. | [B1036, cuatro pares](londres86.md) |
| ¿Se omite la tercera marca? | Tras dos marcadores con tira se conserva en 16/17 ventanas RRC de G/K si la doble cuenta como presencia. El caso restante depende de Kr5. Sin la doble quedan 16/16. | [B1037, ventanas](triples86.tsv) |
| ¿Qué se mantiene en cada edición? | En Gr6 frente a Kv3 se conserva la diferencia de una tira y varía la clasificación de las figuras. | [B1038–B1039, dibujos y fuentes](londres86.md) · [Comparación ampliada](extension86.tsv) |

Las ventanas se solapan. Las copias no son ensayos independientes. Solo dos ventanas de la prueba de repetición conservan confianza explícita de al menos 3 en todos sus grupos. Son el mismo pasaje de G/K ilustrado arriba. La prueba de 38 entornos pregunta por **orientación cuando ya hay tira**. La de 17 ventanas pregunta por **presencia en un marcador repetido**. No comparten denominador.

## Continuidad de la investigación

Se mantiene la diferencia de 670 de Hr3/Qr3 de la serie anterior. El ejemplo nuevo de G/K aporta una comparación de otra familia, con figuras y marcadores diferentes. No replica la serie de 670. Ni la estabilidad gráfica ni las repeticiones identifican una palabra, un sonido o una abreviación deliberada. Las propuestas sobre *maro* y las lecturas fonéticas permanecen sin validación independiente aquí.

Una prueba que sí separaría las dos explicaciones sobre G/K necesitaría otra figura con la misma postura y los mismos vecinos, una vez con tira izquierda y otra sin ella. En el inventario de T, D1 y D2 solo los dos lugares ilustrados reúnen una de las bases 246/256 y una tira dentro del grupo. En RRC no aparece el código 246 en la muestra útil. Para Kr5 quedan por resolver los trazos del borde superior en los lugares 008 y 013.

## Reproducción y alcance

Se usaron fuentes públicas, excluyendo A, B, C y E del corpus de pruebas y sin recurrir a recitados ni apéndices restringidos. [Datos de entrada con versión fija y rutas del proyecto](guia85.md#cómo-reproducir-la-serie). Las imágenes son enlaces a calcos de RRC. Los ensayos B1033 y B1035 siguen el [plan](plan86.md). La revisión de la excepción de contexto breve y las pruebas detalladas de G/K se motivaron por los resultados.

Con Node.js 24, desde la raíz del repositorio, estas tres órdenes comparan 18 tablas completas con sus versiones registradas.

```sh
node brechas/catalogos86.cjs cotejo --verificar
node brechas/marcos86.cjs cotejo --verificar
node brechas/londres86.cjs cotejo --verificar
```

[Programa de cotejo](catalogos86.cjs) · [Programa de orientación](marcos86.cjs) · [Programa de repetición y postura](londres86.cjs). El código comprueba las asignaciones y recuentos. La selección de equivalencias entre sistemas y la revisión visual de las imágenes son tareas interpretativas documentadas en los informes.
