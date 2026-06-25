import { Kafka, Consumer } from "kafkajs";
import { Ordem } from "../model/order.model";

export class KafkaConsumer {
  private consumer: Consumer;

  constructor(private groupId: string) {
    const kafka = new Kafka({
      clientId: "app",
      brokers: ["localhost:9092"],
    });

    this.consumer = kafka.consumer({ groupId });
  }

  async connect(): Promise<void> {
    console.log("Conectando consumer...");
    await this.consumer.connect();
  }

  async subscribe(topico: string): Promise<void> {
    console.log(`Inscrito no tópico: ${topico}`);
    await this.consumer.subscribe({
      topic: topico,
      fromBeginning: true,
    });
  }

  async run(handler: (ordem: Ordem) => void): Promise<void> {
    await this.consumer.run({
      eachMessage: async ({ message }) => {
        try {
          const raw = message.value?.toString();

          if (!raw) {
            console.warn("Mensagem vazia recebida");
            return;
          }

           
          const data = JSON.parse(raw);

          
          const ordem = new Ordem(data);

          console.log("Evento recebido:", ordem.toJSON());

           
          handler(ordem);

        } catch (error) {
          console.error("Erro ao processar mensagem:", error);
        }
      },
    });
  }
}