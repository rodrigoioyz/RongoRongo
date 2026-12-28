# 090 y 095 sin las líneas que originaron la comparación

**B173 · 27 de diciembre de 2026** · [Prueba prevista](dosHakaua.md) · [Programa](contextosNoventa.js) · [Todos los vecinos](contextosNoventa.json)

Se apartaron Aa2, Ab5, Cb4, Bv3 y Ab6 completas. Sobre las líneas restantes se cotejó cada 090 simple entre dos grupos legibles con cada 095 simple que cumplía el mismo requisito. Los otros signos, incluidas sus composiciones, se conservaron íntegros tal como aparecen en las matrices numéricas. Se excluyeron ceros, números negativos, extremos truncados y grupos vacíos.

| Edición | 090 en I con dos vecinos | 090 fuera de I | 095 en I | 095 fuera de I | Pares con ambos vecinos idénticos |
|---|---:|---:|---:|---:|---:|
| D1 | 27/38 | 23/31 | 2/2 | 31/36 | 0 |
| D2 | 26/38 | 30/35 | 2/2 | 30/35 | 0 |

No quedó una sola alternancia en el mismo marco que permitiera ensayar una equivalencia. Las 78 líneas orales restantes tampoco contienen *hakaua*. La ausencia de un marco compartido puede deberse a la variedad de vecinos. No demuestra diferencia de palabra. Se mantienen 090 y 095 separados, sin corregir el 95 de Bv3 ni el 90 dudoso de Ab6.

## Un control que no requiere unir 090 y 095

En [Cb4](dosHakaua.md) aparece *te ua* en W7, además de *te hakaua* en W4. Es posible decidir si el parecido final de las expresiones justifica sumar las observaciones. Partir de las dos primeras fronteras 380.001 con *kiore* y *henua*, sin puntuar las dos palabras en disputa. Preguntar qué signos caen en esos dos lugares si se exige conservar el orden y si se permite omitir un grupo y un segmento. Contrastar con la alineación de Er4 y con [la relación ya conocida de 053 y ua](anclasBv8.md), sin repetir su prueba de proximidad. El criterio en Cb4 será conservar los dos vecinos interiores 001 y 007 y los dos extremos. Si hay varias soluciones, enumerarlas y no contar los segmentos omitidos como aciertos.

`node baston/contextosNoventa.js I.csv --verificar`
