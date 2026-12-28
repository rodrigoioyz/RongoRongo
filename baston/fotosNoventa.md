# En Gv3 hay 090f. En Honolulu hay dos 090 antes de 090.076

**B166 · 27 de diciembre de 2026** · [Búsqueda](bordesNoventa.md) · [Extracción y verificación píxel a píxel](fotosNoventa.ps1) · [Archivos de origen](fotosIT.md)

## I1 y Gv3

![Pequeña de Santiago, segundo signo con bordes dentados después de la horquilla, seguido del ave](marcas/Gv3-090f.png)

En el centro pueden seguirse dos figuras de borde dentado, la curva estrecha de 044f y la figura de cuerpo ancho inferior de 090f. Después está el perfil de ave con prolongación ascendente y a continuación la figura de cuello arqueado. La imagen publicada está retocada. En el [impreso de Barthel, p. 58, Gv3](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=16) los rótulos son 44f y 90f. El inicio de la línea contiene un 92 que no se incluyó como 90.

| Lugar | Grupo anterior | Signo de interés | Compuesto siguiente | Continuación |
|---|---|---|---|---|
| [I1, p. 70](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=28) | V93 | 90 | 430.76 | 6 |
| Gv3, p. 58 | 44f | 90f | 430.76 | 670 |

**Coincide el par al retirar la f.** No se puede atribuir al 090 liso de I1 un segundo ejemplo idéntico en G. Las dos figuras de la izquierda llevan f en Gv3. En I11 las dos formas finales también llevan f. Una convención que se extiende al vecino y una marca propia del signo son posibilidades distintas.

## Los doce finales del Bastón

Se verificó cada uno por sus vecinos inmediatos, con la división de I.csv y la paginación del libro. El localizador apunta al **inicio** de la entrada. La palabra «simple» describe el 90, sin igualar las grafías de los vecinos.

| Páginas de Barthel | Entradas | Lo que indica el impreso |
|---|---|---|
| [70–71](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=28) | I1#95, I2#18, I2#95 | 90 simple en los tres casos |
| [72](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=30) | I5#43, I5#80, I5#98, I6#23, I8#57 | 90 simple en los cinco |
| [73](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=31) | I10#13, I12#13 | 90 simple en ambos |
| [74](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=32) | I12#26, I14#71 | 90 simple en ambos |

En cambio, el impreso sitúa 90f en I8#113 (p. 72) e I12#29 (p. 74) y conserva la f al final de I11 (p. 73). Es una comprobación de transcripción, no una validación independiente de la lectura.

## T5, Honolulu B.3629

![Fotografía del sector central de la quinta línea de la tablilla de Honolulu](marcas/T5-090.png)

![Dibujo de Barthel en la misma zona de T5](marcas/T5-090-Barthel.png)

En la foto se distinguen tres cuerpos estrechos consecutivos en el centro del detalle. A la derecha del tercero asciende un contorno curvo y sigue una figura con dos lóbulos. La iluminación, una línea transversal y la falta de nitidez impiden contar incisiones finas con la misma seguridad que en el dibujo. El registro de los grupos se basa en el calco y el [impreso, T5, p. 80](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=38), que dan **070 – 090 – 090 – 090.076 – 010.002 – 088**. D2 Tb7 conserva las cifras y une 027 con 430 dos puestos antes. D1 carece de T.

La secuencia ofrece en otra pieza **dos copias sin terminación y una tercera con ella**. En I6 e I9 las repeticiones se detienen ante una barra. En T5 no hay barra visible que obligue a segmentar antes de la tercera. Puede cerrar una serie y abrir otra, o integrar un solo grupo repetido. No se puede deducir de las tres siluetas el número de personas.

## Procedencia y reproducibilidad

* [G, original publicado](../mamari/Rongorongo_G-v_Small_Santiago.jpg), [ficha](https://commons.wikimedia.org/wiki/File:Rongorongo_G-v_Small_Santiago.jpg). Autor de la foto desconocido, publicada por Stéphen-Charles Chauvet en 1935. El recorte conserva [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
* [T, foto de christopherhu](https://upload.wikimedia.org/wikipedia/commons/4/4d/Rongorongo_tablet_%284275771908%29.jpg), [ficha](https://commons.wikimedia.org/wiki/File:Rongorongo_tablet_(4275771908).jpg), 2010, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). [T, dibujo de Thomas S. Barthel de 1958](https://upload.wikimedia.org/wikipedia/commons/a/a6/Barthel_Ta.png), [ficha de la lámina](https://commons.wikimedia.org/wiki/File:Barthel_Ta.png). Se reproducen solo los detalles citados para la comparación.
* Los tres recortes se guardan a tamaño original en PNG. Coordenadas desde la esquina superior izquierda en el programa. Para verificar en Windows con PowerShell y System.Drawing ejecutar `pwsh -File baston/fotosNoventa.ps1 -Honolulu ruta/foto.jpg -Ta ruta/Barthel_Ta.png -Verificar`. La revisión del libro fue manual. SHA-256 del [PDF de pp. 43–81](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf) empleado aquí, `4795c603241801a15a371b7eb507daafcc0c769bd58ac0c1c2a2b4d128f3c02e`.
