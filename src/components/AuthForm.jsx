export default function AuthForm({
  email,
  password,
  onEmailChange,
  onPasswordChange,
  onGoogleLogin,
  onEmailLogin,
  onEmailRegister,
}) {
  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onGoogleLogin}
        className="w-full rounded-xl bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
      >
        Login cu Google
      </button>

      <form onSubmit={onEmailLogin} className="space-y-3">
        <input
          type="email"
          value={email}
          onChange={(event) => onEmailChange(event.target.value)}
          placeholder="Email"
          className="w-full rounded-xl border p-2"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(event) => onPasswordChange(event.target.value)}
          placeholder="Parola"
          className="w-full rounded-xl border p-2"
          required
        />
        <div className="grid grid-cols-2 gap-2">
          <button
            type="submit"
            className="rounded-xl bg-slate-900 px-4 py-2 text-white"
          >
            Login Email
          </button>
          <button
            type="button"
            onClick={onEmailRegister}
            className="rounded-xl bg-emerald-600 px-4 py-2 text-white"
          >
            Inregistrare
          </button>
        </div>
      </form>
    </div>
  );
}
