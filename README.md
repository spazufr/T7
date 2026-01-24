# T7/8 - Implementação de Testes no código desenvolido em T6

## Testes

### src/domain/report-service.spec.ts
Este teste valida:
- A regra de validação do número de registros
- O lançamento da exceção `InvalidReportSizeError`
- O envio do e-mail em um cenário válido, utilizando mocks de `Logger` e `Mailer`

### src/http/report-controller.spec.ts
Este teste valida:
- Retorno `400 Bad Request` quando o e-mail não é informado
- Retorno `400 Bad Request` quando o serviço lança `InvalidReportSizeError`
- Retorno `500 Internal Server Error` quando ocorre um erro genérico

O servidor Express **não é iniciado** durante os testes.

### o teste

```bash
npm run test
```

Os testes foram executados utilizando o comando:
Test Files  2 passed (2)
Tests       5 passed (5)

# trabalho 9/10

### O que foi implementado

- **Simulação de falha** no worker responsável por buscar os dados (Fetcher).
- **Tratamento de exceção (try/catch)** no worker.
- Em caso de erro:
  - Registro do erro no console
  - Atualização do status do pedido para `failed`
  - Publicação do ID do pedido no canal `process:failed`
- Criação de um **worker de DLQ**, responsável por escutar o canal `process:failed`.
- O worker de DLQ registra um **log de alerta crítico**, indicando que o pedido precisa de verificação manual.
- O arquivo `main.ts` foi ajustado para **assinar os canais de eventos** e orquestrar o fluxo.

---

### Fluxo de Processamento

- **Sucesso:**  
  `Fetcher → process:gen_pdf → geração de PDF → pedido finalizado`

- **Falha:**  
  `Fetcher → process:failed (DLQ) → log crítico → pedido marcado como failed`

---

### ✅ Resultado

```bash
[Fetcher] Pedido 1 processado com sucesso
[PDF] Gerando PDF do pedido 1
[PDF] Pedido 1 finalizado
[Fetcher] Pedido 2 processado com sucesso
[PDF] Gerando PDF do pedido 2
[PDF] Pedido 2 finalizado
[Fetcher] Pedido 3 processado com sucesso
[PDF] Gerando PDF do pedido 3
[PDF] Pedido 3 finalizado
[Fetcher] Erro no pedido 4: Falha na API externa de imagens
[DLQ] ERRO CRÍTICO: Pedido 4 falhou e precisa de verificação manual
[Fetcher] Pedido 5 processado com sucesso
[PDF] Gerando PDF do pedido 5
[PDF] Pedido 5 finalizado
```