# GiftGenius

Aplicatie web de tip Single Page Application pentru recomandari de cadouri.

## Ce contine proiectul

- React + Vite + Tailwind CSS
- Login cu Firebase Auth:
  - Google
  - Email/Parola
- Persistenta sesiune la refresh
- Formular recomandari:
  - Varsta
  - Relatie
  - Hobby-uri
  - Detalii suplimentare
- Generator de idei de cadouri:
  - AI provider configurabil (`mock`, `gemini`, `openai`)
  - fallback local daca providerul AI esueaza
- Trimitere idee pe email cu EmailJS

## Rulare locala

1. Instaleaza dependintele:
   - `npm install`
2. Creeaza fisierul de env:
   - `copy .env.example .env`
3. Completeaza valorile Firebase, EmailJS si AI in `.env`.
4. Ruleaza aplicatia:
   - `npm run dev`
5. Deschide in browser:
   - `http://localhost:5180/`
