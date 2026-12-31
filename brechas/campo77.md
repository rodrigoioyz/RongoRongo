# B783 · Qué cambia delante de 077 y 034

31 de diciembre de 2026 · [Programa](campo77.cjs) · [Cinco pasajes](campo77.tsv) · [Segundo control](campo22.tsv) · [Guía](guia69.md)

**La misma continuación de siete componentes admite el 027 con mano y sin ella. En otra serie, el grupo con la mano alterna con una figura distinta.** Las dos observaciones se separan porque solo una compara directamente 027 y 027.006.

## Localizar el pasaje sin usar 027

En RRC se buscan todas las apariciones de los grupos exactos 77 → 34 o del grupo 77.34. Se conserva el lugar anterior sin usarlo para seleccionar. La consulta no incluye formas más largas que contengan estos números. Quedan cinco pasajes. Se eligió esta continuación conociendo la serie de E, H y R, ya descrita por [rochal, sección Ev6, Hv12, Ra5](https://github.com/rochal/rongorongo). Lo que se contrasta aquí es la distribución de la mano en los cinco y la identidad del hueco de A y S.

| Códigos de RRC | Campo anterior | Continuación al leer componentes |
|---|---|---|
| E, [Ev6-009](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev6-009.png) | **27.6** | 77 → 34 → 4 → 522 → 700 → 600 → 59 |
| H, [Hv12-031](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv12-031.png) | **27** | 77 → 34 → 4 → 522 → 700 → 600 → 59 |
| R, [Rv6-010](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/R/Rv6-010.png) | **27.6** | 77 → 34 → 4 → 522 → 700 → 600 → 59 |
| A, [Ar2-076](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar2-076.png) | **5** | 77 → 34 → 522 → 1.h |
| S, [Sv3-019](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/S/Sv3-019.png) | **27.6** | 77 → 34 → 522 → 1.h |

E reúne 77.34 y 700.600. En H y R se separan. En los tres testigos el centro tiene confianza 4 según el fichero digital. La versión T marca como dudoso 034 en H, y 027 y 077 en R. [Barthel, inventario de 27.6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=107) recoge Bv5, Bv6, Ev6, Pv10 y Sa2. No incluye el lugar de R. La coincidencia de siete números se afirma para RRC. Tampoco son idénticos los grupos que preceden a 027.

En A y S se oculta **todo el campo**. De nueve lugares con 22f.256.63 a la izquierda, solo esos dos dan 77.34 → 522 → 1.h tras el hueco. En T las dos lecturas son Aa2:76 **005j** y Sa2:16 **27.6**, entre formas de 022.243 y 077.034 → 522 → 011. Al dibujo de A le falta confianza numérica publicada y se distingue un remate. Su etiqueta no debe tomarse como prueba de que carezca físicamente de apéndice. Es una alternancia de grupos enteros, no una equivalencia demostrada 005 = 006.

## ¿Bahía, deseo o acción?

El [cuadro de Barthel sobre las explicaciones de Metoro](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=34) asocia 27 con *hanga*, «bahía», entrada 49 de Jaussen. Se registra la historia de la propuesta sin usarla para clasificar los cinco pasajes. [Melka y Schoch, p. 449](https://www.sav.sk/journals/uploads/1129125106_Melka_KOR3.pdf#page=45) aclaran que el parecido con una herradura es una denominación práctica.

La ortografía normalizada *haŋa* no basta para escoger una glosa. En [Kieviet, ejemplo Blx-2-3.002](https://github.com/langsci/124/blob/7d05faa68001438a90d1dcbba525eeea3cc89476/chapters/04closedwordclasses.tex#L2820-L2827), *te haŋa era o ꞌAkahaŋa* indica una bahía y *te noho haŋa* incluye un nominalizador en la misma oración. En [R408.064](https://github.com/langsci/124/blob/7d05faa68001438a90d1dcbba525eeea3cc89476/chapters/03nounsverbs.tex#L480-L488), *te haŋa era o Malo* expresa el deseo de Malo. En [R408.012](https://github.com/langsci/124/blob/7d05faa68001438a90d1dcbba525eeea3cc89476/chapters/03nounsverbs.tex#L2630-L2636) la misma raíz expresa querer. [La gramática distingue además *aŋa*](https://github.com/langsci/124/blob/7d05faa68001438a90d1dcbba525eeea3cc89476/chapters/02phonology.tex#L1241-L1247), «hacer, trabajar», y explica su historia fonológica.

En estos textos la función se reconoce por el contexto lingüístico. No se ha identificado de manera independiente una bahía, una persona que desea algo ni un nominalizador en la serie de las tablillas. Es injustificado convertir *haŋa* «bahía» en *haŋa* «querer» solo por añadir la mano.

Ejecutar `node brechas/campo77.cjs cotejo --verificar`. El cruce entre T y RRC se comprueba en los entornos mostrados. «prefijo7» conserva también anotaciones de RRC cuando aparecen, por lo que solo se interpreta como siete números en el primer trío.
