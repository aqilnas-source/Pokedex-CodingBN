import { useEffect, useState } from "react";

const NOTE_KEY = "pokedex-note-v1";
const NOTE_POKEMON_KEY = "pokedex-note-pokemon-v1";
const secondaryButtonClass =
  "rounded-lg border border-[#BAC4B0] bg-[#F0F4EB] px-3 py-2 text-sm font-semibold text-[#1B261F] hover:bg-[#DDE3D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A4F]";
const fieldClass =
  "block w-full rounded-lg border border-[#BAC4B0] bg-[#F0F4EB] px-3 py-2 text-sm text-[#1B261F] aria-invalid:border-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A4F]";

export default function TrainerNote({ roster }) {
  const [draft, setDraft] = useState("");
  const [savedNote, setSavedNote] = useState(() => {
    try {
      return localStorage.getItem(NOTE_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [savedPokemonId, setSavedPokemonId] = useState(() => {
    try {
      return localStorage.getItem(NOTE_POKEMON_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [pokemonId, setPokemonId] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(NOTE_KEY, savedNote);
      localStorage.setItem(NOTE_POKEMON_KEY, savedPokemonId);
    } catch {
      // The note still works in memory when browser storage is unavailable.
    }
  }, [savedNote, savedPokemonId]);

  const trimmedDraft = draft.trim();

  const savedName = roster.find((item) => String(item.id) === savedPokemonId)?.name;

  function handleSubmit(event) {
    event.preventDefault();

    if (!pokemonId) {
      setError("Choose a Pokémon.");
      return;
    }

    if (trimmedDraft.length < 5) {
      setError("Enter at least 5 characters.");
      return;
    }

    if (trimmedDraft.length > 80) {
      setError("Use 80 characters or fewer.");
      return;
    }

    setSavedNote(trimmedDraft);
    setSavedPokemonId(pokemonId);
    setDraft("");
    setPokemonId("");
    setError("");
  }

  function editSavedNote() {
    setDraft(savedNote);
    setPokemonId(savedPokemonId);
    setError("");
  }

  function cancelEdit() {
    setDraft("");
    setPokemonId("");
    setError("");
  }

  return (
    <div className="space-y-4 rounded-2xl border border-[#BAC4B0] bg-[#F0F4EB] p-5 shadow-sm">
      <form className="space-y-3" onSubmit={handleSubmit}>
        <label className="grid gap-1.5 text-sm font-semibold text-[#4F5D54]">
          Pokémon
          <select
            className={fieldClass}
            value={pokemonId}
            onChange={(event) => setPokemonId(event.target.value)}
          >
            <option value="">Choose a Pokémon</option>
            {roster.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <div className="space-y-1.5">
          <label
            htmlFor="trainer-note"
            className="block text-sm font-semibold text-[#4F5D54]"
          >
            Trainer note draft
          </label>
          <textarea
            id="trainer-note"
            rows={3}
            className={`${fieldClass} resize-y`}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "note-error note-count" : "note-count"}
          />
          {error && (
            <p id="note-error" role="alert" className="text-sm font-medium text-red-700">
              {error}
            </p>
          )}
          <p id="note-count" className="text-sm text-[#4F5D54]">
            {trimmedDraft.length} / 80 characters
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            className="rounded-lg bg-[#2D6A4F] px-3 py-2 text-sm font-semibold text-white hover:bg-[#24563F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A4F]"
          >
            Save note
          </button>
          {(savedNote || draft || pokemonId || error) && (
            <button type="button" className={secondaryButtonClass} onClick={cancelEdit}>
              Cancel edit
            </button>
          )}
        </div>
      </form>

      <p
        role="status"
        className="wrap-anywhere whitespace-pre-wrap rounded-xl border border-[#2D6A4F] bg-[#F0F4EB] p-3 text-sm text-[#1B261F]"
      >
        <strong>Saved note{savedName ? ` for ${savedName}` : ""}:</strong> {savedNote || "None yet"}
      </p>

      {savedNote && (
        <button type="button" className={secondaryButtonClass} onClick={editSavedNote}>
          Edit saved note
        </button>
      )}
    </div>
  );
}