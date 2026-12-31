# B806 · ¿Se puede intercambiar un 004 por un 050?

31 de diciembre de 2026 · [Plan](plan450.md) · [Programa](alternar450.cjs) · [Resultados](alternar450.tsv) · [Casos repetidos](repetidos450.tsv) · [Todos los pares](pares450.tsv)

**No aparece en T una sustitución de 004 por 050 sin sufijos entre vecinos idénticos.** Al admitir letras de variante surgen dos entornos con un vecino por lado. Los cinco pares resultantes dependen de dos lugares concretos, uno con 050V y otro con 050a.

## Un solo centro oculto

Se exige un grupo completo y aislado entre vecinos completos. Un entorno se cuenta una vez por combinación de vecinos. Los pares cuentan todas las combinaciones de dos apariciones que satisfacen la condición. Las categorías de entornos no son excluyentes.

| Vecinos necesarios a cada lado en T | Centros disponibles 004 / 050 | Entornos que repiten 004 / 050 | Entornos con los dos | Pares que cambian |
|---|---:|---:|---:|---:|
| Dos | 143 / 58 | 5 / 2 | 0 | 0 |
| Uno | 151 / 65 | 15 / 3 | 2 | 5 |

- **002 — centro — 002.** El 050V de Sb7#40 se compara con Ab5#39, Ab5#41, Cb8#15 y Cb11#5. Hay cuatro comparaciones que comparten el mismo 050V. Los dos 004 de Ab5 también comparten el 002 intermedio.
- **022 — centro — 007.** Sb6#12 contiene 004 y Hv10#38 contiene 050a. Cambia además el sufijo de 022f a 022.

Con dos vecinos por lado no queda siquiera una repetición del mismo centro entre familias distintas. La ausencia de cambios en esa condición es poco informativa. D1 y D2 vuelven a dar los dos entornos breves, sin codificar las letras. Esos números no certifican que el perfil de los signos sea idéntico.

## Dos centros ocultos

En la prueba doble se requiere que cambie el primer componente del grupo anterior, conservando todos los componentes que tenga detrás, y que cambie también 004 por 050 o al revés. Se fijan los vecinos fuera del par. No se añade una condición de parecido visual al elegir los casos.

Con un vecino exterior por lado hay 147 casos de 004 y 63 de 050. Un solo par cumple la regla de cambio doble en T.

| Lugar del segundo centro | Borde izquierdo | Primer centro | Segundo centro | Borde derecho |
|---|---|---|---|---|
| Aa8#68 | 280d | 093f | 050 | 280a |
| Sa5#23 | 280 | 002 | 004 | 280 |

Este par no incluye 074. Los dos bordes de A llevan letras y los de S no. En D1 se conserva la coincidencia numérica. En D2 se interponen 0 y 020 entre 050 y 280 en Aa8, con lo cual desaparece. En ninguna de las tres matrices existe un par de cambio doble con 074 y un vecino exterior idéntico a cada lado. Con dos vecinos exteriores no queda ningún cambio doble.

El contraste [Ra3 y Ra4](sin074.md) falla esta prueba porque difieren los bordes y 075 frente a 074. En Ra4 hay además una duda inmediata tras 050. Los hallazgos de A, B y R con 074 nunca proporcionaron dos frases comparables donde lo único que cambiara fuera la figura junto con su supuesto complemento.

Ejecutar `node brechas/alternar450.cjs cotejo --verificar`. El campo contexto conserva izquierda, parte fija del primer centro y derecha, separados por barras verticales. En la prueba de centro único la parte intermedia se marca con un guion. En la doble queda vacía cuando el primer centro es simple. Las columnas de disponibilidad se refieren a la muestra anterior a emparejar. Los casos que repiten su propio centro constituyen un control, no traducciones.
