# La diferencia entre X y X.076 cambia qué se puede concluir

**B126 · 27 de diciembre de 2026** · [Criterio](planPapeles.md) · [Calibración](calibrarVoz.md) · [Código](coberturaPapeles.js) · [Puntuaciones por trío](coberturaPapeles.json)

En las 218 entradas **ningún X.076 completo** tiene tres contextos utilizables en dos líneas orales de entrenamiento bajo los filtros de B123. El problema persiste aun admitiendo los contextos ampliados. Cero cobertura significa que no se puede emitir un juicio, no una puntuación de cero ni una preferencia nominal.

| Prueba | Matriz | X sin 076 evaluable | Y | Z | Los tres a la vez, sin 076 | De ellos con barra común |
|---|---|---:|---:|---:|---:|---:|
| Principal | D1 | 67 | 68 | 67 | 4 | 2 |
| Principal | D2 | 71 | 67 | 74 | 4 | 2 |
| Principal | Intersección | 64 | 63 | 63 | 3 | 2 |
| Ampliada | D1 | 96 | 92 | 100 | 12 | 7 |
| Ampliada | D2 | 101 | 92 | 104 | 14 | 6 |
| Ampliada | Intersección | 95 | 90 | 97 | 11 | 6 |

### Los tres casos comunes de la prueba principal

Los datos numéricos comparan grupos completos. Solo en la columna X se quitó 076. Signo positivo indica preferencia relativa por *kua* entre las apariciones medibles, sin valor de probabilidad.

| Dirección | X, Y, Z | D1 en orden | D2 en orden |
|---|---|---|---|
| I10 #99 | 029, 048, 700 | +0,269 · −0,141 · +0,045 | +0,523 · −0,129 · −0,008 |
| I3 #15 | 700, 430, 002 | +0,045 · +0,320 · +0,031 | −0,008 · +0,072 · +0,004 |
| I2 #88 | 048, 070, 600 | −0,141 · −0,073 · −0,073 | −0,129 · −0,136 · −0,140 |

En las dos primeras líneas el máximo corresponde a puestos diferentes. En la tercera cambia de edición. El promedio de las dos matrices sobre los tres casos da +0,093 para X desnudo, −0,015 para Y y −0,024 para Z. El primer caso basta para invertir el signo de la media de X si se lo retira. Aquí no se repite código dentro de una misma columna. Con la ampliación, los 11 casos dan −0,018, −0,102 y −0,091 por aparición y −0,016, −0,102 y −0,123 por tipo. En el contraste Y menos Z sin exigir datos para X, la prueba principal da −0,017 en D1 (14 pares) y +0,008 en D2 (13 pares).

La calibración anterior falló. Los promedios se incluyen para mostrar cuánto depende el resultado de los casos disponibles. Elegir X por el promedio o declarar Z hijo porque ocupa el final daría por resuelta la cuestión que se quería averiguar. Además, 048 aparece como Y y como X sin la terminación, 700 como Z y X. Asignar una categoría fija por código pierde la función local.

Ejecutar `node baston/coberturaPapeles.js I.csv --verificar` tras B125.