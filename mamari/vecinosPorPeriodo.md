# R218 · ¿Cambia la evidencia de los vecinos al separar las dos etapas del registro?

24 de diciembre de 2026 · [Nota de Jaussen](registroJaussen.md) · [Prueba general](sensibilidadMetoro.md) · [Programa](vecinosPorPeriodo.py) · [Resultados](vecinosPorPeriodo.json)

Tampoco en Aruku-Kurenga y Tahua se detecta un aumento claro de similitud por compartir un vecino. En las dos ediciones, los aumentos observados son positivos en B y A y negativos en C y E. Los intercambios reproducen ese cambio de signo en sus promedios.

## Diseño

Se reservaron las 38 líneas de B y A para un contraste y las 44 de C y E posteriores a Cb1 para otro. El modelo se entrenó en la otra tablilla de cada par. Se recalcularon los pesos de las palabras, la alineación y el filtro de la versión estricta en cada muestra. El contraste compara la similitud de expresiones para el mismo grupo gráfico cuando coincide exactamente un vecino y cuando no coincide ninguno. Cada prueba usa 100 intercambios dentro de la misma tablilla y grupo, con nueva estimación y alineación en cada intercambio.

El aumento es la diferencia entre los dos promedios de similitud. La columna de pares cuenta las parejas con un solo vecino compartido. La versión estricta elimina palabras asociadas con los vecinos y descarta pares vacíos. Las dos versiones usan los mismos intercambios. La desviación estándar (DE) se obtiene sobre los cien valores de control. Se suma uno al número de controles que igualan o superan el aumento observado y se divide por 101. Las cifras se redondean después de comparar.

| Muestra | Edición | Versión | Pares | Aumento | Media por intercambio | DE | p |
|---|---|---|---:|---:|---:|---:|---:|
| B y A | D1 | Completa | 315 | 0,013 | 0,003 | 0,023 | 0,347 |
| B y A | D1 | Estricta | 304 | 0,031 | 0,015 | 0,025 | 0,277 |
| C sin Cb1 y E | D1 | Completa | 425 | −0,055 | −0,044 | 0,034 | 0,574 |
| C sin Cb1 y E | D1 | Estricta | 345 | −0,100 | −0,059 | 0,036 | 0,891 |
| B y A | D2 | Completa | 350 | 0,016 | 0,042 | 0,019 | 0,911 |
| B y A | D2 | Estricta | 338 | 0,025 | 0,055 | 0,021 | 0,921 |
| C sin Cb1 y E | D2 | Completa | 425 | −0,041 | −0,043 | 0,032 | 0,475 |
| C sin Cb1 y E | D2 | Estricta | 327 | −0,061 | −0,059 | 0,037 | 0,525 |

Los controles permiten explicar la dirección del contraste sin suponer que Jaussen eliminara las expresiones dependientes de los vecinos. Queda margen para un efecto débil o para relaciones de otro tipo.

Cada período reúne dos tablillas diferentes. Al dividir el corpus también se reduce el material de entrenamiento y se pierden los pares que cruzan el corte. Los valores de p evalúan cada muestra frente a sus controles. Compararlos entre sí no constituye una prueba de la diferencia entre períodos.

## Repetición

Desde la raíz ejecutar `python mamari/vecinosPorPeriodo.py RUTA_A_PRUEBAS_METORO.PY`, sustituyendo el argumento por la ruta al archivo externo `pruebas_metoro.py` identificado por su huella en [R215](keitiGuy.md). El programa verifica la huella antes de importar el módulo. El módulo se conserva con la réplica privada de Keiti y no está incluido en el repositorio. Se emplearon Python 3.12.16, NumPy 2.3.5 y las matrices de `experimentos/Viento_lluvia.js`. El parámetro opcional `--procesos 1` permite ejecutar las cuatro muestras en serie.

El archivo JSON conserva las semillas y los resúmenes. La opción `node verificar.js` comprueba la coherencia de estos últimos y los valores guardados. La repetición de los 400 intercambios requiere el programa Python y el módulo externo. Los empates de alineación pueden depender del entorno, como ocurre en [R210](sensibilidadMetoro.md).
