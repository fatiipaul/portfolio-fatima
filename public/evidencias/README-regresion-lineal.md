# Regresión lineal — Semana 3

## Objetivo
Explorar la relación entre las horas de estudio y un puntaje (`SCORE`) y utilizar un modelo de regresión lineal para estimar un puntaje a partir de las horas ingresadas.

## Implementación observada en el código
- Construcción de un DataFrame con 10 observaciones iniciales y 20 observaciones generadas con una semilla aleatoria fija.
- Entrenamiento de `LinearRegression` de scikit-learn.
- Cálculo de pendiente, intercepto, R² y error cuadrático medio (MSE).
- Validación de que las horas ingresadas estén dentro del rango de los datos.
- Visualización de los datos, la recta de regresión y la predicción.

## Resultados reproducibles
Al ejecutar el archivo compartido con los datos y la semilla incluidos, se obtuvieron: 30 registros, pendiente aproximada 0.874, intercepto 0.765, R² 0.942 y MSE 0.287. Para una entrada de 6 horas, el ejemplo de ejecución devuelve un puntaje estimado de 6.01.

Estos valores corresponden a la ejecución del código recibido, no a una evaluación externa del modelo.

## Archivo
- `regresion-lineal.py`: código fuente original proporcionado.
