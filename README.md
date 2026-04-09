# 🏥 Sistema de Comissão - Com Banco de Dados na Nuvem

Sistema completo de gestão de comissões com backup automático na nuvem usando Supabase (PostgreSQL gratuito).

## 🚀 Recursos

- ✅ **Banco de Dados na Nuvem** - Use em qualquer PC sem perder dados
- ✅ **Auto-Sync** - Sincronização automática a cada 30 segundos
- ✅ **Google Sheets** - Exportar/Importar via planilha
- ✅ **Backup JSON** - Download/Upload de arquivos JSON
- ✅ **100% Gratuito** - Usando Supabase Free Tier

---

## 📋 Como Configurar o Banco de Dados (5 minutos)

### Passo 1: Criar conta no Supabase

1. Acesse [supabase.com](https://supabase.com)
2. Clique em **"Start your project"**
3. Faça login com GitHub ou Google
4. É **GRÁTIS** para sempre (até 500MB de dados)

### Passo 2: Criar um novo projeto

1. Clique em **"New Project"**
2. Escolha um nome (ex: `comissao-sistema`)
3. Crie uma senha forte (anote ela!)
4. Escolha uma região (Brazil East para melhor performance)
5. Clique em **"Create new project"**
6. Aguarde 2-3 minutos enquanto o projeto é criado

### Passo 3: Criar a tabela no banco de dados

1. No menu lateral, clique em **"SQL Editor"**
2. Clique em **"+ New query"**
3. Cole este código SQL:

```sql
-- Criar tabela para armazenar os dados
CREATE TABLE IF NOT EXISTS comissao_data (
  id TEXT PRIMARY KEY DEFAULT 'main_data',
  data JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar Row Level Security (RLS)
ALTER TABLE comissao_data ENABLE ROW LEVEL SECURITY;

-- Criar política para permitir acesso completo
CREATE POLICY "Enable all access" ON comissao_data 
FOR ALL 
USING (true);
```

4. Clique em **"Run"** (ou pressione Ctrl+Enter)
5. Deve aparecer "Success. No rows returned"

### Passo 4: Copiar as credenciais

1. No menu lateral, clique em **"Settings"** (⚙️)
2. Clique em **"API"**
3. Copie a **URL** (algo como `https://xxxxx.supabase.co`)
4. Copie a **anon public** key (é uma string longa começando com `eyJ...`)

### Passo 5: Conectar o sistema

1. Abra o arquivo **index.html** no navegador
2. Vá na aba **"Salvar / JSON"**
3. Na seção **"☁️ Banco de Dados na Nuvem"**:
   - Cole a **URL** no primeiro campo
   - Cole a **Key** no segundo campo
4. Clique em **"🔌 Conectar ao Banco"**
5. Deve aparecer **"✅ Conectado"**

---

## 🎯 Como Usar

### Salvar dados na nuvem

1. Após conectar, clique em **"☁️ Salvar na Nuvem"**
2. Pronto! Seus dados estão seguros na nuvem

### Carregar dados em outro PC

1. Abra o sistema em qualquer PC
2. Conecte ao Supabase (usando as mesmas credenciais)
3. Clique em **"📥 Carregar da Nuvem"**
4. Todos os dados serão restaurados!

### Auto-Sync (Recomendado!)

1. Clique em **"🔄 Auto-Sync: OFF"**
2. Muda para **"🔄 Auto-Sync: ON"** (verde)
3. Agora seus dados são salvos automaticamente a cada 30 segundos
4. Nunca mais perca dados!

---

## 🔒 Segurança

### ⚠️ IMPORTANTE - Política de Acesso

O código SQL acima cria uma política que permite **acesso completo** para facilitar o uso.

**Para PRODUÇÃO** (uso profissional), use políticas mais seguras:

```sql
-- Remover a política permissiva
DROP POLICY "Enable all access" ON comissao_data;

-- Criar política mais segura (requer autenticação)
CREATE POLICY "Authenticated users can access" ON comissao_data
FOR ALL
USING (auth.role() = 'authenticated');
```

E então use autenticação no sistema.

---

## 📊 Alternativas de Backup

Além do banco de dados, você tem:

### 1. Google Sheets
- Exporta em formato de planilha
- Edite no Google Sheets
- Importe de volta

### 2. Arquivo JSON
- Download completo dos dados
- Guarde em pendrive/nuvem
- Upload quando precisar

---

## 🆘 Problemas Comuns

### "❌ Erro ao salvar. Verifique se criou a tabela"
**Solução:** Execute o SQL do Passo 3 novamente

### "❌ Desconectado" mesmo com credenciais corretas
**Solução:** 
1. Verifique se copiou a URL completa (com https://)
2. Verifique se a key não tem espaços no início/fim
3. Tente reconectar

### "Nenhum dado encontrado na nuvem"
**Solução:** Você precisa salvar primeiro! Clique em "☁️ Salvar na Nuvem"

---

## 💰 Custos

**Supabase Free Tier inclui:**
- ✅ 500 MB de banco de dados
- ✅ 1 GB de armazenamento de arquivos
- ✅ 2 GB de largura de banda
- ✅ 50,000 usuários ativos mensais
- ✅ Ilimitado em requisições de API

**Para este sistema:** Você pode armazenar **milhares de registros** sem pagar nada!

---

## 🎓 Dicas Avançadas

### Compartilhar com a equipe

1. Compartilhe apenas as **credenciais do Supabase** (URL + Key)
2. Todos acessam os mesmos dados
3. Cuidado: todos podem editar!

### Backup adicional

1. Use Auto-Sync sempre ligado
2. Faça backup JSON mensal
3. Exporte para Google Sheets semanalmente

### Segurança máxima

1. Crie uma senha forte no Supabase
2. Não compartilhe a URL e Key publicamente
3. Considere usar autenticação em produção

---

## 📞 Suporte

Dúvidas sobre o Supabase? 
- Documentação: https://supabase.com/docs
- Discord: https://discord.supabase.com

---

## 📝 Licença

Código livre para uso pessoal e comercial.

**Desenvolvido com ❤️ usando Claude AI**
