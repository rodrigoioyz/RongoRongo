# B416 · ¿Aparece *koia* allí donde está 200?

29 de diciembre de 2026 · Seguimiento exploratorio de [B415](metoro.md) · [Programa](posicion.js) · [Líneas y controles](posicion.json)

**Solo dos de catorce expresiones completas *koia* están a un segmento o menos de una posición estimada de 200** dentro de las ocho líneas donde coinciden ambos. Con el contenido de esas líneas intacto y el recitado desplazado se esperan 1,38. La preferencia del modelo por *koia* no se convierte en una correspondencia local convincente.

El modelo anterior no conocía el orden dentro de las líneas. Elegimos sus propuestas para 200 y 027 y, como comparación, la de 001. La numeración oral se coteja en [Br1 de Barthel, comienzo de la recitación de Aruku Kurenga](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=183). Se exige la expresión completa, sin sustituirla por un fragmento.

| Cabeza y expresión | Líneas con ambas, D1 / D2 | Aciertos a distancia ≤ 1 | Media desplazada | Fracción de desplazamientos con igual o mayor cuenta |
|---|---:|---:|---:|---:|
| 200 · *koia* | 8 / 8 | 2 de 14 / 2 de 14 | 1,38 / 1,38 | 0,414 / 0,414 |
| 027 · *ki te henua* | 7 / 7 | 2 de 14 / 2 de 14 | 1,27 / 1,27 | 0,373 / 0,373 |
| 001 · *te henua* | 23 / 24 | 41 de 72 / 40 de 73 | 21,56 / 21,29 | < 0,000001 en ambas |

## Qué cambia al exigir más precisión

- **200.** Los dos casos cercanos son Br1 y Aa2. En Br1 la posición proyectada 12 en D1 pasa a 13 en D2 y coincide con la voz en 13. En Aa2 ambas dan 63. Con tolerancia cero queda uno o dos aciertos según edición. Con tolerancia de dos siguen siendo dos frente a 2,17 esperados.
- **027.** Con tolerancia cero no hay aciertos en ninguna edición. Con tolerancia de dos quedan dos frente a 2,03 esperados.
- **001.** A distancia cero hay 16 y 14 frente a 7,98 y 7,81. Al dejar fuera Mamari, a distancia de uno quedan 18 frente a 9,86 en ambas. Al dejar fuera Keiti hay 23 y 22 frente a 11,76 y 11,50. El exceso se concentra en esas dos piezas. Conviene separar el dibujo simple de los compuestos antes de asignar la expresión a un componente concreto.

## Procedimiento y límites

Usamos los grupos en el orden de lectura de las dos matrices de [B332](../baston/notasRecitado.md). Para G contado desde 1, con m grupos y n expresiones, se proyecta al segmento 1 + piso((G − 0,5) × n / m). Se cuenta una vez cada expresión cercana a alguna cabeza, aunque dos predicciones se superpongan. Se desplaza circularmente la voz completa por cada posición de la línea, incluida la original. La cercanía se mide linealmente tras el desplazamiento. Se combinan por convolución las distribuciones exactas de los renglones, suponiendo desplazamientos independientes.

Se condiciona a que ambos estén en la misma línea. Las demás aportan cero en toda rotación. Se seleccionaron expresiones con estas mismas líneas y se examinaron tres radios. Las fracciones son descriptivas bajo ese modelo, sin corrección por selección. Las dos ediciones no se suman. La asociación de 001 puede reflejar una manera de describir la figura o la fórmula circundante. No da una lectura fonética segura. Tampoco autoriza trasladar *te henua* al V13 próximo de [Ev6](ev6.md).

Verificación con `node cotejo/posicion.js --verificar`.
