# B483 · La tercera entrada y la oposición *tai* / *uta*

29 de diciembre de 2026 · [Programa](terceraSerieHP.js) · [Resultados](terceraSerieHP.json) · [Transcripción con letras](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json)

La tercera entrada es idéntica en las dos copias incluso si se exigen las letras del catálogo. **El par 022bfy – 022bfy reaparece en Ab3, donde Metoro pronunció tanto *tai* como *uta*. La posición de esas palabras no permite atribuirlas al par.**

## La figura exacta fuera de la serie

Se extrajeron las rachas máximas de al menos dos grupos simples 022bfy consecutivos, sin admitir 022 sin letras ni 022bf. Se incluyen aparte los signos seguidos de interrogación. La comparación no une líneas ni cuenta dos parejas dentro de un triple.

| Longitud | Lugares en la transcripción de trece objetos |
|---|---|
| Dos | Hv9 G31–32, Pv10 G40–41 y Ab3 G64–65 |
| Tres | Hv10 G9–11 y con duda Pv11 G19–21 |

Las dos ternas continúan con 600. En H y P están fuera del intervalo de siete marcas. No hacen de la tercera entrada una palabra que necesariamente deba escribirse dos veces. Ab3 es el único doble externo bajo este filtro. Está entre 256c y 004.004.

## Cómo se probó el candidato

En [Barthel, recitación de Tahua III, margen 166](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=14), Ab3 W83 contiene *te moku tai te moku uta*. La repetición del nombre y el contraste mar/interior son atractivos para una hipótesis geográfica. Se verificó el lugar de la frase con criterios que no usan la repetición de *moku* para emparejar la línea.

| Criterio | D1 | D2 |
|---|---|---|
| Dos grupos 022 en la matriz de voz | G64–65 | G66–67 |
| Proyección por la longitud total de la línea | W84–85 | W86–87 |
| Proyección conservando el desfase del final | W89–90 | W90–91 |

En el extremo derecho hay dos 070 simples y entre ellos un grupo con 600. Al compararlos con las dos menciones de *vai* y la última de *manu*, los tres pares dan el mismo desplazamiento local, +25 en D1 y +24 en D2. Esa regularidad no garantiza que el desplazamiento siga fijo hasta el doble. Antes del doble hay un 007. Si lo vinculamos al *Rei* de W88 o W93, una lectura en orden tampoco alcanza W83. Existe otro *Rei* en W47, mucho más alejado, por lo que no se fuerza una única solución.

**Conclusión.** La repetición gráfica está comprobada. Su parecido con la estructura de W83 no da una identificación sólida. No se propone leer 022bfy como *moku*, *tai*, *uta* ni como especie marina. La combinación de dos signos idénticos tampoco codifica de forma visible la distinción entre esos dos términos.

Ejecutar `node cotejo/terceraSerieHP.js DATOS --verificar`. Véanse los [datos necesarios](serieHP.md#reproducción).