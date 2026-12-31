# B789 · ¿Levantar el brazo convierte una figura en una acción?

31 de diciembre de 2026 · [Diseño de la investigación](planAccion.md) · [Registro de pruebas y fuentes](guia69.md)

**No se ha demostrado una regla común de verbalización para 600, 230 y 027.** La mano diferencia algunos dibujos, en otros varían solo los dedos y en 027 se añade una extremidad. Ninguna de las posiciones tiene identificada de manera independiente la acción que se supone escrita. La distinción gráfica merece conservarse incluso cuando todavía no se sabe si afectaba a la pronunciación.

## Qué significa cada figura hasta donde llega la evidencia

| Número de RRC | Qué se observa | Hipótesis en rapanui | Qué impide leerla |
|---|---|---|---|
| **600** | Figura con cabeza de ave. Hay varios perfiles y posturas. | *manu* «ave» sirve de descripción. *rere* puede ser volar o saltar. *haka rere* puede expresar hacer volar. | [En Pr10](ave711.md) 600 reúne tipos que el impreso separa. [En Pv4 y Hv2](formasMano.md) sí cambia el brazo, pero no se identifica qué acción sucede. |
| **230** | Figura humana. Los dos grupos 230.6 tienen cabezas diferentes. | *taŋata* «persona» es una glosa amplia. *koro* «padre, anciano» y *vaꞌai* «dar» requieren pruebas distintas. | [En Qv2](cuerpo230.md) dos ediciones discrepan sobre la postura. En el Bastón se trata de otro tipo. No se identificaron los participantes de una entrega. |
| **027** | Figura en U. La versión simple no tiene un brazo bajo que pueda levantarse. | *haŋa* «bahía» es una atribución histórica. También se documentan *haŋa* «querer, deseo» y un nominalizador de igual forma. | [En E, H y R](campo77.md) los mismos siete componentes siguen a la U con o sin mano. En A y S cambia el grupo entero. No hay topónimo ni construcción de deseo identificados de manera independiente. |

Estas palabras son comparaciones con rapanui documentado. No se presentan como transcripción fonética del rapanui anterior al contacto. La atribución de *haŋa* se registra por su historia, sin utilizar la recitación de Metoro como etiqueta de verdad.

## Una comprobación lingüística que afecta a las tres lecturas

En la [gramática de Paulus Kieviet, §3.2, §7.2.3.1 y nota 6 de la p. 316](https://langsci-press.org/catalog/view/124/303/581-1.pdf), se puede distinguir entre el nombre que se predica de alguien, el verbo y el acontecimiento que se narra.

- En *he taŋata koe*, «eres un hombre», el predicado clasifica a la persona. El autor analiza *taŋata* como núcleo de una expresión nominal. Incluso si se identificara la posición del predicado en una tablilla, quedaría por determinar si es un verbo de acción.
- En el [episodio R408.012, ejemplo 180](https://github.com/langsci/124/blob/7d05faa68001438a90d1dcbba525eeea3cc89476/chapters/03nounsverbs.tex#L2630-L2636) aparecen juntas dos de las raíces propuestas. Kekoa **quiere saltar**. La expresión *haŋa* indica el deseo y *rere* el salto. La escena no requiere una bahía ni un ave.
- Más adelante, R408.025 se refiere al salto como nombre y [R408.064](https://github.com/langsci/124/blob/7d05faa68001438a90d1dcbba525eeea3cc89476/chapters/03nounsverbs.tex#L480-L488) al deseo de Malo. La categoría de la expresión no se recupera solo de una glosa de diccionario. No se propone que R408 sea el texto de las tablillas.

Por lo tanto, aun si una mano indicara actividad en una escena, quedaría por demostrar que hacía de una raíz un verbo. También puede representarse una acción mediante un nombre y una persona mediante un predicado. La propuesta de [Barthel, capítulo 13](https://kohaumotu.org/Rongorongo/Barthel/Barthel_259-291.pdf#page=12) es una hipótesis de lectura que debe contrastarse, no una traducción independiente que permita entrenar la prueba.

## Qué se pudo predecir

1. [Quince grupos simples con mano](basesAccion.md) frente a 335 grupos de base sola. Se excluyeron los casos de partida en la [prueba entre familias](predecirAccion.md). Para 600 el orden de las parejas se acertó en 49,5 % con bloqueo de versiones relacionadas, frente a 50 % de referencia. Para 027 quedaron dos positivos. Para 230 no quedó ninguno bajo el filtro principal. La medida se refiere a la etiqueta de mano.
2. En los [compuestos mayores](quitarBrazo.md) solo un contraste conserva idénticos los dos grupos vecinos al retirar 6. Ya se conocía. En el [Bastón, Ia14-057](ocultarI.md) se distinguen dedos sin que RRC incluya el número 6. El número y el trazo no son intercambiables.
3. En la [prueba del borde de S](borde280.md) el 280 esperado no apareció. El resultado literal cuenta como fallo. La lectura física del borde sigue abierta. El patrón local del ave con sus complementos no se puede extender a cualquier brazo levantado.

## Qué podría cambiar esta conclusión

La prioridad para las fotografías es comparar los dedos y su unión al cuerpo en Pv4 frente a Hv2 y las piernas en Pr11 frente a Qv2. En S interesa una toma continua del final de Sb7 y del inicio de Sb8. Las fotos permitirían resolver discrepancias gráficas. Para identificar una palabra hace falta además un pasaje con referente o función documentados por otra vía y acertar, antes de consultar una segunda versión, el cambio que impone la lectura propuesta. Volver a puntuar los mismos pasajes a partir de sus propias glosas no aportaría esa prueba.

## Reproducción

Desde la raíz del repositorio, con los datos de [B763](marcos009.md), ejecutar `node brechas/NOMBRE.cjs cotejo --verificar` para cada uno de los nueve programas. Cada informe enlaza el código y las tablas.

| Programas | Tablas verificables |
|---|---:|
| basesAccion, predecirAccion, quitarBrazo | 8 |
| ocultarI, campo77, cuerpo230 | 6 |
| ave711, formasMano, borde280 | 9 |

El verificador comprueba los cálculos y los datos transcritos en las tablas. No certifica los surcos, las correspondencias asignadas manualmente ni las interpretaciones lingüísticas.
