export default function GiftForm({
  age,
  relation,
  hobbies,
  details,
  loadingIdeas,
  onAgeChange,
  onRelationChange,
  onHobbiesChange,
  onDetailsChange,
  onSubmit,
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input
        type="number"
        min="1"
        value={age}
        onChange={(event) => onAgeChange(event.target.value)}
        placeholder="Varsta persoanei"
        className="w-full rounded-xl border p-2"
        required
      />
      <input
        type="text"
        value={relation}
        onChange={(event) => onRelationChange(event.target.value)}
        placeholder="Relatia (frate, prieten, coleg)"
        className="w-full rounded-xl border p-2"
        required
      />
      <input
        type="text"
        value={hobbies}
        onChange={(event) => onHobbiesChange(event.target.value)}
        placeholder="Hobby-uri (ex: gaming, citit, sport)"
        className="w-full rounded-xl border p-2"
        required
      />
      <textarea
        value={details}
        onChange={(event) => onDetailsChange(event.target.value)}
        placeholder="Detalii utile (ex: are pisica alba, prefera cadouri practice, nu ii place roz)"
        className="min-h-24 w-full rounded-xl border p-2"
      />
      <button
        type="submit"
        disabled={loadingIdeas}
        className="w-full rounded-xl bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
      >
        {loadingIdeas ? "Se cauta..." : "Gaseste Cadoul"}
      </button>
    </form>
  );
}
