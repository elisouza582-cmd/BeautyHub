# BeautyHub

SaaS da ESADS Beauty para gestão de clínicas de estética. A primeira entrega é um CRM de prospecção com base arquitetural para evoluir para ERP/CRM multiempresa.

## Arquitetura

- React, TypeScript, Vite e TailwindCSS.
- Módulos por domínio em `src/modules`.
- Repository Pattern para comunicação com Supabase.
- React Query para cache de dados.
- Banco PostgreSQL com UUID, timestamps, soft delete e RLS.

## Rodar localmente

```bash
npm install
npm run dev
```
