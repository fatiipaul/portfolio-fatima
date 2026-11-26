# AI Challenge — K-Means y KNN

## Objetivo
Explorar perfiles de estudiantes a partir de horas de estudio, asistencia y tareas, y clasificar la condición de aprobación en un conjunto de datos sintético.

## Implementación observada en el código
- Generación de 500 registros sintéticos con semilla fija.
- Normalización de variables mediante `StandardScaler`.
- Agrupamiento con K-Means usando 3 y 4 clústeres.
- Clasificación con KNN, comparando datos normalizados y sin normalizar para distintos valores de k.
- División de los datos en 75 % para entrenamiento y 25 % para prueba.
- Gráficas de agrupamientos y exactitud.

## Resultados reproducibles
En la ejecución del código compartido, el conjunto contiene 253 registros etiquetados como aprobados y 247 como reprobados. La mejor exactitud observada entre los valores de k probados con normalización fue 91.2 % (k=3 y k=11). El código selecciona k=3 por ser el primer valor con la exactitud máxima. En el desafío de ejemplo (4 horas de estudio, 55 % de asistencia y 50 % de tareas), el modelo predice “REPRUEBA”.

Los datos son sintéticos y estos resultados describen la ejecución reproducible del script; no representan datos reales de estudiantes.

## Archivo
- `ai-challenge-kmeans-knn.py`: código fuente proporcionado.
