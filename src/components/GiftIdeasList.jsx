export default function GiftIdeasList({ giftIdeas, onSendByEmail }) {
  if (giftIdeas.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      {giftIdeas.map((idea, index) => (
        <div key={`${idea}-${index}`} className="rounded-xl border p-3">
          <p className="mb-2">{idea}</p>
          <button
            type="button"
            onClick={() => onSendByEmail(idea)}
            className="rounded-lg bg-emerald-600 px-3 py-1 text-sm text-white"
          >
            Trimite pe Mail
          </button>
        </div>
      ))}
    </div>
  );
}
