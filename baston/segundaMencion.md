# ¿Aparece el círculo cuando vuelve un mismo comienzo?

**B262–B263 · 28 de diciembre de 2026** · [Diseño](planParentesco.md) · [Código](segundaMencion.js) · [Datos](segundaMencion.json)

## B262 · La segunda aparición

En cada línea del Bastón se retienen inicios legibles terminados en 076 y se reinicia el registro en cada barra o grupo incierto. Al comparar dos inicios sucesivos se quita únicamente el número 021 y se prescinde de letras y tipos de unión para calcular la base. S indica ausencia del círculo y M su presencia en un compuesto de al menos tres componentes. Aquí «primero» significa primero dentro de ese tramo.

De 280 transiciones, 11 repiten base. Ocho son S → S, dos S → M y una M → S. Las nueve transiciones sobre la base 090.076 se reparten en seis, dos y una, respectivamente. Los otros dos pares son S → S. El resultado es el mismo con las tres listas de barras y al permitir componentes después de 076, que eleva el total a 284. No son 11 ensayos independientes, pues comparten posiciones.

Las cinco marcas en 090 se descomponen en dos segundas apariciones en I4 e I5, una después de otra base en I6 y dos inmediatamente tras barra en I8 e I13. Estas dos últimas incluyen una forma con V en I13. Solo I4 muestra un retorno local a la forma inicial en la siguiente entrada, en los campos 79, 82 y 85. Nunca se observa M → M en una misma base en este recuento.

## B263 · Mantener la distancia y el primer grupo intermedio

Se exige ahora que la primera entrada comience con el 090.076 simple, que haya exactamente dos grupos legibles sin otro inicio y que se repita la base al cuarto grupo. Las cuatro coincidencias del CSV se muestran completas hasta donde alcanza la evidencia. Es un control exploratorio elegido después del recuento anterior.

| Línea y campos iniciales | Primera entrada | Inicio de la segunda | Dos campos posteriores |
|---|---|---|---|
| I2 #8 y #11 | 090.076 – 070 – 499 | 090.076 | 600 – 002V? |
| I4 #79 y #82 | 090.076 – 070 – 600 | 021:090.076 | 087 – 291 |
| I5 #3 y #6 | 090.076 – 071 – 295s | 090.076 | 013 – 291 |
| I5 #20 y #23 | 090.076 – 071 – 007 | 021:090.076 | 087 – 224 |

La duda de I2 afecta al segundo final y queda fuera del criterio de selección. Dentro de cada par con 070 o con 071, la segunda forma solo lleva círculo cuando la sigue 087. En I5 sucede incluso en una sola línea. Entre I4 e I5 se conserva 291 mientras cambian juntos 021 y el grupo intermedio. **Se puede distinguir la construcción en estos cuatro ejemplos. No se puede aislar una identidad personal a partir de ellos.** Las dos alternativas conservan espacio para un cambio de relación, de persona o de fórmula.

Una regla obligatoria de segunda aparición local falla en los dos sentidos. La posibilidad de una distinción entre dos individuos concretos sigue abierta. Exigiría poder reconocerlos por otro dato. Nada impone que una barra borre referentes del discurso.
