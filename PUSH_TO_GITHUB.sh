#!/bin/bash

# Skrypt do pushowania projektu na GitHub
# Użycie: ./PUSH_TO_GITHUB.sh

echo "🚀 Przygotowanie do pusha na GitHub..."
echo ""

# Sprawdź czy remote już istnieje
if git remote get-url origin &> /dev/null; then
    echo "✅ Remote 'origin' już istnieje:"
    git remote -v
    echo ""
    read -p "Czy chcesz zaktualizować URL? (y/n): " update_remote
    if [ "$update_remote" = "y" ]; then
        read -p "Podaj URL repozytorium GitHub (np. https://github.com/username/repo.git): " repo_url
        git remote set-url origin "$repo_url"
        echo "✅ URL zaktualizowany"
    fi
else
    echo "📝 Dodawanie remote repository..."
    read -p "Podaj URL repozytorium GitHub (np. https://github.com/username/repo.git): " repo_url
    git remote add origin "$repo_url"
    echo "✅ Remote dodany"
fi

echo ""
echo "📤 Pushowanie do GitHub..."
echo ""

# Push do main
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Sukces! Kod został wypushowany na GitHub!"
    echo ""
    echo "📋 Następne kroki:"
    echo "1. Przejdź do Settings → Pages w repozytorium"
    echo "2. W sekcji Source wybierz 'GitHub Actions'"
    echo "3. Poczekaj 2-5 minut na automatyczny deploy"
    echo "4. Twoja strona będzie dostępna pod adresem pokazanym w Settings → Pages"
else
    echo ""
    echo "❌ Błąd podczas pusha. Sprawdź:"
    echo "- Czy repozytorium istnieje na GitHub"
    echo "- Czy masz uprawnienia do pusha"
    echo "- Czy jesteś zalogowany w GitHub CLI lub masz skonfigurowane credentials"
fi

