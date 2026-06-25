import { KafkaConsumer } from "../src/kafka/kafka.consumer";
import { Ordem } from "./model/order.model";

const start = async () => {
  console.log(" Iniciando consumer global...");

  const consumer = new KafkaConsumer("grupo-ordens");

  await consumer.connect();
  await consumer.subscribe("ordens");

  await consumer.run((ordem: Ordem) => {
    console.log("Nova mensagem recebida:");

    console.log("Ordem:", ordem.toJSON());

    
    processarOrdem(ordem);
  });
};


const processarOrdem = (ordem: Ordem) => {
  if (ordem.valor > 100) {
    console.log("Ordem ALTA:", ordem.idOrdem);
  } else {
    console.log("Ordem normal:", ordem.idOrdem);
  }

  if (ordem.status === "cancelada") {
    console.log("Ordem cancelada!");
  }

  console.log("Processamento finalizado\n");
};

start().catch((error) => {
  console.error("Erro na aplicação:", error);
});