# R247 · El paralelo que atraviesa la vuelta de Ca7 a Ca8

24 de diciembre de 2026 · Exploración posterior a [R245–R246](contraste600.md) · [Código](tramos600.js) · [Comparación completa](tramos600.json)

**En Mamari hay otra serie de cinco crecientes simples entre dos fórmulas de delimitación.** Se ve al continuar la lectura de Ca7 a Ca8. En esa serie, a diferencia de VII, no hay un ave independiente entre el pez y el primer creciente. En la propia fórmula anterior hay una figura que comparte rasgos de ave. La diferencia es crucial al contar signos.

## Las dos series, en sentido de lectura

**V, final de Ca7.** Después del círculo de la izquierda, la primera figura lleva una cabeza con perfil curvo. Más a la derecha se ve el pez y, al llegar al borde, dos crecientes.

![Cierre V seguido por dos crecientes al final de Ca7](Ca7-finV.png)

**V, principio de Ca8.** Se gira media vuelta para continuar. Aparecen los otros tres crecientes antes de la fórmula VI. La foto permite seguir el conjunto que D1 deja incompleto.

![Los tres crecientes siguientes al principio de Ca8](Ca8-inicioV.png)

**VII, dentro de Ca8.** Aquí, entre el pez y el primer creciente, se ve una figura alada independiente.

![Pez, ave, cinco crecientes y comienzo del cierre VIII](Ca8-600.png)

## Qué se comparó

La [prueba anterior](control600.md) estaba limitada a una sola línea. Se mantiene su resultado. Esta exploración adicional une únicamente Ca7 y Ca8 con la orientación de lectura ya conocida. El programa extrae todos los intervalos entre los seis cierres de estas dos líneas. No utiliza la voz ni añade signos a la medición primaria.

| Segmento | V en D2 | VII en D2 |
|---|---|---|
| Fórmula que precede | `390.600.041 378 041 670 008 078.711` | `390.041 378 041 670 008.078.711` |
| Tramo intermedio | `040 040 040 040 040` | `600 040 040 040 040 040` |
| Fórmula que sigue | `390.041 378 041 670 008.078.711` | `390.041 378 041 670 008.078.711` |

En D2 las coordenadas son Ca7 G32–33 y Ca8 G1–3 para V, y Ca8 G18–22 para VII. Los intervalos III, IV y VI no contienen cinco 040 simples consecutivos. Si se ignoran los puntos y se retira 600 de cada ventana de la tabla, coinciden **8 + 5 + 8 componentes**. Dieciséis pertenecen a las fórmulas que definen las ventanas. No son veintiuna confirmaciones independientes. Tampoco son idénticas las agrupaciones de 008 y 078.711.

En D1 el grupo inicial de V es 600.390.041 en lugar de 390.600.041. Solo se conservan dos crecientes y faltan también 390.041 del comienzo de VI. Insertar los cuatro grupos iniciales de Ca8 de D2 restaura el paralelo. Esta operación figura únicamente en `D1conInicioD2` como comprobación de sensibilidad. No es una segunda confirmación.

## Por qué no se puede desplazar el ave de una posición a otra

[Guy (1990, nota 3)](https://www.persee.fr/doc/jso_0300-953x_1990_num_91_2_2882) cuestionó la separación de 600 y 390 en V. Propuso tratar la figura como una unidad, con la advertencia de que su numeración especial no equivale a la entrada ordinaria 690. En el [relieve de ERC INSCRIBE](https://www.inscribercproject.com/RadianceScaling/viewer.php?model=mamari) se distingue un solo cuerpo bajo la cabeza de perfil curvo, inmediatamente después de 152. En VII se encuentra un ave completa después del pez. El código 600 en dos lugares no demuestra la movilidad de un mismo elemento.

El control más conservador prescinde de la figura inicial de ambas fórmulas y de la figura alada independiente de VII. Se conservan siete componentes del primer delimitador, cinco crecientes y ocho del segundo. La coincidencia de esta parte no depende de asignar dos componentes a la figura de V.

**Conclusión.** El patrón de cinco crecientes existe sin el ave independiente. Eso debilita la necesidad de 600 como apertura regular de una serie de cinco. Permite mantener un cómputo de cinco noches en VII sin asignar todavía el ave a la primera de ellas. La alternativa de seis requiere otra decisión en el ciclo según [R241](ave600.md). No se ha encontrado en estas fuentes una indicación independiente que asigne Mauri Nui o Mutu a un creciente concreto.

## Fuentes y reproducción

[Reproducción completa](Rongorongo_C-a_Mamari.jpg) de S.-C. Chauvet (1935), *L’île de Pâques et ses mystères*, Éditions Tel. [Procedencia](https://commons.wikimedia.org/wiki/File:Rongorongo_C-a_Mamari.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) para la lámina y los recortes. [Extracción](extraerTramos600.ps1) desde (1395, 701), 645 × 132 y (1465, 603), 575 × 145 con giro de 180° en el segundo. El tercer recorte se documenta en [R243](ave600.md). El visor 3D de la Universidad de Bolonia se consultó en origen. Los recortes proceden exclusivamente del JPEG histórico.

Ejecutar `node mamari/tramos600.js --verificar` desde la raíz. Para cada cierre de Ca7 y Ca8 se guarda el número de 040 consecutivos después de 711 y de un posible 600, junto con los límites de grupo. No se calcula una probabilidad después de seleccionar las dos series.
