# B547 · 384 y 386 en la misma fotografía del Bastón

29 de diciembre de 2026 · [Búsqueda de vecinos](sitiosEspacio.md) · [Puntos y resultados](brazoI.json) · [Programa](brazoI.js)

**Las dos figuras levantan el brazo hacia la derecha.** La mano de 384 dispone de unos 30 píxeles desde el eje de la cabeza hasta el siguiente signo y la de 386 de unos 32. La diferencia desaparece dentro de la incertidumbre de marcado. La inclinación aparente del antebrazo tampoco permite distinguirlas.

![Fotografía de 583 por 172. En la franja oscura de arriba, 384 se centra hacia x 138. En la tercera, 386 hacia x 210.](espacio/I.jpg)

[Fotografía de procedencia y licencia](https://commons.wikimedia.org/wiki/File:Rongorongo_I_Santiago_Staff_section.jpg) · [JPEG sin cambios](https://upload.wikimedia.org/wikipedia/commons/4/4b/Rongorongo_I_Santiago_Staff_section.jpg) · [Calco de referencia](https://commons.wikimedia.org/wiki/File:Barthel_I.png). Autor desconocido, procedencia indicada por Commons, isla-de-pascua.com. La ficha clasifica la imagen en dominio público. No documenta la fecha de la toma ni certifica si se fotografió directamente la madera. Se reutiliza la toma horizontal de [B25](../baston/fotosIT.md) para dos figuras que no se habían medido. SHA-256 `0ba0ef58e37a2cf93f331246a0830f9d3c96130876b9d11e693881c64b475e97`.

## Cómo encontrar las dos personas

La foto se mantiene sin giro. Usar coordenadas desde cero en la esquina superior izquierda. En el calco de 2835 × 617 las líneas se numeran de arriba abajo. No desplazar entre ambos soportes por simple proporción.

- **Arriba, I4 G55, 384.** Ampliar (100,0,104,55). Buscar la figura con rombo y prolongación, 007 y 146, la figura sentada y luego la serie 090.092, 090.076 y 090.076. En el calco la persona está en (1149,143,23,30). La franja está en sombra. La atribución a I4 procede de esa secuencia y de su posición sobre I3. La ficha de Commons menciona I1 a I3 y el borde de I14, y omite esta franja.
- **Tercera banda, I2 G61, 386.** Ampliar (176,69,104,69). La doble cabeza 178.076 precede a la persona y le sigue 020.010 en forma de U. En el calco se encuentra en (1279,54,24,29). Las dos búsquedas tienen una sola respuesta en cada matriz al ocultar el grupo central.

## Medidas de la proyección fotográfica

| Sitio | x cabeza, vecino | y mín., máx. | Codo estimado | Estrechamiento del antebrazo | Distancia / altura | Inclinación |
|---|---|---|---|---|---:|---:|
| I4 · 384 | 138, 168 | 9, 44 | 147, 30 | 156, 18 | 30/35 ≈ 0,86 | 53° |
| I2 · 386 | 210, 242 | 85, 124 | 222, 106 | 231, 95 | 32/39 ≈ 0,82 | 51° |

Se aproxima la muñeca por el estrechamiento entre los surcos, sin inferir una articulación delimitada. La inclinación se mide sobre la horizontal de la foto hacia arriba. La altura es la diferencia de ordenadas. Al mover cada coordenada un píxel en cualquiera de los dos sentidos, los ángulos admisibles son 42–63° y 39–62°. Las razones pasan a 0,76–0,97 y 0,73–0,92. La diferencia puede cambiar de signo en ambos casos.

Por la sombra y el grano se conservan también márgenes más amplios. En el JSON, *error* indica las desviaciones posibles de x de la cabeza, x del vecino, los dos límites verticales, y cada coordenada del codo y de la muñeca, respectivamente. Incluso al máximo desplazamiento previsto el antebrazo de las dos figuras sigue apuntando arriba y a la derecha. Son intervalos de sensibilidad, sin interpretación probabilística.

El cilindro se acorta en proyección al acercarse al borde superior. Los píxeles no son milímetros ni se asume una vista ortogonal. Aquí se cotejan signos catalogados y una postura observable. La sombra impide recontar los dedos de I4 de forma fiable. La coincidencia de dirección limita una regla basada exclusivamente en el lado hacia el que se alza la mano. Es compatible con diferencias finas que esta fotografía no resuelve.

Ejecutar `node cotejo/brazoI.js --verificar`. Los puntos se anotaron manualmente. El programa reproduce los cocientes, los ángulos y sus límites.
