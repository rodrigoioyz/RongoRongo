# B479 · La entrada séptima y el único doble 711 con recitado

29 de diciembre de 2026 · [Programa](pecesSerieHP.js) · [Grupos y segmentos](pecesSerieHP.json) · [Siete posiciones](../baston/listaHP.md)

**El grupo 206.711.711 de Mamari coincide en ambas matrices con una frase de Metoro que describe a alguien ensartando pescado.** Es un paralelo para el motivo gráfico del grupo 324.711.711 de H. La primera figura cambia y la frase no procede de H.

## Dos búsquedas en sentidos opuestos

Se buscan primero todos los grupos con dos componentes 711 en la misma unidad. Se busca después, en los segmentos orales de las 83 líneas recitadas, la concurrencia de *tui* e *ika*, etiquetas 434 y 169. Se anota además si contienen *tagata*, etiqueta 28. Se calcula el centro proporcional en cada dirección, sin ajustar los resultados por los vecinos.

| Comprobación | D1 | D2 |
|---|---|---|
| Grupos con uno o más 711 en la matriz general | 59 | 60 |
| Con dos 711 en un grupo | Hv9 G53 y Cb14 G14 | Hb9 G53 y Cb14 G14 |
| Con dos 711 y recitado asociado a la línea | Solo Cb14 G14 | Solo Cb14 G14 |
| Segmentos con *tui* e *ika* juntos | 9 | 9 |
| Entre ellos, también con *tagata* | Solo Cb14 W15 | Solo Cb14 W15 |
| Centro de G14 en Cb14 y regreso desde W15 | W15 y G14 | W15 y G14 |

El segmento es *tagata tui i tona ika*, aproximadamente «persona que ensarta su pescado». Véase el [recitado impreso por Barthel, Mamari XIV, p. 192](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=24). La asociación general de 711 con capturar o ensartar pescado ya aparece en [Valério, tabla 10.2](https://doi.org/10.1093/oso/9780198908746.003.0011). Lo que se comprueba aquí es la coincidencia específica de los dos 711 dentro de un grupo y de los tres términos dentro de un segmento, cruzando el texto con voz y la séptima posición de H.

## Dónde falla una equivalencia literal

- En sentido voz → signos, solo 1/9 centros de D1 y 2/9 de D2 contienen siquiera un 711. La correspondencia proporcional es imperfecta. La intersección más restrictiva procede de una sola observación seleccionada retrospectivamente.
- [Davletshin 2017, pp. 80 y 83, signo R](https://www.thepolynesiansociety.org/jps/index.php/JPS/article/download/249/226#page=24) describe dos peces ensartados en Hv9:53 y marca Pv11:1 como dudoso. Su clasificación distingue una captura de otros motivos codificados con 711. La cantidad de peces dibujados puede variar. En [la transcripción con variantes](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) H tiene `324.711:711t` y P `324?.711?`. El calco de P no justifica restaurar un segundo pez.
- **Un pez no identifica el género del texto.** En Ca6–8 el motivo con 711 forma parte de una fórmula que divide una secuencia lunar. La relación con el mar en H gana apoyo iconográfico. Siguen abiertas una descripción de pesca, una lista de recursos o nombres que incorporen ese motivo.

No se asigna el valor *ika* a 230, a 324, al conjunto 011.010 ni a cada 711. La prueba no identifica el número gramatical. Desde la raíz, `node cotejo/pecesSerieHP.js --verificar`.