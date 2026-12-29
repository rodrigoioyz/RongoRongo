# ¿Se recupera 27 si se oculta el número?

**B382–B383 · 28 de diciembre de 2026** · [Procedencia de la pregunta](formulasFinales.md) · [Programa](buscarFinal.js) · [Clasificaciones, empates y posiciones](buscarFinal.json)

## B382 · Poner en competencia todos los componentes disponibles

Se mantienen fijas las fórmulas *haga (o) tere* y *haga (o) rave*. Cada uno de los 4221 segmentos de Metoro apunta al centro de un grupo o, como segundo modelo, a ese grupo y sus vecinos inmediatos. Un número gráfico propone todos los segmentos cuya ventana lo contiene. Se ordenan los números por F1, igual a dos veces los aciertos divididos por la suma del número de avisos y el de segmentos objetivo. Esto penaliza tanto la ausencia como los avisos fuera de la fórmula. Se excluyen 0 y 999. Una repetición del mismo componente dentro de la ventana cuenta una sola vez.

| Ventana y matriz | Candidatos | Primero | Segmentos recuperados de diez | Avisos totales | Segundo |
|---|---:|---:|---:|---:|---:|
| Centro D1 | 439 | 27 | 6 | 29 | 240 y 244 empatados |
| Centro D2 | 438 | 27 | 6 | 32 | 240 |
| Hasta un vecino D1 | 439 | 27 | 9 | 83 | 673 |
| Hasta un vecino D2 | 438 | 27 | 8 | 82 | 673 |

El 27 también ocupa el primer lugar con la ventana central al buscar cada expresión por separado y al incluir los 98 segmentos con *haga*. Los avisos son **segmentos del recitado**. En ocasiones dos segmentos apuntan al mismo grupo. No son apariciones independientes de 27. Con el mejor resultado por cobertura, 74 de 83 avisos en D1 quedan fuera de la fórmula. No cabe usar 27 como traducción automática de ninguna de las dos expresiones.

## B383 · Dejar fuera una tablilla o los dos pasajes parecidos de B

Se calculó de nuevo el primer puesto sin consultar los ejemplos de la fila indicada y se evaluó la recuperación en los excluidos. Con el grupo central, **gana 27 en todos los casos**. Las fórmulas ya se habían elegido mirando las cuatro piezas. Es una comprobación interna de estabilidad, no una predicción ciega.

| Excluidos al ordenar | Segmentos de la fórmula en lo excluido | Recuperados D1 / D2 | Avisos en lo excluido D1 / D2 |
|---|---:|---:|---:|
| Bv5 y Bv6 | 3 | 3 / 3 | 7 / 7 |
| Aruku Kurenga | 4 | 4 / 4 | 16 / 17 |
| Mamari | 3 | 2 / 1 | 4 / 3 |
| Keiti | 3 | 0 / 1 | 3 / 6 |
| Tahua | 0 | — | 6 / 6 |

Al ampliar la ventana a los dos lados, omitir Mamari da un empate de 663 y 673 y ninguno recupera los tres casos excluidos. Omitir Keiti da 673 en D1 y 27 en D2. El vecino de Bv6 recoge parte de la señal de una fórmula repetida. Para *tere* solo, con la ventana amplia gana 673 en ambas matrices. La manera de alinear importa.

**Conclusión.** La relación de 27 con una parte del repertorio oral de Metoro supera la simple observación de un único lugar. Queda sin probar que por sí mismo represente *haga* en la escritura. P, Q y H ni siquiera están en las cuatro recitaciones. El paso siguiente es invertir la clasificación, ocultando ahora todas las palabras y observando cuál se recupera para cada número, sin seleccionar primero las expresiones.

Se comprueba con `node baston/buscarFinal.js I.csv tablets.json --verificar`.
