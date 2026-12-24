# R211 · Sensibilidad de la prueba de vecinos

24 de diciembre de 2026 · [R210, corrección de la referencia](sensibilidadMetoro.md) · [Cálculo](auditarVecinos.js) · [Agregados](sensibilidadMetoro.json)

**El umbral elegido cambia la frecuencia con la que la prueba detecta una dependencia.** Con probabilidad contextual del 75 % y lado aleatorio, el criterio inicial da de 35 a 40 detecciones de 40. Un umbral común estimado con recitados sin dependencia da de 25 a 36. Con el vecino anterior fijo, ambas reglas dan 40 de 40. Es una comprobación exploratoria sobre simulaciones existentes.

## Qué se compara

Cada recitado simulado genera un aumento X y un aumento Y después de intercambiar las expresiones asignadas al mismo grupo dentro de la misma tablilla. El aumento es la similitud media de los pares con un vecino coincidente menos la de los pares sin vecinos coincidentes.

- **Procedimiento original.** Para cada edición, versión, modelo y λ se calcula el percentil 95 lineal de 40 valores Y. Se cuenta cuántos X lo superan estrictamente. El corte se vuelve a estimar para cada λ. A λ = 0 se superó el corte de 2 a 12 veces por cada 40 según la combinación, entre 5 % y 30 %. Las tasas se estiman con pocas corridas y umbrales ruidosos.
- **Control por rango.** Dentro de cada edición y versión se reúnen los 80 valores X a λ = 0 de los dos modelos. Con λ = 0 ambos recurren siempre a la misma regla de muestreo por grupo y tablilla. Para cada X con λ mayor que cero se calcula (1 + número de valores nulos mayores o iguales) / 81. Se cuenta si el resultado es como máximo 0,05. En ausencia de empates se exige superar el cuarto valor nulo más alto. No se evalúa la muestra de calibración contra sí misma.

| λ | Anterior, original | Anterior, por rango | Lado aleatorio, original | Lado aleatorio, por rango |
|---:|---:|---:|---:|---:|
| 0 % | 3–11 | — | 2–12 | — |
| 25 % | 9–15 | 6–14 | 5–13 | 1–5 |
| 50 % | 36–39 | 26–37 | 19–29 | 4–19 |
| 75 % | 40 | 40 | 35–40 | 25–36 |
| 100 % | 40 | 40 | 40 | 39–40 |

Cada celda da el mínimo y el máximo de aciertos sobre 40 en las cuatro combinaciones de edición y versión. Las versiones se evalúan sobre las mismas corridas. Estos rangos no son intervalos de confianza. El control por rango cambia tanto la población de referencia como el tamaño de la muestra que fija el corte. No permite adjudicar la diferencia solo a uno de esos cambios.

## Qué significa λ

El simulador elige primero el lado. Si existe un vecino utilizable, con probabilidad λ consulta una expresión fija para el grupo central, el lado y el vecino. Las posiciones sin vecino elegible quedan fuera de ese mecanismo. Además, la expresión fija puede coincidir con una expresión que se hubiera obtenido por azar. λ no estima cuántas frases leyó Metoro.

La rama contextual extrae la expresión del repertorio del grupo entre todas las tablillas. La otra rama usa el repertorio del grupo en la tablilla correspondiente. Un ensayo posterior debería separar el efecto del vecino del cambio de repertorio y reservar simulaciones de control que no intervengan en elegir el umbral.

Una prueba del recitado real con 100 intercambios y la frecuencia de excedencias simulada con un intercambio por corrida son cantidades diferentes. El control por rango no reemplaza los valores p del recitado. La relación entre las palabras de Metoro y la estructura de una frase escrita queda abierta.
