import { useEffect, useState } from "react";
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import { auth, googleProvider } from "./firebase";
import { getGiftIdeas } from "./services/aiService";
import { sendGiftIdeaEmail } from "./services/emailService";
import AuthForm from "./components/AuthForm";
import GiftForm from "./components/GiftForm";
import GiftIdeasList from "./components/GiftIdeasList";

export default function App() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [relation, setRelation] = useState("");
  const [hobbies, setHobbies] = useState("");
  const [details, setDetails] = useState("");
  const [giftIdeas, setGiftIdeas] = useState([]);
  const [loadingIdeas, setLoadingIdeas] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (authUser) => {
      setUser(authUser);
    });

    return () => unsubscribe();
  }, []);

  async function handleGoogleLogin() {
    setMessage("");
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      setMessage(error.message || "Autentificare Google esuata.");
    }
  }

  async function handleEmailLogin(event) {
    event.preventDefault();
    setMessage("");

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      setMessage(error.message || "Autentificare Email/Parola esuata.");
    }
  }

  async function handleEmailRegister(event) {
    event.preventDefault();
    setMessage("");

    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (error) {
      setMessage(error.message || "Crearea contului a esuat.");
    }
  }

  async function handleFindGiftIdeas(event) {
    event.preventDefault();
    setLoadingIdeas(true);
    setMessage("");

    try {
      const ideas = await getGiftIdeas({ age, relation, hobbies, details });
      setGiftIdeas(ideas);
    } catch (_error) {
      setMessage("Nu am putut genera ideile de cadou.");
    } finally {
      setLoadingIdeas(false);
    }
  }

  async function handleSendIdeaByEmail(idea) {
    if (!user?.email) {
      setMessage("Adresa de email a utilizatorului nu este disponibila.");
      return;
    }

    setMessage("");
    try {
      await sendGiftIdeaEmail({
        toEmail: user.email,
        userName: user.displayName || user.email,
        idea,
      });
      setMessage("Ideea de cadou a fost trimisa pe email.");
    } catch (_error) {
      setMessage("Trimiterea email-ului a esuat. Verifica EmailJS.");
    }
  }

  async function handleLogout() {
    await signOut(auth);
    setGiftIdeas([]);
  }

  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-md">
        <h1 className="mb-1 text-3xl font-bold">GiftGenius</h1>
        <p className="mb-6 text-slate-600">
          Recomandari inteligente de cadouri pentru cei dragi.
        </p>

        {!user ? (
          <AuthForm
            email={email}
            password={password}
            onEmailChange={setEmail}
            onPasswordChange={setPassword}
            onGoogleLogin={handleGoogleLogin}
            onEmailLogin={handleEmailLogin}
            onEmailRegister={handleEmailRegister}
          />
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between rounded-xl bg-slate-100 p-3">
              <p className="text-sm">
                Logat ca <strong>{user.email}</strong>
              </p>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg bg-red-500 px-3 py-1 text-sm text-white"
              >
                Logout
              </button>
            </div>

            <GiftForm
              age={age}
              relation={relation}
              hobbies={hobbies}
              details={details}
              loadingIdeas={loadingIdeas}
              onAgeChange={setAge}
              onRelationChange={setRelation}
              onHobbiesChange={setHobbies}
              onDetailsChange={setDetails}
              onSubmit={handleFindGiftIdeas}
            />

            <GiftIdeasList
              giftIdeas={giftIdeas}
              onSendByEmail={handleSendIdeaByEmail}
            />
          </div>
        )}

        {message && (
          <p className="mt-4 rounded-lg bg-slate-100 p-2 text-sm">{message}</p>
        )}
      </div>
    </div>
  );
}
