# B511 · Un ave separa tres peces de otro en Mamari

29 de diciembre de 2026 · [Plan](planCantidad386.md) · [Programa](manos386.js) · [Las seis divisiones](manos386.json)

**En Ca5, el numeral aparece junto al primer grupo de peces. Después del ave vuelve el mismo nombre sin número.** Ya se conocía esa observación por [la lectura de Ca5](../mamari/lecturaCa.md#ca5) y [R205](../mamari/numerales.md). Lo nuevo es aislar el intervalo sin usar los peces, medir qué referencias lo distinguen y probar si el orden por sí solo obliga a recuperar tres.

## Dos límites visibles

En el [calco de Barthel](https://upload.wikimedia.org/wikipedia/commons/1/1b/Barthel_Ca.png) se reconoce dos veces un trazo vertical seguido de una figura con los brazos en alto. Entre ambas parejas se ven tres siluetas de pez, una figura con pico y alas y otra silueta de pez. La [fotografía histórica](https://upload.wikimedia.org/wikipedia/commons/1/14/Rongorongo_C-a_Mamari.jpg) permite seguir la sucesión y los dos motivos de brazos levantados. El calco es más nítido para distinguir las aletas. Son dos representaciones de la misma inscripción.

| Reproducción | Tamaño consultado | Recorte x, y, ancho, alto, sin giro |
|---|---|---|
| Calco, quinta línea | 600 × 482 | 324, 135, 260, 35 |
| Fotografía, extremo derecho | 1000 × 698 | 482, 431, 491, 85 |

Se buscan dos sucesiones de componentes 001 y 214, independientemente de su agrupación. En la voz se buscan dos veces *henua* en un segmento y *rima i ruga* al final del siguiente. [Barthel p. 50](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=60) separa 001 y 214 a ambos lados. Las matrices reúnen los dos del lado derecho en G31. El corte por componentes tolera esa diferencia.

| Posición | Figuras | [Recitado, p. 194, XXIV](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=26) | Qué aporta |
|---|---|---|---|
| Borde izquierdo | G24–25, 001 – 214 | W23–24, *te henua* y referencia a la mano en alto | Fija el comienzo |
| Interior | G26–28, 700 – 700 – 700 | W25, *etoru kahi* | Tres atunes |
| Interior | G29, 408 | W26, *e manu* | Ave |
| Interior | G30, 700 | W27, *te kahi* | El atún, sin numeral |
| Borde derecho | G31, 001.214 | W28–29, *te henua* y otra referencia a la mano en alto | Fija el final |

En [Englert, entrada *kahi*](https://kohaumotu.org/Rongorongo/Dictionary/k.html) el nombre designa al atún. No aparece la palabra *ika* en esta línea. El cero de *ika* de [B504](disposicion386.md) es correcto y a la vez insuficiente para saber si se contó pescado.

## Qué obliga a dividir el pasaje de ese modo

En las 83 líneas de cada edición solo Ca5 tiene el doble marco en la inscripción y solo Ca5 en la voz. Si se retiran ambos indicios de mano y se piden solo dos 001 y dos menciones de *henua*, quedan 50 líneas comunes. La selección depende de las manos. Los dos 214 y el único 408 con recitado están aquí. No hay una validación externa dentro de esas 83 líneas de que 214 se pronuncie *rima* o 408 se pronuncie *manu*.

Con cinco componentes y tres segmentos orales se obtienen seis particiones ordenadas si cada segmento recibe por lo menos una figura. Si solo se exige que 408 quede en el segmento central aún quedan **tres** repartos de longitudes posibles, 1–3–1, 2–2–1 y 3–1–1. Si el ave ocupa sola ese segmento, queda únicamente **3–1–1**. Se obtiene el mismo resultado sin identificar al ave si cada segmento debe contener dibujos de una sola clase. Esas dos condiciones aprovechan el mismo contraste, no dan dos pruebas independientes.

**Conclusión.** La disposición permite recuperar el tres bajo la regla de conservar juntas las figuras iguales y separar la distinta. El orden sin esa regla no basta. El último pez no recibe la palabra «uno». La evidencia permite decir que el recitador contó un conjunto visible y volvió a nombrar la misma clase tras una interrupción. No decide si un número estaba codificado como parte de la lengua escrita.

Ejecutar `node cotejo/manos386.js --verificar`.
