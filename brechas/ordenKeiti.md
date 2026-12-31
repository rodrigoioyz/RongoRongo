# B846 · Dos órdenes de lectura en el verso de Keiti

31 de diciembre de 2026 · [Programa](ordenKeiti.cjs) · [Balance](ordenKeiti.tsv) · [Posiciones](lugaresKeiti.tsv) · [Ventanas locales](tramosKeiti.tsv) · [Mamari](tirasLuna.md)

En el verso de Keiti, [B830](desdeMaro.md) invierte el orden de los grupos manteniendo el de los componentes de cada uno. Para medir cuánto depende de esa decisión la atribución de *kihikihi*, apliqué una segunda regla a todo el verso. También invierto los componentes dentro de cada grupo. Se conservan las posiciones originales para poder cotejarlas con los dibujos.

## Dos resultados de la regla alternativa

| Línea y W en M22 | D1 | D2 | Referencias que seleccionan el 003 |
|---|---|---|---|
| [Ev1 W13](https://kohaumotu.org/rongorongo_org/metoro/ev01.html) *te kihikihi* | G25.3 | G26.1 | 005 en W12 *hau tea* y 006 en W14 *rima* |
| [Ev2 W36](https://kohaumotu.org/rongorongo_org/metoro/ev02.html) *te maro* | G1.2 | G1.2 | 001 en W32 *henua* y 002 en W37 *maitaki* |

G25.3 significa tercer componente del grupo 25. Véanse [Ev1-026](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev1-026.png) y [Ev2-001](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev2-001.png) en RRC. Son dos selecciones recíprocas del procedimiento local de B830 con el orden alternativo. No dependen de usar *maro* o *kihikihi* como ancla. D1 y D2 comparten el recitado. Ev2 tiene más segmentos orales después del extremo gráfico de la proyección. La coincidencia no equivale a una alineación de la línea entera.

Con el orden anterior, D1 no recupera 003 para ninguno de los seis W del verso con *kihikihi*. D2 lo recupera para Ev7 W16. Con la inversión completa, ambas matrices recuperan solo Ev1 W13. Para los cinco W con *maro*, el resultado pasa de cero a un caso en ambas. La alternativa se eligió después de observar las discrepancias de [B845](tirasLuna.md).

## Qué ocurre con el resto del verso

En 352 W sin ninguna de las dos palabras, el número de posiciones recíprocas cae de 48 a 44 en D1 y de 53 a 45 en D2. Al excluir también Ev3 y Ev7 quedan 261 W. Se pasa de 27 a 20 y de 34 a 23, respectivamente. El número de asignaciones recíprocas mide cobertura, no verdad. Si además se comprueba el centro contra las referencias de B830 en esos 261 W, los casos evaluables que coinciden pasan de 4/6 a 2/5 y de 4/8 a 1/4. Los números son pequeños y las referencias proceden del propio recitado. No se adopta la inversión completa como regla general.

## Dos pasajes seleccionados localmente

- [Ev3 W29–34](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=30). Los grupos [91.711](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev3-019.png), [670.711](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev3-018.png) y [6.3](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev3-017.png) dan 711–91–711–670–3–6 al invertir también el interior. Se alinean las dos menciones de *ika*, *moe* y *rima* si se ensayan 711, 670 y 006 como referencias respectivas. Conservando el orden interno no se alinea ninguna de esas cuatro en el mismo intervalo. W33 *te kihikihi* queda sobre 003 al invertir. Hay otra opción, 007, cuando se buscan los extremos automáticamente.
- [Ev7 W16–19](https://kohaumotu.org/rongorongo_org/metoro/ev07.html). La sucesión 003–244–739–001 deja *tagata*, *vaha* y *henua* en los tres últimos lugares bajo las equivalencias ensayadas. D2 separa 244 y 003 y da ese orden con ambas reglas. D1 agrupa 244.3 y exige invertir su interior. RRC separa [003](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev7-030.png) y [256](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev7-029.png). Al invertir toda la línea cambian también las anclas de fuera de la ventana y el procedimiento recíproco ya no selecciona W16.

Las ventanas se fijaron después de ver el problema y emplean referencias adicionales. No se suman como validaciones automáticas. El contraste sugiere comprobar el orden físico de cada compuesto con una edición independiente antes de interpretar diferencias de léxico.

Reproducir con `node brechas/ordenKeiti.cjs cotejo --verificar`.
