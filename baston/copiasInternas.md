# La copia dentro de un campo y la copia de dos campos completos

**B108 · 27 de diciembre de 2026** · [Plan](planGramatica.md) · [Programa](copiasInternas.js) · [Casos y controles](copiasInternas.json)

En los 218 tríos se retiró el 076 terminal de X y se mantuvieron las letras. Se cuentan grupos completos, sin ventanas solapadas. A y B son códigos distintos. De 654 puestos, 66 admiten más de un componente. Solo tres tienen longitud tres y ninguno llega a cuatro. Por ello ABAB no tiene una oportunidad de aparecer.

| Puesto | Compuestos | AA | AAB | ABB | Compuestos en los 40 tríos con barra común |
|---|---:|---:|---:|---:|---:|
| X sin el terminal | 13 | 0 | 0 | 0 | 3 |
| Y | 24 | 1 | 0 | 0 | 2 |
| Z | 29 | 0 | 1 | 0 | 7 |

* I9, campo inicial 54, **430.076 – 006.006 – 040** y barra. [B75](controles006.md) ya cotejó la forma entre matrices. Ahora se aprecia que es el único AA interno literal de los tríos. Hay un 006 simple en Y en otras tres líneas. Una conserva la misma X, I4 #2, pero cambia el final a 700. No aísla por sí sola el efecto de añadir 006.
* I9, campo inicial 94, **090.076 – 057 – 240.240.244** sin barra inmediata. Es el único AAB. En otras líneas de esta muestra no aparecen como Z ni 240.244 ni 240 o 244 solos. Sin base independiente, separar una raíz y un prefijo sería especulativo.
* I1 #42, **298.076 – 023 – 380.380y**. Solo al retirar las letras se suma este AA en Z. La misma normalización agrega un 006V simple a los controles en Y, sin cambiar los demás resultados de copia interna.

En [B107](formulasCanto.md) la duplicación completa de una palabra podría confundirse con la copia de una parte del grupo. El Bastón permite ambas escalas gráficas. Los dos casos internos literales están en una sola línea y en dos puestos diferentes. Ninguno contiene 048 ni 280. No se conoce cuánto material oral representa un componente y no se puede igualar AAB con una sílaba repetida.

El programa enumera los controles sin copia en el mismo puesto de otro renglón, restringido a los mismos tríos. Ejecutar `node baston/copiasInternas.js I.csv --verificar`.
