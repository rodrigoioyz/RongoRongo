# B641 · Predicción de 022f por sus vecinos en otras familias

29 de diciembre de 2026 · [Serie de segmentación](../segmentacion/README.md) · [Protocolo](plan.md)

La intersección de [B637](perfiles.md) con [B640](imagen.md) deja 022 frente a 022f como prioridad. Las frecuencias y varios textos se conocían antes de esta prueba. Se reservan familias para el ajuste y no se pretende material inédito.

## Prueba de entorno

El objetivo principal es la letra f en la base 022. Se entrena en A, B, C, D y E con la fuente literal de B635 y se evalúa en G/K, H/P/Q, I, N, R y S. F no está en ese inventario. Se conservan únicamente las dos formas exactas, con el grupo anterior y el siguiente íntegros y legibles. No se atraviesa una barra independiente, campo dudoso, 128 ni límite de línea. Usar el último componente numérico del grupo anterior y el primero del siguiente. No usar los otros componentes del grupo central. Separar el diagnóstico en grupos simples.

Para cada lado y número visible se estima la frecuencia de f suavizada hacia la proporción de entrenamiento con peso ocho, y se suman las diferencias de logaritmo de las razones de probabilidad respecto del promedio. El predictor desconoce la pieza, el centro y la unión de los componentes centrales. Calcular la AUC dentro de cada pieza que aporte ambas clases, promediar dentro de familia y entre familias. Referencia de 4.999 permutaciones de etiquetas externas dentro de cada pieza, con semilla 641 y corrección de uno. Para hablar de señal de entorno transferible exigir al menos tres familias evaluables, AUC superior a 0,5 y cola ≤ 0,05. Repetir descriptivamente para los otros cinco contrastes de B640 sin escoger reemplazo del objetivo principal. Como controles mostrar el resultado en grupos simples y sin las familias de copias. Un fracaso no demostraría variantes libres.

## Control material dentro de un mismo renglón

La pareja Cb12-029 y Cb12-030 se conocía por [R207](../serie022/pares022.md) y ya se comprobó que los dos trazados existen. Sin introducir rótulos de C en el aprendizaje, entrenar el método geométrico de B636 en A, B y E, cada una por separado, y comparar el orden en las dos vistas de Cb12. Ampliar a todas las parejas contiguas mixtas de la misma base en los seis XML para no seleccionar un acierto aislado. Es un diagnóstico posterior de B640 que reutiliza los dibujos, no una confirmación nueva independiente.
