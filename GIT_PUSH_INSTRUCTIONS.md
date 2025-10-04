# Instrukcja Push do GitHub

## Lokalizacja Projektu
**Pełna ścieżka:** `C:\Users\User\Desktop\Aplikacje AI\prompter`

## Jak zrobić Push do GitHub

### Opcja 1: Przez VSCode (Najłatwiejsza)
1. Otwórz folder w VSCode: `C:\Users\User\Desktop\Aplikacje AI\prompter`
2. Kliknij ikonę "Source Control" (Ctrl+Shift+G)
3. Kliknij "..." (więcej opcji)
4. Wybierz "Push"
5. Zaloguj się do GitHub gdy zostaniesz poproszony

### Opcja 2: Przez Terminal
1. Otwórz terminal w folderze projektu
2. Uruchom:
   ```bash
   git push -u origin main
   ```
3. Podaj swoje dane GitHub gdy zostaniesz poproszony

### Opcja 3: Przez GitHub Desktop
1. Otwórz GitHub Desktop
2. File → Add Local Repository
3. Wybierz: `C:\Users\User\Desktop\Aplikacje AI\prompter`
4. Kliknij "Push origin"

## Jeśli masz problemy z uwierzytelnieniem:

### Użyj Personal Access Token (PAT)
1. Idź do: https://github.com/settings/tokens
2. Wygeneruj nowy token (classic)
3. Zaznacz scope: `repo`
4. Skopiuj token
5. Użyj tokena jako hasła podczas push

### Lub skonfiguruj SSH
1. Wygeneruj klucz SSH:
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   ```
2. Dodaj klucz do GitHub: https://github.com/settings/keys
3. Zmień remote na SSH:
   ```bash
   git remote set-url origin git@github.com:xcequx/prompter.git
   ```
4. Push:
   ```bash
   git push -u origin main
   ```

## Status Aktualny

✅ Wszystkie zmiany są scommitowane lokalnie
✅ Repozytorium: https://github.com/xcequx/prompter.git
⏳ Czeka na push do GitHub

## Commity do wysłania:
1. "Cognito v2.0: Complete implementation with Quick Capture, autostart, and new design system"
2. "Add database seeding script and fix API error logging"