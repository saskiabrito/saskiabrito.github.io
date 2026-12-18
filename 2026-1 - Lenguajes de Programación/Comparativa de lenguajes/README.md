# Comparativa de Lenguajes (C++ vs Python)

Materia: Lenguajes de Programación | Periodo: 2026-1 | Estado: Completado

## Equipo de trabajo

- [Saskia Brito](https://github.com/saskiabrito)

## Capturas / Demo

![Vista principal](docs/screenshots/main.png)

> [Repositorio oficial](https://github.com/saskiabrito/TALLER1)

## Funcionalidad

- [x] Ejercicio 1 (Suma y promedio): Lectura de 10 valores por consola, cálculo de suma y promedio con medición de tiempo en C++ (`ctime`) y Python (`time`) [Commit](https://github.com/saskiabrito/TALLER1/commit/68c6d85)
- [x] Ejercicio 2 (Números aleatorios): Generación de 500 enteros entre 50 y 100, conteo de pares e impares y medición de tiempo de ejecución [Commit](https://github.com/saskiabrito/TALLER1/commit/68c6d85)
- [x] Ejercicio 3 (Ventas por sucursal): Simulación de ventas de 25 sucursales, cálculo de promedio y filtrado de sucursales por encima del promedio [Commit](https://github.com/saskiabrito/TALLER1/commit/68c6d85)
- [x] Actividad comparativa (`act.cpp` / `act.py`): Medición de alta precisión con `std::chrono::high_resolution_clock` en C++ y `time.perf_counter()` en Python [Commit](https://github.com/saskiabrito/TALLER1/commit/68c6d85)

## Tecnologías

`C++` | `Python 3` | `STL (iostream, ctime, chrono)` | `Git / GitHub`

## Ejecución

```bash
# Instrucciones paso a paso
git clone https://github.com/saskiabrito/TALLER1.git
cd TALLER1

# Compilar y ejecutar en C++ (ejemplo con Ejercicio 1)
g++ 1.cpp -o ejercicio1
./ejercicio1

# Ejecutar en Python 3
python 1.py
```

## Métricas de Progreso

| Indicador | Valor |
| --- | --- |
| Commits totales | 1 |
| Issues/PRs fusionados | 0/0 |
| Cobertura de pruebas | N/A (ejercicios de consola) |
| Última actualización | 2026-09-03 |

## Reflexión y Aprendizajes

- Habilidades desarrolladas: Implementación paralela de algoritmos básicos en un lenguaje compilado de tipado estático (C++) y uno interpretado de tipado dinámico (Python), además de instrumentación básica para medir tiempos de ejecución.
- Qué funcionó bien: La equivalencia directa entre los 4 pares de programas (`1`, `2`, `3`, `act`) permitió contrastar sintaxis, manejo de arreglos/listas y precisión de los temporizadores (`clock` vs `chrono`, `time.time` vs `perf_counter`).
- Qué se podría mejorar: Incrementar el tamaño de las muestras (N grande) para notar diferencias reales de rendimiento, separar la E/S de la medición en todos los ejercicios y trabajar con commits atómicos por ejercicio.
- Conceptos clave aplicados de la materia: Paradigma imperativo/estructurado, compilación vs. interpretación, tipado estático vs. dinámico y complejidad temporal básica.
