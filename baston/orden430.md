# ¿El 430.076 exige invertir el orden?

**B09 · 26 de diciembre de 2026** · [Plan anterior al cálculo](plan430.md) · [Código](orden430.js) · [Distribuciones](orden430.json)

**La dirección inversa es fácil de obtener una vez que se sabe quién es vecino de quién.** En D2, diez de cada dieciséis configuraciones relevantes dan al menos dos parejas externas en orden inverso alrededor de 430.076. Es más inusual formar las vecindades manteniendo solo las frecuencias y los cortes del renglón.

Se mantuvieron fijas todas las demás piezas. Se contó una sola vez cada tipo externo de dos inicios distintos, con ambos representados por separado en I. Cada tipo externo (A, B) acierta si existe (B, A) en I. Se conservó la definición estricta de [B07](inicios530.md). Los controles mantienen 263 posiciones de pareja en I para D1 y 229 para D2. En ambas quedan cinco tipos externos elegibles, pero las listas difieren. D1 carece de T.

| Control | Umbral observado | Al menos ese número de tipos inversos | Al menos ese número con 430.076 | Al menos ese número con cualquier inicio compartido |
|---|---:|---:|---:|---:|
| Sentido de cada línea, D1 | 1 | 15.360/16.384 | 15.360/16.384 | 15.360/16.384 |
| Sentido de cada línea, D2 | 2 | 10.240/16.384 | 10.240/16.384 | 10.240/16.384 |
| Orden al azar dentro de línea, D1 | 1 | 74.784/100.000 | 74.303/100.000 | 74.784/100.000 |
| Orden al azar dentro de línea, D2 | 2 | 5.841/100.000 | 4.663/100.000 | 4.663/100.000 |

### Por qué sale 62,5 % en D2

En el primer control se intercambian a la vez los dos extremos de todas las parejas de una línea, o se dejan como estaban. No se propone leer la madera en sentido contrario. Son 2¹⁴ configuraciones, pero solo cuatro líneas pueden afectar el recuento en D2.

- Ia9 e Ia4 aportan por separado las coincidencias con T8 y Gv4 si mantienen su sentido.
- Si cambia de sentido Ia2 o Ia3, aparece además la pareja inversa de Gv7. Se cuenta una vez aun si cambian ambas.
- Se llega a dos aciertos cuando se mantienen los dos primeros casos (4/16) o se mantiene exactamente uno de ellos y cambia al menos una de las otras dos líneas (6/16).

En el segundo control, cada lugar que contiene un inicio en I recibe al azar un inicio de la misma línea, sin reposición. Se dejan intactos los cortes y la ubicación de los grupos intermedios. Se usaron 100.000 barajados de Fisher–Yates por edición, con semillas registradas. El cociente 4,663 % es una estimación bajo ese modelo. El máximo sobre cualquier inicio protege frente a elegir el número 430 al ver los resultados. No corrige la selección previa de piezas, regla de corte y preguntas. No es una probabilidad de que una interpretación sea verdadera.

**Conclusión.** El indicio para investigar es la proximidad de ciertos inicios. La evidencia no obliga a postular una operación de inversión. Si se conserva la vecindad, la dirección observada es corriente. Las dos ediciones no son dos réplicas independientes.

Reproducción con `node baston/orden430.js --verificar`. El bit de índice cero representa el primer par del JSON y cada bit posterior el siguiente. Las máscaras de las líneas activas permiten comprobar el cálculo exacto sin simulación.

## Precisiones para el contraste de títulos de B08

La [nota 3 de Davletshin, 2012, p. 100](https://www.academia.edu/143414883/Name_in_the_Kohau_Rongorongo_script_Easter_Island_) distingue 530 y 532a como variantes y trata otras formas de 530–539 como uniones con otros signos. Se mantendrá el contraste principal con 530 especificado en B08. Además se informará por separado de la sensibilidad al usar todo el intervalo 530–539 para comprobar la cercanía de *ariki* y el tamaño de los intervalos. En esta última prueba se admitirá cualquier primer código de esa familia, incluso dentro de un grupo. Quitar un código es una operación sobre la matriz. Puede quitar más de un elemento gráfico real, pues las matrices pierden letras y no descomponen todas las uniones. No se sumarán estos casos a los del contraste principal.
