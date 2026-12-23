# R050 · Una marca del recitado en el calendario

[Reglas fijadas en R049](tahua.md) · [Código](orden.js) · [Salida completa](orden.json)

**Se cumplió la predicción de separación en Tahua.** En ninguno de los tres pasajes externos precede *moe* al par *ahi* → *ika*. En Ca7, en cambio, los tres pares tienen ese antecedente. Cada palabra se busca en un segmento oral distinto y consecutivo, con posibles palabras adicionales.

| Línea | Pareja *ahi* → *ika* | Tríada *moe* → *ahi* → *ika* |
|---|---|---|
| Mamari Ca6 | 19–20 | 18–20 |
| Mamari Ca7 | 6–7, 17–18, 27–28 | 5–7, 16–18, 26–28 |
| Mamari Ca8 | 5–6, 14–15, 22–23 | 13–15 |
| Tahua Aa3 | 55–56 | Ninguna |
| Tahua Aa4 | 57–58 | Ninguna |
| Tahua Aa5 | 70–71 | Ninguna |
| Otras 77 líneas | Ninguna | Ninguna |

Al exigir *moe*, se eliminan las tres coincidencias externas y se pierden dos de las siete internas, ambas en Ca8. Los otros cinco órdenes de las tres palabras dan cero casos en las 83 líneas. Estos recuentos describen el repertorio de Metoro. Los órdenes alternativos pueden ser menos naturales en rapanui, por lo que este control no equivale a una probabilidad de azar.

## Qué cambia

La tríada permite reconocer parte de la sección lunar dentro del material oral conservado. Los tres retornos de Ca7 permiten segmentar el recitado sin medir distancias proporcionales. El mismo procedimiento deja dos huecos en Ca8. Se trata de una pista para delimitar una recitación concreta. La asociación entre cada palabra y un signo sigue siendo ambigua. El contraste externo se limita a tres pasajes de la misma tablilla y de la misma voz.

El ensayo anterior usó 670 y 711 como extremos **gráficos**. El signo 008, que está entre ambos, también tiene antecedentes como evocación del fuego en las descripciones de Metoro (Valério, 2024, tabla 10.2). Por tanto, no hay motivo para convertir automáticamente 670 en *ahi*, ni para deducir del estribillo una instrucción de pesca.

## Reproducir

Ejecutar `node mamari/orden.js`. El programa compara las dos matrices orales y comprueba que son idénticas antes de contar una sola vez. El resultado de R048 con *rima* se mantiene íntegro. Los tres análisis responden a preguntas distintas.
