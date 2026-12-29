# ¿Depende el tercer grupo de la forma de 530?

**B06 · 25 de diciembre de 2026** · [Cotejo gráfico](grafia530.md) · [Programa y tabla manual](variantes530.js) · [Concordancia de 26 posiciones](variantes530.json)

Al conservar la D de Barthel queda **un solo control adicional estable** para los dos pasajes del Bastón. Es **606.076 – D530 – 072**, en I3, g20 en ambas matrices. Le sigue 067.076 en D1 y 067.000 en D2. La coincidencia de las ediciones alcanza tres grupos. No se puede extender a un cuarto sin resolver la lectura.

## Qué se comparó

Se localizaron en el [escaneo del capítulo 4](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf) las 22 posiciones con 530 como grupo suelto en I según D1 y las cuatro de T según D2. Se anotaron manualmente la forma del centro, la página y el grupo equivalente en la otra matriz cuando se pudo establecer. El programa comprueba la cobertura de centros libres de cada matriz y calcula los conteos. No reconoce los trazos del impreso. Un punto en los códigos de las matrices agrupa componentes que el impreso puede distinguir de otra manera.

Se mantuvo el criterio inicial de B02 para los grupos previos. Se admiten dos o más componentes legibles con 076 al final. La última columna exige además que las dos matrices coincidan en la agrupación y los números de los tres grupos. No exige que las variantes de los signos extremos sean iguales, porque las matrices las reducen a números.

| Centro de I en el impreso | Sueltos en D1 | Con inicio acabado en .076 | Con un solo componente posterior entre los anteriores | Coincidencia de tres grupos D1 y D2 entre los que tienen inicio |
|---|---:|---:|---:|---:|
| D530 | 8 | 5 | 5/5 | 3/5 |
| V530 | 10 | 6 | 4/6 | 4/6 |
| 530 | 4 | 2 | 1/2 | 2/2 |

Los tres contraejemplos de B02 a un solo componente después del centro se distribuyen entre 530 sin marca (I3) y V530 (I10 e I13). **El filtro D se exploró después de ver los datos.** Los cinco casos no son cinco pruebas nuevas ni permiten atribuirle a la D una función gramatical. D pertenece al sistema de identificación de Barthel.

| Impreso, páginas 71 y 74 | g del centro en D1 | Qué ocurre en D2 |
|---|---:|---|
| I3 · 606.076 – D530 – 072 | 20 | Ia9 g20 coincide |
| I3 · 027.076 – D530 – 076 | 34 | Ia9 g34 agrupa 027 – 076.530 – 076. El 076 final aislado cuenta como componente en D1 y su función queda abierta. |
| I3 · 430.076 – D530 – 298 | 79 | Ia9 g78 coincide |
| I5 · 430.076 – D530 – 381 | 17 | Ia7 g17 coincide |
| I12 · 090.076 – D530 – 090f | 30 | Ia14 g31 separa 090 y 076 antes del centro y pierde la f, como D1. El impreso pone barra tras 090f. |

**Control en T.** La página 80 presenta 530 sin D en T3 y en los dos lugares de T8. En T4 se imprime 530.722 donde D2 separa 530 y 722. Los tres centros libres en el impreso llevan a 069, 020 y 079 respectivamente. Ninguno aporta otra observación de D530. La coincidencia entre el Bastón y T solo funciona reuniendo formas catalogadas de manera distinta.

### Dos precauciones sobre el índice

Al contrastar la [versión consultable del índice, entrada 530](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf) con las páginas escaneadas se detectaron discrepancias. Se usó la transcripción continua como referencia y se dejaron visibles las discrepancias, sin decidir si proceden de la edición o de su digitalización.

- El índice consultado enumera D530 en I3, I5 e I13. La p. 74 incluye también I12. En I4, p. 71, se lee 530 donde el índice da V530. Si se adopta la lista del índice, se quita de D530 el caso inestable de I12 y se mueve I4 entre las otras dos clases. El único control estable de D530 sigue siendo I3 g20.
- El índice registra 530.44 en Bv11 y 530.V44 en Er4. La transcripción de las pp. 50 y 55 da 520.44 y 520fy.V44. No se añadieron dos ejemplos de 530 al [ensayo con Metoro](voz530.md) basándose únicamente en el índice.

Para reproducir el cotejo numérico, ejecutar `node baston/variantes530.js --verificar`. Las dos ediciones corresponden a las mismas piezas físicas. El control de I3 comparte renglón con uno de los dos pasajes estudiados. No hay aquí una validación independiente de una lectura.
