# Barbearia Miguel

Sistema web de agendamento e gestão para barbearia, planejado como SaaS multi-tenant.

## Stack inicial
- Next.js + TypeScript + App Router
- Tailwind CSS
- Supabase (Auth, PostgreSQL e RLS)

## Decisões de produto
- Cliente: agendamento público sem criação de conta, com nome e telefone.
- Equipe: login individual e papéis (owner, admin, barber).
- Multi-tenant desde a fundação.
- Segurança de dados baseada em RLS e validação server-side.

## Desenvolvimento

1. Instale Node.js (versão LTS).
2. Instale dependências: `npm install`.
3. Copie `.env.example` para `.env.local` e preencha as credenciais públicas do Supabase.
4. Inicie: `npm run dev`.

Nunca coloque chave `service_role` ou secret key no frontend ou em variáveis `NEXT_PUBLIC_`.

## Status
Scaffold inicial do frontend; funcionalidades ainda em construção.
