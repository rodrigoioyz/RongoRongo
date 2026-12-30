# B546 · Cuánto se distingue en los dos pasajes del reverso de P

29 de diciembre de 2026 · [Localización](sitiosEspacio.md) · [H en fotografía](registroHv6.md) · [Calcos en B523](trazos386.md) · [Control de la trama de impresión](tramaP.ps1)

La [reproducción de 1760 × 472](../mamari/Rongorongo_P-v_Great_St_Petersburg.jpg) procede de Fedorova y Knórozov, 1988, según la [ficha del archivo](https://commons.wikimedia.org/wiki/File:Rongorongo_P-v_Great_St_Petersburg.jpg). Los puntos de imprenta y una banda desvaída impiden confirmar qué dedos pertenecen a cada cuerpo. Se inspeccionaron especialmente las zonas derechas x=1240–1719, y=170–309 y x=1050–1669, y=350–434, además de la vista completa. Son zonas de búsqueda. No se pudo identificar en ellas, con ambos límites, ni la repetición larga de Pv7 ni las dos figuras de Pv11. **Quedan sin medida en la fotografía.** Tampoco se usó el negativo más pequeño como nueva muestra.

Para comprobar si el problema se reducía a la trama se calculó una copia de inspección con media binomial 5 × 5 y contraste local. El filtro no permite recuperar información ausente y puede fusionar surcos. No se contaron puntas sobre la imagen filtrada. Se puede reproducir en PowerShell 7 con System.Drawing en Windows, desde la raíz y con destino nuevo, mediante `./cotejo/tramaP.ps1 mamari/Rongorongo_P-v_Great_St_Petersburg.jpg inspeccionP.png`. SHA-256 de la entrada `a25f4c8ad1eb6b1bd68572b49aa87424a7eff485da983fc6af103c4ad530c0f8`.

## Medición secundaria de los dibujos

Se conservaron los píxeles de las copias de consulta de B523. El origen es la esquina superior izquierda. Los dos dibujos reúnen los renglones ya orientados. D es la distancia horizontal aproximada entre el eje de la cabeza y el inicio del trazo vecino a la altura de la mano. La suma o resta de un píxel en cada extremo puede desplazar D en dos píxeles. Ante un empalme se marca una zona de unión aproximada.

| Calco | D1 | Lado | x cabeza | x vecino | y superior e inferior | D / altura |
|---|---|---|---:|---:|---|---:|
| Hv6 | G18 · 384 | derecha | 332 | 347 | 135–154 | 15/19 |
| Pv7 | G60 · 386 | izquierda | 869 | 855 | 146–165 | 14/19 |
| Pv7 | G62 · 386 | derecha | 895 | 906 | 146–164 | 11/18 |
| Hv10 | G42 · 384 | derecha | 513 | 527 | 238–257 | 14/19 |
| Pv11 | G47 · 384 | derecha | 661 | 672 | 241–258 | 11/17 |
| Pv11 | G53 · 384 | derecha | 748 | 757 | 241–258 | 9/17 |

Referencias de [H](https://commons.wikimedia.org/wiki/File:Barthel_Hv.png), copia de 1000 × 314, y de [P](https://commons.wikimedia.org/wiki/File:Barthel_Pv.png), copia de 1000 × 262. Ampliar sin interpolación las cajas (320,130,40,30), (850,140,65,30), (500,235,44,25) y (650,240,120,22), respectivamente Hv6, Pv7, Hv10 y Pv11. El código corresponde a las matrices y la dirección al dibujo. En Pv7 se distinguen dos siluetas. Que las dos reciban el mismo número depende de la edición. En los dibujos de H los contornos se tocan cerca del extremo, en particular junto a 074f. El punto de separación exacto es discutible.

En P, las dos figuras derechas catalogadas 384 abarcan 0,53 y 0,65 alturas. La de 386 que apunta a la derecha cae entre ambas con 0,61. En los dos dibujos del mismo pasaje, Hv6 y el segundo caso de Pv7, la estimación puntual da más sitio a 384. Por tanto, ni siquiera en estos dibujos queda un umbral simple de separación. El cambio de escala, el límite entre trazos y la decisión del dibujante impiden transferir las cifras a la madera.

En Hv10 y Pv11, el 384 asociado con 074 se conserva en las dos versiones. Más adelante Pv11 da 384 junto a 078 donde Hv10 tiene 381 junto a 078. Se mantiene aparte esta alternancia con la mano hacia dentro.
