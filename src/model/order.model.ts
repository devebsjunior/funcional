 
 export class Ordem{
     idOrdem: number =0;
     userId: number=0;
     status :string='pendind';
     valor : number=0;
    
    constructor(data: Partial<Ordem> ){
     Object.assign(this, data);
     this.validar();
    }

    
 toJSON() {
    return {
      idOrdem: this.idOrdem || 0,
      userId: this.userId || 0,
      status: this.status ||'pendind',
      valor: this.valor ||0
    };
  }

 
private validar(): void {
    this.validarIdOrdem();
    this.validarUserId();
    this.validarStatus();
    this.validarValor();
  }

 

  private validarIdOrdem(): void {
    if (!this.idOrdem || this.idOrdem <= 0) {
      throw new Error("idOrdem deve ser maior que 0");
    }
  }

  private validarUserId(): void {
    if (!this.userId || this.userId <= 0) {
      throw new Error("userId deve ser maior que 0");
    }
  }

  private validarStatus(): void {
    const statusValidos = ["pending", "criada", "paga", "cancelada"];

    if (!statusValidos.includes(this.status)) {
      throw new Error(`status inválido: ${this.status}`);
    }
  }

  private validarValor(): void {
    if (this.valor < 0) {
      throw new Error("valor não pode ser negativo");
    }
  }

} 

 