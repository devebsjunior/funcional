import { TurmaStatus } from "../enums/turmastatus.enum";

export class Turma {
  idTurma: number = 0;
  idCurso: number = 0;

  titulo: string = "";
  descricao: string = "";

  vagas: number = 0;
  status: TurmaStatus = TurmaStatus.DISPONIVEL;

  dataInicio: Date = new Date();
  dataFim: Date = new Date();

  constructor(data: Partial<Turma>) {
    Object.assign(this, data);
  }

  toJSON() {
    return {
      idTurma: this.idTurma || 0,
      idCurso: this.idCurso || 0,
      titulo: this.titulo || "",
      descricao: this.descricao || "",
      vagas: this.vagas || 0,
      status: this.status || TurmaStatus.DISPONIVEL,
      dataInicio: this.dataInicio,
      dataFim: this.dataFim
    };
  }
}
