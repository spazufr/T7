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