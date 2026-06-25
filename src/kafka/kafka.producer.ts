import { Kafka, Producer } from "kafkajs";
import { Ordem } from "../model/order.model";


export class KafkaProducer {
  private producer: Producer;

  constructor() {
    const kafka = new Kafka({
      clientId: "app",
      brokers: ["localhost:9092"],
    });

    this.producer = kafka.producer();
  }

  async connect(): Promise<void> {
    await this.producer.connect();
  }

  async enviarOrdem(ordem: Ordem): Promise<void> {
    await this.producer.send({
      topic: "orders_topico",
      messages: [
        {
          value: JSON.stringify(ordem.toJSON()),
        },
      ],
    });
  }
}
