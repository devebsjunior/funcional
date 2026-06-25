import { describe, it } from "node:test";
import { getPrimaryKey } from "../../decorators/id.decorators";
import { Curso } from "../../model/curso.model";
import test from "node:test";
import assert from "node:assert";


test("Decorator @Id", () => {
  const pk = getPrimaryKey(Curso);

  assert(pk !== undefined);
  assert(pk?.property === "idCurso");
}); 