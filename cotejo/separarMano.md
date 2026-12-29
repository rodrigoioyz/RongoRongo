# B560 · ¿Puede sustituirse 386 por 380 más 006?

29 de diciembre de 2026 · [Plan](planCuerpos.md) · [Programa](separarMano.js) · [Puntos y entornos](separarMano.json)

**No se encontró un paralelo que permita hacer esa sustitución ni extenderla a las otras trece parejas de una mano.** El resultado se refiere a una operación específica en los códigos. No excluye que el escriba reuniera elementos en un mismo dibujo.

Para cada base de las catorce de [B558](coberturaCuerpos.md) se buscó el código terminado en 4 o 6 y, aparte, la base decimal junto a 064 o 006 en cualquiera de los dos órdenes. Se contó incluso la adyacencia entre grupos. Para aceptar una sustitución había que mantener el componente inmediatamente anterior y posterior, ambos legibles, y la misma base. Se aceptaban incluso manos de signo contrario. Dentro de una línea se exigieron inicios separados por más de tres grupos. La búsqueda no cruza bordes de línea.

| Oportunidades | D1 | D2 |
|---|---:|---:|
| Componentes con la mano integrada según el catálogo | 374 | 387 |
| Vecindades de la base decimal con 006 o 064 | 23 | 28 |
| De estas, dentro del mismo grupo | 1 | 3 |
| Coincidencias de ambos flancos con la forma integrada | 0 | 0 |

## Las tres uniones que conviene inspeccionar

- **Keiti, Er1 G8 y Ea1 G7.** Las dos matrices dan 200.006.063. El [registro con variantes](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) precisa 200.006x.063. La orientación del 006 está invertida. En la misma línea aparece 206.063, pero cambia el flanco izquierdo aunque se conserve 063 a la derecha. No se deduce una abreviación de 200.006x.
- **Bastón I14.** D2 Ia12 G53 da 380.064 antes de 027–028.076–011. En el mismo sitio D1 Ia14 G54 da 380.061. Se contraponen dos clasificaciones de una mano explícita.
- **Bastón I12.** D2 Ia14 G69 vuelve a dar 380.064 y D1 Ia12 G70 da 380.061. El entorno está dañado y la agrupación posterior varía. Las referencias a I12 e I14 siguen la numeración del proyecto en D1.

En los dos últimos casos la otra edición tampoco da 384. Recodificar 380.064 como 384 y contar el resultado como confirmación generaría la equivalencia que se busca probar. El [contraste entre 006 y 064 tras 073](bastonGesto.md) responde a otra pregunta. Allí se comparan dos manos explícitas.

Ejecutar `node cotejo/separarMano.js --verificar`. Los campos *primero* y *ultimo* son los grupos que contienen la base y la mano en su orden de aparición. Una simple contigüidad no prueba que estén vinculadas.
