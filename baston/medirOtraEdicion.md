# Medir de nuevo la longitud en las dos transcripciones

**B251 · 28 de diciembre de 2026** · [Regla de traslado](cruce755.md) · [Programa](medirOtraEdicion.js) · [Lugares admitidos y descartes](medirOtraEdicion.json)

En [B249](barrasPares.md) se había observado una longitud de tres grupos en 25 de 26 entradas tras barra que tenían controles de la misma línea. El cálculo aquí usa **los mismos comienzos candidatos**, pero mide el final con la división de D1 y D2. No se escoge un largo de tres para localizarlos.

Se alinea la secuencia de grupos completos de cada renglón con su homólogo, manteniendo el orden y maximizando las coincidencias exactas de números. Las grafías no legibles y barras se representan con 0 solo para alinear. Para cada comienzo se compara la mejor puntuación al omitirlo y al emparejarlo con cada grupo. Si se puede omitir sin perder puntuación o si hay dos destinos óptimos, se descarta. Solo se acepta un cero como barra si es el destino único y obligatorio de una marca concordante. Un comienzo interior debe tener un grupo legible antes. Se mide de nuevo hasta la siguiente forma legible de más de un componente terminada en 076 o hasta una barra identificada. Se vuelve a exigir al menos un seguidor y controles de la misma línea e inicio literal original.

| Selección | Bloques | Tres grupos después de barra | Tres grupos en el interior | Fracción condicional de B249 |
|---|---:|---:|---:|---:|
| D1, todos los trasladables con control | 18 | 22/23 | 25/41 | 0,0033 |
| D2, todos los trasladables con control | 17 | 18/20 | 21/37 | 0,0144 |
| D1, solo los 57 sitios compartidos | 17 | **19/20** | **22/37** | 0,0054 |
| D2, mismos 57 sitios | 17 | **18/20** | **21/37** | 0,0144 |

D1 pierde tres lugares por cierre incierto antes de comprobar si queda un control para cada bloque. D2 pierde tres por alineación, dos por vecino anterior y tres por cierre. Sobre los lugares comunes, los cambios son concretos.

| Posición del CSV | Posición D2 | Campos antes y después | Diferencia visible en D2 |
|---|---|---|---|
| I2 #120 | Ia10 #118 | 8 a 7 | Tramo con dos 076 sueltos. |
| I7 #93 | Ia5 #93 | 3 a 6 | Separa 084 y reúne 076 con 670. |
| I12 #26 | Ia14 #26 | 3 a 7 | Separa 090 y 076 en dos campos. |

En la selección compartida se conserva la tendencia de las entradas tras barra a tener longitud tres. La prueba depende de la selección original y de la hipótesis de posiciones intercambiables. Las dos filas finales describen los mismos renglones. No se pueden multiplicar las fracciones ni trasladarlas como una probabilidad a los cinco casos excluidos.

## Una comprobación adicional sobre 021

Al revisar el inventario de 021 resultó que en I.csv sus usos legibles en el Bastón se presentan o apilados o como formas reducidas. Varios apilamientos sin 076 preceden a otro comienzo. Comprobar si se distinguen de los demás apilamientos, con y sin la combinación 021:090.076, y comprobar los demás ejemplos junto a 090. La posibilidad de una tendencia general de los apilamientos al cierre es una alternativa a dar a 021 una función propia. Es una observación exploratoria posterior a ver los contextos.

Desde la raíz, `node baston/medirOtraEdicion.js I.csv tablets.json --verificar`. Requiere [barrasPares.json](barrasPares.json) y la conciliación de B70.
