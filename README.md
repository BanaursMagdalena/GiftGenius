# Documentație Proiect Cloud Computing: GiftGenius

**Link-uri aplicație:**
* **Link video prezentare (YouTube Nelistat):** https://youtu.be/Rc6RTXucOd0
* **Link publicare aplicație (Hosting):** https://gift-genius-one.vercel.app

---

## 1. Introducere
Aplicația web **GiftGenius** este un Single Page Application (SPA) dezvoltat folosind tehnologiile React, Vite și Tailwind CSS. Scopul principal al aplicației este de a asista utilizatorii în găsirea unor idei de cadouri personalizate. Pentru a asigura funcționalitatea și a respecta cerințele proiectului, aplicația integrează servicii în cloud apelate prin API-uri REST: serviciul Google Gemini (AI) pentru generarea sugestiilor, EmailJS pentru trimiterea ideilor pe e-mail și Firebase pentru gestionarea autentificării și persistența sesiunii utilizatorilor.

## 2. Descriere problemă
Alegerea unui cadou potrivit pentru o persoană apropiată este adesea un proces dificil, stresant și consumator de timp. De multe ori, cumpărătorii intră în pană de idei și ajung să ofere cadouri banale, care nu se potrivesc cu adevărat cu interesele destinatarului. Aplicația rezolvă această problemă prin automatizarea procesului de brainstorming. Prin colectarea unor date esențiale și rapide într-un formular simplu (vârsta persoanei, relația cu aceasta și hobby-urile specifice), aplicația elimină stresul căutărilor manuale și livrează instantaneu recomandări relevante și unice, având și opțiunea de a le salva direct pe e-mail.

## 3. Descriere API
Aplicația integrează trei servicii cloud distincte, utilizând API-uri REST pentru a implementa funcționalitățile principale:
1. **Google Gemini API (Generative AI):** Acest API este nucleul aplicației. Este apelat pentru a procesa datele introduse de utilizator în formular (vârstă, relație, hobby-uri și detalii). Printr-un *request* de tip text (prompt), modelul AI generează și returnează trei sugestii de cadouri unice și relevante, în format structurat.
2. **EmailJS API:** Acest serviciu cloud de mesagerie este utilizat pentru a trimite sugestia de cadou preferată direct pe adresa de e-mail a utilizatorului autentificat. Aplicația comunică cu EmailJS printr-un request ce conține parametrii necesari (adresa destinație, numele utilizatorului, ideea de cadou) pentru a popula un șablon (template) predefinit de e-mail.
3. **Firebase Authentication API:** Serviciu Backend-as-a-Service (BaaS) utilizat pentru securitatea aplicației. Acesta gestionează autentificarea utilizatorilor prin două metode: cont Google (prin pop-up) și clasic (E-mail și Parolă). De asemenea, acest serviciu asigură persistența sesiunii, astfel încât utilizatorul să rămână conectat chiar și la reîncărcarea paginii.

## 4. Flux de date

Fluxul de date în aplicația GiftGenius se desfășoară în următorii pași logici:
1. Utilizatorul se autentifică în aplicație folosind Firebase Auth (cu contul Google sau prin Email și Parolă).
2. Utilizatorul completează datele în formular (vârstă, relație, hobby-uri, detalii utile).
3. La trimiterea formularului, aplicația asamblează aceste date într-un prompt și inițiază un apel HTTP către Google Gemini API.
4. Răspunsul generat de AI este extras și afișat în interfață sub forma a 3 idei distincte de cadouri.
5. Când utilizatorul apasă butonul „Trimite pe Mail”, se inițiază un nou apel HTTP către serviciul EmailJS, transmițând adresa de e-mail a utilizatorului logat și ideea de cadou selectată.

### Detalii Request / Response & Metode HTTP

**A. API Inteligență Artificială (Google Gemini)**
* **Metodă HTTP:** `POST` către endpoint-ul `generativeLanguage.googleapis.com`
* **Autentificare:** Pe bază de cheie API (API Key) transmisă ca parametru în URL (`?key=VITE_GEMINI_API_KEY`).
* **Exemplu Request (JSON):**
```json
{
  "contents": [{
    "parts": [{
      "text": "Generează 3 idei de cadouri pentru frate, 25 ani. Hobby-uri: gaming, citit. Răspunde în format JSON."
    }]
  }]
}
```
* **Exemplu Response (JSON):**
```json
{
  "candidates": [{
    "content": {
      "parts": [{
        "text": "[\"Tastatură mecanică de gaming\", \"Abonament Xbox Game Pass\", \"Un e-reader Kindle\"]"
      }]
    }
  }]
}
```

**B. API Trimitere Email (EmailJS)**
* **Metodă HTTP:** `POST` către endpoint-ul `api.emailjs.com/api/v1.0/email/send`
* **Autentificare:** Prin transmiterea cheii publice (`Public Key`) și a ID-urilor de serviciu/template în corpul request-ului.
* **Exemplu Request (JSON):**
```json
{
  "service_id": "service_rwivisn",
  "template_id": "template_wjo3hbn",
  "user_id": "_egsiHtTQkmncNdfK",
  "template_params": {
    "to_email": "utilizator@exemplu.com",
    "to_name": "Nume Utilizator",
    "gift_idea": "Tastatură mecanică de gaming"
  }
}
```
* **Exemplu Response:**
```text
HTTP 200 OK
"OK"
```

**C. Serviciul Firebase Authentication**
* **Metoda HTTP:** Cereri `POST` gestionate automat în fundal de către SDK-ul Firebase.
* **Autentificare și autorizare:** Aplicația client se conectează și obține autorizarea de a folosi serviciile proiectului Firebase folosind un obiect de configurare ce conține chei specifice, precum `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_PROJECT_ID` și `VITE_FIREBASE_APP_ID`.

## 5. Capturi ecran aplicație
<img width="1125" height="602" alt="image" src="https://github.com/user-attachments/assets/73845ea7-4dbc-41c9-9b68-13cf9d1d423a" />
<img width="1103" height="851" alt="image" src="https://github.com/user-attachments/assets/4a2ad517-8f44-4d17-8906-f366acb4302f" />
<img width="1008" height="872" alt="image" src="https://github.com/user-attachments/assets/44a0b315-63ba-40d7-8ed8-5265283c340c" />
<img width="1534" height="614" alt="image" src="https://github.com/user-attachments/assets/d94f6ba3-544f-4448-b4ee-bd80bc3b2ff2" />

## 6. Referințe
* React Documentation: https://react.dev/
* Vite: https://vitejs.dev/
* Tailwind CSS: https://tailwindcss.com/
* Firebase Authentication: https://firebase.google.com/docs/auth
* Google Gemini API: https://ai.google.dev/docs
* EmailJS API: https://www.emailjs.com/docs/
