#!/bin/bash

# Caminho do projeto
PROJECT_DIR="/home/diego/Documentos/Luana Site"

# Repositório remoto via SSH
GITHUB_REPO="git@github.com:NyxSuso/ls-modas.git"

# Branch para GitHub Pages
GH_PAGES_BRANCH="gh-pages"

# Mensagem do commit
COMMIT_MSG="Atualização do site LS Modas para GitHub Pages"

# Iniciar ssh-agent e adicionar chave sem senha
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519_nopass

# Marcar o diretório como seguro
git config --global --add safe.directory "$PROJECT_DIR"

# Ir para a pasta do projeto
cd "$PROJECT_DIR" || { echo "Pasta não encontrada"; exit 1; }

# Inicializar Git se necessário
if [ ! -d ".git" ]; then
    git init
fi

# Adicionar todos os arquivos
git add .

# Criar commit (se houver mudanças)
git commit -m "$COMMIT_MSG" || echo "Nada novo para commitar"

# Configurar repositório remoto via SSH
git remote remove origin 2>/dev/null
git remote add origin "$GITHUB_REPO"

# Garantir que o branch gh-pages exista
if git show-ref --quiet refs/heads/$GH_PAGES_BRANCH; then
    git checkout $GH_PAGES_BRANCH
else
    git checkout -b $GH_PAGES_BRANCH
fi

# Mesclar alterações do main (ou outro branch de origem)
git merge main --allow-unrelated-histories -m "Merge main into $GH_PAGES_BRANCH" || echo "Sem alterações para merge"

# Push para GitHub Pages
git push -u origin $GH_PAGES_BRANCH --force || { echo "Falha no push para GitHub Pages"; exit 1; }

echo "Deploy para GitHub Pages concluído com sucesso!"
echo "URL: https://NyxSuso.github.io/ls-modas/"
