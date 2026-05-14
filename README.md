# Multi-Restaurante SaaS (MVP)

Plataforma multi-restaurante com cardápio público por slug e painel admin, usando Next.js + TypeScript + Tailwind + Supabase.

## Stack
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Supabase (`@supabase/supabase-js`)

## Funcionalidades atuais
- Página pública por restaurante: `/{slug}`
- Seleção de tamanho, itens, endereço, observação e pagamento
- Geração de pedido para WhatsApp (`wa.me`)
- Painel admin:
  - `/admin/restaurants`
  - `/admin/restaurants/[slug]/menu`
- Persistência real no Supabase para:
  - restaurantes
  - categorias
  - itens
  - tamanhos
  - formas de pagamento

## Estrutura do projeto
```bash
src/
  app/
    [slug]/
    admin/
    api/admin/
  components/
    menu/
    admin/
  lib/
    supabase/
    repositories/
    services/
  types/
  utils/
supabase/
  schema.sql
```

## Arquitetura (camadas)
1. `UI` (`app` + `components`)
2. `services` (regras e mapeamento)
3. `repositories` (queries Supabase)
4. `supabase client/server` (instanciação do client)

Regra: componente não consulta banco direto; sempre passar por service/repository.

## Setup local
1. Instalar dependências:
```bash
npm install
```

2. Criar `.env.local` na raiz:
```env
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_xxx
```

3. Rodar:
```bash
npm run dev
```

## Setup Supabase
1. Criar/abrir projeto no Supabase
2. SQL Editor -> `New query`
3. Rodar o schema:
- arquivo: `supabase/schema.sql`
4. Inserir seed inicial (restaurantes/categorias/itens/tamanhos/pagamentos)

## Rotas principais
- `/`
- `/{slug}`
- `/admin`
- `/admin/restaurants`
- `/admin/restaurants/{slug}/menu`

## Smoke test
1. Home lista restaurantes
2. Página pública abre e monta mensagem do WhatsApp
3. Admin lista restaurantes
4. Admin menu cria categoria/item e atualiza item ativo/nome/preço
5. Build de produção:
```bash
npm run build
```

## Troubleshooting

### 1) Supabase env vars are missing
- Confirme arquivo `.env.local` (com ponto)
- Confirme nomes exatos das variáveis
- Reinicie o dev server

### 2) fetch failed (Supabase)
- Verifique URL e publishable key
- Verifique se projeto Supabase está ativo
- Verifique conectividade de rede

### 3) Cannot find module './xxx.js' em `.next`
```bash
rm -rf .next
npm run dev
```

### 4) Dados duplicados
- Limpar duplicados no SQL Editor
- Criar índices únicos
- Usar seed idempotente (`on conflict`)

## Próximos passos recomendados
1. Supabase Auth para admin
2. RLS por restaurante (multi-tenant seguro)
3. Pedidos persistidos (`orders`, `order_items`)
4. Histórico/status de pedidos
5. Upload de imagens dos itens

## Observações de segurança (estado atual)
- MVP ainda sem autenticação
- Políticas de escrita estão abertas para facilitar desenvolvimento
- Antes de produção, implementar Auth + RLS restritivo
