# Ejercicio Laravel (Gestión de Personas e Intereses)

Materia: Lenguajes de Programación | Periodo: 2026-1 | Estado: Completado

## Equipo de trabajo

- [Saskia Brito](https://github.com/saskiabrito)

## Capturas / Demo

![Vista principal](docs/screenshots/main.png)
![Registro de personas e intereses](docs/screenshots/personas.png)
![Gestión de usuarios](docs/screenshots/usuarios.png)

> [Repositorio oficial](https://github.com/saskiabrito/EjemploSeg)

## Funcionalidad

- [x] Autenticación y seguridad de usuarios: Registro, login, recuperación de contraseña y soporte de doble factor con Laravel Fortify [Commit](https://github.com/saskiabrito/EjemploSeg/commit/6d454e6)
- [x] Modelo relacional N:M (`Persona` – `Interes`): Migraciones, tabla pivote `interes_persona`, formularios Blade y validación en `PersonaController` e `InteresController` [Commit](https://github.com/saskiabrito/EjemploSeg/commit/0c1b64e)
- [x] Panel de control y listado de usuarios: Rutas protegidas por middleware `auth`, `DashboardController` con métricas totales y vista `usuarios.index` [Commit](https://github.com/saskiabrito/EjemploSeg/commit/516d2fa)

## Tecnologías

`PHP 8.2+` | `Laravel 12 / Fortify / Blade / Tailwind CSS` | `SQLite / MySQL` | `Composer / Vite`

## Ejecución

```bash
# Instrucciones paso a paso
git clone https://github.com/saskiabrito/EjemploSeg.git
cd EjemploSeg

# Instalación de dependencias y base de datos
composer install
npm install
cp .env.example .env
php artisan key:generate
php artisan migrate

# Ejecución en desarrollo
npm run build
php artisan serve
```

## Métricas de Progreso

| Indicador | Valor |
| --- | --- |
| Commits totales | 4 |
| Issues/PRs fusionados | 0/0 |
| Cobertura de pruebas | 0% (Pest configurado, sin pruebas personalizadas) |
| Última actualización | 2026-10-01 |

## Reflexión y Aprendizajes

- Habilidades desarrolladas: Desarrollo web full-stack con arquitectura MVC en Laravel, definición de migraciones y relaciones Eloquent `belongsToMany`, y protección de rutas mediante middleware de autenticación.
- Qué funcionó bien: La integración rápida de autenticación con Fortify y el uso de `Route::resource` junto con validación del lado del servidor antes de persistir relaciones en la tabla pivote.
- Qué se podría mejorar: Completar los métodos `index`, `edit`, `update` y `destroy` en `PersonaController` e `InteresController`, además de escribir pruebas funcionales con Pest para validar permisos y formularios.
- Conceptos clave aplicados de la materia: Arquitectura MVC, mapeo objeto-relacional (ORM Eloquent), inyección de dependencias y programación orientada a objetos en PHP.
