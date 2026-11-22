# Bitácora Técnica: Resolución de Conflictos, Migraciones y Sincronización de Entornos

**Proyecto:** OperPan (Sistema de Gestión de Personal)
**Rol:** QA / Backend Developer
**Fecha:** Noviembre 2026
**Contexto:** Implementación de un footer unificado (trazabilidad) e integración del entorno local con los cambios del equipo de desarrollo en el panel del Administrador.

---

## 🛑 Resumen de la Sesión
Durante la implementación de un componente de UI (footer) y la sincronización del repositorio local con el remoto, me enfrenté a múltiples errores en cascada. Estos involucraron control de versiones (Git), conflictos de migraciones de Django y la integración de una base de datos compartida por un compañero de equipo. Esta es la documentación de cómo se diagnosticó y resolvió cada escenario.

---

## 1. Conflicto de Fusión (Merge Conflict) en Git
**El Problema:**
Al intentar subir mis cambios del footer en `usuarios.html`, Git rechazó el `push`. Al hacer `git pull`, se generó un conflicto porque mi compañero y yo modificamos la misma sección del archivo (él agregó lógica de JavaScript para notificaciones Toast y yo el footer).
**El Error:**
`CONFLICT (content): Merge conflict in templates/admin/usuarios/usuarios.html`

**La Solución:**
1. Abrí el archivo en VS Code y localicé los marcadores de conflicto (`<<<<<<< HEAD`, `=======`, `>>>>>>>`).
2. Limpié manualmente el archivo conservando **ambas lógicas** (el footer de UI y el script de Toasts del compañero).
3. Guardé, ejecuté `git add .` y cerré la fusión con `git commit -m "merge: ..."`.

---

## 2. Conflicto de Múltiples Nodos Hoja en Migraciones
**El Problema:**
Al intentar aplicar las migraciones, Django se detuvo porque había dos "ramas" de migraciones paralelas que no se conectaban entre sí (una para un nuevo campo de turno creada por el equipo y otra para la regla del correo).
**El Error:**
`CommandError: Conflicting migrations detected; multiple leaf nodes in the migration graph...`

**La Solución:**
1. Ejecuté el comando sugerido por Django: `python manage.py makemigrations --merge`.
2. Confirmé la fusión presionando `y`. Esto generó un archivo unificador (`0014_merge_...`) que reparó el grafo de la base de datos.

---

## 3. Error de Integridad en Base de Datos Compartida (UNIQUE constraint)
**El Problema:**
Para agilizar el trabajo, descargué y añadí a mi proyecto el archivo `db.sqlite3` que mi compañero subió a un Drive compartido (el cual ya contenía usuarios y un superusuario). Al intentar correr las migraciones pendientes en esa base de datos, SQLite arrojó un error. La nueva migración exigía que el campo `correo` fuera único, pero los datos preexistentes en la base de datos del compañero tenían correos duplicados o vacíos.
**El Error:**
`sqlite3.IntegrityError: UNIQUE constraint failed: new__usuarios_perfilempleado.correo`

**La Solución:**
1. Identifiqué que el problema eran los datos existentes chocando con la nueva regla de negocio.
2. Para limpiar los registros sin perder la estructura ni el acceso del superusuario, entré al shell de Django (`python manage.py shell`).
3. Ejecuté un script en Python para iterar sobre todos los perfiles y asignarles un correo único generado dinámicamente a partir de su `username` (`perfil.correo = f"{perfil.user.username}@operpan.com"`).
4. Tras limpiar los duplicados, las migraciones corrieron exitosamente.

---

## 4. Falla en el Script de Población (Seeder)
**El Problema:**
Al intentar ejecutar el archivo `.txt` (script de población `seed_historico`) para generar datos de prueba, este falló a la mitad. El modelo `Incapacidad` había cambiado en el código, pero el script seguía enviando campos antiguos.
**El Error:**
`TypeError: Incapacidad() got unexpected keyword arguments: 'titulo', 'descripcion', 'entidad_emisora', 'numero_incapacidad'`

**El Diagnóstico (Rol QA):**
Detecté una **deuda técnica**: el script (`seed_historico.py`) estaba desincronizado con el modelo actual (`models.py`). Documenté la falla para reportarla al equipo (el script debe ser actualizado para reflejar los cambios en la base de datos).

---

## 💡 Lecciones Aprendidas (QA + Dev)
1. **Sincronización de entornos:** Descargar el `db.sqlite3` del equipo es útil para tener datos reales, pero requiere cuidado al aplicar nuevas migraciones que exijan reglas estrictas (como campos únicos).
2. **Manejo del Shell de Django:** El `shell` es una herramienta potentísima para hacer "cirugía" a los datos (como limpiar duplicados) sin tener que borrar toda la base de datos y perder el progreso.
3. **Comunicación con el equipo:** Cuando se modifican los modelos de la base de datos, es crucial avisar a los QAs para que sepamos cómo adaptar los scripts de prueba (Seeders) y evitar errores de tipo `TypeError`.