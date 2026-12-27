# Dos 280 consecutivos fuera del Bastón

**B81 · 27 de diciembre de 2026** · [Preguntas fijadas antes del cálculo](planFuncionDoble.md) · [Programa](copias.js) · [Resultados](copias.json)

**En la Gran San Petersburgo, línea Pr11, se repite 280 sin los compuestos con 076 que lo rodean en el Bastón.** Es el único segundo lugar con 280 – 280 en el material examinado. Las matrices asignan a ese renglón convenciones distintas. No son dos testimonios del mismo uso. Se trata de una localización en las matrices, sin reivindicar el descubrimiento de la pareja en el calco.

| Soporte | Línea y grupos de D1 | Línea y grupos de D2 | Contexto |
|---|---|---|---|
| Bastón | Ia08 g26–27 | Ia4 g26–27 | 029.076 – 022 – **280 – 280** – 326.076 – 532.070 |
| Gran San Petersburgo | Pr11 g9–10 | Pa11 g9–10 | 699 – 081 – **280 – 280** – 001.069 – 002 |

En P el primer grupo de la ventana es 699.699 en D2. En ambas matrices el 081 inmediatamente anterior a la pareja y el 001.069 posterior se conservan. El ejemplo descarta que la duplicación gráfica de 280 necesite en todos los soportes el marco con 076 de I8. No demuestra que las dos parejas tuvieran el mismo sentido.

## Buscar el contraste con una sola copia

En cada caso del Bastón se retiró una copia de C de la plantilla, conservando A.076 – B – C – D.076. Se buscaron también las versiones reducidas al lado izquierdo A.076 – B – C o al derecho B – C – D.076. **Ninguno de los tres casos con una sola copia tiene paralelo**, ni en las 244 líneas de D1 ni en las 338 de D2. Tampoco al respetar el orden de componentes sin exigir idéntica agrupación. En el control por componentes solo aparece además el caso de Ab6 ya descrito en [B78](doble048.md), con el segundo 048 unido a otro signo.

Como comprobación de cobertura, se buscaron versiones simples de cualquier pareja máxima de grupos iguales, exigiendo dos vecinos legibles idénticos a cada lado. De 184 oportunidades en D1 y 191 en D2 solo se recuperó el contraste conocido de [R231](../inventario/contrastes430.md). En Ab3 hay dos 605.003 y en Ab5 uno entre 670.003 – 099 y 007 – 600. Es una sola pieza, Tahua. No hubo un contraste así entre piezas distintas. Es un criterio muy exigente incluso para otros signos y el resultado nulo no implica que las copias sean obligatorias.

## Límites y reproducción

Se analizaron por separado grupos y componentes dentro de línea, sin saltar códigos ilegibles. No se agregó la extensión suplementaria de D2 una segunda vez. Las coordenadas de grupo comienzan en uno. En el inventario de otros signos se mantuvieron también los compuestos. Para verificar desde la raíz ejecutar `node baston/copias.js --verificar`. El programa comprueba la matriz de [Viento_lluvia.js](../experimentos/Viento_lluvia.js).

Queda por verificar en el calco el contexto de Pr11 y buscar su correspondencia en H y Q por los vecinos, sin seleccionar por la presencia de 280.