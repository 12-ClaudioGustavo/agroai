# Configuração do Supabase para AgroIA Angola

## Passo a Passo

### 1. Criar Conta no Supabase

1. Acesse: https://supabase.com
2. Clique em "Start your project"
3. Faça login com GitHub ou email
4. Clique em "New Project"

### 2. Criar Novo Projeto

Preencha os campos:
- **Name**: `agroia-angola`
- **Database Password**: (escolha uma senha forte e guarde)
- **Region**: Escolha a região mais próxima (ex: South Africa para Angola)
- **Wait for project creation** (aproximadamente 2 minutos)

### 3. Obter Credenciais

1. No painel do projeto, vá em **Settings** → **Database**
2. Copie a **Connection String** no formato "URI"
3. Substitua `[YOUR-PASSWORD]` pela senha que você definiu

A URL será algo como:
```
postgresql://postgres:[SUA-SENHA]@db.abcdefg.supabase.co:5432/postgres
```

### 4. Configurar Variáveis de Ambiente

No arquivo `apps/backend/.env`, atualize:

```env
DATABASE_URL="postgresql://postgres:[SUA-SENHA]@db.[SEU-PROJECT-REF].supabase.co:5432/postgres"
```

### 5. Executar Migrações do Prisma

```bash
cd apps/backend
npx prisma generate
npx prisma db push
npx prisma db seed
```

**Nota**: Supabase não suporta `prisma migrate dev` diretamente. Use `db push` em vez disso.

### 6. Configurar Row Level Security (RLS) - Opcional

Para produção, habilite RLS no Supabase:

1. Vá em **Authentication** → **Policies**
2. Crie políticas para cada tabela
3. Ou desabilite RLS temporariamente para desenvolvimento

### 7. Testar Conexão

```bash
cd apps/backend
npx prisma studio
```

Isso abrirá uma interface visual do banco de dados.

## Solução de Problemas

### Erro de conexão
- Verifique se a senha está correta
- Verifique se o projeto do Supabase está ativo (não pausado)
- Confirme que a região está correta

### Erro "Database not found"
- Use `postgres` como nome do database na URL (não `agroia`)
- O schema será criado automaticamente pelo Prisma

### Timeout
- Verifique sua conexão com a internet
- Tente uma região diferente no Supabase (South Africa é boa para Angola)

## Vantagens do Supabase

- ✅ PostgreSQL gerenciado
- ✅ Backup automático
- ✅ Escalabilidade automática
- ✅ Dashboard visual
- ✅ Autenticação integrada (opcional)
- ✅ Realtime subscriptions (opcional)
- ✅ Storage para arquivos (opcional)

## Plano Gratuito

O plano gratuito do Supabase inclui:
- 500MB de banco de dados
- 1GB de transferência
- 50.000 requisições/mês
- 2 projetoss

Suficiente para desenvolvimento e testes iniciais.
