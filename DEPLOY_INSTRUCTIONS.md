# 📋 Instrukcje Deploy na GitHub Pages - Krok po Kroku

## ✅ Co zostało przygotowane:

1. ✅ `.gitignore` - plik ignorujący niepotrzebne pliki
2. ✅ `vite.config.ts` - skonfigurowany dla GitHub Pages
3. ✅ `.github/workflows/deploy.yml` - automatyczny workflow deploy
4. ✅ `package.json` - zaktualizowane skrypty
5. ✅ `README.md` - z instrukcjami

## 🚀 KROK PO KROKU - Jak wdrożyć projekt:

### KROK 1: Przygotowanie repozytorium lokalnie

```bash
# Przejdź do katalogu projektu
cd /Users/adarya/Downloads/project

# Zainstaluj zależności (jeśli jeszcze nie zainstalowane)
npm install

# Sprawdź czy projekt się buduje
npm run build
```

Jeśli build się powiedzie, zobaczysz folder `dist/` z plikami produkcyjnymi.

### KROK 2: Utwórz repozytorium na GitHub

1. Zaloguj się na GitHub.com
2. Kliknij przycisk "+" w prawym górnym rogu → "New repository"
3. Wpisz nazwę repozytorium (np. `fashion-ecommerce` lub `fashion-portal`)
4. **WAŻNE:** Wybierz **Public** (GitHub Pages wymaga publicznego repo dla darmowego planu)
5. **NIE zaznaczaj** "Initialize this repository with a README" (mamy już README)
6. Kliknij "Create repository"

### KROK 3: Skonfiguruj base path (WAŻNE!)

**Jeśli Twoje repozytorium NIE nazywa się tak samo jak Twój username GitHub:**

1. Otwórz plik `vite.config.ts`
2. Znajdź linię: `base: '/',`
3. Zmień na: `base: '/NAZWA-REPO/',` (gdzie NAZWA-REPO to nazwa Twojego repozytorium)

**Przykład:**
- Jeśli repo nazywa się `fashion-ecommerce`, użyj: `base: '/fashion-ecommerce/',`
- Jeśli repo nazywa się tak samo jak username (np. `username.github.io`), zostaw: `base: '/',`

### KROK 4: Push kodu do GitHub

```bash
# Inicjalizuj git (jeśli jeszcze nie)
git init

# Dodaj wszystkie pliki
git add .

# Zrób pierwszy commit
git commit -m "Initial commit: Fashion E-commerce Portal"

# Zmień nazwę brancha na main (jeśli używasz master)
git branch -M main

# Dodaj remote (ZASTĄP TWOJA-NAZWA-USERNAME i NAZWA-REPO)
git remote add origin https://github.com/TWOJA-NAZWA-USERNAME/NAZWA-REPO.git

# Push do GitHub
git push -u origin main
```

**Przykład:**
```bash
git remote add origin https://github.com/janek/fashion-ecommerce.git
```

### KROK 5: Włącz GitHub Pages

1. Przejdź do swojego repozytorium na GitHub
2. Kliknij **Settings** (w górnym menu)
3. W lewym menu kliknij **Pages**
4. W sekcji **Source** wybierz **"GitHub Actions"**
5. **NIE wybieraj** "Deploy from a branch" - używamy GitHub Actions!

### KROK 6: Sprawdź Deploy

1. Przejdź do zakładki **Actions** w repozytorium
2. Zobaczysz workflow "Deploy to GitHub Pages" w trakcie wykonywania
3. Poczekaj 2-5 minut na zakończenie
4. Po zakończeniu, w Settings → Pages zobaczysz link do Twojej strony

**Link do strony będzie wyglądał tak:**
- `https://TWOJA-NAZWA-USERNAME.github.io/NAZWA-REPO/`
- Lub `https://TWOJA-NAZWA-USERNAME.github.io/` jeśli repo nazywa się tak samo jak username

### KROK 7: Aktualizacje (opcjonalne)

Za każdym razem gdy zrobisz push do brancha `main`, GitHub Actions automatycznie:
1. Zbuduje projekt
2. Wdroży go na GitHub Pages
3. Zaktualizuje stronę

```bash
git add .
git commit -m "Update: opis zmian"
git push
```

## ⚠️ Rozwiązywanie problemów:

### Problem: Strona pokazuje biały ekran
**Rozwiązanie:** Sprawdź czy `base` w `vite.config.ts` jest poprawnie ustawiony

### Problem: Workflow nie działa
**Rozwiązanie:** 
- Sprawdź czy w Settings → Pages wybrano "GitHub Actions"
- Sprawdź zakładkę Actions czy nie ma błędów

### Problem: Obrazy się nie ładują
**Rozwiązanie:** Sprawdź czy wszystkie obrazy używają pełnych URL (z https://)

### Problem: Build się nie powodzi
**Rozwiązanie:**
```bash
# Sprawdź lokalnie
npm run build

# Jeśli są błędy, sprawdź:
npm install
```

## 📞 Wsparcie

Jeśli masz problemy:
1. Sprawdź zakładkę **Actions** w repozytorium - tam zobaczysz logi błędów
2. Sprawdź czy wszystkie pliki zostały dodane do git (`git status`)
3. Upewnij się że `node_modules` jest w `.gitignore`

## ✅ Checklist przed deploy:

- [ ] `npm install` wykonane bez błędów
- [ ] `npm run build` wykonane bez błędów
- [ ] `base` w `vite.config.ts` ustawiony poprawnie
- [ ] Repozytorium utworzone na GitHub
- [ ] Kod wypushowany do GitHub
- [ ] GitHub Pages włączone z "GitHub Actions"
- [ ] Workflow zakończony sukcesem w zakładce Actions

**Gotowe! 🎉**

