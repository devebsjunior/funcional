import { db } from "../database/connection";
import { Ordem } from "../model/order.model";
import { ResultSetHeader } from "mysql2";

export class OrdemRepository {

  async salvar(ordem: Ordem): Promise<ResultSetHeader> {
    const sql = `
      INSERT INTO ordens (id, user_id, status, valor)
      VALUES (?, ?, ?, ?)
    `;

    const [result] = await db.execute<ResultSetHeader>(sql, [
      ordem.idOrdem,
      ordem.userId,
      ordem.status,
      ordem.valor,
    ]);

    console.log("Ordem salva no banco");

    return result;
  }
}