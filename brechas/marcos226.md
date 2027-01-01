# B958 · Cambiar una sola palabra antes de ki

[Plan](plan226.md) · [Programa](marcos226.cjs) · [300 posiciones candidatas](marcos226.tsv) · [63 pares, incluidos falsos positivos](relevo226.tsv)

Para reconocer un contraste sin elegir el dibujo, se enmascara por turno **cada palabra** anterior a *ki* en un segmento W que contenga un término después de *ki*. Además se admite anexar el W siguiente si comienza por *ki* y es el primer *ki* tras la posición examinada. Se compara el resto de las dos cadenas completas, conservando determinantes, pronombres, partículas y modificadores. Se normalizan los espacios. No se cruza el final de línea.

Se recorren los 4222 W de 83 renglones. Se conserva el par si al menos un término sustituido es *oho, rere, noho, moe, tu, tuu, iri, kake, heke, tere* o *tomo*. La otra palabra se deja completamente libre para detectar alternativas que no se hubieran previsto. Puede ser un nombre, una partícula o un caso dudoso. El criterio es superficial y no presupone que cada W sea una oración.

| Subconjunto de pares | Ambos en un W cada uno | Admitiendo también W siguiente |
|---|---:|---:|
| Ambas formas de la lista | 9 | 18 |
| Al menos una es *oho*, sin limitar la otra | 12 | 25 |

Los subconjuntos se superponen y reutilizan pasajes. De los 25 pares con *oho*, solo dos conservan además un candidato explícito a participante. Ambos requieren unir W en uno de los lados. La barra oblicua en las tablas conserva esa frontera.

| Mismo marco | Alternancia | Lugar |
|---|---|---|
| *ko te tagata kua … ki te huaga o te poporo* | *hua* / *oho* | Bv4 W35 y Bv5 W38–39 |
| *koia kua … ki te henua* | *oho* / *moe* | Bv8 W36 y Er9 W25–26 |

El primer par es el mejor control del mismo sujeto **léxico** en una misma tablilla. El segundo cambia de tablilla y conserva un pronombre. Ninguno prueba que la persona sea la misma. La primera frase puede describir un proceso distinto del movimiento. Se evita traducir *hua* y *huaga* a partir de su parecido.

Los otros pares también importan. Aa7 W18 y Bv11 W16 oponen *noho* y *oho* ante *ki te henua*, sin sujeto expreso en estos W. Er1 W8 y W10 oponen *rere* y *oho* ante *ki te marama*, con *koia ra* intermedio. La continuidad de un personaje no viene dada por compartir una línea. En las fórmulas de un solo W no se halló el contraste completo con sujeto explícito y *oho*. El censo no abarca todos los órdenes sintácticos ni las paráfrasis posibles.
