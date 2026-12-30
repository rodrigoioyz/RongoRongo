# B488 · El contraste entre objetos se concentra en 710t

29 de diciembre de 2026 · [Prueba numérica](paresIka.md) · [Programa](formasIka.js) · [Inventario con letras](formasIka.json) · [Fuente de trece objetos](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json)

**Las tres parejas entre tablillas con 710 y 711 y vecinos numéricos iguales llevan precisamente 710t en uno de los dos lados.** Son dos lugares de una misma familia textual. Solo dos de los tres 710t del archivo intervienen en esas tres comparaciones. En un caso P se compara tanto con H como con Q.

La [convención de sufijos](https://www.kohaumotu.org/rongorongo_org/corpus/affixes.html) usa *t* para la posición inferior (*Tiefstellung*). Es información de disposición, no una abreviatura de *tui*. La *f* indica adición de plumas o púas. El número sin letras pierde información esencial para comparar los dibujos.

| Forma | Ocurrencias | Con ambos vecinos legibles | Parejas con 711 de otro objeto | Con 700 de otro objeto |
|---|---:|---:|---:|---:|
| 710 | 9 | 6 | 0 | 1 |
| 710t | 3 | 3 | 3 | 0 |
| 710f | 11 | 10 | 0 | 7 |
| 710b | 3 | 3 | 0 | 1 |
| 710a, 710ax, 710bf, 710h y 710x | 11 | 11 | 0 | 0 |

Las filas son un desglose posterior al contraste numérico. No se interpreta su distribución como una prueba estadística. Los tres casos de 710t se concentran en dos líneas, Pr4 y Qr4. La familia textual y las decisiones del transcriptor pueden explicar la concentración. Ninguna de las tres parejas conserva también **todas las letras de ambos vecinos**.

## Qué varía junto al pez

| Posición en la fuente digital | P | H | Q |
|---|---|---|---|
| Primer lugar | Pr4 G14–16, 400b – 710t – 20fy | Hr4 G30–31, 600.711 – 20cfy.246 | Qr4 G7–9, 600 – 710t – 20Vb |
| Segundo lugar | Pr4 G18–20, 50 – 710t – 606a | Hr4 G32–33, 50.711 – 606 | Qr4 G11–12, 50.711 – 606 |

En el primer lugar también cambia la base de P. En el segundo los tres mantienen el número 050. El [cuadro sinóptico de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=71) también contrapone 50 seguido de 710 a 50.711. En la matriz D2 ambos se agrupan. Las fronteras de grupo y el número del pez están relacionados con la edición observada.

La conclusión comprobable es que una forma transcrita en posición inferior puede corresponder a una configuración compuesta con 711. **No se establece que todos los 710t y 711 sean el mismo signo**. Retirar las letras haría parecer que el 710 sin marca observado en Tahua es precisamente la variante de los paralelos externos.

El programa separa los componentes por punto, dos puntos o punto y coma dentro de la línea, retiene el grupo original y excluye vecinos dudosos. Los recuentos son de pares con igual vecino numérico a cada lado y distinto objeto. Desde la raíz, `node cotejo/formasIka.js DATOS --verificar`, donde DATOS contiene el archivo enlazado.