# 🚀 INSTRUÇÕES PASSO A PASSO - Como Fazer Deploy na Vercel

## PASSO 1: Preparar a pasta do projeto

1. Você já tem todos os arquivos em: `C:\Users\rosan\Downloads\gabriella-project\`
2. Não precisa fazer nada aqui, apenas certifique-se que a pasta existe

## PASSO 2: Abrir o Terminal (Prompt de Comando)

1. Pressione `Windows + R`
2. Digite: `cmd`
3. Clique em OK

## PASSO 3: Navegar até a pasta do projeto

```
cd Downloads\gabriella-project
```

E pressione ENTER

## PASSO 4: Instalar as dependências do Node

```
npm install
```

Espere terminar (vai demorar um pouco, é normal)

## PASSO 5: Testar localmente (OPCIONAL)

```
npm run dev
```

Depois acesse: http://localhost:3000 no seu navegador

Para parar, pressione CTRL + C

## PASSO 6: Criar repositório no GitHub

1. Acesse: https://github.com/new
2. Nome: `gabriella-arruda-nutri`
3. Descrição: "Site profissional da nutricionista Gabriella Arruda"
4. Deixe como PUBLIC
5. Clique em "Create repository"
6. **Copie a URL que aparece** (tipo: https://github.com/SeuUsuario/gabriella-arruda-nutri.git)

## PASSO 7: Fazer Push para GitHub

No terminal, execute:

```
git init
git add .
git commit -m "Projeto inicial - Site Gabriella Arruda"
git remote add origin COLE_A_URL_AQUI
git branch -M main
git push -u origin main
```

Substitua `COLE_A_URL_AQUI` pela URL que você copiou no Passo 6

Se pedir usuário e senha, use seus dados do GitHub

## PASSO 8: Deploy na Vercel (O MAIS FÁCIL!)

1. Acesse: https://vercel.com
2. Clique em "Sign Up" (ou faça login se já tem conta)
3. Clique em "Continue with GitHub"
4. Authorize o Vercel no GitHub
5. Clique em "New Project"
6. Selecione o repositório `gabriella-arruda-nutri`
7. Clique em "Deploy"
8. **PRONTO!** Seu site estará online em 1-2 minutos! 🎉

## 📱 Seu site estará em:

```
https://gabriella-arruda-nutri.vercel.app
```

Você pode customizar o domínio depois nas configurações do Vercel

## 🔄 Próximas vezes (Atualizações)

Para fazer mudanças e atualizar o site:

```
# Edite os arquivos que quiser
# Depois, no terminal:

git add .
git commit -m "Descrição da mudança"
git push
```

**Vercel fará o deploy automático!** ✨

## 📸 Adicionar suas fotos reais

1. Crie uma pasta: `gabriella-project\public\images\`
2. Coloque suas fotos lá (consultorio.jpg, transformacao.jpg, etc)
3. Edite `app\page.js` e mude:

```javascript
const galleryImages = [
  { src: "/images/consultorio.jpg", alt: "Consultório" },
  { src: "/images/foto2.jpg", alt: "Foto 2" },
  // etc...
]
```

4. `git add .` → `git commit -m "Adicionar fotos"` → `git push`

## ❓ Dúvidas?

Se algo der errado, o erro vai aparecer no terminal. Me envie a mensagem de erro que ajudo a resolver!

## 🎯 Checklist Final

- [ ] Folder `gabriella-project` existe em Downloads
- [ ] `npm install` funcionou
- [ ] Repositório criado no GitHub
- [ ] `git push` funcionou
- [ ] Projeto deployado no Vercel
- [ ] Site acessível em vercel.app
- [ ] WhatsApp number correto (558199338117)
- [ ] Fotos customizadas adicionadas

**Sucesso!** 🚀
