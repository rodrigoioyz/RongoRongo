# Bastón de Santiago y tablilla de Honolulu B.3629

**25 de diciembre de 2026** · [Estudio de partida](Informe_Baston_Y.md) · [Fotografías, dibujos y escaneos](grafia530.md) · [Volver al proyecto](../README.md)

**Qué comparten las terminaciones de 430.076 – 530.** En los tres pasajes se transcribe un signo suelto inmediatamente después de la familia 530. El signo cambia. Solo en I5 hay una barra explícita inmediatamente después. La evidencia permite reconocer una posición compartida. No permite identificar un mismo sufijo ni traducir la secuencia.

| Pasaje de Barthel | Secuencia con las marcas editoriales | Cómo continúa | Dibujos del mismo pasaje |
|---|---|---|---|
| Bastón I5 | 430.076 – D530 – **381** | Barra y luego 090.076 | [Barthel](https://kohaumotu.org/Rongorongo/images/ba/I/Ia0502.png) · [Fischer](https://kohaumotu.org/Rongorongo/images/fi/I/Ia0502.png) |
| Bastón I3 | 430.076 – D530 – **298** | 076 separado en el impreso. La segmentación es incierta. | [Barthel](https://kohaumotu.org/Rongorongo/images/ba/I/Ia0306.png) · [Fischer](https://kohaumotu.org/Rongorongo/images/fi/I/Ia0306.png) |
| T8, también Ta08 y Tb4 en D2 | 430.076 – 530 – **020** | V023.076 – 530 – 079 | [Barthel](https://kohaumotu.org/Rongorongo/images/ba/T/Ta0801.png) · [Fischer](https://kohaumotu.org/Rongorongo/images/fi/T/Ta0801.png) |

El punto une componentes de un grupo. D indica una identificación parcial en la clasificación de Barthel y V una variante. Las fotografías públicas y el modelo 3D consultados no permiten verificar con seguridad los tres lugares precisos. La fotografía de T permite localizar otro 530 en T3, seguido de 069. Véanse el [detalle del cotejo](grafia530.md#auditoría-de-las-fotografías) y el [impreso, pp. 71 y 80](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf).

## Qué añade el contexto

En I3 y T8 reaparece la familia 530 tres posiciones después. Los inicios 023.076 y 430.076 cambian de orden al reducirlos a números. I3 añade 022h antes del primer D530. Cuando se buscan solo los inicios consecutivos, sin fijar centro ni distancia, se recupera el mismo paralelo y uno más entre I8 y Gv4. En ambos pares de piezas la forma de 430.076 se conserva en el impreso y el otro inicio lleva una marca editorial distinta.

Las tres bases 381, 298 y 020 se encuentran también antes de 076 en el Bastón. El cotejo con el impreso restringe la identidad literal a **381**. Las otras formas son **V298** y **020f**. El recitado disponible tampoco permite asignar una palabra específica a 530.

## Registro de investigación

Los documentos conservan el orden de la investigación. B04 precisa las equivalencias de B01 a B03 y B06 distingue los centros del Bastón según el impreso. D1 y D2 son ediciones de las mismas inscripciones.

| Registro | Pregunta y resultado |
|---|---|
| [B01 · Límites](limites530.md) | ¿Dónde acaba el grupo? Tres continuaciones diferentes y criterios de prueba. |
| [B02 · Posiciones](ventanas530.md) | ¿Vuelven a aparecer en otro lugar? Retornos numéricos y contraejemplos al cierre universal. |
| [B03 · Dos centros](retornos530.md) | ¿Qué cambia alrededor del pasaje? Dos 530 a distancia tres e inicios en orden inverso. |
| [B04 · Grafía](grafia530.md) | ¿Qué se puede ver? Inventario de imágenes, calcos, marcas del impreso y límites de identificación. |
| [B05 · Recitación](voz530.md) | ¿Se anticipa una palabra en Mamari? El criterio obtiene un acierto en las 17 ventanas posibles. |
| [B06 · Variantes](variantes530.md) | ¿Qué queda al distinguir D530? Solo un control adicional estable, 606.076 – D530 – 072. |
| [B07 · Inicios](inicios530.md) | ¿Se conserva el paralelo al omitir el filtro por 530? Sí. Se identifica también el caso I8 y Gv4. |

## Comprobación y evidencia pendiente

Desde la raíz del repositorio, con Node.js moderno, ejecutar `node baston/verificar530.js`. El programa compara cinco análisis con los archivos JSON y verifica la matriz de partida. La inspección de imágenes es manual. El [programa de inspección de la superficie](superficie530.js) requiere el GLB con la huella indicada en B04.

**Próxima observación decisiva.** En I3, comprobar si el 076 contiguo a 298 comparte surco con él, queda separado o se une al siguiente grupo. Para evitar reconocer un glifo fuera de contexto se necesita una toma que abarque desde 023.076 hasta 071, preferentemente con luz desde dos direcciones. En I5 deben entrar ambas barras y en T8 los dos 530, desde 002 hasta 079. Sin esos vecinos, ninguna figura aislada resuelve el límite.
