import { MAX_TEAM_SIZE } from "./useTeam.js";

const removeButtonClass =
  "rounded-lg bg-[#B56576] px-3 py-2 text-sm font-semibold text-white hover:bg-[#9C5264] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A4F] disabled:cursor-not-allowed disabled:opacity-40";

export default function TeamSummary({ members, onRemove, onClear }) {
  return (
    <section
      aria-label="Your team"
      className="rounded-2xl border border-[#BAC4B0] bg-[#F0F4EB] p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#1B261F]">Your team</h2>
          <p role="status" className="text-sm text-[#4F5D54]">
            Team count: {members.length}
          </p>
        </div>
        <button
          type="button"
          onClick={onClear}
          disabled={members.length === 0}
          className={removeButtonClass}
        >
          Clear team
        </button>
      </div>

      <progress
        className="mt-3 h-2 w-full accent-[#2D6A4F]"
        value={members.length}
        max={MAX_TEAM_SIZE}
        aria-label="Team capacity"
      />

      {members.length === 0 ? (
        <p className="mt-3 text-sm text-[#4F5D54]">
          Your team is empty. Add a Pokémon from the roster.
        </p>
      ) : (
        <ul className="mt-4 flex flex-wrap gap-2">
          {members.map((pokemon) => (
            <li
              key={pokemon.id}
              className="flex items-center gap-2 rounded-full border border-[#BAC4B0] bg-[#F0F4EB] py-1 pl-3 pr-1 text-sm"
            >
              <span className="font-semibold text-[#1B261F]">{pokemon.name}</span>
              <button
                type="button"
                aria-label={`Remove ${pokemon.name} from team`}
                onClick={() => onRemove(pokemon.id)}
                className="rounded-full bg-[#B56576] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#9C5264] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A4F]"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}