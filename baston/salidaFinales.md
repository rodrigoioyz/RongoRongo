# Qué sobrevive de la lista en la tablilla S

**B389 · 28 de diciembre de 2026** · [Consulta](salidaFinales.js) · [Todos los casos recuperados](salidaFinales.json)

En [B374](tramosFinales.md) apareció un caso de 27 ante 15 fuera del pasaje. Es un control obtenido al explorar el inventario. Para determinar cuánto de la estructura conserva, se excluyeron enteras H, P y Q. Se admitieron signos aislados con cualquier letra, se compararon los números, se exigieron campos legibles y no se unieron renglones.

1. De todas las apariciones aisladas de 15 fuera de las tres piezas hay cuatro en la fuente con letras y en D1. Aparecen en Aa1, Br3, Db5 y Sa6. D2 aporta seis, con dos posiciones adicionales de S. Solo en S precede al 15 alguno de los cuatro finales. Ninguno de los cuatro va seguido directamente por 22 aislado en las líneas revisadas.
2. Se buscaron todas las parejas de **tipos diferentes** de los cuatro finales, sueltos, separados por uno, dos o tres grupos legibles cualesquiera. Solo se encontró una, la misma en las tres representaciones. En el archivo con letras y D1 es Sa6 #15–18 y en D2 Sb7 #17–20.
3. Ninguna pareja conserva tras ambos finales un mismo cierre de uno o dos grupos dentro de ese intervalo de separación. Se excluye un cierre que invada el centro siguiente.

| Testimonio | Pasaje | Orden observado |
|---|---|---|
| [Pr5, grupos 35–42](https://richardsproat.com/ror/matches/Pr05_Qr05.html) | 386:8 – 110 – 15 – 22f – 81.61 – 27 – 15 – 22cf | 110 antes de 27 |
| [Sa6 en el impreso, p. 79](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=89) | 73.64 – 27 – 15 – 97b – V110 – 380.1 | 27 antes de V110 |
| [Sa1 en el impreso, p. 78](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=88) | 46 – 110 – 2 – 60 | Sin 27 contiguo |

La transcripción digital de S elimina la b de 97 y la V de 110 en este punto. La [lista de variantes digitales](https://kohaumotu.org/Rongorongo/Glyph_Library/glyph_variants_list.html) a su vez distingue 110, 110a y 110y. No se presupone que las dos notaciones clasifiquen la figura de igual manera.

El orden de B367 describe bien los finales de la lista sin imponer una precedencia universal **110 antes de 27** a toda la escritura. Si se agrupan las variantes bajo un número, S muestra el orden inverso. Si se exige 110 sin V, se pierde la comparación. En ambas lecturas cambia el cierre. No se puede trasladar a S la segmentación de P ni suponer que se esté nombrando a las mismas personas. El escaso número de parejas disponibles también debilita una conclusión basada en su ausencia.

Para repetir, ejecutar `node baston/salidaFinales.js I.csv tablets.json --verificar`.
