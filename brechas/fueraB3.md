# B829 · ¿Se encuentra maro al situar 003 fuera de B?

31 de diciembre de 2026 · [Programa](fueraB3.cjs) · [Recuento con cobertura](fueraB3.tsv) · [Cada 003 y todo acierto de otros signos](lugaresFueraB3.tsv) · [Referencia en B](avesMaro.md)

**Sí en algunos lugares de A y C. En E no se recupera ningún caso.** El control externo más informativo se halla en el inicio de Mamari Cb2. En varias posiciones la proyección da otra palabra y para la mayor parte de los 003 no hay una posición oral inequívoca.

## Método

La extensión usa las veinte correspondencias de [B224](../baston/planInteriores.md) en todos los componentes, ya separados, de A, C y E. Se deja B fuera de la evaluación. Se orienta el verso de E por grupos como en B828. Para cada componente central se examinan referencias hasta ocho componentes antes y ocho después dentro de la línea, sin atravesar un cero. Se oculta el centro. Un par de referencias, una por lado, solo puede señalar un segmento si ambos extremos orales tienen la misma separación que sus correspondientes componentes gráficos. Se admiten todas las combinaciones, incluidos dos extremos iguales. Si todas las posibilidades apuntan al mismo segmento, se evalúa si contiene *maro*. Si apuntan a varios o falta una referencia no se elige. Se registra también qué pasa con otros componentes y desplazando la voz un segmento a cada lado. D1 y D2 se informan por separado.

Los extremos son hipótesis de trabajo. Las referencias se extraen del recitado corregido de M22, sin usar el código 76 en el diccionario. No se exige repetición del texto, igualdad de grupos completos ni marcos previamente seleccionados. Varias parejas de referencias pueden elegir el mismo lugar. Cada centro se estudia por separado, por lo que los resultados no constituyen una alineación continua de la línea. En los datos, 5@2..53@5 indica que el 005 se compara con W2 y el 053 con W5.

| Edición | 003 en A/C/E | Sin solución o con varias | Lugar único | *maro* allí | Un lugar antes / después | Otros componentes con *maro* |
|---|---:|---:|---:|---:|---:|---:|
| D1 | 126 | 108 | 18 | 7 | 1 / 0 | 5 de 683 |
| D2 | 121 | 104 | 17 | 6 | 2 / 0 | 7 de 676 |

D1 obtiene 6 de 10 en A, 1 de 5 en C y 0 de 3 en E. D2 obtiene 5 de 10, 1 de 5 y 0 de 2. En ambas se recuperan los mismos destinos **Ab3 W44, Ab4 W80, Ab5 W45 y W48, Cb2 W4**. El acierto de D1 en Ab5 W18 y W24 cambia por uno en W22 en D2. En Cb1 hay tres soluciones locales discordantes con *maro* y los lugares orales ni siquiera progresan de forma monótona. En la comparación con otros componentes pueden repetirse destinos. Por eso no se trata cada observación como ensayo independiente ni se extrapolan estas proporciones a todo el corpus.

## Cb2, un término sin otras palabras en el segmento

| Grupo | T y RRC | Lugar oral si se cuenta un segmento por componente |
|---|---|---|
| [Cv2-001](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cv2-001.png) | 280 | W1, contiene *honu* |
| [Cv2-002](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cv2-002.png) | 005 | W2, contiene *hau tea* |
| [Cv2-003](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cv2-003.png) | 280.003 | W3, *te hono huki* y W4, **maro** |
| [Cv2-004](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/C/Cv2-004.png) | 053 | W5, *te ua* |

La publicación de [Barthel, Mamari, segunda cara, II](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=23) y la [edición web de Cb2](https://www.kohaumotu.org/rongorongo_org/metoro/cb02.html) separan *maro* como segmento completo. La forma de W3 es *hono*, distinta de *honu* en W1. No se corrige una para hacerla coincidir con la otra.

Bastan las referencias inmediatas 005 y 053. Otras tres combinaciones de extremos apuntan al mismo W4, sin constituir testimonios nuevos. En el dibujo, el segundo 280 tiene una tira a la derecha que falta en el primero. La correspondencia concreta gana fuerza frente a la explicación por una partícula compartida, pues W4 no contiene artículo ni verbo. Aun así, nombrar lo representado y leer el texto antiguo son explicaciones diferentes. Este ejemplo no contiene la secuencia de 206.074 y 050.

Reproducir con `node brechas/fueraB3.cjs cotejo --verificar`.
