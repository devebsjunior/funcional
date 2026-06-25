import { TemaCurso } from "../enums/temacurso.enum";
import { Enumerated } from "../decorators/enumerator.decorator";
import {Entity} from "../decorators/entity.decorators"
import { Id } from "../decorators/id.decorators";


@Entity("cursos")
export class Curso {
  @Id()
  idCurso: number = 0;

  titulo: string = "";
  
  descricao: string = "";

  @Enumerated("string")
  temas: TemaCurso[] = [];
  imagemUrl: string = "";

  constructor(data: Partial<Curso>) {
    Object.assign(this, data);
  }

  toJSON() {
    return {
      idCurso: this.idCurso || 0,
      titulo: this.titulo || "",
      descricao: this.descricao || "",
      temas: this.temas || [],
      imagemUrl: this.imagemUrl || ""
    };
  }
}
