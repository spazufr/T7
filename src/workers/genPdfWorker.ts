import { fakeDb } from "../infra/db/FakeDatabase";

export function genPdfWorker(orderId: number) {
  console.log(`[PDF] Gerando PDF do pedido ${orderId}`);

  fakeDb.updateStatus(orderId, "completed");

  console.log(`[PDF] Pedido ${orderId} finalizado`);
}
