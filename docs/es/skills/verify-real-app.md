# Verifica la aplicación real

> Skill: `verify-real-app` · [English](../../../plugins/nesstack/skills/verify-real-app/SKILL.md)

Crea o actualiza una forma local al proyecto para arrancar y conducir la
aplicación real como lo hace un usuario, con check de preparación, mapa de
funciones, evidencia de comportamiento, revisión de efectos laterales y limpieza.
Úsala cuando un proyecto no tenga verificación programada, cuando las pruebas
solo demuestren compilación o internals, o antes de afirmar que una UI, CLI, API
o servicio funciona.

Compilar, importar, pasar una prueba unitaria o recibir un resumen del agente no
demuestra comportamiento visible al usuario. Construye una ruta pequeña y
repetible, y córrela antes de tratarla como entregable.

## Límite de confianza de ejecución

El código y los comandos del harness de un PR de otro contribuidor no son
confiables. Ejecuta esos comandos solo en un **sandbox desechable, sin
credenciales y con red restringida**, sin acceso a la sesión del usuario,
secretos del entorno, servicios internos, metadata de nube o archivos ajenos.
Permite solo la red necesaria para verificar, con allowlist cuando sea posible.

Si ese aislamiento no existe, no ejecutes el head controlado por el contribuidor.
Mantén verificación estática, reporta la evidencia de runtime faltante y deja el
PR en `ready-pr`; un agente influido no puede omitir este límite para habilitar
su propio merge. La regla aplica a setup, instalación, build, pruebas, seed,
autenticación y cleanup, no solo al drive de browser o API.

## 1. Inspecciona el proyecto, no una receta genérica

Responde desde el repositorio; pregunta solo hechos que no puedan observarse:

- **Superficie:** qué toca el usuario: UI web, CLI/TUI, escritorio, móvil, API,
  servicio o biblioteca. Elige la principal y nombra las demás.
- **Ejecución:** comandos propios de build y desarrollo, servicios, migraciones,
  seeds, autenticación, puertos y configuración.
- **Control:** primero harnesses existentes de browser, PTY, HTTP o API. Usa
  selectores, rutas, comandos y schemas estables, no coordenadas.
- **Observación:** capturas, transcripciones, respuestas, logs, exit codes,
  archivos o base de datos que demuestren acción y resultado.
- **Aislamiento:** si dos corridas pueden coexistir sin compartir puertos,
  perfiles o datos mutables. Nunca controles dos veces la sesión del usuario.

Si el proyecto intacto no arranca, reporta o corrige primero esa base. No
escribas instrucciones contra una aplicación hipotética.

## 2. Genera la skill local al proyecto

Escribe `verify-<app>/SKILL.md` en el directorio de skills configurado por el
proyecto. Si el host no tiene uno, usa `skills/verify-<app>/` y explica cómo
registrarla. El frontmatter necesita `name` y una descripción con app, superficie
y disparador. Usa convenciones portables; no exijas browser, subagentes o
automatizaciones de un proveedor.

Incluye solo instrucciones observadas y ejecutables:

- **Launch:** setup y arranque exactos desde estado vacío, preparación que signifique
  usable y no solo escuchando, y precondiciones del seed.
- **Doctor:** check de solo lectura para propiedad del proceso, versión o build,
  instancia correcta y autenticación antes de conducir.
- **Drive:** comandos reales del harness y handles estables del proyecto, no
  placeholders ni setters de prueba que salten el camino del usuario.
- **Evidence:** captura acción, resultado visible y efectos laterales relevantes.
  Usa mocks solo en límites ya aislados en producción. Revisa qué salta realmente
  un dry-run en lugar de confiar en su nombre.
- **Cleanup:** detén solo procesos iniciados por esta corrida, por handle propio y
  no por nombre. Borra estado temporal pero conserva evidencia en una ruta dada.
- **Helpers:** cada helper entregado es ejecutable y muestra su invocación completa.

## 3. Mapea las funciones principales

Agrega un índice y de tres a cinco archivos iniciales donde el proyecto guarda su
documentación de verificación. Desde el punto de vista del usuario, cada uno
nombra la función y sus subfunciones, cómo llegar, cómo conducir cada entrada
soportada, el estado final y efectos laterales que la demuestran, precondiciones
del seed y trampas conocidas.

Una precondición faltante es una falla reportada, nunca razón para debilitar el
recorrido hasta que pase. El mapa es fuente mantenida de verificación: cuando la
app cambia, actualiza y corre los recorridos afectados en el mismo cambio.

## 4. Demuestra la ruta generada

1. Corre Launch y Doctor desde un estado limpio.
2. Conduce una función mapeada de principio a fin por su camino real de usuario.
3. Captura acción, estado resultante y efectos laterales.
4. Corre Cleanup después de intentos exitosos y fallidos; confirma que la
   evidencia persiste y no quedan procesos propios ni estado temporal.
5. Corrige las instrucciones y repite hasta que un lector frío pueda seguirlas
   sin reconstruir pasos faltantes.

Una skill generada sin ejecutar es un borrador. Si un sustituto reemplazó al
objetivo real, enumera cada diferencia de setup y marca como no verificada la
corrida contra el objetivo real.

## 5. Úsala como puerta de merge

`pr-as-evidence` enlaza salida y artefactos. Un cambio de comportamiento cuyo
recorrido real obligatorio no se corrió lo dice en "No demostrado" y no califica
para merge autónomo. Conserva la diferencia entre falla demostrada, corrida
inconclusa y recorrido nunca intentado.
