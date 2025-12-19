# 🚀 Instrukcje Push na GitHub - KROK PO KROKU

## ✅ Co już zostało zrobione:

1. ✅ Git zainicjalizowany
2. ✅ Wszystkie pliki dodane do git
3. ✅ Commit utworzony
4. ✅ Branch zmieniony na `main`

## 📋 Teraz musisz wykonać te kroki:

### KROK 1: Utwórz repozytorium na GitHub

1. Zaloguj się na [GitHub.com](https://github.com)
2. Kliknij przycisk **"+"** w prawym górnym rogu → **"New repository"**
3. Wpisz nazwę repozytorium (np. `fashion-ecommerce`)
4. **Wybierz Public** (GitHub Pages wymaga publicznego repo)
5. **NIE zaznaczaj** "Initialize with README" (mamy już README)
6. Kliknij **"Create repository"**

### KROK 2: Skopiuj URL repozytorium

Po utworzeniu repozytorium GitHub pokaże Ci URL. Będzie wyglądał tak:
```
https://github.com/TWOJA-NAZWA-USERNAME/NAZWA-REPO.git
```

**Skopiuj ten URL!**

### KROK 3: Dodaj remote i push

**Opcja A: Użyj przygotowanego skryptu (łatwiejsze)**

```bash
cd /Users/adarya/Downloads/project
./PUSH_TO_GITHUB.sh
```

Skrypt poprosi Cię o URL repozytorium i wykona wszystko automatycznie.

**Opcja B: Wykonaj komendy ręcznie**

```bash
cd /Users/adarya/Downloads/project

# Dodaj remote (ZASTĄP URL swoim repozytorium)
git remote add origin https://github.com/TWOJA-NAZWA-USERNAME/NAZWA-REPO.git

# Push do GitHub
git push -u origin main
```

**Przykład:**
```bash
git remote add origin https://github.com/janek/fashion-ecommerce.git
git push -u origin main
```

### KROK 4: Autoryzacja (jeśli będzie potrzebna)

Jeśli GitHub poprosi o autoryzację:

**Opcja 1: GitHub CLI (jeśli masz zainstalowane)**
```bash
gh auth login
```

**Opcja 2: Personal Access Token**
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token
3. Zaznacz `repo` scope
4. Skopiuj token
5. Użyj tokenu jako hasła przy pushu

**Opcja 3: SSH (zalecane dla przyszłości)**
```bash
# Wygeneruj klucz SSH (jeśli nie masz)
ssh-keygen -t ed25519 -C "twoj@email.com"

# Dodaj klucz do GitHub
# Settings → SSH and GPG keys → New SSH key
# Skopiuj zawartość ~/.ssh/id_ed25519.pub

# Zmień remote na SSH
git remote set-url origin git@github.com:USERNAME/REPO.git
```

### KROK 5: Włącz GitHub Pages

1. Przejdź do swojego repozytorium na GitHub
2. Kliknij **Settings** (w górnym menu)
3. W lewym menu kliknij **Pages**
4. W sekcji **Source** wybierz **"GitHub Actions"**
5. **NIE wybieraj** "Deploy from a branch"

### KROK 6: Sprawdź Deploy

1. Przejdź do zakładki **Actions** w repozytorium
2. Zobaczysz workflow "Deploy to GitHub Pages" w trakcie wykonywania
3. Poczekaj 2-5 minut
4. Po zakończeniu, w Settings → Pages zobaczysz link do strony

**Link będzie wyglądał tak:**
- `https://TWOJA-NAZWA-USERNAME.github.io/NAZWA-REPO/`

### KROK 7: (WAŻNE) Sprawdź base path

**Jeśli Twoje repozytorium NIE nazywa się tak samo jak Twój username:**

1. Otwórz `vite.config.ts`
2. Znajdź linię 10: `base: '/',`
3. Zmień na: `base: '/NAZWA-REPO/',` (gdzie NAZWA-REPO to nazwa Twojego repo)
4. Zrób commit i push:
   ```bash
   git add vite.config.ts
   git commit -m "Update base path for GitHub Pages"
   git push
   ```

## ⚠️ Rozwiązywanie problemów:

### Problem: "remote origin already exists"
```bash
# Sprawdź obecny remote
git remote -v

# Jeśli chcesz zmienić URL:
git remote set-url origin NOWY-URL

# Lub usuń i dodaj ponownie:
git remote remove origin
git remote add origin NOWY-URL
```

### Problem: "Permission denied"
- Sprawdź czy jesteś zalogowany w GitHub CLI: `gh auth status`
- Lub użyj Personal Access Token
- Lub skonfiguruj SSH

### Problem: "Repository not found"
- Sprawdź czy repozytorium istnieje na GitHub
- Sprawdź czy masz uprawnienia do pusha
- Sprawdź czy URL jest poprawny

## ✅ Checklist:

- [ ] Repozytorium utworzone na GitHub
- [ ] URL repozytorium skopiowany
- [ ] Remote dodany (`git remote add origin URL`)
- [ ] Push wykonany (`git push -u origin main`)
- [ ] GitHub Pages włączone (Settings → Pages → GitHub Actions)
- [ ] Base path sprawdzony w `vite.config.ts`
- [ ] Workflow zakończony sukcesem (Actions)

## 🎉 Gotowe!

Po wykonaniu wszystkich kroków, Twoja strona będzie dostępna na GitHub Pages!

