# B748 · La glosa 20 de A y dos fórmulas de otra mano

> [B749](edicionesA131.md) confirma ambos finales en una edición de 1972. [B752](ruaAH.md) retira la identificación automática de *rua* con un numeral en A20. Se conserva la prueba de orden.

31 de diciembre de 2026 · [Prueba](bloquesA.cjs) · [Resultados](bloquesA.tsv) · [Las 210 parejas](paresAH.md) · [Las manos de A](transmisionAHE.md)

**Una transcripción secundaria de la figura 131 permite recomponer las últimas diez palabras de la glosa 20 de A uniendo dos finales de frase en orden inverso.** Las doce palabras completas no se recuperan. Es un indicio de que el redactor de la glosa pudo reunir expresiones en circulación. La dirección del préstamo y la lectura de las letras en la figura 131 quedan abiertas.

## Base documental

1. La [tabla 1 de Horley y López Labbé, 2015, p. 26](https://evols.library.manoa.hawaii.edu/bitstreams/c162b71e-9758-43f4-93d1-d2f718261fc9/download#page=4), columna A, entrada 20, contiene una glosa de doce palabras. La [figura 1 de la página anterior](https://evols.library.manoa.hawaii.edu/bitstreams/c162b71e-9758-43f4-93d1-d2f718261fc9/download#page=3) muestra el dibujo, formado por un elemento parecido a 19 y una prolongación.
2. La [tabla 1 de 2014, p. 45](https://evols.library.manoa.hawaii.edu/bitstreams/8c5ad8ee-578a-4829-b6c3-86e8d50e9b4c/download#page=11) sitúa la lista de signos en la mano MS A1. Asigna la figura 131 a la mano MS A2. Son dos secciones de **un solo cuaderno**.
3. [S. Rjabchikov, *The Rongorongo Boards Relate*](https://www.researchgate.net/publication/359328388_The_Rongorongo_Boards_Relate_The_Walk_through_the_Thickets_of_Unclear_Senses), pasaje que cita *Heyerdahl and Ferdon 1965, figure 131*, reproduce una serie de frases sobre cultivos. Se emplean las dos consecutivas que terminan en *kahui* y *koro*. La fuente se usa exclusivamente como transcripción del alfabeto latino. No se adoptan sus valores de signos. **No se pudo inspeccionar el facsímil de la figura 131**. Una republicación del mismo autor no daría un segundo testigo.

## Qué se repite

| En A20, contado desde 1 | En los dos enunciados de la figura 131 | Longitud |
|---|---|---:|
| Palabras 1–2, comienzo con *he rua* | No se reproduce el par. Falta *rua* en estos dos enunciados. | 2 |
| Palabras 3–6, *maika mo te koro* | Final del segundo, palabras 7–10 | 4 |
| Palabras 7–12, *i kuni i kuni te kahui* | Final del primero, palabras 8–13 | 6 |

Los dos finales van del segundo enunciado al primero para formar la glosa. El primer enunciado tiene también *maika* inmediatamente antes de su final. Esa repetición explica por qué puede recuperarse más de la mitad de la glosa incluso manteniendo el orden original.

## Ensayo de alternativas

Se quitaron las comas y los puntos y se unificaron mayúsculas. Se usaron identificadores de igualdad de palabras. El programa trata las formas fuera del vocabulario de la glosa como no coincidentes. En los dos enunciados contiguos de 13 y 10 palabras calcula el máximo continuo, el máximo en orden con saltos y todas las divisiones del objetivo en dos partes contiguas que puedan encontrarse sin solaparse. Permite que una coincidencia cruce el límite entre los enunciados. La posición de corte y los dos inicios en la cadena de 23 palabras se dan en ese orden en el TSV.

| Objetivo | Máximo continuo | Máximo en el mismo orden con saltos | Cobertura completa en dos bloques |
|---|---:|---:|---|
| Glosa completa | 6 de 12 | 8 de 12 | Ninguna |
| Tras retirar el arranque de dos palabras | 6 de 10 | 7 de 10 | Una, con los dos bloques invertidos |
| Mismo tramo cambiando las dos ocurrencias de *kuni* a *kumi* solo en el objetivo | 4 de 10 | 5 de 10 | Ninguna |

El último ensayo mide cuánto depende la coincidencia de una consonante. Es una modificación artificial, no una transcripción de H. La selección de los enunciados y la exclusión del arranque se hicieron tras detectar la semejanza. La unicidad del corte se refiere únicamente a este par de enunciados. No se estima una probabilidad, no se afirma que el patrón sea único en la tradición y no se presupone que *rua* pertenezca a la parte arqueada del dibujo.

## Consecuencia para la dirección de copia

Si la lectura de 131 se sostiene, dos manos de A comparten una secuencia de seis palabras con la misma grafía *kuni*. Por tanto, contar dos repeticiones de esa grafía en A20 como dos errores independientes de copia desde H exageraría la evidencia. La fórmula podría circular ya con esa variante. También es posible que una de las manos de A haya utilizado material de la otra o que exista una normalización en la edición secundaria.

El resultado más útil para interpretar la lista es que la **procedencia de una frase puede diferir de la del dibujo**. Las correspondencias de [Philippi](ordenPhilippi.md) no validan por sí mismas una lectura lingüística. Los dos finales de frase tampoco constituyen una lectura antigua de los signos de Tori 4.

La comprobación pendiente es precisa. Hay que verificar sobre la figura 131 la consonante en las dos repeticiones, la presencia del cierre *te kahui*, el orden de los dos finales y cualquier marca de inserción o corrección. Si falta uno de los finales, cae la recomposición exacta. Si se lee *kumi* en ambos lugares, cae el argumento de una grafía compartida entre A1 y A2.

```sh
node brechas/bloquesA.cjs --verificar
```

Node.js 20 o posterior, sin dependencias. Sin la última opción se regenera el TSV.
