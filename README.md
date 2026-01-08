# 📔 Diário de Bordo - PWA

Uma aplicação web progressiva (PWA) para registro e gerenciamento de anotações pessoais. Permite criar, visualizar e excluir registros com título, descrição, data e anotações detalhadas. Funciona completamente offline e pode ser instalada como aplicativo nativo em dispositivos móveis e desktops.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Instalação e Configuração](#instalação-e-configuração)
- [Como Usar](#como-usar)
- [Funcionalidades PWA](#funcionalidades-pwa)
- [Arquitetura Técnica](#arquitetura-técnica)
- [Requisitos](#requisitos)
- [Desenvolvimento](#desenvolvimento)
- [Troubleshooting](#troubleshooting)
- [Licença](#licença)

## 🎯 Sobre o Projeto

O **Diário de Bordo** é uma aplicação web progressiva desenvolvida para permitir que usuários registrem e gerenciem suas anotações de forma simples e eficiente. A aplicação utiliza tecnologias modernas de PWA para oferecer uma experiência similar a aplicativos nativos, com funcionamento offline e capacidade de instalação.

### Características Principais

- ✅ **Progressive Web App (PWA)** - Funciona como aplicativo nativo
- ✅ **Funcionamento Offline** - Acesse seus registros mesmo sem internet
- ✅ **Persistência de Dados** - Dados salvos localmente no navegador
- ✅ **Interface Responsiva** - Adaptável a dispositivos móveis e desktops
- ✅ **Instalação Rápida** - Pode ser instalado na tela inicial do dispositivo

## ✨ Funcionalidades

### Gerenciamento de Registros

- **Criar Registros**: Adicione novos registros com:
  - Título
  - Descrição
  - Data
  - Anotações detalhadas

- **Visualizar Registros**: Todos os registros são exibidos em cards organizados
- **Excluir Registros**: Remova registros indesejados com um clique
- **Persistência**: Todos os dados são salvos automaticamente no localStorage

### Funcionalidades PWA

- **Instalação**: Botão dedicado para instalar o app na tela inicial
- **Offline First**: Funciona completamente offline após primeira visita
- **Cache Inteligente**: Service Worker gerencia cache de arquivos estáticos
- **Atualizações Automáticas**: Service Worker atualiza automaticamente quando há novas versões

## 🛠️ Tecnologias Utilizadas

### Frontend

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização e responsividade
- **JavaScript (ES6+)** - Lógica da aplicação
- **LocalStorage API** - Armazenamento local de dados

### PWA

- **Web App Manifest** - Configuração do PWA
- **Service Worker** - Funcionamento offline e cache
- **Before Install Prompt** - Controle de instalação

### Fontes

- **Google Fonts** - Montserrat, Inter, Saira, Varela

## 📁 Estrutura do Projeto

```
pwa/
├── index.html              # Página principal HTML
├── estilo.css              # Estilos CSS responsivos
├── script.js               # Lógica JavaScript e PWA
├── manifest.json           # Manifest do PWA
├── service-worker.js       # Service Worker para offline
├── icons/                  # Pasta de ícones
│   ├── icon-192x192.png    # Ícone 192x192 (obrigatório)
│   ├── icon-512x512.png    # Ícone 512x512 (obrigatório)
│   └── README.md           # Instruções sobre ícones
└── README.md               # Este arquivo
```

## 🚀 Instalação e Configuração

### Pré-requisitos

- Navegador moderno (Chrome, Firefox, Edge, Safari)
- Servidor web local (para desenvolvimento)
- Editor de código (opcional)

### Passo a Passo

1. **Clone ou baixe o repositório**

```bash
git clone <url-do-repositorio>
cd pwa
```

2. **Adicione os ícones**

   Crie os ícones necessários na pasta `/icons`:
   - `icon-192x192.png` (192x192 pixels)
   - `icon-512x512.png` (512x512 pixels)

   **Geradores recomendados:**
   - [PWA Asset Generator](https://www.pwabuilder.com/imageGenerator)
   - [RealFaviconGenerator](https://realfavicongenerator.net/)
   - [Favicon.io](https://favicon.io/)

3. **Inicie um servidor local**

   **Opção 1: Python**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```

   **Opção 2: Node.js (http-server)**
   ```bash
   npx http-server -p 8000
   ```

   **Opção 3: VS Code (Live Server)**
   - Instale a extensão "Live Server"
   - Clique com botão direito em `index.html` > "Open with Live Server"

4. **Acesse a aplicação**

   Abra o navegador e acesse:
   ```
   http://localhost:8000
   ```

### ⚠️ Importante

- **Não use `file://`**: PWA não funciona com protocolo `file://`
- **Use HTTPS em produção**: PWA requer HTTPS (exceto localhost)
- **Ícones obrigatórios**: Sem os ícones, o PWA não funcionará corretamente

## 📱 Como Usar

### Criar um Registro

1. Preencha o formulário com:
   - **Título**: Nome do registro
   - **Descrição**: Breve descrição
   - **Data**: Data do registro
   - **Anotação**: Detalhes adicionais

2. Clique em **"Enviar"**

3. O registro será salvo automaticamente e exibido na lista

### Excluir um Registro

1. Localize o registro na lista
2. Clique no botão **"X"** no canto superior direito do card
3. O registro será removido permanentemente

### Instalar o App

1. Ao acessar a aplicação, o botão **"📱 Instalar App"** aparecerá automaticamente (se o navegador suportar)
2. Clique no botão
3. Confirme a instalação no prompt do navegador
4. O app será instalado na tela inicial do dispositivo

### Funcionamento Offline

- Após a primeira visita, todos os arquivos são armazenados em cache
- A aplicação funciona completamente offline
- Novos registros criados offline são salvos e sincronizados quando a conexão retornar

## 🔧 Funcionalidades PWA

### Manifest.json

O arquivo `manifest.json` configura:

- **Nome**: "Diário de Bordo"
- **Nome Curto**: "Diário"
- **URL Inicial**: "/"
- **Modo de Exibição**: "standalone" (como app nativo)
- **Cor do Tema**: #666565
- **Cor de Fundo**: #d8c9c9
- **Orientação**: Portrait (vertical)
- **Ícones**: 192x192 e 512x512 pixels

### Service Worker

O `service-worker.js` implementa:

- **Cache Strategy**: Cache First
- **Offline Support**: Funciona sem conexão
- **Auto Update**: Atualiza automaticamente quando há nova versão
- **Cache Management**: Remove caches antigos automaticamente

### Before Install Prompt

- Intercepta o prompt de instalação nativo
- Exibe botão personalizado de instalação
- Controla quando mostrar o prompt ao usuário

## 🏗️ Arquitetura Técnica

### Fluxo de Dados

```
Usuário → Formulário → JavaScript → localStorage → DOM
```

### Service Worker Lifecycle

1. **Install**: Cacheia arquivos estáticos
2. **Activate**: Remove caches antigos
3. **Fetch**: Intercepta requisições e serve do cache quando offline

### Armazenamento

- **localStorage**: Armazenamento persistente de registros
- **Cache API**: Armazenamento de arquivos estáticos para offline

### Estrutura de Dados

```javascript
{
  titulo: "string",
  descricao: "string",
  data: "YYYY-MM-DD",
  notas: "string"
}
```

## 📋 Requisitos

### Navegadores Suportados

- ✅ Chrome 67+
- ✅ Firefox 68+
- ✅ Edge 79+
- ✅ Safari 11.1+
- ✅ Opera 54+

### Funcionalidades Requeridas

- Service Worker API
- LocalStorage API
- Cache API
- Before Install Prompt API

## 💻 Desenvolvimento

### Estrutura de Código

#### index.html
- Estrutura HTML semântica
- Meta tags para PWA
- Links para manifest e ícones
- Formulário de registro

#### estilo.css
- Design responsivo
- Media queries para mobile
- Estilos para componentes
- Animações e transições

#### script.js
- Registro do Service Worker
- Gerenciamento de eventos
- Manipulação do DOM
- LocalStorage operations
- Before Install Prompt handler

#### service-worker.js
- Cache strategy
- Offline fallback
- Cache management
- Update handling

### Personalização

#### Cores do Tema

Edite `manifest.json`:
```json
{
  "theme_color": "#666565",
  "background_color": "#d8c9c9"
}
```

E `index.html`:
```html
<meta name="theme-color" content="#666565">
```

#### Estilos

Modifique `estilo.css` para personalizar:
- Cores
- Fontes
- Espaçamentos
- Layout

## 🐛 Troubleshooting

### Service Worker não registra

**Problema**: Service Worker não está sendo registrado

**Soluções**:
- Verifique se está usando servidor local (não `file://`)
- Verifique o console do navegador para erros
- Certifique-se de que o arquivo `service-worker.js` existe

### Ícones não aparecem

**Problema**: Ícones não são exibidos

**Soluções**:
- Verifique se os arquivos existem em `/icons/`
- Verifique os caminhos no `manifest.json`
- Certifique-se de que os arquivos são PNG válidos

### Dados não persistem

**Problema**: Registros desaparecem ao recarregar

**Soluções**:
- Verifique se o localStorage está habilitado
- Verifique o console para erros JavaScript
- Certifique-se de que os dados estão sendo salvos corretamente

### App não instala

**Problema**: Botão de instalação não aparece

**Soluções**:
- Verifique se o navegador suporta PWA
- Certifique-se de que o manifest.json está correto
- Verifique se está usando HTTPS (ou localhost)
- Limpe o cache do navegador

### Não funciona offline

**Problema**: App não funciona sem internet

**Soluções**:
- Verifique se o Service Worker está registrado
- Verifique o cache no DevTools > Application > Cache Storage
- Certifique-se de que visitou a página pelo menos uma vez online

## 📝 Notas de Desenvolvimento

### Versionamento do Cache

O cache é versionado através de `CACHE_NAME` no `service-worker.js`. Para atualizar o cache:

1. Altere `CACHE_NAME` para uma nova versão (ex: `'diario-bordo-v2'`)
2. O Service Worker removerá automaticamente o cache antigo
3. Novos arquivos serão baixados e armazenados

### Testes

Para testar o funcionamento offline:

1. Abra o DevTools (F12)
2. Vá em **Network** > **Throttling**
3. Selecione **Offline**
4. Recarregue a página
5. A aplicação deve funcionar normalmente

## 📄 Licença

Este projeto é de código aberto e está disponível para uso pessoal e educacional.

## 👨‍💻 Autor

Desenvolvido como projeto de PWA (Progressive Web App).

## 🙏 Agradecimentos

- Google Fonts pelas fontes utilizadas
- Comunidade PWA pelos recursos e documentação

---

**Versão**: 1.0.0  
**Última atualização**: Janeiro 2025


