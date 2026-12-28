# I12, campos 56–58. Dónde se encuentra el ejemplo de las aves y el sol

**B153 · 27 de diciembre de 2026** · [Candidatos fijados antes de la búsqueda](dosCodigosAve.md) · [Código](avesYSol.js) · [Casos y vecinos](avesYSol.json)

| Fuente del código | Posición de 606.076 – 700 – 008 | Antes | Después |
|---|---|---|---|
| I.csv | I12#56–58 | 008:007.076 – 049f | 090.076 – 020.010 – 600 |
| D1 | Ia12#56–58 | 008.007.076 – 049 | 090.076 – 020.010 – 600 |
| D2 | Ia14#56–58 | 007.008.076 – 049 | 090.076 – 020.010 – 600 |

Es el mismo pasaje en tres representaciones. Las cifras de la entrada son idénticas. Dos campos antes cambia el orden interno en D2. El final queda establecido por el nuevo 090.076 en el campo 59. Ni antes del trío ni justo después hay una barra común. La única entrada de I.csv que reúne 700 y después 008 en campos internos sucesivos es esta. El programa conserva los componentes de grupos complejos y no cruza de línea.

En D1 y D2 se localiza el ejemplo una sola vez, aun buscando las cifras en grupos más largos. No aparece 631 seguido por esa continuación, ni con 076 ni sin él. Tampoco hay una segunda versión con 606 sin marca. La ausencia concreta sin marca concuerda con el [resultado conjunto anterior](movilidad.md) y no se cuenta como descubrimiento independiente. Una diferencia entre numeraciones modernas no convierte a 631 en variante grabada de 606.

## Lo que realmente dice la lectura publicada

[Heide-Margaret Esen-Baur, 2011, *Towards an Understanding of Rongorongo*, Anthropos 106, figs. 2 y 3](https://www.inlibra.com/document/download/pdf/uuid/a209763f-7800-303a-833b-83fff4457df2#page=3) remite a Fischer (1995a, p. 102) y localiza el ejemplo en la tercera línea del extracto, figuras segunda a cuarta. Señala asimismo la falta de coincidencias de contenido con los cantos. Su figura reproduce una propuesta de lectura, no otra recitación del Bastón.

En esa hipótesis 606 es el primer participante y **076 aporta la relación con el segundo**. La expresión *ka pū*, que introduce lo nacido, se **restituye** antes del tercer participante, como explica [Russell, pp. 292–293](https://www.academia.edu/42109904/Weitenberg_Mem_Vol). No hay un cuarto grupo independiente entre 700 y 008. Aceptar provisionalmente la interpretación de Fischer situaría en Y al segundo participante y en Z al producto, no a una sola persona con dos nombres. No se ha demostrado que las glosas sean correctas.

## Control con el canto

En la [versión de *Atua Mata Riri* difundida por Dunis, verso 25](https://cedoc.sisbib.unmsm.edu.pe/public/pdf/revistas/socialismo_participacion/Socialismo%20y%20participacion%20N%C2%B0101.pdf#page=163), la tierra y el pez Ruhi Haka-maruhí preceden al nacimiento del sol. La glosa de I12 propone aves en el primer puesto y un pez sin esa identificación en el segundo. El producto coincide en la interpretación, el primer participante cambia y el segundo solo coincide a un nivel general. Esa comparación tampoco es independiente de Fischer si se usa su propia reconstrucción del canto.

**Conclusión.** El trío físico se puede localizar. La primera relación y el nacimiento son eventos diferentes incluso dentro de la propuesta que motivó la búsqueda. No hay base para usar ese ejemplo como prueba independiente de X.076 = «nace».

`node baston/avesYSol.js I.csv --verificar`
