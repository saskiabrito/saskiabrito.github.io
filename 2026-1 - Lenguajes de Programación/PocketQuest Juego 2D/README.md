# PocketQuest (Juego 2D en Unity)

Materia: Lenguajes de Programación | Periodo: 2026-1 | Estado: Completado

## Equipo de trabajo

- [Briana Chang](https://github.com/brichang625)
- [Saskia Brito](https://github.com/saskiabrito)

## Capturas / Demo

![Vista principal](docs/screenshots/main.png)

> [Repositorio oficial](https://github.com/saskiabrito/PROYECTO-PARCIAL-LENGUAJES)

## Funcionalidad

- [x] Arquitectura compartida y flujo de escenas: Menú principal (`MenuPrincipal`), `GameManager` persistente, `HUD` suscrito a eventos y pantalla de resultados (`EscenaFinal`) [Commit](https://github.com/saskiabrito/PROYECTO-PARCIAL-LENGUAJES/commit/0444eb0)
- [x] Nivel 1 (Ruinas y túneles): Deslizamiento, púas, recolección de 20 monedas (`CoinPickup` con `IRecolectable`), enemigos con máquina de estados (`PatrolEnemy`, `GuardEnemy`) y salida por tubo [Commit](https://github.com/saskiabrito/PROYECTO-PARCIAL-LENGUAJES/commit/3eacc9e)
- [x] Nivel 2 (Combate, reliquias y guardado JSON): Disparo, 3 reliquias (`RelicPickup`), 2 palancas/placas con corrutinas (`TimedRunePlate`), inventario con LINQ (`InventoryRegistry`), persistencia JSON (`SaveSystem`) e integración por PR [PR #1](https://github.com/saskiabrito/PROYECTO-PARCIAL-LENGUAJES/commit/3b7b89e)

## Tecnologías

`C# (.NET / LINQ)` | `Unity 6 (6000.6.9f1)` | `JSON (SaveSystem / savegame.json)` | `Git / GitHub (Ramas y Pull Requests)`

## Ejecución

```bash
# Instrucciones paso a paso
git clone https://github.com/saskiabrito/PROYECTO-PARCIAL-LENGUAJES.git
cd PROYECTO-PARCIAL-LENGUAJES

# 1. Abrir la carpeta del repositorio en Unity Hub (Unity 6000.6.9f1)
# 2. Abrir Assets/Scenes/MenuPrincipal.unity
# 3. Presionar Play y seleccionar Jugar (o Continuar si existe savegame.json)
```

## Métricas de Progreso

| Indicador | Valor |
| --- | --- |
| Commits totales | 44 |
| Issues/PRs fusionados | 1/1 |
| Cobertura de pruebas | N/A (pruebas funcionales manuales en Unity) |
| Última actualización | 2026-12-15 |

## Reflexión y Aprendizajes

- Habilidades desarrolladas: Trabajo colaborativo con ramas (`ESTUDIANTE-A`, `ESTUDIANTE-B`, `integracionpocketquest`) y Pull Requests, diseño orientado a objetos en C# y serialización JSON con manejo de excepciones.
- Qué funcionó bien: Definir un núcleo compartido (`Assets/Scripts/Comun`) con interfaces (`IRecolectable`), eventos en `GameManager` y un registro con LINQ permitió desarrollar ambos niveles en paralelo e integrarlos limpiamente.
- Qué se podría mejorar: Añadir pruebas unitarias automatizadas en Unity Test Runner para `InventoryRegistry` y `SaveSystem`, y etiquetar versiones (`v0.5-beta`, `v1.0-release`) en Git.
- Conceptos clave aplicados de la materia: Encapsulamiento, herencia y polimorfismo, interfaces, enumeraciones y máquinas de estado, delegados y eventos, corrutinas, colecciones genéricas, expresiones lambda/LINQ y manejo de excepciones (`try/catch`).
