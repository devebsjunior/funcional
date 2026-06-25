import { Request, Response } from "express";
import { Controller, Get, Post } from "../decorators/controller.decorators";
import { KafkaProducer } from "../kafka/kafka.producer";
import { Ordem } from "../model/order.model";
import { OrdemRepository } from "../repository/ordem.repository";


@Controller("/orders")
export class OrderController {
  private producer = new KafkaProducer();
  private repository= new OrdemRepository();

  constructor() {
    this.init();
  }

  async init() {
    await this.producer.connect();
  }

  @Get("/")
  getOrders(req: Request, res: Response) {
    return res.json({
      message: "Listando ordens",
      data: [
        { idOrdem: 1, valor: 200 },
        { idOrdem: 2, valor: 50 },
      ],
    });
  }

  @Post("/")
  async criarOrdem(req: Request, res: Response) {
    try {
      const ordem = new Ordem(req.body);

    
     const result=  await this.repository.salvar(ordem);

 

      ordem.idOrdem = result.insertId;

      await this.producer.enviarOrdem(ordem);

      return res.status(201).json({
        message: "Ordem enviada",
        data: ordem,
      });

    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error: "Erro ao enviar ordem",
      });
    }
  }
}