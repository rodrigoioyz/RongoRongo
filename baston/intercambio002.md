# ¿Se intercambian 430 y 530 después de 002?

**B19 · 26 de diciembre de 2026** · [Criterio de B17](orden522.md#prueba-fijada-para-el-intercambio) · [Código](intercambio002.js) · [Todas las ventanas](intercambio002.json) · [Impreso de 1958, p. 80](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=90)

**No hay un intercambio exacto.** El único parecido bajo la definición amplia está dentro de la misma pieza, T6 frente a T8. Si se exige conservar el signo posterior también desaparece.

| Pasaje | P | A.076 | B | Después |
|---|---|---|---|---|
| T6 | 002 | 535.076 | 430 | 700 |
| T8 | 002 | 430.076 | 530 | 020 |

En una fila, 430 está libre. En la otra, se une a 076. Los códigos 535 y 530 ocupan la posición complementaria. Esto hace que la **posición** de 076 sea más estable que su asociación con 430 en esos dos ejemplos. Un cambio de papel gramatical sería una hipótesis adicional que necesita otras comprobaciones.

### Cuántos paralelos hay

Se buscaron todas las ternas contiguas P – A.076 – B. P, A y B deben ser códigos simples legibles distintos de 076, y A y B deben diferir. Para formar una pareja hace falta otra terna P – B.076 – A, sin cambiar P. La segunda búsqueda reduce solo A y B de la serie 530–539 a 530 y vuelve a exigir que sean distintos. El cuarto grupo se compara íntegro cuando es legible y no es 076 aislado.

| Edición | Ternas | Ternas en T | Pares exactos | Pares al agrupar 530–539 | Entre piezas | Fuera de T | Con cuarto grupo igual |
|---|---:|---:|---:|---:|---:|---:|---:|
| D1 | 207 | — | 0 | 0 | 0 | 0 | 0 |
| D2 | 195 | 11 | 0 | 1 | 0 | 0 | 0 |

El total de ternas no cambia al agrupar. En D2 las filas 168 y 171 del vector de resultados, contado desde cero, son las únicas emparejadas. La posición g es la de P, desde uno dentro del renglón. D1 carece de T. Las matrices contienen distintas versiones de buena parte de los mismos objetos.

**Interpretación.** Los 195 casos son ventanas, no 195 oportunidades independientes de repetir la pareja. El contraste se decidió habiendo visto los dos pasajes. Su rareza describe el inventario registrado y no mide la probabilidad de un hallazgo casual. No hay motivo para completar ningún daño con 530 o con 535 a partir de esta pareja. La comparación de los impresos no sustituye una inspección de los surcos.

### Control de las oportunidades y de la edición

Comprobar las 11 ternas de T contra la página impresa completa y conservar por separado las de base segura. Contar las parejas que comparten P, las que intercambian literalmente al menos uno de los dos códigos y las que necesitan agrupar el otro. Mostrar las alternativas si se permite que cambie P. Hacerlo también para cada una de las demás piezas, sin modificar la familia. Evitar derivar probabilidades de la escasa muestra de T.

Ejecutar `node baston/intercambio002.js --verificar`.
