# B948 · Ocultar también oho y retirar los dos brazos

[Programa](retirarDobles.cjs) · [Asignaciones](retirarDobles.tsv) · [Cobertura](totalDobles.tsv) · [Contraste por renglón y miembro](verboCondicional.tsv)

En [B947](miembroOho.md) el conjunto de preguntas con verbo se asignó por separado. Para evitar que un G pueda responder a dos preguntas entre conjuntos y que conocer el verbo ayude, se reúnen todos los W que contienen *rima* o *vae*. Son 178, 46 con *oho* y 132 sin él. Este total de 178 con un nombre coincide por casualidad con el número de segmentos con *oho* en el recitado íntegro. Se retira además cualquier G con dos o más componentes explícitos 006. El algoritmo recibe solo posiciones candidatas y los centros gráficos. Se mantienen los empates.

| RRC, a dos W | Aciertos | Errores | Ambiguos | Sin pareja |
|---|---:|---:|---:|---:|
| Con *oho*, sin retirar brazos | 36 | 2 | 0 | 8 |
| Con *oho*, retirando dobles | 36 | 2 | 0 | 8 |
| Sin *oho*, retirando dobles | 58 | 6 | 3 | 65 |
| Con *oho*, retirando dobles y las líneas Aa7 y Bv8 | 33 | 2 | 0 | 8 |

La retirada no cambia la cifra de aciertos del conjunto verbal en RRC. Tampoco impide recuperar el nombre cerca de *oho* en T y D1 (33 aciertos en 46 preguntas) o D2 (34 en 46). El filtro se refiere a los componentes codificados. Una figura humana con dos brazos dibujados puede tener un solo número de catálogo.

### ¿Un acierto predice además que se pronunciará el verbo?

Se retiene por línea y nombre el número de W con *oho* y el número de aciertos. Se reasigna al azar la presencia del verbo entre las menciones de ese mismo nombre en esa línea. Solo cuentan estratos que presentan variación en las dos variables. Se calcula por convolución hipergeométrica la cola superior, sin contar como aciertos las abstenciones.

En RRC sin dobles, los 11 estratos informativos abarcan 34 W. Se ven nueve aciertos en W con verbo frente a 6,83 esperados, cola 0,149. Al excluir Aa7 y Bv8 quedan seis frente a 5,50, cola 0,506. No hay base firme para leer el verbo automáticamente al reconocer el miembro. La baja potencia del contraste impide descartar un efecto menor.
