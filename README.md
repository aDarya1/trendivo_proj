# Fashion E-commerce Portal

This is a code bundle for Fashion E-commerce Portal. The original project is available at https://www.figma.com/design/YJ3yhgzUAqUvD5DDB5guQc/Fashion-E-commerce-Portal.

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Aplikacja będzie dostępna pod adresem `http://localhost:3000`

### Build

```bash
npm run build
```

Pliki produkcyjne zostaną utworzone w folderze `dist/`

### Preview Production Build

```bash
npm run preview
```

## 📦 Deploy na GitHub Pages

### Opcja 1: Automatyczny Deploy (Zalecane)

Projekt jest skonfigurowany z GitHub Actions do automatycznego deploy przy każdym pushu do brancha `main` lub `master`.

**Kroki:**

1. **Utwórz repozytorium na GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/TWOJA-NAZWA-USERNAME/NAZWA-REPO.git
   git push -u origin main
   ```

2. **Włącz GitHub Pages w ustawieniach repozytorium:**
   - Przejdź do Settings → Pages
   - W sekcji "Source" wybierz "GitHub Actions"
   - Workflow automatycznie zbuduje i wdroży projekt

3. **Jeśli repozytorium NIE nazywa się tak samo jak username:**
   - Otwórz `vite.config.ts`
   - Zmień `base: '/'` na `base: '/NAZWA-REPO/'` (gdzie NAZWA-REPO to nazwa Twojego repozytorium)

4. **Po pierwszym pushu:**
   - GitHub Actions automatycznie zbuduje projekt
   - Strona będzie dostępna pod adresem: `https://TWOJA-NAZWA-USERNAME.github.io/NAZWA-REPO/`

### Opcja 2: Manual Deploy

1. **Zbuduj projekt:**
   ```bash
   npm run build
   ```

2. **Zainstaluj gh-pages (opcjonalnie):**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Dodaj skrypt do package.json:**
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

4. **Wykonaj deploy:**
   ```bash
   npm run deploy
   ```

## 📝 Ważne Uwagi

- **Base Path:** Jeśli Twoje repozytorium nazywa się inaczej niż username, musisz zaktualizować `base` w `vite.config.ts`
- **Branch:** GitHub Actions działa na branchach `main` lub `master`
- **Pierwszy Deploy:** Może zająć kilka minut, kolejne będą szybsze

## 🛠️ Technologie

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Radix UI
- Motion (Framer Motion)
- Lucide Icons

## 📄 Licencja

Ten projekt jest dostępny do użytku zgodnie z licencją projektu oryginalnego.
