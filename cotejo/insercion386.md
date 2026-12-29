# B516 · El 700 intercalado en Tahua

29 de diciembre de 2026 · [Primer indicio por proximidad B504](disposicion386.md) · [Programa](insercion386.js) · [Resultados y alternativas](insercion386.json)

**En Aa3 hay un 700 simple en la posición donde Metoro formula una acción sobre el pescado.** Se puede fijar esa posición por tres referencias a aves sin usar *tui* ni *ika*. Es el caso que mejor separa la acción de la forma particular de un pez colgado. La conclusión depende de cómo se agrupan las variantes y de que el orden local del recitado corresponda al de los dibujos.

## Comparar la secuencia con y sin el pez

Partiendo de cada grupo simple 700, 710 o 711, buscar en el mismo renglón otra secuencia que conserve los grupos de ambos lados y los ponga en contacto. No se cruzan vacíos ni se superponen las dos ventanas mínimas. Se usa «intercalado» para la diferencia entre secuencias. Se desconoce cuál se grabó primero.

| Muestra | Peces simples | Pares con un vecino o más por lado | Pares con dos o más por lado |
|---|---:|---:|---:|
| Corpus D1 | 187 | 3 | 1 |
| D1 admitiendo también −700 | 201 | 3 | 1 |
| Corpus D2 | 202 | 5 | 1 |
| Solo líneas con voz, D1 | 51 | 1 | 1 |
| Solo líneas con voz, D2 | 51 | 2 | 1 |

El caso que resiste el segundo corte siempre es el mismo. [Barthel, Aa3, p. 44](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=54) también conserva la diferencia.

| Aa3 | Izquierda | Centro | Derecha |
|---|---|---|---|
| G16–19 | 316 – 631 | sin grupo intermedio | 600.075 – 600.007 |
| G25–29 | 316 – 631 | **700** | 600.075 – 600.007 |

Una tercera secuencia G20–24 presenta 008 entre los dos grupos de la derecha. En D1 hay además una incógnita en G21. La [transcripción con detalles](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) conserva 316a y 631 en la primera pareja de la izquierda y 316 y 631a en la segunda. La identidad de los cuatro vecinos se entiende al nivel de cifras de las matrices.

## Fijar los dos extremos y comprobar un vecino más

Usar 631 y 600 como referencias para *moa* y *manu*, siguiendo [B502](marcos386.md) y [B509](borde386.md). Buscar en las 83 líneas separaciones de uno a tres pasos. Dos pasos entre 631 y 600 dejan **dos ventanas** en Aa3. Tres pasos dejan una en D1 y dos en D2. Exigir conjuntamente 631 – X – 600 – 600 y *moa* – Y – *manu* – *manu*, admitiendo otros componentes en los extremos, deja una sola ventana por canal en ambas ediciones.

| Grupo | [Segmento oral, Barthel, XI, p. 202 del manuscrito](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=20) |
|---|---|
| G26 · 631 | W29 · *o te moa* |
| G27 · **700** | W30 · *kia tui ia i te ika* |
| G28 · 600.075 | W31 · *ko te manu mau toki* |
| G29 · 600.007 | W32 · *ko te manu* |

En W30, *kia* precede a *tui* y *i te ika* identifica el objeto. La glosa de trabajo es «que ensarte el pescado». El 700 aparece solo, sin 386, sin un segundo pez y sin la forma 710 o 711. Por tanto, la descripción de ensartar puede acompañar a un 700 simple.

No se obtiene la equivalencia «700 = ensartar». El único *moa* de la línea queda en la secuencia larga. No hay una segunda frase oral idéntica salvo por la omisión de *tui* o de *ika*. Los vecinos se eligieron tras observar Aa3 y los dos canales no son copias alineadas palabra por palabra. El control de variantes debe mantener separadas las letras de la forma y las cifras del catálogo.

Repetir con `node cotejo/insercion386.js --verificar`.
