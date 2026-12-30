# B456 · La segunda barra rayada de Aa5 como control

29 de diciembre de 2026 · [Asignación propuesta para la primera](piriDoble.md) · [Código](segundoDoble.js) · [Repartos completos](segundoDoble.json)

Si la primera barra de **200.200.011** aporta *henua* después de una descripción de las dos figuras, se puede buscar el orden inverso en **011.010**. La misma palabra debería quedar al principio de la expresión, antes de lo que se atribuya a 010. Se conoce ya el contenido de la línea. La prueba examina la coherencia de la explicación, sin tratar este segundo lugar como un descubrimiento a ciegas.

## El precio de reunir W37 y W38

Se consultó la clave `36/37.38` en los [resultados de B451](ordenDoble.json), sin ejecutar otra vez aquella búsqueda. Esta clave atribuye W36 a 001 y W37–38 a la pareja con barra, como extensión de la lectura de [Aa5-37](https://www.helulf.se/Rongorongo/Objects/A/At76t4.htm) al grupo anterior.

| Omisiones de grupos entre los límites de B451 | D1, repartos compatibles / total | D2, compatibles / total |
|---|---:|---:|
| Ninguna | 0 / 1 | 55 / 352 |
| Una | 13 / 210 | 1.560 / 10.560 |
| Dos | 858 / 9.555 | 11.970 / 95.832 |

D1 separa tres parejas anteriores de 001 y 058. Dar una voz a cada grupo agota los segmentos disponibles y deja W37 al 001 anterior. D2 agrupa esas parejas y admite sin omitir grupos que la barra lisa y la pareja con barra reciban cada una una mención de *henua*. La conclusión depende de la segmentación. Las fracciones cuentan posibilidades, sin ponderarlas.

## El otro 011 cambia de posición

Se conservan como límites los 002 correspondientes, por hipótesis, a W39 y W47. Entre los dos hay seis grupos para siete segmentos de [la recitación XIII, p. 187](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=20). En las dos matrices el interior es **044 – 067 – 001 – 126 – 008 – 011.010**, una vez retiradas las letras de variante.

Si cada grupo recibe de uno a tres segmentos consecutivos y ninguno queda sin voz, hay seis opciones. En solo una, 011.010 recibe W45–46. Si además se adopta el [intervalo de plantas de Barthel, C2, p. 215](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=48) y se reserva exactamente W40–43 para los primeros cuatro grupos, quedan las dos siguientes.

| Reparto | 008, G45 de D1 o G42 de D2 | 011.010, G46 de D1 o G43 de D2 |
|---|---|---|
| A | W44 *o te hetu* | W45 *no te henua* y W46 *te hokohuki* |
| B | W44–45, hasta *no te henua* | W46 *te hokohuki* |

Solo A conserva el orden que se buscaba. Aun así, asignar dos segmentos al grupo no demuestra que cada componente corresponda exactamente a uno de ellos. Si se admite **un** grupo sin voz entre los dos límites, quedan 90 repartos. De ellos, 26 respetan el intervalo de plantas y 12 de esos 26 dan exactamente W45–46 a 011.010.

## ¿Hay motivo independiente para limitar 008 a un segmento?

En las 83 líneas con voz hay dos casos de 008 simple seguido de 600 simple, uno en cada pasaje de la tabla. Se buscaron también las transiciones de *hetu* o *hetuu* a un segmento con *manu* sin exigir primero que hubiera esos signos. Aparecen cinco, incluidas dos en Ab8.

| Grupos en orden | Transición oral candidata | Qué revela |
|---|---|---|
| [Ab8](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=17) G32–34, 008 – 600 – 001 | W34–36 contiene *hetu*, *manu*, *henua* en ese orden | Es compatible con un segmento por grupo. La otra transición de Ab8, W11–12, carece de *henua* en el siguiente segmento. |
| Aa5 G76–77 en D1 y G73–74 en D2, 008 – 600 | W80 y W81 contienen *hetu* antes de *manu* en W82 | La secuencia admite una mención adicional antes del ave. No permite fijar automáticamente el límite de 008 en W44. |

Hay otro control negativo. La secuencia oral de un segmento con 6 (*henua*) y el siguiente con 176 se da en **nueve** lugares. El único grupo exacto 011.010 de estas 83 líneas está en Aa5. Las dos líneas con 001.010 exacto, Ab2 y Ab8, carecen de esa transición. No se recupera una correspondencia general ni un segundo ejemplo que elija el reparto A.

**Balance.** Las dos barras rayadas admiten una lectura coherente con *henua*, con la palabra al final en el primer grupo y al inicio en el segundo. Para obligar a esa lectura hay que imponer límites que los controles no establecen. No se puede atribuir al rayado por sí mismo una propiedad, un territorio o un nombre.

Reproducción desde la raíz con `node cotejo/segundoDoble.js --verificar`. El programa lee el JSON de B451. En la prueba con omisión, el intervalo C2 exige la cobertura exacta de W40–43 por los cuatro grupos en conjunto, permitiendo que uno de ellos quede sin voz.
