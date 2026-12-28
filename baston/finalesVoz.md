# Qué queda del final al comparar dos recitados

**B131 · 27 de diciembre de 2026** · [Criterios B129](planCorteAlterno.md) · [Selección B127](puenteVoz.md) · [Datos](finalesVoz.json) · [Programa](finalesVoz.js)

En la numeración orientada al recitado de B127, G numera grupos y W segmentos orales desde uno. W es una predicción geométrica. No hay traducción interlineal garantizada.

| Final | Línea | G en D1 / D2 | W en D1 / D2 | Índices restantes del primer y segundo segmento |
|---|---|---|---|---|
| 430 – 002 | Aa5 | 9–10 / 9–10 | 10–11 / 10–11 | 95,198,368 y 47 |
| 430 – 002 | Cb5 | 13–14 / 13–14 | 14–15 / 14–15 | 176 y 66,189 |
| 400 – 002 | Ab7 | 28–29 / 29–30 | 31–32 / 33–34 | 47 y 345,337,368 en D1. 249,47 y 15,6 en D2 |
| 400 – 002 | Ca10 | 19–20 / 19–20 | 20–21 / 20–21 | 77 y 178 |

**430 – 002** conserva la asignación entre ediciones, pero al retirar las nueve partículas previstas queda una intersección vacía en cada puesto entre tablillas. En los dos segmentos atribuidos a 002 aparecen *ko te* y *te*. Es una coincidencia de marco amplio, con contenidos distintos. En Cb5 también empieza por *te* el segmento atribuido a 430, de modo que el artículo no separa los dos puestos.

**400 – 002** pierde la estabilidad en Ab7. Desplazar dos segmentos altera incluso dónde se buscaría el nombre. Se registra el fallo antes de elegir palabras. En Ca10 ambos segmentos empiezan por *te*.

Ningún final satisface los dos primeros requisitos. No se prueba el tercero. Esta prueba acota lo recuperable mediante las proyecciones fijas. No mide toda lectura posible de Metoro, ni permite proyectar automáticamente un marco nominal sobre la construcción del Bastón. Los índices sin identificar se conservaron en las intersecciones.

`node baston/finalesVoz.js --verificar` verifica la comparación contra B127 y la matriz oral.
