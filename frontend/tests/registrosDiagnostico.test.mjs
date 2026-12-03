import { test } from "node:test";
import assert from "node:assert/strict";
import { esV4, normalizarRegistro } from "../src/lib/registrosDiagnostico.ts";

test("v4 guardado sin semáforo se conserva como v4 con semaforo null", () => {
  const r = normalizarRegistro({
    id: "a",
    versionMetodologia: "v4",
    resultado: { indice: 70.8, semaforo: null },
  });
  assert.ok(esV4(r));
  assert.equal(r.resultado.semaforo, null);
});

test("registro sin versión se normaliza como metodología anterior", () => {
  const r = normalizarRegistro({
    id: "b",
    scoreTotal100: 62.5,
    nivelInnovacion: "Operativa",
    arquetipo: "Innovación en Transición",
    scoresPorDimension: { cultura: 2.67, equipos: "x" },
  });
  assert.ok(!esV4(r));
  assert.equal(r.anterior.puntaje, 62.5);
  assert.deepEqual(r.anterior.puntajesDimension, { cultura: 2.67 });
});
