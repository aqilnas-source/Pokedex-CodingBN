import { useState } from "react";
import { Link } from "react-router";
import TypeBadges from "./TypeBadges.jsx";
import { artworkUrl } from "./pokemon.js";

const secondaryButtonClass =
  "rounded-lg border border-[#BAC4B0] bg-[#F0F4EB] px-3 py-2 text-sm font-semibold text-[#1B261F] hover:bg-[#DDE3D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A4F] disabled:cursor-not-allowed disabled:opacity-40";
const removeButtonClass =
  "rounded-lg bg-[#B56576] px-3 py-2 text-sm font-semibold text-white hover:bg-[#9C5264] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A4F] disabled:cursor-not-allowed disabled:opacity-40";
const primaryButtonClass =
  "rounded-lg border border-[#2D6A4F] bg-[#2D6A4F] px-3 py-2 text-sm font-semibold text-white hover:bg-[#24563F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A4F]";

export default function PokemonCard({
  pokemon,
  open,
  onToggle,
  Details,
  selected,
  onTeamToggle,
  teamFull,
}) {
  const [trainingLevel, setTrainingLevel] = useState(1);

  return (
    <article
      className={`flex h-full flex-col rounded-2xl border p-4 shadow-sm transition-shadow hover:shadow-md ${
        selected
          ? "border-[#2D6A4F] bg-[#F0F4EB] ring-2 ring-[#2D6A4F]/20"
          : "border-[#BAC4B0] bg-[#F0F4EB]"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold tabular-nums text-[#4F5D54]">
          #{String(pokemon.id).padStart(3, "0")}
        </span>
        {selected && (
          <span className="rounded-full bg-[#2D6A4F] px-2.5 py-1 text-xs font-semibold text-white">
            On team
          </span>
        )}
      </div>

      <div className="mt-3 flex h-44 items-center justify-center rounded-xl bg-[#DDE3D6]">
        <img
          src={artworkUrl(pokemon.id)}
          alt=""
          loading="lazy"
          className="h-36 w-36 object-contain"
        />
      </div>

      <div className="mt-4 space-y-2">
        <h3 className="text-xl font-bold tracking-tight text-[#1B261F]">
          {pokemon.name}
        </h3>
        <TypeBadges type={pokemon.type} />
        <p className="line-clamp-3 min-h-18 text-sm leading-6 text-[#4F5D54]">{pokemon.description}</p>
      </div>

      <div className="mt-auto flex flex-wrap gap-2 pt-4">
        <button
          type="button"
          className={`${selected ? removeButtonClass : primaryButtonClass} disabled:cursor-not-allowed disabled:opacity-40`}
          disabled={!selected && teamFull}
          aria-pressed={selected}
          onClick={() => onTeamToggle(pokemon.id)}
        >
          {selected ? "Remove from team" : teamFull ? "Team full" : "Add to team"}
        </button>
        <button
          type="button"
          className={secondaryButtonClass}
          aria-expanded={open}
          onClick={onToggle}
        >
          {open ? "Hide details" : "Show details"}
        </button>
      </div>

      <p className="mt-4 border-t border-[#BAC4B0] pt-3">
        <Link
          to={`/pokemon/${pokemon.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B261F] decoration-[#2D6A4F] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A4F]"
        >
          Open {pokemon.name} page <span aria-hidden="true">→</span>
        </Link>
      </p>

      {open && (
        <div className="mt-4 space-y-3 border-t border-[#BAC4B0] pt-4">
          {Details ? (
            <Details key={pokemon.id} id={pokemon.id} />
          ) : (
            <p className="text-sm text-[#4F5D54]">Live facts will appear here.</p>
          )}

          <div className="rounded-xl border border-[#BAC4B0] bg-[#F0F4EB] p-3">
            <p className="font-semibold text-[#1B261F]" aria-live="polite">
              Training level {trainingLevel}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                className={secondaryButtonClass}
                disabled={trainingLevel === 1}
                onClick={() => setTrainingLevel((level) => Math.max(1, level - 1))}
              >
                −1
              </button>
              <button
                type="button"
                className={secondaryButtonClass}
                disabled={trainingLevel === 5}
                onClick={() => setTrainingLevel((level) => Math.min(5, level + 1))}
              >
                +1
              </button>
              <button
                type="button"
                className={secondaryButtonClass}
                onClick={() => setTrainingLevel(1)}
              >
                Reset level
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}