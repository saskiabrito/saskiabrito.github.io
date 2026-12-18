# Sistema de Solicitudes Estudiantiles UEES

Materia: Lenguajes de Programación | Periodo: 2026-1 | Estado: Completado

## Equipo de trabajo

- [Saskia Brito](https://github.com/saskiabrito) (Grupo 4 · Puente HTTP Laravel–Prolog)
- [Jeremy Llerena](https://github.com/AlexGamerylo) (Grupo 4 · Interfaz del chatbot)
- [Mateo Chávez](https://github.com/mchavez23MC) (Grupo 4 · Integración Laravel y catálogo)
- [Allan Becerra](https://github.com/becerrallan) (Grupo 4 · API del chatbot y validación Prolog)
- [Bryan Grogan](https://github.com/BryanGrogan24) (Grupo 4 · Base de conocimiento Prolog)
- Proyecto colaborativo de 4 grupos (Administración académica, Portal del estudiante, Revisión y Consejo, y Chatbot con Prolog)

## Capturas / Demo

![Vista principal](docs/screenshots/main.png)

> [Repositorio oficial](https://github.com/sandbox-lab-david/proyecto-integrador)

## Funcionalidad

- [x] Administración académica y Portal del estudiante: Gestión de facultades, carreras, mallas, importación SIAC desde Excel, formulario de 4 pasos y generación de solicitudes en Word/PDF [PR #46](https://github.com/sandbox-lab-david/proyecto-integrador/commit/817f0d2)
- [x] Revisión de facultad y Consejo Académico: Bandejas por rol (`asistente`, `director`, `consulta`), flujo de estados e historial, generación de agendas y registro de resoluciones [PR #52](https://github.com/sandbox-lab-david/proyecto-integrador/commit/577576f)
- [x] Chatbot y motor de reglas en Prolog (Grupo 4): Base de conocimiento de 20 trámites, verificación previa de requisitos/documentos y puente HTTP seguro entre Laravel y SWI-Prolog [PR #29](https://github.com/sandbox-lab-david/proyecto-integrador/commit/a6c1b45)

## Tecnologías

`PHP 8.2+ / SWI-Prolog / JavaScript` | `Laravel 12 / Breeze / Tailwind CSS / PhpWord / Laravel Excel` | `PostgreSQL` | `Git / GitHub (Ramas por grupo, PRs, PHPUnit)`

## Ejecución

```bash
# Instrucciones paso a paso
git clone https://github.com/sandbox-lab-david/proyecto-integrador.git
cd proyecto-integrador
git checkout develop

# Instalación de dependencias y base de datos PostgreSQL
composer install
npm install
cp .env.example .env
php artisan key:generate
php artisan migrate:fresh --seed
npm run build

# Levantar Laravel (y en otra terminal el servidor Prolog según docs/instalacion/servidor-prolog.md)
composer run dev
```

## Métricas de Progreso

| Indicador | Valor |
| --- | --- |
| Commits totales | 49 |
| Issues/PRs fusionados | 47/47 |
| Cobertura de pruebas | 72 suites de prueba (PHPUnit Feature/Unit y pruebas Prolog) |
| Última actualización | 2026-11-26 |

## Reflexión y Aprendizajes

- Habilidades desarrolladas: Integración multiparadigma (Laravel/PHP + SWI-Prolog vía HTTP), diseño de contratos de API con autenticación por clave, manejo de límites/errores de red y trabajo coordinado entre 4 equipos mediante Pull Requests.
- Qué funcionó bien: Definir contratos claros entre el backend Laravel y el servidor Prolog (`servidor.pl` / `HttpPrologClient`) junto con pruebas automatizadas (`HttpPrologClientTest`, `PrologServiceTest`) evitó regresiones al integrar con los demás grupos.
- Qué se podría mejorar: Medir la cobertura porcentual exacta con Xdebug/PCOV en CI (GitHub Actions) y publicar una instancia demo accesible en línea.
- Conceptos clave aplicados de la materia: Integración entre paradigmas (orientado a objetos en PHP y programación lógica en Prolog), contratos de comunicación HTTP/JSON, seguridad en APIs y pruebas automatizadas.
