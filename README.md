# Espaço Corpo Ativo

Monorepo full-stack criado com Next.js, React, NestJS, TypeScript e Tailwind CSS.

## Estrutura

- `apps/web`: frontend Next.js App Router com componentes React e Tailwind CSS.
- `apps/api`: API NestJS com validação, CORS e documentação Swagger.
- `packages/contracts`: tipos compartilhados entre frontend e backend.
- `turbo.json`: orquestração de build, lint e desenvolvimento.

## Desenvolvimento

```bash
npm install
npm run dev
```

- Frontend: `http://localhost:3000`
- API: `http://localhost:3001/api`
- Swagger: `http://localhost:3001/api/docs`

## Validação

```bash
npm run typecheck
npm run lint
npm run build
```

As variáveis de ambiente estão documentadas em `.env.example`.
