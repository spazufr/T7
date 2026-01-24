import { eventBus } from "../infra/queue/EventBus";
import { fakeDb } from "../infra/db/FakeDatabase";

export async function fetcherWorker(orderId: number) {
  try {
    // Simulação de erro
    if (Math.random() < 0.3) {
      throw new Error("Falha na API externa de imagens");
    }

    console.log(`[Fetcher] Pedido ${orderId} processado com sucesso`);

    // Fluxo normal
    eventBus.emit("process:gen_pdf", orderId);

  } catch (error) {
    console.error(`[Fetcher] Erro no pedido ${orderId}:`, error.message);

    // Atualiza status
    fakeDb.updateStatus(orderId, "failed");

    // Publica na DLQ
    eventBus.emit("process:failed", orderId);
  }
}
