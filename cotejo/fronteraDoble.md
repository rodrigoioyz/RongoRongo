# B454 · ¿Obliga el 002 siguiente a usar 011?

29 de diciembre de 2026 · [Comparación inicial](inventarioDoble.md) · [Programa](fronteraDoble.js) · [Casos y excepciones](fronteraDoble.json)

**No como regla general.** Fuera del grupo investigado hay barras de ambos tipos antes de un grupo que comienza por 002. En varios ejemplos se conserva también el componente al que se une la barra.

| Tras retirar todos los 200.200.011 | D1 | D2 |
|---|---:|---:|
| Grupos con 001 al final antes de 002 | 14 | 12 |
| Grupos con 011 al final antes de 002 | 2 | 2 |
| De los primeros, unidos a otro componente | 4 | 2 |
| De los segundos, unidos a otro componente | 1 | 1 |

En D1, Ca1 #20 da **380.011 – 002** y Kr4 #7 da **380.001 – 002**. En D2 el primero continúa por 002.034 y el segundo por 002. La base siguiente se conserva. A diferencia del [control de 380.011 frente a 380.050](../mamari/tres380.md), aquí se compara específicamente la alternativa 001. Los demás vecinos y las piezas difieren. K carece de lectura de Metoro.

## ¿O se trata de una regla para cualquier duplicación?

Se buscan dentro de cada grupo tres componentes contiguos X.X.barra, con X distinto de la barra y sin ningún 0 ni 999 en el grupo. En las 244 líneas de D1 y las 338 de D2 **todos los ejemplos son los ya conocidos con X = 200 y barra = 011**. El orden inverso barra.X.X tampoco tiene ejemplos admisibles. No aparece una segunda base que permita generalizar una regla para marcar el plural.

El control más próximo sin barra es R. Una cadena de 200 va seguida directamente por 002 en Ra1 #15 de D1 y Rb2 #10 de D2. Las ediciones cuentan cuatro y tres figuras respectivamente. No es un par. No se utiliza como sustitución de Aa5.

## Qué queda sin separar

Para los ejemplos observados son compatibles al menos dos explicaciones. La terminación puede formar parte de cómo se dibuja esa pareja, o puede pertenecer a una expresión más larga que incluye 002. Para distinguirlas se busca la misma pareja con barra ante otra continuación, o una pareja sin rayado en el mismo entorno. Los datos actuales desaconsejan convertir el rayado en una marca general de duplicación o en una exigencia universal de 002.

El orden es el de [las matrices de inscripción](../experimentos/Prueba_anatomia.js), no el del recitado cuando se recorre en dirección inversa. Para el siguiente grupo se exige únicamente que su primer componente sea 002. Comprobación con `node cotejo/fronteraDoble.js --verificar`.
