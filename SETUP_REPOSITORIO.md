# 🚀 Guia de Configuração do Repositório Remoto

## ✅ Commit Local Realizado

O commit inicial foi realizado com sucesso! Agora você precisa criar o repositório remoto e conectar.

## 📋 Passos para Criar e Conectar o Repositório Remoto

### Opção 1: GitHub (Recomendado)

1. **Criar o repositório no GitHub:**
   - Acesse: https://github.com/new
   - Nome do repositório: `diario-bordo-pwa` (ou outro nome de sua preferência)
   - Descrição: "PWA Diário de Bordo - Aplicação web progressiva"
   - Escolha: **Público** ou **Privado**
   - **NÃO** marque "Initialize this repository with a README" (já temos um)
   - Clique em **"Create repository"**

2. **Conectar o repositório local ao remoto:**

   Após criar o repositório, execute os comandos abaixo substituindo `SEU_USUARIO` pelo seu usuário do GitHub:

   ```bash
   git remote add origin https://github.com/SEU_USUARIO/diario-bordo-pwa.git
   git branch -M main
   git push -u origin main
   ```

   **OU se preferir usar SSH:**

   ```bash
   git remote add origin git@github.com:SEU_USUARIO/diario-bordo-pwa.git
   git branch -M main
   git push -u origin main
   ```

### Opção 2: GitLab

1. **Criar o repositório no GitLab:**
   - Acesse: https://gitlab.com/projects/new
   - Preencha os dados do projeto
   - **NÃO** marque "Initialize repository with a README"

2. **Conectar:**
   ```bash
   git remote add origin https://gitlab.com/SEU_USUARIO/diario-bordo-pwa.git
   git branch -M main
   git push -u origin main
   ```

### Opção 3: Bitbucket

1. **Criar o repositório no Bitbucket:**
   - Acesse: https://bitbucket.org/repo/create
   - Preencha os dados
   - **NÃO** marque "Include README"

2. **Conectar:**
   ```bash
   git remote add origin https://bitbucket.org/SEU_USUARIO/diario-bordo-pwa.git
   git branch -M main
   git push -u origin main
   ```

## 🔐 Autenticação

### GitHub
- **HTTPS**: Será solicitado usuário e senha (ou token de acesso pessoal)
- **SSH**: Certifique-se de ter configurado suas chaves SSH

### Criar Token de Acesso (GitHub)
Se usar HTTPS, você precisará de um token:
1. Acesse: https://github.com/settings/tokens
2. Clique em "Generate new token (classic)"
3. Selecione as permissões: `repo`
4. Copie o token e use como senha ao fazer push

## ✅ Verificar Conexão

Após conectar, verifique com:
```bash
git remote -v
```

## 📝 Próximos Commits

Após a configuração inicial, para fazer novos commits e push:

```bash
git add .
git commit -m "Sua mensagem de commit"
git push
```

---

**Nota**: Após criar o repositório remoto, execute os comandos de conexão no terminal.


