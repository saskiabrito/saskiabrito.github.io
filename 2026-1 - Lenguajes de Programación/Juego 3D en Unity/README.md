# Juego 3D en Unity

Materia: Lenguajes de Programación | Periodo: 2026-1 | Estado: Completado

## Equipo de trabajo

- [Saskia Brito](https://github.com/saskiabrito)

## Capturas / Demo

![Vista principal](docs/screenshots/main.png)
![Pantalla de Game Over](docs/screenshots/gameover.png)

> [Repositorio oficial](https://github.com/saskiabrito/My-project-3D)

## Funcionalidad

- [x] Control del vehículo y dificultad progresiva: Conducción manual (`W/A/S/D` o flechas) con incremento progresivo de velocidad según la distancia recorrida y detección de volcadura o caída (`PlayerController`) [Commit](https://github.com/saskiabrito/My-project-3D/commit/02f5211)
- [x] Generación y limpieza infinita: Carretera infinita (`InfiniteRoad`), aparición dinámica de obstáculos con físicas continuas (`ObstacleSpawner`) y destrucción automática al quedar atrás (`ObstacleCleanup`) [Commit](https://github.com/saskiabrito/My-project-3D/commit/8d6b5dd)
- [x] Puntuación, récord persistente y UI: Cálculo de metros recorridos, guardado local del récord con `PlayerPrefs`, panel de Game Over y reinicio de escena (`GameManager`) [Commit](https://github.com/saskiabrito/My-project-3D/commit/8d6b5dd)

## Tecnologías

`C#` | `Unity 6 (6000.6.10f1) / URP 3D / TextMeshPro` | `PlayerPrefs (almacenamiento local)` | `Git / GitHub`

## Ejecución

```bash
# Instrucciones paso a paso
git clone https://github.com/saskiabrito/My-project-3D.git
cd My-project-3D

# 1. Abrir la carpeta My-project-3D desde Unity Hub (Unity 6000.6.10f1)
# 2. Abrir la escena Assets/Scenes/Prototype 1.unity
# 3. Presionar Play en el editor de Unity
```

## Métricas de Progreso

| Indicador | Valor |
| --- | --- |
| Commits totales | 3 |
| Issues/PRs fusionados | 0/0 |
| Cobertura de pruebas | N/A (pruebas manuales en editor Unity) |
| Última actualización | 2026-12-10 |

## Reflexión y Aprendizajes

- Habilidades desarrolladas: Programación de mecánicas 3D en C#, uso de físicas con `Rigidbody`, detección continua de colisiones, instanciación dinámica de prefabs y persistencia básica con `PlayerPrefs`.
- Qué funcionó bien: La combinación de `InfiniteRoad` con `ObstacleCleanup` permite mantener la partida infinita sin acumular objetos en memoria, y la curva de velocidad progresiva mantiene el reto constante.
- Qué se podría mejorar: Usar Object Pooling para reciclar los obstáculos en vez de instanciar y destruir constantemente, y reemplazar `transform.Translate` por movimiento basado en físicas (`Rigidbody.MovePosition`).
- Conceptos clave aplicados de la materia: Programación orientada a objetos, encapsulamiento mediante `[SerializeField]` y propiedades de solo lectura, gestión de memoria de objetos en tiempo real y ciclos de ejecución en Unity.
