# Fotografías públicas de I y T que se pudieron obtener

**B25 · 26 de diciembre de 2026** · [Índice](README.md) · [Transcripción y antecedentes](grafia530.md) · [Inventario con SHA-256](fotosIT.json)

Se guardaron y verificaron cuatro JPG y cuatro dibujos. Cada enlace lleva al archivo con sus píxeles publicados. Las vistas del Bastón son detalles. La de Honolulu está tomada a través de la vitrina. No se conoce el tamaño del negativo ni del archivo de cámara de los tres detalles. Las cuatro vistas ya se habían examinado en B04. La contribución de B25 es el conjunto comprobable de fuentes y la búsqueda de otros encuadres. No se suman observaciones epigráficas por cambiar de servidor.

| Archivo | Píxeles | Bytes | Clase |
|---|---:|---:|---|
| [Honolulu T](https://upload.wikimedia.org/wikipedia/commons/4/4d/Rongorongo_tablet_%284275771908%29.jpg) | 3456 × 2304 | 3430449 | fotografía |
| [Bastón I1 a I3](https://upload.wikimedia.org/wikipedia/commons/4/4b/Rongorongo_I_Santiago_Staff_section.jpg) | 583 × 172 | 32431 | fotografía |
| [Bastón I4 e I5](https://upload.wikimedia.org/wikipedia/commons/3/34/Rongorongo_I_Santiago_Staff_%28section%29.jpg) | 586 × 438 | 33467 | fotografía |
| [Bastón en color](https://upload.wikimedia.org/wikipedia/commons/5/5c/Rongorongo_I_Santiago_Staff_%28color%29.jpg) | 885 × 523 | 67999 | fotografía |
| [Referencia I5](https://garshin.ru/linguistics/scripts/rongo/corpus/_images/i-santiago-staff/i0502.gif) | 622 × 74 | 3095 | dibujo |
| [Referencia I3](https://garshin.ru/linguistics/scripts/rongo/corpus/_images/i-santiago-staff/i0306.gif) | 622 × 74 | 2963 | dibujo |
| [Calco T](https://upload.wikimedia.org/wikipedia/commons/a/a6/Barthel_Ta.png) | 934 × 789 | 305968 | dibujo |
| [Calco I](https://upload.wikimedia.org/wikipedia/commons/5/54/Barthel_I.png) | 2835 × 617 | 681816 | dibujo |

## Procedencia y límites

- [Honolulu](https://commons.wikimedia.org/wiki/File:Rongorongo_tablet_(4275771908).jpg) · christopherhu, 9 de enero de 2010, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). [Ficha B.03629](https://data.bishopmuseum.org/ethnologydb/detailed.php?ARTNO=B.03629) del Bishop Museum, madera de 31 × 12,5 × 2,5 cm. En la consulta pública se recibió `nophoto.jpg` en el espacio de fotografía. El JPG de la tabla es una toma de visitante.
- Bastón · [Sección que incluye I3](https://commons.wikimedia.org/wiki/File:Rongorongo_I_Santiago_Staff_section.jpg), [detalle atribuido a I4 e I5](https://commons.wikimedia.org/wiki/File:Rongorongo_I_Santiago_Staff_(section).jpg) y [color](https://commons.wikimedia.org/wiki/File:Rongorongo_I_Santiago_Staff_(color).jpg). [Rótulo y numeración de la segunda vista](https://kohaumotu.org/rongorongo_org/repro/i.html). No se deduce que una línea entre en su totalidad por figurar en un pie de foto. Autoría y licencias según cada ficha. Se enlazan los archivos sin republicar los originales.
- [Calco I](https://commons.wikimedia.org/wiki/File:Barthel_I.png) y [calco T](https://commons.wikimedia.org/wiki/File:Barthel_Ta.png) de Barthel, más dos tiras de referencia de la copia de Garshin. Los dibujos sirven para ubicar vecinos. Al normalizar la dirección se pierde la alternancia de orientación que se ve en la madera.

## Recuperación reproducible

Con Node.js 18 o posterior, desde la raíz del repositorio, ejecutar `node baston/fotosIT.js coleccion-IT`. Si ya se dispone de las descargas, ejecutar `node baston/fotosIT.js coleccion-IT ruta_de_descargas`. El [programa](fotosIT.js) exige un destino nuevo, valida el tamaño y el SHA-256 de cada copia y avisa si el servidor cambia el contenido. Se verificaron los ocho archivos con la opción local tras la descarga por navegador. Las huellas verifican la identidad digital, sin acreditar la atribución de los signos.

## Fotografías citadas pendientes de localizar en acceso abierto

1. [Métraux, 1938, Man 38, pp. 1–4](https://www.jstor.org/stable/2789179). En la primera página abierta figura «With Plate A». La vista previa no incluye esa lámina. No se le asignan signos a partir de la cita.
2. El [inventario fotográfico](https://www.kohaumotu.org/rongorongo_org/biblio/photos.html) remite a C.E.I.P.P., *Nouveau regard sur l’Île de Pâques*, 1982, p. 196, una ampliación de un segmento de I3–I5. Falta determinar cuál. La referencia a Fischer, *Rongorongo*, 1997, p. 445, indica una foto de Honolulu 1 con baja legibilidad. Los registros bibliográficos no añaden fotografías al recuento.
