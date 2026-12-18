# Ejercicio Integrador Prolog

Materia: Lenguajes de Programación | Periodo: 2026-1 | Estado: Completado

## Equipo de trabajo

- [Saskia Brito](https://github.com/saskiabrito)

## Capturas / Demo

![Vista principal](docs/screenshots/main.png)

> [Repositorio oficial](https://github.com/saskiabrito/ACTVIDADES-08-09-26)

## Funcionalidad

- [x] Base de conocimiento RPG: Definición de hechos para personajes, misiones, inventarios, objetos requeridos y armas (`commit1.pl`) [Commit](https://github.com/saskiabrito/ACTVIDADES-08-09-26/commit/e340e79)
- [x] Reglas aritméticas y recursivas: Cálculo de XP para subir de nivel, vida restante, factorial, `xp_acumulada/2` y `dano_acumulado/2` [Commit](https://github.com/saskiabrito/ACTVIDADES-08-09-26/commit/5141c51)
- [x] Consultas relacionales, listas y texto: Comparaciones (`=:=`, `\==`, `>`), manejo de listas con `member/2` y `append/3` (`fusionar_equipo/3`), y generación de reportes narrativos (`generar_reporte/3`) [Commit](https://github.com/saskiabrito/ACTVIDADES-08-09-26/commit/5141c51)

## Tecnologías

`Prolog (SWI-Prolog)` | `Programación Lógica` | `Base de hechos y reglas` | `Git / GitHub`

## Ejecución

```bash
# Instrucciones paso a paso
git clone https://github.com/saskiabrito/ACTVIDADES-08-09-26.git
cd ACTVIDADES-08-09-26

# Cargar la base de conocimiento en SWI-Prolog
swipl -s commit1.pl
# Ejemplo de consulta dentro de swipl:
# ?- generar_reporte('Elara', m2, Msg).
```

## Métricas de Progreso

| Indicador | Valor |
| --- | --- |
| Commits totales | 2 |
| Issues/PRs fusionados | 0/0 |
| Cobertura de pruebas | N/A (consultas interactivas en SWI-Prolog) |
| Última actualización | 2026-09-15 |

## Reflexión y Aprendizajes

- Habilidades desarrolladas: Modelado declarativo mediante hechos y reglas, uso de recursividad en lugar de bucles imperativos y manipulación de listas mediante unificación.
- Qué funcionó bien: La combinación de reglas de validación (`puede_aceptar/2`, `tiene_requerido/2`) con generación de mensajes mediante `atomic_list_concat/3` en un dominio de RPG fácil de probar.
- Qué se podría mejorar: Separar las consultas de prueba (`?- ...`) del archivo de reglas para evitar que se ejecuten al cargar el módulo, y unificar los archivos iniciales (`act2`, `commit1`) bajo extensión `.pl` estándar.
- Conceptos clave aplicados de la materia: Paradigma lógico, unificación, backtracking, diferenciación entre operadores de unificación (`=`), equivalencia estructural (`==`, `\==`) y evaluación aritmética (`is`, `=:=`).
