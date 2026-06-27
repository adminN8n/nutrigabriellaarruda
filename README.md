# Site Gabriella Arruda - Nutricionista

Site profissional para Gabriella Arruda, nutricionista especializada em Nutrição Clínica e Saúde da Mulher em Recife.

## 🚀 Tecnologias

- **Next.js 14** - Framework React
- **CSS Modules** - Estilos modulares
- **Vercel** - Hospedagem e deploy automático

## 📋 Pré-requisitos

- Node.js 18+ instalado
- Git instalado
- Conta no GitHub
- Conta na Vercel (pode usar a mesma do GitHub)

## 🛠️ Instalação Local

### 1. Inicializar Git e Node Modules

```bash
cd gabriella-project
npm install
```

### 2. Rodar localmente

```bash
npm run dev
```

Acesse: `http://localhost:3000`

### 3. Build para produção

```bash
npm run build
npm start
```

## 📤 Deploy na Vercel (Recomendado)

### Passo 1: Fazer Push para GitHub

```bash
# Inicializar git
git init

# Adicionar todos os arquivos
git add .

# Commit
git commit -m "Projeto inicial - Site Gabriella Arruda"

# Criar repositório no GitHub (https://github.com/new)
# Depois, adicionar o origin
git remote add origin https://github.com/SeuUsuario/gabriella-arruda-nutri.git

# Renomear branch para main
git branch -M main

# Fazer push
git push -u origin main
```

### Passo 2: Deploy na Vercel

1. Acesse: https://vercel.com
2. Clique em "New Project"
3. Selecione seu repositório `gabriella-arruda-nutri`
4. Clique em "Deploy"
5. **Pronto!** Seu site estará online em poucos segundos

### Passo 3: Domain Customizado (Opcional)

1. No Vercel, vá para "Settings" > "Domains"
2. Adicione seu domínio customizado
3. Configure os DNS records conforme instruído

## 🔄 Atualizar o Site

```bash
# Fazer alterações nos arquivos
# Depois:

git add .
git commit -m "Descrição das mudanças"
git push
```

**O Vercel fará o deploy automático!**

## 📁 Estrutura do Projeto

```
gabriella-project/
├── app/
│   ├── page.js              # Página principal
│   ├── page.module.css      # Estilos
│   ├── layout.js            # Layout base
│   └── globals.css          # Estilos globais
├── package.json             # Dependências
├── next.config.js          # Config Next.js
├── .gitignore              # Arquivos ignorados
├── .env.local              # Variáveis de ambiente
└── README.md               # Este arquivo
```

## ⚙️ Customizações

### Mudar número do WhatsApp

Edite em `app/page.js`:
```javascript
const phone = "558199338117"  // Seu número aqui
```

### Mudar cores

Edite em `app/globals.css`:
```css
:root {
  --primary: #1d5a3d;      /* Verde */
  --secondary: #c4a87a;    /* Dourado */
  --light-bg: #faf5f1;     /* Bege */
}
```

### Adicionar imagens reais

Substitua os placeholders em `app/page.js`:
```javascript
const galleryImages = [
  { src: "/images/consultorio-1.jpg", alt: "Consultório" },
  // ...
]
```

Coloque as imagens em `public/images/`

## 📱 Features

- ✅ Galeria de fotos com modal
- ✅ Slider de depoimentos
- ✅ Carrossel de planos
- ✅ Integração WhatsApp
- ✅ 100% responsivo (mobile/tablet/desktop)
- ✅ Performance otimizada
- ✅ SEO pronto

## 🆘 Suporte

Para dúvidas sobre Next.js: https://nextjs.org/docs
Para dúvidas sobre Vercel: https://vercel.com/docs

## 📄 Licença

Todos os direitos reservados © 2026 Gabriella Arruda
