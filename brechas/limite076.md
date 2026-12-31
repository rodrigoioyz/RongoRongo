# B765 · Hasta dónde se sostiene la posición tras 076

31 de diciembre de 2026 · [Programa](limite076.cjs) · [24 contextos](limite076.tsv) · [Controles](controles076.tsv) · [Concordancia visual](calcosLimite076.tsv)

**Los cinco lugares de [B764](posicion009.md) mantienen un 076 a la izquierda en RRC. Si se extiende el criterio a todo grupo de RRC acabado en .9 o .9.u, se cumple en siete de doce.** La diferencia nace al decidir qué partes de una figura se cuentan como componentes separados y en qué orden. No hay una regla demostrada para toda representación de la punta.

| Grupos de I según RRC | Total | Izquierda acaba en 76 | Derecha acaba en 76 |
|---|---:|---:|---:|
| Cinco sitios de T | 5 | 5 | 1 |
| Siete adicionales | 7 | 2 | 5 |
| Total acabado en .9 o .9.u | 12 | 7 | 6 |
| Solo .9.u | 3 | 3 | 1 |
| Solo .9 sin u | 9 | 4 | 5 |
| Final .6 o .6u | 27 | 4 | 11 |

I 13:2 se cuenta a ambos lados. Con confianza de 4 o más en el centro quedan ocho finales de 9, cuatro con 76 antes y cuatro con 76 después. El número de confianza procede del archivo y no se interpreta como probabilidad. Los finales de 6 sirven como comparación de etiquetas, sin asumir que capturen todas las manos.

## Por qué aparecen siete más

- A la izquierda aparecen 076 y luego una figura con la punta en la cabeza en **I 2:16** y **I 14:4**. T escribe 598x y 590. [Barthel, p. 163](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=173) analiza las dos bases como 9:430 y 9:200. Véanse [Ia10-015](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia10-015.png) y [Ia12-004](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia12-004.png). Una cabeza no es la prolongación lateral de I 11.
- En los cinco restantes aparece 076 a la derecha. T registra 089 en I 2:59, 570.591 en I 2:84 y 599b en I 4:71. En I 2:126–127 T separa dos 009 que RRC reúne como 9.9. En I 12:53 T ordena 009:090 y RRC escribe 90.9. La [concordancia](calcosLimite076.tsv) permite comprobar cada identificación por los grupos adyacentes.

## La aparente excepción de I 14

En [I 14 de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=84) se encuentra **386y.076 → V590 → 724 → 724**. En RRC el mismo tramo es [Ia12-003](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia12-003.png) 381.76 → [Ia12-004](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia12-004.png) 532.9 → [Ia12-005](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia12-005.png) 700w → [Ia12-006](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia12-006.png) 700w. Aquí la punta queda arriba, entre los brazos del personaje. Cada uno de los dos 700w recibe confianza 2. En T siguen siendo dos 724.

Si se exige el componente literal 700 en un vecino, RRC devuelve solo los dos sitios iniciales de I 11:10 e I 13:2. Al admitir letras tras 700 se recuperan **dos rectos**, I 11:34 con 700f y el caso de I 14 con 700w. El primero era ya un 700 inequívoco en la transcripción T. El segundo requiere ampliar tanto la definición de 009 como la del pez. No se asimilan automáticamente 724, 700w y 700.

## Qué permite predecir el hallazgo

Si se permite un final 76 en el centro o a cualquiera de sus dos lados, lo tienen 24 de 24 campos de I con componente literal 9. Sin embargo, también se cumple en 1.355 de 1.627 campos de I tras excluir los centros 999. La condición es muy permisiva. Solo el criterio estrecho de [B764](posicion009.md) coloca a los cinco apéndices de T en la misma posición. El tercer 9.u, I 2:16, conserva la posición tras 076 pero carece de pez contiguo. Esta observación separa la inversión de una identificación obligatoria de víctima.

Usar los [archivos y la versión fijada de RRC de B763](marcos009.md) y ejecutar `node brechas/limite076.cjs cotejo --verificar`. Se buscan expresiones literales en la transcripción principal sin cruzar líneas. La columna «posicion» indica con tres cifras si termina en 76 el campo izquierdo, el central y el derecho. Las dos pruebas de vecindad aceptan 700 exacto y 700 con letras opcionales, respectivamente. El enlace entre ediciones se revisó por separado y no convierte los recuentos en observaciones independientes.
