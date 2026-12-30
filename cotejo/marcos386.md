# B502 · Cuatro intervalos localizados sin buscar *tagata*

29 de diciembre de 2026 · [Programa](marcos386.js) · [Intervalos completos y controles](marcos386.json) · [Resultado por proximidad](voz386.md)

El mejor ejemplo sin peces es **Aa8**. El contraejemplo mejor delimitado es **Er4**. Los dos tienen referencias a ambos lados, una estructura interna corta y el mismo resultado en ambas matrices para la presencia de *tagata*.

## Qué hay dentro de los límites

Se identificaron patrones de vecinos al inspeccionar las líneas y se buscaron en las 83 sin pedir 386 ni las palabras interiores. Se exige el tamaño observado de cada hueco. Para cada una de las cuatro reglas, solo una línea presenta la combinación y solo hay una pareja de ventanas en ella. Es una constatación retrospectiva de que esos marcos son localizables. No son cuatro predicciones previas.

| Línea y referencias | Interior gráfico | Interior oral | Qué permite decir |
|---|---|---|---|
| Aa8 G7 y G10, 025.009.005 repetido. W9 y W12 terminan en *ragi* | 386 – 011 | W10 *ko te tagata rima oho ki te henua*, W11 *e henua* | Con una frase por grupo, 386 cae sobre una mención explícita de persona y mano. No hay manera de aislar una sola de las palabras de W10. |
| Er4 G8 y G11 en D1, G8 y G12 en D2, 005 y 008. W11 *te hau tea* y W14 *te raa* | 386.003 – 013 en D1 y 386 – 003 – 013 en D2 | W12 *te kihikihi*, W13 *henua huri hia* | No hay *tagata* en el intervalo, ni en W4–33. El *kua moe* en W16 tiene un 670 después de 008 y 405. |
| Aa6 G65 y G68 en D1, G64 y G67 en D2, grupos con 067 y 631. W67 y W70 terminan en *niu* y *moa* | 386 – 029 | W68 *ko te tagata kua ui*, W69 *ki te vaha kai* | El candidato para 386 es W68 si se conserva el orden uno a uno. W66, también cercano, queda antes de *niu*. |
| Aa2 G62 y G67, 025 y 280. W64 y W68 terminan en *purega* y *honu* | 386 – dudoso – 061 – 306, con 071 en D2 donde D1 duda | W65 *ka moe*, W66 *ki te hoga*, W67 *ka rogo* | *Moe* es posible para 386. Sobran grupos. No hay *tagata* entre W5 y W78. |

Fuentes del recitado en [Tahua, IX–XVI](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=19), [Aa8](https://www.kohaumotu.org/rongorongo_org/metoro/aa08.html) y [Keiti, III–IV](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=28). En las ediciones impresas también se indican las variantes. Los G cuentan grupos de cada matriz en orden del recitado. Los W mantienen la numeración de segmentos.

## ¿Se sostienen los vecinos fuera de cada línea?

En el resto de las líneas se preguntó cuántos grupos con cada componente tenían el término de referencia en un radio de dos segmentos y cuántos se esperarían girando la voz. El control se hace por grupo, por lo que una palabra puede apoyar a más de un vecino. Se usa el token sin exigir el final de frase. Para 005 se utiliza *hau*. El grupo compuesto de Aa8 ya se comprobó fuera de la línea en [B490](aa8Ika.md).

| Componente y término | D1, observados / total frente a media | D2 |
|---|---|---|
| 067 y *niu* | 20/25 frente a 3,88 | 20/24 frente a 3,75 |
| 631 y *moa* | 10/16 frente a 1,91 | 11/17 frente a 1,97 |
| 025 y *purega* | 7/35 frente a 2,47 | 3/34 frente a 2,37 |
| 280 y *honu* | 18/29 frente a 2,97 | 19/30 frente a 2,97 |
| 005 y *hau* | 56/116 frente a 17,81 | 60/114 frente a 17,55 |
| 008 y *raa* | 12/69 frente a 3,99 | 12/69 frente a 3,78 |

La señal de 025 se debilita en D2. La posición exacta de *moe* en Aa2 es menos segura que la ausencia de *tagata*. En Er4, el candidato *kihikihi* podría corresponder a 003. En Er3, G7–9 de D1 son 063 – 003 – 063 junto a *te toki – te kihikihi – te toki*. Pero el marco 063 – X – 063 se repite cuatro veces en esa línea y el primer ejemplo cambia de agrupación en D2. No se atribuye por descarte *kihikihi* a 386.

## ¿La frase de Aa8 exige 386?

La secuencia oral continua *tagata rima oho* aparece en Br8 W39, Bv2 W29, Aa8 W10, Cb7 W27 y Er5 W29. Solo Aa8 contiene 386 en la línea. La formulación es compatible con una descripción de la figura y su mano, sin funcionar como lectura exclusiva.

Ejecutar `node cotejo/marcos386.js --verificar`.
