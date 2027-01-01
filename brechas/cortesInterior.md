# B943 · ¿Y si el límite cae entre el verbo y el sujeto?

[Datos de partida](propietarioOho.md) · [Programa](cortesInterior.cjs) · [Unidades admitidas](partesInterior.tsv) · [Repartos por número de cortes](cortesInterior.tsv)

La segmentación de [B942](propietarioOho.md) impide por construcción asignar *kua oho* a la figura doble D y *te rima* a la siguiente S. Aquí se habilitan cortes internos para todas las frases del intervalo sin mirar el contenido léxico de las figuras. Se conservan los mismos extremos.

1. El modo funcion admite un límite antes de *ki, ma, i, ko, o, mo, a, no* o de *te, to, tona, toona* cuando estos últimos no van precedidos en el mismo W por uno de los primeros. El modo todo admite cualquier espacio. Se trata de una regla de segmentación para la prueba, no de una gramática.
2. Se asigna a cada G una secuencia no vacía que toca a lo sumo dos W consecutivos, o tres en el control. Se recorren por programación dinámica todos los repartos, separados por el número de límites en el interior de W. Cada uno se cuenta una vez.
3. Como caso mínimo que puede explicar la hipótesis, se permite exactamente un corte interior en todo el intervalo. Se pregunta además qué ocurre si **se concede de entrada** que ese corte separa *kua oho* de *te rima*.

| Caso RRC, modo funcion | Total con un corte | Corte local entre verbo y sujeto | Verbo en D y sujeto en S | D recibe solo *kua oho* |
|---|---:|---:|---:|---:|
| Aa7, máximo dos W | 7 | 3 | 3 | 1 |
| Bv8 desde G16, máximo dos | 221 | 21 | 6 | 0 |
| Bv8 desde G15, máximo dos | 1477 | 130 | 90 | 30 |
| Bv8 desde G16, máximo tres | 14727 | 1267 | 510 | 160 |

Una sola división interna hace **posible** la propuesta. En Aa7 ese corte local deja necesariamente *te rima* en la última figura y el predicado en la penúltima. En Bv8 el resultado depende del extremo elegido. En la primera variante de Bv8 hay nueve W completos antes de W35 y solo cuatro G antes de D. Al admitir como máximo dos por grupo, D tiene que absorber material anterior si recibe el verbo. Por eso el cero de la última columna no es un rechazo lingüístico.

En la tabla completa, verboD y verboS cuentan el token *oho*. dosRoles requiere que se mantengan íntegros predicado y sujeto, mismaS reúne ambos en S, cierre exige el tramo desde *te rima* hasta el final de la frase en S y dosConCierre añade esta condición a dosRoles. No se comparan recuentos entre espacios de cortes como si fuesen probabilidades del texto. La atribución a dos manos requiere evidencia externa al propio corte.
