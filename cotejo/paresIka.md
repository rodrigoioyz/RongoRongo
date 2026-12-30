# B487 · Cuatro contrastes y una continuación de trece componentes

29 de diciembre de 2026 · [Plan B485](planIka.md) · [Programa](paresIka.js) · [Todas las coincidencias](paresIka.json)

**Las mismas cuatro parejas de posiciones admiten 710 y 711 entre dos componentes iguales en D1 y D2.** Tres pertenecen a dos lugares de un pasaje paralelo de H, P y Q. La cuarta es de Aa7. En ninguna se conserva a la vez el grupo completo con el cambio y los dos grupos vecinos íntegros.

| Lugares en D1 | Componentes comunes inmediatos | Iguales hacia la izquierda / derecha D1 | D2 |
|---|---|---:|---:|
| Qr4 G8 y Hr4 G30 | 600 _ 020 | 2 / 7 | 5 / 7 |
| Pr4 G19 y Hr4 G32 | 050 _ 606 | 1 / 13 | 1 / 13 |
| Pr4 G19 y Qr4 G11 | 050 _ 606 | 1 / 3 | 1 / 3 |
| Aa7 G22 y G34 | 386 _ 002 | 1 / 1 | 1 / 1 |

Después del pez, P y H continúan con **606 001 006 001 006 109 050 755 001 063 013 006 065**. El tramo compartido hace de este un control más informativo que el breve contacto de Aa7. Se pierde detalle al quitar letras y límites de grupo. No se presupone que una identidad numérica implique trazos idénticos ni palabras iguales.

## Controles y denominadores

| Matriz | Componentes 710 / 711 / 700 | Entornos bilaterales 710↔711 | 710↔700 | 711↔700 |
|---|---|---:|---:|---:|
| D1 | 37 / 61 / 241 | 4 | 9 | 0 |
| D2 | 36 / 62 / 278 | 4 | 14 | 0 |

Se incluye el control de 700 para evitar concluir que todo pez alterna con cualquier otro. Las cantidades de pares incluyen repeticiones y copias, no son tasas de sustitución. 710 está muy concentrado en H, P, Q y A en D1 y únicamente en P, Q y A en D2. La muestra no representa por igual todos los objetos. Los 61 componentes 711 de D1 pertenecen a 59 grupos. [B479](pecesSerieHP.md) contaba los grupos, incluidos dos con duplicación.

El algoritmo compara cada posición de una clase con todas las de la otra. Recorre cada lado hasta el primer desacuerdo, incógnita o límite de línea. Los grupos vacíos interrumpen el recorrido. En una misma línea se excluyen tríos inmediatos que se solapan. En el criterio estricto se conservan además las fronteras del grupo, la posición dentro de él y los dos vecinos completos. La comparación secundaria de bases compuestas no exige vecinos.

En D1 solo 386 aparece como base compuesta común de ambos números. En D2 se incorporan 050 y 600 porque cambia la segmentación. Es un motivo para consultar el dibujo y las letras de variante antes de inferir una distinción entre vida y captura.

Ejecutar `node cotejo/paresIka.js --verificar` desde la raíz.