# B1061–B1062 · ¿Se acaba el renglón donde faltan los tres 600?

1 de enero de 2027 · [Protocolo B1060](plan89.md) · [Guía y conclusión](guia89.md)

**La forma corta se encuentra en el interior de dos líneas.** En los dos casos quedan 14 grupos catalogados después del tercero de los lugares comparados. Esto debilita una explicación por agotamiento inmediato del renglón. Todavía cabe que el grabador planificara el espacio de toda la línea o que las versiones fueran distintas antes de grabarlas.

## B1061 · Medir dos cosas diferentes

En [B1058](repeticion88.md) se localizó la diferencia ya visible en [Barthel 1958, p. 67](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=77). Se cotejaron dos medidas. La primera cuenta grupos de la línea completa de RRC, incluidos los lugares deteriorados. La segunda usa el punto de inicio de cada 600 en el dibujo completo de Q y el intervalo anterior al grupo correspondiente de H y P. El punto se midió visualmente. La posición horizontal se expresa como porcentaje del ancho dibujado del renglón, desde la izquierda. No es una medida en milímetros.

| Línea y posición en la cara | Grupos de referencia | Total de grupos | Grupos que quedan tras cada referencia | Posición horizontal aproximada |
|---|---|---:|---|---|
| H, línea 3 de 12 | Hv3-029, 031, 032 | 46 | 17, 15, 14 | 66,5 %, 69,7 %, 72,4 % |
| P, línea 5 de 11 | Pv5-033, 035, 036 | 50 | 17, 15, 14 | 68,7 %, 71,3 %, 73,3 % |
| Q, línea 6 de 9 | Qv6-022, 025, 027 | 36 | 14, 11, 9 | 61,4 %, 68,5 %, 74,9 % |

Ningún lugar cae en el primer o último quinto ni entre los últimos cinco grupos. Ninguna de las tres líneas toca el borde superior o inferior de la cara. Desplazar cinco píxeles a la derecha las coordenadas seleccionadas tampoco las lleva al último quinto. En P se conserva la reserva sobre `200.63.256.` de [B1058](repeticion88.md). Sin P, el contraste entre H y Q se mantiene.

[Medidas completas](margen89.tsv) · [Lámina comparativa](lamina89.svg) · [Secuencias literales](cotejos89.tsv)

[Barthel, p. 162](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=172) comenta la simplificación de formas en extremos y esquinas. [Davletshin 2017, p. 80](https://thepolynesiansociety.org/jps/index.php/JPS/article/download/249/226#page=21) considera esa posibilidad para el número de peces representados en un signo. Ninguno de esos argumentos implica que se hayan omitido tres signos completos. [Horley 2009, p. 255](https://doi.org/10.4000/jso.5813) explica que la preparación de un calco puede regularizar la distancia entre signos. Esta advertencia impide calcular cuánto sitio había entre dos incisiones a partir del dibujo. Las distancias respecto del final se usan solo para comprobar si la zona es terminal.

## B1062 · Control de margen en el resto de RRC

Se partió de 8.117 grupos externos. Quedan 7.237 grupos en 999 tramos legibles según [B1021](marcas85.cjs). Para las comparaciones de esta sección se exige identidad de los grupos completos sin quitar sufijos. Se buscan dos grupos iguales antes y otros dos después de un lugar donde una versión presenta un grupo adicional. Los cuatro grupos de control deben contener al menos tres valores distintos. Se descartan los objetos con varias posiciones posibles en un mismo marco. Hay dos controles de sensibilidad, uno que retira las tres líneas iniciales y otro que retira casos donde el elemento variable es idéntico al grupo inmediatamente contiguo.

En ambas versiones se usa la posición del primer grupo compartido que sigue a la diferencia. Así, en Q el primero es ahora 015, un grupo después del 600 medido en la sección anterior.

| Filtro | Marcos diferentes | Pares de posiciones | Solo la corta en el quinto final | Solo la larga allí | Ambas allí |
|---|---:|---:|---:|---:|---:|
| Dos vecinos a cada lado | 9 | 16 | 1 | 1 | 0 |
| Sin Hv3, Pv5 ni Qv6 | 7 | 12 | 0 | 1 | 0 |
| Sin repetición contigua del grupo variable | 7 | 12 | 1 | 1 | 0 |
| Un vecino distinto a cada lado | 283 | 536 | 92 | 91 | 29 |

Con dos vecinos, ningún par tiene el punto de referencia entre los últimos cinco grupos. Al incluir **ambos extremos** del renglón, cuatro pares tienen únicamente la corta en un extremo y ninguno únicamente la larga. Los cuatro casos adicionales son del comienzo del renglón y dos de ellos proceden de la misma comparación con R. El contraste no basta para deducir que la posición sea irrelevante en general.

Los 16 pares incluyen solapamientos y distintas copias de los mismos pasajes. Dos ventanas sobre la repetición del 065 en Qr5 se refieren al mismo problema de alineación. Los 536 pares con un vecino pueden incluir semejanzas fortuitas. No se interpreta el recuento como un ensayo de equivalencia ni una estimación de la frecuencia de errores de copista.

### Washington, el segundo entorno de 600

Solo dos de los nueve marcos estrictos contienen una diferencia de 600. Uno es el primer 600 de Qv6. El otro aparece en R frente al principio de H y P.

| Versión | Interior del marco | Grupo que sigue |
|---|---|---|
| RRC Hr1-008 a 011 | `700 280 — 1 7` | `260.1` |
| RRC Pr1-007 a 010 | `700 280 — 1 7` | `260.1` |
| RRC Rv7-004 a 008 | `700 280 600 1 7` | `600` |
| T Ra6, campos 4 a 8 | `700 280 616 1 7` | `600` |

![Rv7-004](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/R/Rv7-004.png) ![Rv7-005](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/R/Rv7-005.png) ![Rv7-006](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/R/Rv7-006.png) ![Rv7-007](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/R/Rv7-007.png) ![Rv7-008](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/R/Rv7-008.png) ![Rv7-009](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/R/Rv7-009.png)  
Rv7-004 a 009. El primer dibujo de ave, Rv7-006, recibe confianza 1 en RRC. El segundo pertenece ya a la continuación.

La [transcripción pública de R](https://kohaumotu.org/Rongorongo/R/fi_Ra.html) separa 616 y 600. También lo hacen D1 y D2. En T la barra de H lleva interrogante y la de P es clara. Al ampliar el contexto, cambia la continuación. **Washington proporciona una comparación con un dibujo de ave en esa posición. La equivalencia exacta con 600 sigue abierta.** No reproduce la triple diferencia ni aporta un caso inequívoco de la misma función en otra familia.

[Programa](margen89.cjs) · [Pares individuales](pares89.tsv) · [Resumen y controles](control89.tsv) · [Datos para cotejar ediciones](cotejos89.tsv)
