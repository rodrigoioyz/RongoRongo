# B839 · Qué queda fijo al cambiar los cortes de Bv12 y Ab3

31 de diciembre de 2026 · [Programa](tramosHau.cjs) · [Referencias](anclasHau.tsv) · [Repartos D1 y D2](tramosHau.tsv) · [Repartos RRC](cortesRRC062.tsv) · [Casos sin doble apoyo](alternativasHau.tsv)

**La relación de 003 con las dos frases que contienen *maro* resiste el cambio de cortes. La de 062 con el verbo no queda determinada.** Se enumeran todos los repartos manteniendo el orden, permitiendo juntar componentes vecinos de un mismo grupo y prohibiendo omitir grupos o añadir segmentos. Cada unidad resultante ocupa un segmento oral. Son restricciones del modelo, no propiedades probadas de la escritura.

## Bv12, dos expresiones diferentes en el mismo recitado

Se toman de [B540](../cotejo/pahuGesto.md) los puntos G12 y G20, donde 073.006 corresponde provisionalmente a W16 y W27 por las menciones de *rutu* y *pahu*. Al otro extremo, 065.200.065 en G23 sirve como hipótesis de cierre ante W33, el segmento que reúne *erua* y *hokohuki*. La combinación gráfica es única en estas matrices con voz y la combinación oral figura en tres líneas. El reparto depende de esa delimitación.

- Entre W16 y W26 hay cuatro repartos en cada matriz. G19 059 cae en W26 *haú hia* en los cuatro, pues precede inmediatamente al segundo límite. G16 059 cae en W22 en dos. Son los dos que también respetan las menciones consecutivas de pez y ave en W20–21. Esto extiende el control de [R099](../mamari/orden059.md) al segundo 059.
- De W27 a W32 las matrices D1 y D2 solo permiten 073, 006, 202, 003, 405, 003. W30 y W32, los segmentos con *hahaú* y *maro*, corresponden a 003. La mano está dentro del número de la figura.
- En RRC, Bb12-021 a 023 contienen 4a.6, 200.62.3 y 600.62.3. Hay diez repartos. Cuatro asignan dos segmentos a cada grupo, manteniendo en su sitio W27–28 y las figuras de [B827](figurasMaro.md) en W29–30 y W31–32. Para cada figura es posible unir el puño al cuerpo o a la tira. W30 y W32 reciben respectivamente **62.3 y 62.3**, **62.3 y 3**, **3 y 62.3** o **3 y 3**. Si se impone una regla común a ambas figuras, todavía quedan la primera y la última. No son probabilidades.

## Tahua Ab3, el caso que podía inducir a error

En los primeros cinco grupos frente a W1–10 hay un reparto en D1 y D2. Los cuatro 003 caen en W2, W4, W8 y W10, que contienen *maro*. El 062 inicial cae en W1, donde aparece *moa tea*. En RRC se obtienen 21 repartos del mismo tramo. El puño queda en W1 en todos, mientras W10 recibe 040.003 o 003. Seis respetan además 600 solo en W6 (*manu*) y 040 solo en W9 (*marama*), y los seis dejan 003 en W10. Aunque cambie el final del tramo, una lectura ordenada que sitúe el 600 de G4 en W6 ya impide asignar el 062 inicial al verbo de W10. [Texto de Barthel, Tahua III y Aruku Kurenga XXII](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf).

## Otras posibilidades de 059

En Cb10, colocar 006 en W11 *rima* deja dos 059 en W10 y W12. El tercero cae en W14, con 66. En Bv11, colocar 007 en W44 *Rei* deja 059 en W43 y 053 en W47 *ua*. Estas alineaciones locales están elegidas a mano. No superaron la prueba de dos lados de [B838](extremos062.md). Tampoco hay que suponer que *haú hia* y *hahaú* con objeto tengan exactamente el mismo análisis.

Reproducir con `node brechas/tramosHau.cjs cotejo --verificar`.
