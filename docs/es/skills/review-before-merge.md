# Revisa antes del merge

> Skill: `review-before-merge` · [English](../../../plugins/nesstack/skills/review-before-merge/SKILL.md)

Revisa un diff o PR de forma independiente y adversarial, reproduce hallazgos
cuando sea posible sin descartar evidencia estática de seguridad y lee todas las
superficies sobre el head exacto antes del merge. Úsala para solicitudes de
revisión, hallazgos de código o seguridad, desacuerdos entre revisores, puertas
de merge autónomo o solicitudes seguras de corrección.

El error más repetido en todos nuestros proyectos: **hacer merge con CI en
verde mientras seguían abiertos hallazgos de revisión.** Un PR se mergeó un
minuto después de que un revisor publicara dos hallazgos. Otro se mergeó tres
minutos antes de que llegara el hallazgo de severidad alta del revisor. Otro
entró con cuatro hallazgos sin leer, uno de ellos le daba a cualquier rama las
credenciales de deploy. Cada uno necesitó un PR de seguimiento, y un bug llegó
primero a los usuarios.

## Lee las tres superficies, justo antes del merge

Las revisiones caen en tres lugares distintos, y cada herramienta muestra solo
algunos:

1. **Comentarios del PR** (de nivel superior). Algunos bots de revisión
   publican aquí su revisión completa, bajo el propio login del owner.
2. **Reviews** (los resúmenes y estados de las revisiones).
3. **Hilos de revisión** (comentarios en línea sobre el código).

Lee los tres **inmediatamente antes del merge**, aunque CI esté en verde y la
política autorice merge autónomo. Los revisores automáticos muchas veces llegan
minutos después de abrir el PR o después de un push. Confirma que los revisores
requeridos terminaron sobre el head actual; silencio no es revisión terminada.
Si algo queda sin respuesta o contradice lo dicho en chat, **detente y pregunta**.

Cualquier push invalida la lectura final anterior. Repítela sobre el nuevo head.

## Usa revisores independientes y adversariales

- La herramienta o agente que escribe el código no puede ser su único revisor.
  Usa un revisor fresco, preferiblemente de otra familia de modelo cuando exista;
  nunca fijes un proveedor ni hagas de varios modelos un prerrequisito.
- Corre al menos un revisor de código y uno de seguridad. Una buena revisión de
  seguridad ordena por severidad, con archivo y línea, por qué importa y fix
  sugerido.
- Pide intentar romper la intención declarada con entradas representativas,
  permisos, reintentos y límites, no elogiar el diff.
- Reproduce cada hallazgo contra código real cuando sea posible. El agente
  principal repite la prueba y agrupa reportes con la misma causa raíz en lugar
  de contarlos independientemente.

Clasifica cada resultado honestamente:

| Clasificación | Significado | Efecto en merge |
|---|---|---|
| Confirmado por ejecución | Comando, prueba o sondeo demuestra la falla | Corregir antes del merge |
| Confirmado por inspección | Código, configuración o límite de permisos lo prueba sin repro útil | Corregir antes del merge |
| No reproducido | Riesgo creíble con prueba incompleta | Mantener abierto y evaluar severidad; nunca borrarlo en silencio |
| Refutado | Evidencia muestra que no rompe la intención | Registrar evidencia; no requiere cambio |
| Fuera de alcance | No pertenece al diff o intención | Registrar aparte sin fingir que se corrigió |

No exijas un exploit ejecutable para reconocer credenciales expuestas, control de
acceso roto u otra protección refutada por evidencia estática. Tampoco reportes
una sospecha sin verificar como defecto confirmado. "Sin hallazgos" significa que
la revisión corrió y no encontró ninguno, no que el revisor no estuvo disponible.

## Responde cada hallazgo según sus méritos

Ni un bot ni una mayoría tienen la autoridad. Para cada hallazgo:

| El hallazgo es | Haz |
|---|---|
| Correcto | Corrígelo en el mismo PR, con una prueba construida a partir de la entrada exacta del revisor. Responde con el commit. |
| Incorrecto (le faltó contexto, malinterpretó el diseño) | Responde con el razonamiento. No lo corrijas, y no hagas merge en silencio. |
| Ambiguo | Pregúntale al owner. |
| Ya resuelto | Di dónde. |
| Dos revisores no están de acuerdo | Verifica contra el código, córrelo si puedes, y registra quién tenía razón y por qué. Nunca decidas por mayoría. |

Responde por hallazgo: **Corregido** (commit), **Parcial** (qué falta), **No
hecho** (por qué). Al corregir, busca con grep todos los demás lugares con el
mismo bug: el revisor nombra un caso, y la clase casi siempre es más grande.

## Cuando la decisión no es del asistente

Algunos hallazgos solo se cierran con la decisión del owner (aceptar un
riesgo, cambiar una regla). El asistente escribe "No me toca cerrarlo: le
pregunté al owner" y lo deja abierto, registrado en el registro de riesgos (ve
`secrets-and-fake-data` para el registro).

## Pedirle a un asistente que corrija hallazgos

Publica un solo comentario numerado con límites firmes:

```markdown
@assistant por favor corrige los hallazgos de abajo en este PR.

Reglas:
- NO hagas merge y NO hagas deploy.
- Solo commits normales: nada de force-push, nada de rebase.
- Agrega una prueba para cada corrección y muéstrala fallando sin la corrección.
- Deja abierto el punto 4: cerrarlo es decisión del owner.
- Responde por punto: Corregido / Parcial / No hecho, con la razón.

1. (Alta) ...
2. (Media) ...
```

## Presupuesto de revisión

Declara cuántas rondas de revisión tiene un PR. Un hallazgo posterior al
presupuesto también se corrige. Solo pulido confirmado como no bloqueante puede
pasar a seguimiento; corrección, seguridad, evidencia o política protegida
bloquean el merge actual sin importar el presupuesto. Registra cada elemento
diferido y su responsable.
