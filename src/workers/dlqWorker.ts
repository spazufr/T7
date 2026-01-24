export function dlqWorker(orderId: number) {
  console.warn(
    `[DLQ] ERRO CRÍTICO: Pedido ${orderId} falhou e precisa de verificação manual`
  );
}
