# Metodología del Diagnóstico de Madurez en Innovación — versión v4

Fuente de verdad: Excel v4 de Pista8. Implementación única: `frontend/src/lib/server/diagnosticoEngine.ts` (`calcularDiagnostico`). Ninguna interfaz recalcula resultados: dashboard, PDF, panel administrativo y exportación Excel muestran lo que devuelve el backend.

## 1. Entrada

- 6 dimensiones, 3 preguntas cada una, respuestas enteras de 1 a 4.
- Se rechaza con HTTP 400: dimensión faltante o desconocida, menos o más de 3 respuestas, huecos en el arreglo, valores 0, 5, decimales, texto o nulos.
- No se calculan promedios parciales.

## 2. Fórmulas

| Paso | Fórmula |
|---|---|
| Puntaje por dimensión | promedio de las 3 respuestas (1.0 a 4.0) |
| Puntaje ponderado | SUMA(puntaje × peso) (1.0 a 4.0) |
| Índice de madurez | ponderado × 25 (25 a 100) |
| Brecha | puntaje máximo − puntaje mínimo |

Pesos (suman 1.00; el motor no arranca si no):

| Dimensión | Peso |
|---|---:|
| Cultura | 0.14 |
| Equipos | 0.12 |
| Proyectos & Ejecución | 0.22 |
| Toma de decisiones | 0.18 |
| Colaboración externa | 0.12 |
| Estrategia & Portafolio | 0.22 |

Precisión: el motor calcula con enteros exactos (suma por dimensión de 3 a 12; índice = Σ peso_centésimas × suma / 12). No se redondea durante el cálculo. Presentación: índice con 1 decimal, puntajes con 2. Como el índice solo toma múltiplos de 1/12, el redondeo a 1 decimal nunca cambia el nivel mostrado.

## 3. Niveles de madurez

| Nivel | Condición |
|---|---|
| Reactiva | índice < 45 |
| Operativa | 45 ≤ índice < 65 |
| Estructurada | 65 ≤ índice < 85 |
| Ecosistémica | índice ≥ 85 |

## 4. Semáforo global (adoptado)

| Estado | Puntaje ponderado |
|---|---|
| Rojo | < 2.0 |
| Amarillo | ≥ 2.0 y < 3.0 |
| Verde | ≥ 3.0 |

Es la regla del Excel v4. La alternativa de "salud del sistema" de la herramienta `app.js` (índice, bloqueadores y brecha) se descartó para esta versión por no coincidir con el Excel v4.

## 5. Bandas por dimensión

Bajo < 2.0 · Medio ≥ 2.0 y < 3.0 · Alto ≥ 3.0. Cada combinación dimensión/banda tiene una acción (Playbook_Acciones del Excel). Una dimensión en banda Bajo es un bloqueador activo.

## 6. Patrones (cascada estricta, la primera condición que se cumple)

| # | Patrón | Condición |
|---|---|---|
| 1 | Incipiente | ninguna dimensión llega a 2.0 |
| 2 | Bloqueada | Toma de decisiones < 2.5, a ≤ 0.5 del mínimo, y el promedio del resto la supera en ≥ 0.8 |
| 3 | Discursiva | Cultura ≥ 3.2, Estrategia ≥ 3.2, Proyectos < 2.8, brecha ≥ 1.0 |
| 4 | Operativa | Proyectos ≥ 3.0, Equipos ≥ 3.0, Estrategia < 2.8 |
| 5 | Ecosistémica Emergente | Colaboración ≥ 3.4, Estrategia ≥ 3.2, brecha ≤ 0.6, sin bloqueadores |
| 6 | Consolidada | promedio simple ≥ 3.0, brecha ≤ 1.0, sin bloqueadores |
| 7 | Desbalanceada | al menos una ≥ 3.0 y al menos una < 2.0 |
| 8 | Transición | por defecto |

Cada patrón trae las narrativas v4: titular, lectura, diagnóstico, riesgo e intervención.

## 7. Dimensiones críticas, oportunidades y fortalezas

- **Críticas:** todas las dimensiones con el puntaje mínimo. Cada una recibe su acción inmediata (Quick Win 1).
- **Dimensión principal** (cuando se necesita una sola): la primera crítica en el orden Cultura → Equipos → Proyectos → Toma de decisiones → Colaboración externa → Estrategia & Portafolio.
- **Oportunidades:** las dos dimensiones más bajas, ampliadas con las empatadas con la segunda.
- **Corto plazo:** Quick Wins 2 y 3 de la principal, más el Quick Win 1 de la siguiente oportunidad (orden: puntaje ascendente y, a igualdad, orden canónico); el Quick Win 2 si esa dimensión ya es crítica. No se repiten acciones.
- **Capacidades a construir:** acción por banda de cada oportunidad.
- **Fortalezas:** dimensiones ≥ 3.0 (consolidadas). Si ninguna llega, la más alta como fortaleza relativa, identificada como tal. Una oportunidad nunca se presenta además como fortaleza.

## 8. Persistencia y registros históricos

- Documento en Firestore (`diagnosticos`): `versionMetodologia`, `perfil` y `empresa` (lista blanca de campos), `resultado` completo y `creadoEn`.
- Las 18 respuestas originales **no** se guardan: no hay autorización institucional. Los puntajes por dimensión guardados son exactos y bastan para reproducir el cálculo.
- Registros anteriores a v4: se conservan, no se eliminan ni recalculan, se muestran como "Metodología anterior" y se excluyen de los agregados del panel (se informa cuántos).

## 9. Verificación

En `frontend/`:

```
npm test                 # batería del motor, incluye 10^6 perfiles contra un oráculo independiente
npx tsc --noEmit
npm run lint
npx next build --webpack # build de producción validado
```

## 10. Decisiones que requieren aprobación institucional posterior

- Conservación de las 18 respuestas originales.
- Recalcular o no los registros históricos (técnicamente posible: sus puntajes redondeados a 2 decimales identifican el valor exacto).
- Color verde del semáforo: el manual de marca no define un verde; se usa `#2E9E6B`.
