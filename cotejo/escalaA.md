# B550 · En Tahua cambia el resultado al cambiar de escala

29 de diciembre de 2026 · [Fotografías y atribución](brazoA.md) · [Cálculo](escalaA.js) · [Coordenadas](escalaA.json)

El resultado de [B549](brazoA.md) dependía de la altura. Para comprobarlo se eligió después una segunda escala horizontal. Se conserva exactamente la distancia D de cada eje de cabeza al vecino en la zona de la mano. H es la altura de la persona. W es la distancia entre los dos extremos laterales aproximados de la cabeza, medidos en el panel sin girar. Se excluye el brazo. Los bordes son difusos y las dos medidas comparten la misma imagen.

| Grupo | Signo | x de los extremos | D | H | W | H/W | D/H | D/W |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [Aa1 G63](espacio/Aa1.png) | 384 | 553–596 | 79 | 88 | 43 | 2,05 | 0,90 | 1,84 |
| Aa1 G65 | 384 | 711–754 | 79 | 86 | 43 | 2,00 | 0,92 | 1,84 |
| [Aa6 G53](espacio/Aa6-53.png) | 386V | 601–645 | 90 | 133 | 44 | 3,02 | 0,68 | 2,05 |
| [Aa6 G66](espacio/Aa6-66.png) | 386V | 1988–2027 | 91 | 136 | 39 | 3,49 | 0,67 | 2,33 |

**Se invierte el orden en los cuatro cruces.** El 384 de Aa1 tiene mayor espacio relativo por altura y menor por ancho de cabeza. Una persona de Aa1 mide unas dos cabezas de alto y las de Aa6 más de tres. Esa diferencia puede deberse al renglón, el dibujo, la perspectiva o la identificación de los bordes. Tampoco hay base para suponer constante el ancho de las cabezas. Los cuatro cruces dependen de solo dos líneas.

Al admitir tres píxeles por punto, D/W de ambos 384 abarca 1,49–2,30. En los dos 386V los intervalos son 1,68–2,53 y 1,89–2,94. Todos se cruzan. Son límites extremos de sensibilidad, sin distribución supuesta. El JSON conserva además el ensayo de un píxel y el margen visual completo de B549.

## La misma figura en dos tomas

| [Aa7 G34, panel izquierdo](espacio/Aa7-34bis.png) | [Aa7 G34, panel central](espacio/Aa7-34.png) |
|---|---|
| Eje 3270, extremo tentativo de la mano 3360, y 169–303 | Eje 412, extremo tentativo 499, y 241–381 |
| 90 / 134 ≈ 0,67 | 87 / 140 ≈ 0,62 |

En este control cambia la variable. Se mide el alcance hasta la punta visible de la mano, pues el recorte izquierdo no conserva todo el entorno. El cambio de 0,05 en la razón de alcance basta para advertir que dos vistas de una sola figura tampoco dan magnitudes idénticas. No se traslada como corrección de D/H ni se agrega un testimonio al corpus.

La prueba original por altura sigue publicada. El resultado horizontal es exploratorio. Para separar escala y clase se necesita ahora comparar figuras de ambas clases **dentro del mismo renglón**.

Ejecutar `node cotejo/escalaA.js --verificar` tras comprobar B549. Los puntos nuevos son marcas visuales, no una segmentación automática.
