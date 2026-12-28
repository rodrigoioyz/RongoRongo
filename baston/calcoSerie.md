# El calco no reproduce la agrupación de la fotografía

**B219 · 28 de diciembre de 2026** · [Resultado fotográfico y control propuesto](siluetasEv7.md) · [Medición](medirCalcoEv7.ps1) · [Celdas](medidasCalcoEv7.json) · [Cálculo](calcoSerie.js) · [Resultados](calcoSerie.json)

Se midieron en el [calco del verso de Keiti de Barthel](https://upload.wikimedia.org/wikipedia/commons/5/57/Barthel_Ev.png) los mismos ocho 092 de la séptima línea, identificados por la secuencia de grupos de [B198](vozFlancos.md). G10 se dejó aparte. Se usa el mismo código de semejanza de B217 y se invierte la escala de claridad para medir las líneas oscuras. Las ventanas se fijaron visualmente al contorno del calco con conocimiento de los puestos.

| Mismo contraste con 70 grupos de cuatro | Foto realzada | Calco |
|---|---:|---:|
| Media de los seis pares *takaure* | 0,6884 | 0,6959 |
| Media de los 16 pares cruzados | 0,6057 | 0,7455 |
| Diferencia | +0,0827 | **−0,0496** |
| Puesto de la combinación en el análisis principal | 1 | **66** |
| Aciertos al tomar la etiqueta del más parecido | 5/8 | 3/8 |
| Diferencia al quitar G9 y G27 | −0,0080 | −0,0763 |

En el calco los nueve tratamientos de umbral y borde dejan el contraste negativo. El grupo queda entre el puesto 52 y el 66. En la condición principal G9 tiene como más parecido a G11 y G27 a G25. En ninguno de los nueve tratamientos se recupera la vecindad mutua G9–G27. La correlación de las 28 semejanzas entre las dos fuentes es −0,168. Es descriptiva, los pares comparten figuras. No hay ocho testimonios nuevos. El dibujo, la reproducción realzada y las ventanas manuales pueden acentuar detalles distintos.

**Consecuencia.** Se retira la semejanza de los cuatro *takaure* como base para distinguir una variante gráfica estable. La asociación de lugares por espaciado sigue en pie. El fracaso de esta medición tampoco muestra que a Metoro le fueran indiferentes los contornos. La [fotografía sin el mismo blanco](https://commons.wikimedia.org/wiki/File:Rongorongo_E-v_Keiti_raw.jpg) mide 677 × 256 y no proporciona un tercer juego equivalente de contornos visibles para este cálculo.

## Reproducción

Ejecutar `node baston/calcoSerie.js --verificar` y `node baston/siluetasEv7.js --verificar`. Las ventanas y las cuentas están en el JSON de celdas. Para extraerlas en Windows de la vista de consulta PNG de 936 × 298 ejecutar `pwsh -File baston/medirCalcoEv7.ps1 -Foto dibujoEv.png`. La huella de esa vista es `e14ef74bc649d499cde41e8c0404bbf0a1470570989586377feeaf24b9319820`. El archivo original de [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Barthel_Ev.png) tiene la misma geometría y una codificación distinta según [B24](fotos298.md). Comprobar las cuentas antes de considerar equivalentes dos copias.
