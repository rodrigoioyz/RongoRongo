# B607 · Después de dos grupos con 003, ¿qué cabeza aparece?

29 de diciembre de 2026 · [Programa](antesDeAspa.js) · [Resultados](antesDeAspa.json) · [Intervalos de B606](tramo450.md) · [Antecedente B583](entornos522.md)

**Si la elección se restringe a una figura simple de las familias 099 y 522 y los dos grupos inmediatamente anteriores contienen 003, los seis casos observados son 099.** Este resultado distingue una distribución gráfica. No identifica a la persona, su cargo ni una palabra.

La limitación es importante. En el registro con letras hay **112** posiciones que tienen dos grupos anteriores con 003. Solo seis llevan 099 y ninguna lleva un 522 simple. Las otras 106 no cumplen ninguna de esas dos condiciones. El contexto por sí solo no permite completar una laguna con 099. Incluso si nos limitamos a los 50 finales de serie con siguiente grupo legible sin 003, hay solo seis aciertos para 099.

## Casos localizables

La numeración de grupos sigue el registro digital con letras. El punto indica componentes de un grupo. Se respetó el orden del archivo, sin alinear ninguna palabra con los signos.

| Lugar | Penúltimo | Inmediato anterior | Figura | Siguiente |
|---|---|---|---|---|
| Ab3 G24 | 441s.003a | 670.003a | 099a | 605s.003a |
| Ab5 G31 | 050.003a | 670.003a | 099 | 605.003a |
| Cb8 G12 | 004.003 | 671.003 | 099 | 004 |
| Cb12 G16 | 003.050 | 670.003 | 099 | 007 |
| Bv8 G6 | 205.003 | 490.079.010.003 | 099 | 166 |
| Qr3 G39 | 385.003a | 670.003a | 099b | 007 |

En Bv8 también aparece 522f cinco grupos después, tras 045.009.037 y 010.001f. Es una comparación dentro del mismo renglón. En [Barthel, Bv8](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=6) figura V490 en el segundo grupo anterior a 099. La variante no afecta a la presencia de 003. Para [Ab3 y Ab5](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=4) y [Cb8 y Cb12](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=9) se conservan las distinciones editoriales en los datos respectivos.

## Qué controla la comparación

El criterio surgió al explorar los contextos de [B606](tramo450.md). No es una predicción prospectiva. Los resultados de las tres transcripciones no se suman. Se conservaron las letras en la tabla y se omitieron para contar familias. Se excluyen del recuento central las figuras compuestas como 522.003. Se cuentan grupos consecutivos sin saltar otros grupos o cruzar renglones.

| Prueba en el registro con letras | 099 | 522 |
|---|---:|---:|
| Todos los grupos simples de cada familia | 28 | 67 |
| Al menos un grupo anterior con 003 | 8 | 2 |
| Al menos dos | 6 | 0 |
| Al menos tres | 5 | 0 |
| Dos o más en el lado siguiente | 1 | 1 |
| Dos o más anteriores, excluyendo A, H, P y Q | 3 | 0 |
| Dos o más anteriores, sin 670 ni 671 en el grupo inmediato | 1 | 0 |

Las matrices D1 y D2 también producen seis frente a cero con dos grupos anteriores. La lectura permisiva de las marcas dudosas tampoco cambia ese resultado. Al pedir solo un grupo anterior sí aparecen 522 en Gr6 y Kv2, versiones de un mismo pasaje.

**La alternativa más seria es que se repita una fórmula con 670 o 671.** Al retirarlos solo sobrevive Bv8. No se puede adjudicar el efecto a 003 aisladamente. Tampoco se puede contar Ab3 y Ab5 como dos invenciones independientes. El resultado útil es la lista finita de posiciones y una predicción que podría fallar. Otro 522 simple después de dos grupos con 003 sería un contraejemplo directo. No hay razón para cambiar el catálogo ni para introducir traducciones en las transcripciones.

## Verificación

Con los archivos de [B606](tramo450.md) ejecutar desde la raíz de la revisión

```sh
node cotejo/tramo450.js --verificar
node cotejo/antesDeAspa.js --verificar
```

El JSON muestra la sensibilidad de uno a seis grupos a cada lado. En cada vector se entrega el total de posiciones y luego los recuentos de 099 y 522 simples. Las pruebas usan las matrices gráficas y el archivo con letras. No usan transcripciones orales ni un diccionario de glosas.
