# R254–R255 · Contar desde la posible luna llena de Ca7

24 de diciembre de 2026 · [Problema del comienzo de VII](posicionesNoches.md) · [Programa](desdeMotohi.js) · [Datos completos](desdeMotohi.json)

**Si los tres grupos de VI cuentan una noche cada uno, el comienzo que conserva los dos intervalos históricos es Rongo Tane.** Aun con ese inicio hay dos maneras de repartir las noches. La fecha de la luna llena permite localizar el origen de la discrepancia, pero no decide por sí sola el valor del ave.

## R254 · El intervalo hasta los dos nombres

Esta comprobación posterior a R253 toma como origen el signo 152 al final de IV en Ca7. La interpretación de 152 como luna llena es una propuesta previa respaldada por su forma y el cambio de orientación de los peces. No se presupone una lectura fonética. Véase [Valério (2024, figura 10.1 y tabla 10.1)](https://academic.oup.com/book/58672/chapter/485388496).

| Testimonio | Motohi | Rongo | Rongo Tane | Mauri Nui | Mauri Kero | Mutu | Tireo |
|---|---:|---:|---:|---:|---:|---:|---:|
| Thomson, días de diciembre de 1886 | 10 | 18 | 19 | 20 | 21 | 22 | 23 |
| RPN1, filas | 15 | 23 | 24 | 25 | 26 | 27 | 28 |
| RPN2, filas | 18 | 26 | 27 | 28 | 29 | 30 | 1 |
| RPN3, filas | 15 | 23 | 24 | 25 | 26 | 27 | 28 |
| Intervalo desde Motohi | 0 | 8 | 9 | **10** | 11 | **12** | 13 |

Se usan encabezados normalizados. Las grafías impresas están en [R248](fechas1886.md). El programa parte de las filas originales de [S1](journal.pone.0353287.s002.csv) y permite pasar del final al principio. No se confunden tres listas relacionadas con tres observaciones astronómicas. La primera reutiliza a Thomson. En RPN4 no están los nombres buscados. No se ajustaron los días a la hora de plenilunio calculada por la NASA.

Después de 152 se cuentan los cinco crecientes de V que atraviesan [Ca7 y Ca8](tramos600.md). Se emplea D2 con respaldo de la foto porque D1 pierde el inicio de Ca8. Siguen dos crecientes y 003.040 en VI. Si valen tres noches se llega a ocho después de Motohi, donde las listas sitúan Rongo. La prueba de sensibilidad asigna dos noches en total a VI, sin decidir qué grupo deja de contar.

| Noches en VI | Inicio de VII | 600 cuenta | Posiciones de Mauri Nui y Mutu en los cinco arcos | Distancias a 152 |
|---:|---|---|---|---|
| 3 | Rongo Tane | No | 2 y 4 | **10 y 12** |
| 3 | Rongo Tane | Sí | 1 y 3 | **10 y 12** |
| 3 | Rongo | No | 3 y 5 | 11 y 13 |
| 3 | Rongo | Sí | 2 y 4 | 11 y 13 |
| 2 | Rongo | No | 3 y 5 | **10 y 12** |
| 2 | Rongo | Sí | 2 y 4 | **10 y 12** |

Las otras dos combinaciones, con VI de dos noches e inicio en Rongo Tane, dan 9 y 11. Para cada nombre se suma V + VI + la noche del ave, si la hay, + la posición del arco. Al contar el ave, el arco correspondiente retrocede una posición. **Los dos cambios se cancelan.** El resultado mide el inicio de VII respecto al calendario supuesto. No sirve como segunda confirmación independiente de la cuenta del ave.

## R255 · Qué exige conservar el calendario completo

[Horley (2011, tabla 3)](https://doi.org/10.4000/jso.6314) reconstruye un mes de treinta noches. En A, la noche 15 cierra IV, hay tres puestos en VI con uno sin identificar, el último creciente de VII es la noche 28 y quedan dos noches. El encabezado Rongo en VII se obtiene precisamente con esa entrada adicional en la serie de nombres de VI. No coincide con los intervalos de las tres columnas anteriores y no tiene por qué hacerlo si se está reconstruyendo una tradición distinta.

| Variante sobre ese esquema | Último 040 de VII | Con dos noches posteriores | Para conservar 30 deben quedar |
|---|---:|---:|---:|
| VI de tres, sin sexta noche | 28 | 30 | 2 |
| VI de tres, con sexta noche | 29 | **31** | 1 |
| VI de dos, sin sexta noche | 27 | 29 | 3 |
| VI de dos, con sexta noche | 28 | 30 | 2 |

Solo la primera fila corresponde al cómputo A. Las demás son modificaciones de este proyecto. Si se mantienen las dos noches finales y VI tiene tres, agregar una noche al ave no cabe. Para que la coincidencia local de R253 con Rongo en el ave conserve además los intervalos de las listas, se necesita **quitar una noche antes del ave**. Quitarla al final solo arregla el total. No hay prueba de esa reducción de VI.

La alternativa en que **600 ocupa Rongo Tane** sigue siendo distinta. Con VI de tres se ajusta a las distancias 10 y 12, pero deja una sola noche después del quinto arco hasta la fecha de Oari de Thomson. Eso choca con los dos puestos iniciales si se importan a la vez los nombres y el cierre de Thomson. [R241 y R246](contraste600.md) documentan las otras posibilidades de cómputo, entre ellas los encajes condicionales de RPN2 y RPN3. No se trasladan las dos noches finales de Horley a todas las tradiciones.

**Balance.** La hipótesis de trabajo conserva cada uno de los tres grupos de VI y cada uno de los cinco crecientes de VII. En ese reparto se ensayan Mauri Nui en G15 de D1 y G19 de D2, Mutu en G17 y G21. Para la sexta noche con Rongo Tane en el ave se ensayan G14 y G18, G16 y G20 respectivamente. Son coordenadas para refutar o confirmar, no traducciones.

Ejecutar `node mamari/desdeMotohi.js --verificar`. El campo `hastaFilaFinal` del archivo de datos describe solo dónde termina cada columna escrita, con valores negativos al pasar por la primera fila. No equivale a una fase. El modelo de treinta se comprueba por separado.
