# B441 · Dos formas en Bv6 ante la misma expresión de Metoro

29 de diciembre de 2026 · [Programa](ordenBv6.js) · [Cada reparto resumido por posición](ordenBv6.json) · [Qué mostraban los dibujos](trazosOnce.md)

**En Aruku Kurenga Bv6 se puede llegar dos veces a *ki te henua* sin utilizar *henua* para ubicar los pasajes.** Una vez el grupo es 001 simple y la otra es 011.209a. La segunda coincidencia corresponde al compuesto entero. La marca también se extiende al pez anterior según el dibujo de Horley. Este caso no aísla el aporte de las rayas.

## Qué cambia respecto de las pruebas anteriores

[R134](../mamari/limite011.md) ubicó por proximidad la mención de W26 y [B200](../baston/dosParesB.md) usó 001 y *henua* para estudiar las duplicaciones de 095f. Aquí se invierte la pregunta y se retiran del ajuste **todas** las referencias a la familia de 001 y a las dos grafías *henua* y *fenua*. Es una comprobación retrospectiva. Reutilizar la pareja propuesta en B200 tiene riesgo de circularidad, por lo que se calcula también su retirada.

| Grupo en la [línea grabada según la transcripción](https://kohaumotu.org/rongorongo_org/b/bv0506.html) | Segmento del [recitado XVI, p. 178, manuscrito p. 134](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=11) | Función en la comprobación |
|---|---|---|
| G7 · 002.052x | W8 con *maitaki* | Extremo izquierdo |
| G11 · **001** | W12 · *ki te henua* | Se comprueba al final |
| G12–13 · 095f, 095f | W13 y W14 con *nuku* | Referencias consecutivas |
| G14 · 105 | W15 termina en *te fenua* | Se conserva la grafía con f |
| G15 · 001.300 | W16 · *ki te henua* | Admite otras asignaciones |
| G22 · 700 | W25 acaba en *ika* | Referencia antes del compuesto |
| G23 · **011.209a** | W26 · *ki te henua* | Se comprueba al final |
| G27 · 002 | W31 con *maitaki* | Extremo derecho |

De los cuatro grupos con 002 y cuatro segmentos con *maitaki* en la línea, se usan el segundo y el tercero como extremos. Dentro hay dos grupos con 095 y dos segmentos con *nuku*, un grupo con 700 y un segmento con *ika*. Se respeta el orden. Al comienzo cada referencia recibe un solo segmento. Cada grupo libre recibe de uno a tres, sin saltos ni solapamientos. No se presupone que las referencias sean traducciones correctas.

## Cuánto depende de esas decisiones

| Condición entre los dos extremos | Repartos | Incluyen W12 en G11 y W26 en G23 | Dejan solo esa frase en cada grupo |
|---|---:|---:|---:|
| Con *nuku* e *ika* | 144 | 144 | 108 |
| Sin *ika* | 442 | 219 | 135 |
| Sin *nuku* | 420 | 264 | 165 |
| Sin ninguno de los dos | 1.311 | 363 | 198 |
| Las referencias interiores pueden abarcar más segmentos | 274 | 220 | 165 |
| Exactamente un grupo libre sin voz | 5.056 | 4.408 | 2.820 |
| Las dos últimas condiciones juntas | 12.708 | 7.962 | 5.229 |

**La necesidad en la primera fila procede de los límites elegidos.** Entre W8 y W13 hay exactamente cuatro segmentos para cuatro grupos. Después de *ika*, G23 recibe necesariamente el primer segmento libre y a veces el siguiente. Son distribuciones de una sola línea, no 144 observaciones ni probabilidades de desciframiento. Ambas matrices arrojan las mismas cifras.

Fuera de Bv6, en D1, 700 e *ika* coexisten en 27 de las 37 líneas con 700. En D2 son 27 de 38. Para 095 y *nuku* son 21 de 31 y 21 de 30. La coaparición por línea solo da plausibilidad a los apoyos. No fija una posición por sí sola.

## Un límite adicional

En los 144 repartos iniciales G14 recibe W15. El código oral 344 de *fenua* aparece además en Ab2 y Aa1. Ninguna de las otras 82 líneas con voz contiene 105 en estas matrices. No hay réplica para deducir que 105 escriba *fenua* ni para asignar a 011 una diferencia entre f y h. Se dejan separados los dos registros.

Verificación desde la raíz con `node cotejo/ordenBv6.js --verificar`.
