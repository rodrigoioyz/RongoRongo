# R128 · Un desfase entre Rei y ariki en Tahua

[Plan](variantesAla.md) · [Programa](marcoRei.js) · [Resultados](marcoRei.json) · [Voz de Aa8](https://kohaumotu.org/rongorongo_org/metoro/aa08.html)

**La predicción de una distancia igual falló.** Al redactar R127 conté un grupo de más entre 431 y 522. La regla original buscaba las posiciones 1, 3 y 7. En la voz de Aa8 aparecen *Rei*, *moa* y *ariki* en W44, W46 y W50. En la grafía, los grupos con 007, 431 y 522 ocupan los puestos 1, 3 y **6**. Las dos matrices coinciden. El programa conserva el resultado negativo.

| Condiciones exigidas en siete posiciones | Ventanas gráficas en 81 líneas | Ventanas orales |
|---|---:|---:|
| Las tres | 0 | 1 |
| Primera y segunda | 1 | 2 |
| Primera y tercera | 0 | 1 |
| Segunda y tercera | 0 | 3 |

En el diagnóstico posterior se desplazó el último puesto entre el quinto y el noveno. Solo aparece una secuencia de cada tipo, ambas en Aa8, con esa diferencia de una posición. Esto no permite suponer que toda la línea siga la misma proporción.

## Apoyo fuera de Aa8

Se retiró además Aa8 de las 81 líneas. Se usó el exceso sobre rotaciones por línea a ±1 de R105. El rango se calcula entre palabras presentes en líneas con el signo, ordenando empates por índice.

| Signo y palabra | Rango D1 / D2 | Coincidencias próximas D1 / D2 |
|---|---:|---|
| 007 y *Rei* | 1 / 1 | 36 de 61 y 39 de 61 |
| 431 y *moa* | 23 / 19 | 1 de 8 en ambas |
| 522 y *ariki* | 1 / 1 | 16 de 22 y 16 de 24 |
| 011 y *toki* | 15 / 12 | 2 de 26 y 2 de 25 |
| 063 y *toki* | 1 / 1 | 47 de 69 y 48 de 64 |

El otro ejemplo de 737 es Aa4 y no contiene *toki*. Para 734 solo hay uno o dos grupos según la edición. Tampoco apoyan esa palabra. Aunque 011 tiene a *henua* como primera candidata en ambas matrices, en W45 aparecen simultáneamente *toki*, *rere* y *henua*. No se debe asignar toda la frase a 011.

## Localizar la diferencia sin contar otra vez los cierres

[Seis grupos de Aa7](../informes/Seis_grupos_Aa7.html) ya había emparejado ocho cierres de Aa8 con ocho pares de *henua* y *ragi*. Los cierres quinto y sexto encierran cuatro grupos gráficos y cinco segmentos orales. La comparación nueva será entre **todas las maneras de asignar dos segmentos consecutivos a uno de esos cuatro grupos**, manteniendo el orden y uno para los otros tres. Valorar cada componente una vez con el mayor exceso positivo disponible en el tramo, sin *rere* ni *toki*. Retirar después *Rei*, *moa* y *henua* por separado. Comparar asimismo la opción de dejar un segmento oral sin grupo. Contrastar 734 frente a la lectura 737 de Barthel. Con empates o cambios de ganador se conservará la ambigüedad.
