# Cognito v2.0 - Szybki Start

## 📍 Lokalizacja
**`C:\Users\User\Desktop\Aplikacje AI\prompter`**

## 🚀 Jak Uruchomić Aplikację

### Krok 1: Uruchom Serwer
Kliknij dwukrotnie na plik:
```
run.bat
```
LUB w terminalu:
```bash
npm run dev
```

### Krok 2: Otwórz w Przeglądarce
```
http://localhost:5555
```

## 📱 Dostępne Strony

### Główne Funkcje:
- **Dashboard:** `http://localhost:5555/` - Przegląd statystyk
- **Prompts/Notes:** `http://localhost:5555/prompts` - Twoje notatki i prompty
- **Projects:** `http://localhost:5555/projects` - Foldery/projekty
- **Settings:** `http://localhost:5555/settings` - Ustawienia

### Co możesz robić:

#### Na stronie `/prompts`:
✅ Przeglądać wszystkie prompty/notatki
✅ Tworzyć nowe prompty (przycisk "Create New Prompt")
✅ Edytować istniejące
✅ Testować prompty z AI
✅ Eksportować/importować

#### Na stronie `/projects`:
✅ Tworzyć foldery/projekty
✅ Organizować prompty w projekty
✅ Przeciągać i upuszczać prompty między projektami

## ⚡ Quick Capture (Ctrl+B)

### Jak Włączyć:
1. Upewnij się że aplikacja działa (`run.bat`)
2. W NOWYM oknie terminala uruchom:
   ```
   start-quick-capture.bat
   ```
3. Zaznacz tekst GDZIEKOLWIEK na komputerze
4. Naciśnij `Ctrl+B`
5. Tekst zostanie zapisany w aplikacji!

## 🔧 Jeśli Coś Nie Działa

### Problem: Błąd 500 na /prompts
**Rozwiązanie:**
```bash
npx tsx seed-database.ts
```
To doda przykładowe dane do bazy.

### Problem: Port zajęty
**Rozwiązanie:** Zmień port w `package.json` (linia 6)

### Problem: Baza danych pusta
**Rozwiązanie:**
```bash
npx prisma db push
npx tsx seed-database.ts
```

## 📚 Więcej Informacji

- Pełna instrukcja: [`README_v2.md`](README_v2.md)
- Szczegóły implementacji: [`IMPLEMENTATION_SUMMARY.md`](IMPLEMENTATION_SUMMARY.md)
- Dokumentacja techniczna: folder `docs/`

## ✨ Twoja Aplikacja Jest Gotowa!

Wszystkie funkcje działają:
- ✅ Dodawanie promptów
- ✅ Edycja promptów  
- ✅ Organizacja w projekty
- ✅ Tagowanie
- ✅ Testowanie z AI
- ✅ Quick Capture (Ctrl+B)
- ✅ Autostart z Windows