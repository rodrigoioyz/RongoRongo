# R209 · ¿En qué posiciones puede alternar 551d con dos componentes?

23 de diciembre de 2026 · [Serie de 022](README.md) · [Primera comparación](formas.md) · [Cálculo](variantes551.js)

**En dos lugares de P y Q se conservan los vecinos inmediatos y cambia el centro.** Q muestra `551d` donde P tiene `081 061` ante `013` y `008 061` ante `200`. La coincidencia se pierde al exigir también la misma variante de `015`. Es una correspondencia local en versiones de un pasaje compartido. La identidad del signo y su pronunciación siguen abiertas.

## Qué se ve en la edición de 1958

El [archivo de Barthel](https://kohaumotu.org/blog/rongorongo/barthel/) separa las tablas de formas de los calcos de las tablillas. Se cotejaron tres de las ocho páginas de las *Formentafeln*. Los números llevan ceros iniciales por convención del proyecto.

| Lámina y tipo | Rasgos visibles en el ejemplar de catálogo |
|---|---|
| [1](https://kohaumotu.org/Rongorongo/Barthel/Barthel_Formentafeln.pdf#page=1) · 008 y 081 | Ambos tienen un centro circular. En 008 se proyectan puntas largas hacia abajo. En 081 sobresale un eje inferior con extremo bifurcado. |
| 1 · 061 y 022 | 061 es estrecho, curvo y tiene trazos cortos en el extremo superior. Hay cuatro dibujos para 022, con diferencias de contorno y trazos laterales. |
| [4](https://kohaumotu.org/Rongorongo/Barthel/Barthel_Formentafeln.pdf#page=4) · 386 | El perfil incluye una prolongación elevada que termina en tres puntas y una parte inferior doblada. Se distingue de 061 aislado. |
| [6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_Formentafeln.pdf#page=6) · 551 y 552 | Comparten un cuerpo con círculo central y un apéndice derecho curvo con trazos cortos. En 551 la parte superior se une al centro por un tallo. En 552 se ve un arco separado sobre el cuerpo. |
| 6 · 553 y 554 | Los dos conservan el círculo. En 553 las prolongaciones superiores se abren en abanico. Barthel ilustra dos formas de 554. |

El apéndice de 551 se parece a 061, pero también aparece en 552. La semejanza por sí sola **no identifica** un componente separable. La lámina 6 presenta un solo modelo de 551. Las [letras de variante](https://kohaumotu.org/Rongorongo/Glyph_Library/glyph_variants_list.html) proceden de la edición digital. No hay base aquí para adjudicar la letra *d* al modelo impreso.

## Las catorce ocurrencias de cada matriz

Se repusieron las letras por línea y orden a partir de [P–H–Q 3](https://kohaumotu.org/Rongorongo/Paralleltexts/aligned_PHQ03.html), [P–H–Q 5](https://kohaumotu.org/Rongorongo/Paralleltexts/PHQ05.html) y [Tahua Aa1](https://kohaumotu.org/Rongorongo/A/Aa01.html). Los números G identifican los grupos de D1 y D2 contados desde uno. La cara *r* de P, H y Q en D1 figura como *a* en D2.

| Línea | G en D1 | G en D2 | Variantes en orden | Componente o grupo siguiente |
|---|---|---|---|---|
| Pr3 | 34, 40 | 33, 38 | 551b, 551 | 003a en ambos |
| Hr3 | 41, 47 | 41, 47 | 551a, 551b | 003a en ambos |
| Qr3 | 29, 35 | 29, 35 | 551es, 551a | 003a en ambos |
| Hr5 | 51, 55 | 51, 55 | 551c, 551d | 141h:059x, 110y |
| Hr6 | 1 | 1 | 551d | 200 |
| Qr5 | 42, 46, 50 | 44, 48, 52 | 551d, 551d, 551d | 110a, 013, 200 |
| Aa1 | 16, 20 | 18, 22 | 551, 551 | 061c, 022bfy |

Los seis casos anteriores a 003a corresponden a dos posiciones en tres copias. Ninguno lleva *d*. Los cinco `551d` corresponden a tres posiciones de la serie de 022 en H y Q. En Tahua, la edición digital incluso presenta `551` seguido de `061c`. La [p. 44 impresa](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=2) difiere en ese punto. D1 y D2 comparten las mismas anotaciones de letras en esta prueba, por lo que los dos recuentos no son independientes.

## Comparación con los vecinos visibles

Se buscaron primero terminaciones numéricas comunes, sin forzar el ordinal de la lista. Las celdas reproducen los códigos de la [edición paralela](https://kohaumotu.org/Rongorongo/Paralleltexts/PHQ05.html). Se conservan el asterisco del final de Hr5 y la distinción entre los dos lados de la unión `386:008`.

| Final | P | H | Q |
|---|---|---|---|
| 110 | 015a 022f **386:008** 110 | 015b 022cf **551d** 110y | 015a 022cf **551d** 110a |
| 027 | 015 022f **081 061** 027 | Sin pareja por final | Sin pareja por final |
| 013 | 015 022cf **081 061** 013 | Sin pareja por final | 015a 022cf **551d** 013 |
| 200 | 015 022cf **008 061** 200 | 015b 022cf\* **551d** 200 | 015b 022cf **551d** 200 |

1. Con la terminación numérica coinciden tres lugares. **Ante 110, P carece de 061 explícito.** La regla que desarrolla siempre 551d como 008 u 081 seguido de 061 falla aquí. La [p. 62](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=20) deja un blanco en P para ese lugar. El dato de `386:008` pertenece a la edición digital.
2. Si se exigen el mismo 022 con sus letras y el mismo final con sus letras, sin asterisco, quedan **P–Q ante 013 y 200**. H aporta un paralelo más débil ante 200 por el asterisco y el cambio de línea.
3. Si también se exige el mismo 015 con sus letras, quedan **cero**. En Q se lee 015a y luego 015b donde P presenta 015 en ambos casos. Las letras registran una diferencia editorial. Su importancia funcional se desconoce.

El criterio se formuló al estudiar las variantes. Las tres comparaciones describen su sensibilidad. No constituyen predicciones a ciegas. El siguiente control material requiere distinguir en los rectos originales la unión del apéndice al cuerpo y la forma inferior, ocultando los códigos y los vecinos al clasificar. Un pasaje de otra familia permitiría comprobar si la alternancia se repite fuera de P–H–Q.

## Reproducción y procedencia

Ejecutar `node serie022/variantes551.js`. El programa busca todos los 551 de ambas matrices, comprueba sus posiciones y los componentes siguientes, y aplica los tres criterios. La transcripción de las letras y la inspección de las láminas son manuales. El programa no clasifica imágenes.

La copia consultada de [Barthel_Formentafeln.pdf](https://kohaumotu.org/Rongorongo/Barthel/Barthel_Formentafeln.pdf) tiene 3.346.436 bytes. Se puede añadir su ruta como argumento para comprobar su SHA-256, `20c35b2c74257086e7217687e9d10fc8b3726e63e93139b24dd3d21e584c865e`. Al descargar el PDF el sitio presentó un certificado vencido. La huella permite comparar copias y no autentica el origen de la descarga. El repositorio conserva la referencia, sin redistribuir el escaneo.
