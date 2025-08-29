# LS Modas e Acessórios - Luany Schrederhof

Site completo para loja de moda feminina com painel administrativo e integração WhatsApp.

## 🌐 Acesso Temporário

**Site público:** https://3000-iod2n0b3apucghvyy4snn-0cd21d5c.manusvm.computer

**Painel Administrativo:** https://3000-iod2n0b3apucghvyy4snn-0cd21d5c.manusvm.computer/admin
- Usuário: `admin`
- Senha: `admin`

## 🎨 Características do Projeto

### Identidade Visual
- **Cores principais:** Marrom (#8B4513) e Bege (#F5F5DC)
- **Tipografia:** Montserrat + Playfair Display
- **Estilo:** Clean, responsivo, mobile-first

### Funcionalidades Implementadas

#### Frontend
- ✅ Página inicial com banner e produtos em destaque
- ✅ Loja online com filtros por categoria
- ✅ Página sobre a loja
- ✅ Página de contato
- ✅ Páginas individuais de produtos
- ✅ Design responsivo para mobile e desktop
- ✅ Integração com WhatsApp para compras

#### Painel Administrativo
- ✅ Sistema de login protegido
- ✅ Dashboard com estatísticas
- ✅ CRUD completo de produtos
- ✅ Upload de imagens
- ✅ Gerenciamento de categorias
- ✅ Interface intuitiva e responsiva

#### Backend
- ✅ API RESTful com Node.js + Express
- ✅ Armazenamento em JSON (sem banco SQL)
- ✅ Sistema de autenticação por sessão
- ✅ Upload de arquivos com multer
- ✅ Middleware de segurança

## 📱 Integração WhatsApp

Todas as compras são direcionadas para o WhatsApp **(42) 9825-5336** com mensagens personalizadas:

```
Olá, tenho interesse no produto [NOME_DO_PRODUTO].
```

## 🚀 Como Executar Localmente

### Pré-requisitos
- Node.js 18+ 
- NPM

### Instalação
```bash
# Clone o projeto
git clone [seu-repositorio]
cd ls-modas

# Instale as dependências
npm install

# Inicie o servidor
npm start
```

O site estará disponível em `http://localhost:3000`

## 📦 Deploy em Produção

### Opção 1: VPS/Servidor Dedicado

1. **Preparar o servidor:**
```bash
# Instalar Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Instalar PM2 para gerenciamento de processos
sudo npm install -g pm2
```

2. **Deploy da aplicação:**
```bash
# Fazer upload dos arquivos para o servidor
scp -r ls-modas/ usuario@servidor:/var/www/

# No servidor
cd /var/www/ls-modas
npm install --production

# Iniciar com PM2
pm2 start app.js --name "ls-modas"
pm2 startup
pm2 save
```

3. **Configurar Nginx:**
```nginx
server {
    listen 80;
    server_name seudominio.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Opção 2: Plataformas Cloud

#### Heroku
```bash
# Instalar Heroku CLI
# Criar Procfile
echo "web: node app.js" > Procfile

# Deploy
heroku create ls-modas-app
git add .
git commit -m "Deploy inicial"
git push heroku main
```

#### Railway
```bash
# Conectar repositório no Railway.app
# Configurar variável PORT=3000
# Deploy automático via Git
```

#### DigitalOcean App Platform
1. Conectar repositório GitHub
2. Configurar build command: `npm install`
3. Configurar run command: `node app.js`
4. Deploy automático

## 🗂️ Estrutura do Projeto

```
ls-modas/
├── app.js                 # Servidor principal
├── package.json           # Dependências
├── data/                  # Dados em JSON
│   ├── products.json      # Produtos
│   ├── categories.json    # Categorias
│   └── config.json        # Configurações
├── routes/                # Rotas da aplicação
│   ├── index.js           # Rotas do frontend
│   ├── api.js             # API REST
│   └── admin.js           # Painel administrativo
├── views/                 # Templates EJS
│   ├── layout.ejs         # Layout base
│   ├── index.ejs          # Página inicial
│   ├── loja.ejs           # Loja online
│   ├── sobre.ejs          # Sobre
│   ├── contato.ejs        # Contato
│   ├── produto.ejs        # Produto individual
│   ├── 404.ejs            # Erro 404
│   ├── error.ejs          # Erro genérico
│   └── admin/             # Views do admin
├── public/                # Arquivos estáticos
│   ├── css/
│   ├── js/
│   ├── images/
│   └── uploads/           # Imagens dos produtos
└── middleware/            # Middlewares
    └── auth.js            # Autenticação
```

## 🔧 Configurações

### Dados da Loja (data/config.json)
```json
{
  "store": {
    "name": "LS Modas e Acessórios – Luany Schrederhof",
    "slogan": "Estilo que Define Você",
    "whatsapp": "42982553336",
    "instagram": "@lsmodasacessorios",
    "address": "Rua das Flores, 123 - Centro, Cidade - PR"
  }
}
```

### Credenciais Admin
- **Usuário:** admin
- **Senha:** admin

⚠️ **IMPORTANTE:** Altere as credenciais de admin antes do deploy em produção!

## 📋 Produtos Incluídos

O sistema já vem com 7 produtos de exemplo:

1. **Vestido Midi Alice Tule** - R$ 189,90 (Destaque)
2. **Bolsa de Couro Legítimo Média** - R$ 299,90 (Destaque)  
3. **Bolsa Transversal Premium Caramelo** - R$ 159,90
4. **Camisa Social Feminina Bege** - R$ 89,90
5. **Saia Midi Couro Marrom** - R$ 129,90 (Destaque)
6. **Casaco Longo Feminino Bege** - R$ 249,90
7. **Sapato Salto Médio Marrom** - R$ 179,90

## 🛠️ Tecnologias Utilizadas

- **Backend:** Node.js, Express.js
- **Template Engine:** EJS
- **Frontend:** HTML5, Tailwind CSS, JavaScript ES6+
- **Upload:** Multer
- **Autenticação:** Express-session
- **Armazenamento:** JSON (file-based)

## 📞 Suporte

Para dúvidas sobre implementação ou customizações, entre em contato através do WhatsApp da loja: **(42) 9825-5336**

## 📄 Licença

Este projeto foi desenvolvido especificamente para LS Modas e Acessórios - Luany Schrederhof.

---

**Desenvolvido com ❤️ para LS Modas e Acessórios**

