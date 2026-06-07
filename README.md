# EnviJSON

Gerador de payloads JSON para a [API Enviando](https://proxys.enviando.nordware.io/webapi/docs) — plataforma de gestão logística (WMS).

Preencha formulários com os dados de produtos, estoque e pedidos e obtenha o JSON pronto para enviar via REST.

## Funcionalidades

- **Produto** — Criar (POST) ou atualizar (PATCH) produto
- **Estoque** — Mapear estoque de um produto (POST)
- **Pedido** — Criar pedido completo com itens, kits, cliente, transporte, nota fiscal e etiqueta de rastreio
- **JSON em tempo real** — Preview do payload atualizado a cada campo preenchido, com botão para copiar
- **Dados de exemplo** — Preenchimento automático com dados aleatórios realistas
- **Tema claro/escuro** — Alternável com um clique, preferência salva em cookie

## Stack

- React 19 + TypeScript
- Vite
- Bootstrap 5.3 (dark mode nativo via `data-bs-theme`)

## Como rodar

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

### Build de produção

```bash
npm run build    # gera em dist/
npm run preview  # preview local do build
```

## Estrutura

```
src/
  types/enviando.ts            # Interfaces TypeScript dos payloads
  context/ThemeContext.tsx      # Provider de tema com cookie
  components/
    ProductForm.tsx             # Formulário de produto (criar/atualizar)
    StockForm.tsx               # Formulário de mapeamento de estoque
    OrderForm.tsx               # Formulário de pedido
    JsonPreview.tsx             # Preview do JSON + botão copiar
  App.tsx                       # Layout principal com tabs
  main.tsx                      # Entry point
  index.css                     # Estilos complementares ao Bootstrap
```

## API Enviando

- **Docs**: https://proxys.enviando.nordware.io/webapi/docs
- **Swagger**: https://proxys.enviando.nordware.io/webapi/swagger
- **GraphQL Playground**: https://proxys.enviando.nordware.io/webapi/graphql

Autenticação via `Authorization: Bearer SEU_TOKEN`.
