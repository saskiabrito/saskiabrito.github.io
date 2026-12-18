# CRUD Android con SQLite

Materia: Lenguajes de Programación | Periodo: 2026-1 | Estado: Completado

## Equipo de trabajo

- [Saskia Brito](https://github.com/saskiabrito)

## Capturas / Demo

![Vista principal](docs/screenshots/main.png)
![Listado de registros en tabla dinámica](docs/screenshots/listado.png)

> [Repositorio oficial](https://github.com/saskiabrito/ANDROIDPROYECTO)

## Funcionalidad

- [x] Esquema y conexión SQLite: Definición del contrato (`FeeReaderContract`) y gestor de base de datos (`FeeReaderDbHelper`) para la tabla `persona` en `Ejemplo.db` [Commit](https://github.com/saskiabrito/ANDROIDPROYECTO/commit/ed92c02)
- [x] Operaciones CRUD completas: Registro (`guardar`), consulta por ID (`buscar`), edición (`actualizar`) y eliminación (`eliminar`) con validaciones y mensajes `Toast` en `MainActivity` [Commit](https://github.com/saskiabrito/ANDROIDPROYECTO/commit/5d7079e)
- [x] Listado en tabla dinámica: Pantalla `Listado` con componente `DynamicTable` para renderizar filas con estilos alternados desde un `Cursor` SQLite [Commit](https://github.com/saskiabrito/ANDROIDPROYECTO/commit/5d7079e)

## Tecnologías

`Java 11` | `Android SDK (AppCompat, Material, ConstraintLayout)` | `SQLite (SQLiteOpenHelper)` | `Gradle (Kotlin DSL)`

## Ejecución

```bash
# Instrucciones paso a paso
git clone https://github.com/saskiabrito/ANDROIDPROYECTO.git
cd ANDROIDPROYECTO

# Abrir el proyecto en Android Studio o compilar con Gradle Wrapper
./gradlew assembleDebug
```

## Métricas de Progreso

| Indicador | Valor |
| --- | --- |
| Commits totales | 2 |
| Issues/PRs fusionados | 0/0 |
| Cobertura de pruebas | 0% (dependencias JUnit/Espresso configuradas, sin tests escritos) |
| Última actualización | 2026-11-12 |

## Reflexión y Aprendizajes

- Habilidades desarrolladas: Desarrollo móvil nativo en Android con Java, persistencia local mediante `SQLiteOpenHelper`, consultas parametrizadas (`?`) y construcción dinámica de vistas (`TableLayout`).
- Qué funcionó bien: La separación entre el contrato de base de datos (`FeeReaderContract`), el helper (`FeeReaderDbHelper`), la lógica de UI (`MainActivity` / `Listado`) y el renderizado reutilizable (`DynamicTable`).
- Qué se podría mejorar: Usar `RecyclerView` en lugar de `TableLayout` para listas extensas, manejar operaciones de base de datos fuera del hilo principal y añadir pruebas unitarias/instrumentadas con JUnit y Espresso.
- Conceptos clave aplicados de la materia: Programación orientada a objetos en Java, ciclo de vida de actividades (`onCreate`, `onDestroy`), manejo de recursos con `try-with-resources` y persistencia relacional embebida.
