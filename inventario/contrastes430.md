# Qué se conserva al cambiar de copia

**R231–R233 · 24 de diciembre de 2026** · [Plan fijado antes del barrido](https://github.com/rodrigoioyz/RongoRongo/blob/98d46387377dc93269d1d2e6fda0d9726bc0eaa2/inventario/planTahua430.md) · [Programa](contrastes430.js) · [Lista completa](contrastes430.json)

## R231

### Dos renglones de Tahua comparten los límites de grupo

| Línea | Antes | Marco | Centro | Primer grupo siguiente | Continuación |
|---|---|---|---|---|---|
| Ab3 | 670.003 099 **605.003** | 605.003 007 600 | **630** | 752 | 212 752 |
| Ab5 | 670.003 099 | 605.003 007 600 | **445** | 752 | 004 002 004 002 004 002 |

Los [recortes de Ab3 y Ab5](formas430.md) y los dos inventarios permiten ubicar el contraste. En la secuencia larga hay una repetición de 605.003 en Ab3. Más adelante cambia también lo que sigue a 752. Al limitar el análisis al tramo común, las dos ediciones mantienen los mismos límites de grupo. El marco largo aparece dos veces y el corto 007 600 X 752 también dos, siempre en estos renglones. **Cero posiciones nuevas** para probar la predicción. No se puede aislar el efecto del cambio de 630 a 445 de las demás diferencias de la secuencia.

## R232

### Comparación con otros renglones

Se amplió la búsqueda a los pares de líneas que no se compararon en R229. Se exigieron cuatro vecinos consecutivos repartidos entre ambos lados. Quedan fuera las parejas internas de H/P/Q y G/K, todo uso de los rectos 2 y 3 de H, P y Q, y Ab3 frente a Ab5. Se retienen todas las correspondencias que cumplen el umbral, sin escoger la más favorable. Una posición puede intervenir en varias parejas.

| Regla 430 ↔ 630, 431 ↔ 631, 432 ↔ 632 | D1 | D2 |
|---|---:|---:|
| Pares de posiciones diferentes | 34 | 31 |
| Centro sin leer | 5 | 0 |
| Pares legibles | 29 | 31 |
| **Cambio predicho** | **0** | **0** |
| Misma cifra completa | 21 | 23 |
| Otro código | 8 | 8 |
| Pares legibles que además mantienen los límites de grupo | 27 | 29 |
| Cambios predichos en ese subconjunto | 0 | 0 |

La identidad se repite a menudo porque varias líneas de Keiti contienen la misma fórmula. No son 29 ni 31 ensayos independientes. Las matrices están emparentadas y los denominadores no se suman entre sí ni con R229.

La comparación adicional de **630 y 445** produce una única pareja en cada edición. Es el mismo lugar de Tahua y de la tablilla R. En ambos se lee `001 630 004 631 048`. Conservan tanto el orden de 630 y 631 como el 004 que hay entre ellos. D1 agrupa 004.631 en Ab8 y 631.048 en Ra2. D2 separa 004 y 631 en Ab8 y mantiene 631.048 en Rb3. Los cambios de rótulo de línea entre ediciones no crean otra copia. La secuencia permite predecir **identidad** en dos lugares vecinos, aunque difiera la segmentación.

Dos contrastes detectados después de mirar los centros merecen cautela.

* En Keiti, los marcos 004 X 022 380 200 y 004 X 022 380 204 admiten 430 y 431 según la transcripción. El primer marco se reparte entre Er6 y Er8, el segundo entre Er6 y Er7. Ninguno es un intercambio de centena.
* En Mamari aparecen 400 y 430 en el marco 760 040 006 X 047. Las letras de las variantes y el trazo de la madera no están codificados en esta matriz. Una igualdad de contexto no garantiza que un trazo distinga un sonido.

## R233

### ¿Prefiere P el código 117?

D1 aporta ocho apariciones de 072 en H y Q fuera del recto 3. Ninguna consigue más de dos de los seis vecinos en P con apoyo bilateral. En D2 solo una de nueve llega al umbral. En Hb10 g13 y Pb11 g24 se lee `022 022 600 072 002 002` y el tercer vecino derecho difiere. P conserva 072. La predicción de 117 da cero aciertos en una oportunidad. El tramo equivalente de Pv11 en D1 contiene huecos. Sería prematuro extender a toda la pieza la sustitución doble de Pr3 o usarla para corregir 420.

## Reproducción

Ejecutar `node inventario/contrastes430.js --verificar` con Node.js 18 o posterior. Se coteja cada registro, incluidos los descartes de R233. El programa comprueba la huella de la [matriz de R045](../experimentos/Viento_lluvia.js) y separa líneas y ediciones. En el JSON, `g` cuenta grupos desde 1 y el número tras el punto indica el componente. En los campos de unión un 1 indica que dos componentes contiguos pertenecen al mismo grupo y un 0, un límite. En R232 se guarda cada reparto válido de vecinos para un mismo par de coordenadas. En R233 se guardan los blancos con cuatro coincidencias o más y se une el mismo destino de P si lo indicaron varias fuentes.
