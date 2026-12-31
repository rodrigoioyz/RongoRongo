# B817 · El 050 de Bv3 entre tara huki y maro

31 de diciembre de 2026 · [Pregunta de B813](voz450.md) · [Código](entre755.cjs) · [Extremos](entre755.tsv) · [Controles de tara huki](tarahuki755.tsv) · [Componentes](campos755.tsv) · [Todas las rutas locales](rutas755.tsv)

**Se puede situar el 050 de Bv3 en *ki te henua* sin usar esa expresión para decidir dónde empezar o terminar.** El coste de hacerlo es asumir una relación local entre la cantidad de componentes y la cantidad de segmentos orales. Se compara con la alternativa de permitir de uno a tres segmentos por grupo.

El [análisis anterior de Bv3](../baston/cuatroBv3.md) ya estableció que contar *nuku* y 095 por orden da problemas. [R142](../mamari/maro050.md) estudió las uniones de 050 y 003. Aquí 050 es independiente y 003 está a la derecha de 381. La pregunta nueva es qué parte de la voz queda para 050 al mantener fijos otros dos extremos en el inicio de la línea.

## Elección de extremos

En A, B, C y E se buscan los códigos orales 108 y 110 consecutivos dentro de un segmento, *tara huki*. De siete casos hay cuatro a no más de un segmento de un 755 aislado por proyección proporcional. Son Cb8, Br6, Bv3 y Bv4, con tres exactos en D1 y dos en D2. Se toma el siguiente grupo terminado en 003 y, en la voz, el siguiente segmento con *maro* (76), dentro de la misma línea y sin un cero gráfico en el tramo. Dos lugares ofrecen ambos extremos. El criterio se propuso después de mirar Bv3. No se puntúan *tagata*, *hua*, *henua* ni *koia* para decidir los bordes.

| Comienzo y fin en Bv3 | Dibujo | Componente numérico de D1 y D2 | Segmento y palabra a examinar |
|---|---|---|---|
| G2 | [Bb3-002](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb3-002.png) | 755 | W2 · tara huki |
| G3 | [Bb3-003](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb3-003.png) | 116 | W3 · nuku |
| G4 | [Bb3-004](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb3-004.png) | 206 y 074 | W4 · tagata y W5 · hua |
| **G5** | [Bb3-005](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb3-005.png) | **050** | **W6 · ki te henua** |
| G6 y G7 en D1, G6 en D2 | [Bb3-006](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb3-006.png) | 381 y 003 | W7 · koia y W8 · maro |

En el [impreso de Barthel, Bv3](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=7) se separan 381 y 003. RRC une los dos y da 200 en lugar de 206. Contando siete componentes en las tres representaciones, sin desplazar ninguno, se obtiene la tabla. Los números W remiten a la [recitación XIII de Aruku Kurenga](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=10). Un segmento puede contener varias palabras.

## Qué permite variar la posición

Se exige que el 755 inicial ocupe un segmento y el 003 final aislado también. Cuando el último grupo contiene 381 y 003 puede ocupar hasta tres segmentos y debe terminar en W8. Se distribuye toda la voz intermedia en orden sin omitir nada y se admiten hasta tres segmentos por grupo interior.

| Edición | Repartos admisibles | 050 abarca W6 | 050 solo recibe W6 | Repartos si ningún grupo recibe más segmentos que componentes |
|---|---:|---:|---:|---:|
| D1 | 4 | 3 | 2 | 1 |
| D2 | 10 | 6 | 2 | 1 |

En cada edición el único reparto con ese límite da exclusivamente W6 a 050. Es consecuencia aritmética de que coinciden los totales. En una de las alternativas de D1 el 381 cubre W6 y W7 y el 050 recibe W5. Los recuentos de repartos no son probabilidades. Ni la edición ni las palabras de Metoro demuestran que el límite por componentes sea obligatorio.

La segunda ubicación entre esos mismos extremos, Bv4, permite evaluar qué hace esta regla con las palabras intermedias de otra línea y con otra clasificación de sus componentes.

Ejecutar `node brechas/entre755.cjs cotejo --verificar`. En la tabla de componentes, pos es el ordinal después de separar los componentes desde el inicio de Bv3. Los códigos de voz son los de M22.
