# B481 · Dos copias de 010.001 – 050 – 001.010

29 de diciembre de 2026 · [Código](ordenDiezHP.js) · [Inventario y excepciones](ordenDiezHP.json) · [Las trece tablillas](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json)

**010 tiende a ocupar la segunda posición en los pares gráficos, pero puede aparecer en ambas con la misma base.** Un pasaje fuera de la lista de siete conserva una inversión a ambos lados de 050. Las dos copias la reproducen en el mismo sentido. Esto no es una alternancia libre entre manuscritos.

| Criterio sin la lista de H y P | 010 primero | 010 último | Bases con los dos órdenes |
|---|---:|---:|---:|
| Parejas sin letras | 27 | 76 | 7 de 32 |
| Incluyendo bases con letras, sin juntarlas | 34 | 113 | 8 de 49 |
| 010f por separado, con todas las bases | 6 | 10 | 0 de 8 |

La segunda fila incluye a la primera. Solo se conservan pares separados por un punto, con cifras inequívocas y letras opcionales. Se eliminan los ceros iniciales, el asterisco final de línea y la serie Hv9 G17–53, Pv10 G29–56 y Pv11 G1. Se apartan las bases con puntuación dudosa y las que también son 010. El recuento es de ocurrencias, no de textos independientes.

## Dos controles internos

Las bases sin letras que admiten los dos órdenes son 001, 002, 006, 007, 067, 200 y 700. En Sb4 aparecen 010.700 en G23 y 700.010 en G26 y G29. El [índice de Barthel, pp. 93–94](https://kohaumotu.org/Rongorongo/Barthel/Barthel_82-150.pdf#page=13) permite cotejar el ejemplo y distingue 010f, que llega a equiparar con 022f en una entrada.

Al pedir la misma base, la misma forma de 010, un único grupo en medio y el orden invertido, solo quedan dos lugares, **Pr9 G29–31 y Hr10 G15–17**. Los dos conservan 099 antes y 022 después. La figura central queda flanqueada por dos 001 con los 010 hacia fuera en la transcripción. No se infiere de este orden cómo se recorría la ligadura al pronunciarla. Para 011 fuera de la lista hay un solo par estricto, en Aa5, de modo que no se puede establecer la misma flexibilidad para 011.

## Qué representa 010

- **Forma.** [Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf) incluye 10 entre las formas de mano. [Davletshin 2012, p. 269](https://thepolynesiansociety.org/jps/index.php/JPS/article/download/JPS.121.3.02/13/60#page=27) llama «brote» a 10a y mantiene la duda sobre esa identificación en sus trabajos posteriores. [Valério, p. 204](https://doi.org/10.1093/oso/9780198908746.003.0011) lo caracteriza como un objeto erguido con extremo redondeado o plano. Esas etiquetas describen parecidos.
- **Función local.** El miembro que acompaña a la barra en las siete posiciones contribuye a reconocer la fórmula completa. No hay en el contraste de [B475](quitarSerieHP.md) una pareja equivalente que conserve 011 y pierda solo 010. No sabemos si 010 marca por sí solo la enumeración.
- **Lectura.** La propuesta [*haka-papa* de Barthel](papaCierre.md) y la de [*mea-ꞌā* de Davletshin](https://doi.org/10.15286/jps.131.2.185-220) requieren interpretar la relación entre los dos componentes. La posición gráfica final por sí sola no permite elegir una partícula pospuesta frente a la lectura de un conjunto.

Ejecutar `node cotejo/ordenDiezHP.js DATOS --verificar`. Véanse los [datos necesarios](serieHP.md#reproducción).