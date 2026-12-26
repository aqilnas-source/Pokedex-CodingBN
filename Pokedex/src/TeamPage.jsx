import { useState } from "react";
import { Link } from "react-router";
import TeamAnalysis from "./TeamAnalysis.jsx";
import TypeBadges from "./TypeBadges.jsx";
import { artworkUrl } from "./pokemon.js";
import { MAX_TEAM_SIZE } from "./useTeam.js";

const boxClass = "rounded-2xl border border-[#BAC4B0] bg-[#F0F4EB] p-4 shadow-sm";
const removeButtonClass =
  "rounded-lg bg-[#B56576] px-3 py-2 text-sm font-semibold text-white hover:bg-[#9C5264]";

export default function TeamPage({ roster, members, onToggle, onClear }) {
  const [search, setSearch] = useState("");
  const isFull = members.length >= MAX_TEAM_SIZE;
  const slots = Array.from({ length: MAX_TEAM_SIZE }, (_, index) => members[index]);
  const choices = roster.filter(
    (pokemon) =>
      !members.includes(pokemon) &&
      pokemon.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  function goToPicker() {
    document.getElementById("picker").scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-8 sm:px-6">
      <Link to="/" className="text-sm font-semibold underline">Back to roster</Link>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-4xl font-black tracking-tight">Your team</h1>
          <p role="status">{members.length} of {MAX_TEAM_SIZE} Pokémon</p>
        </div>
        {members.length > 0 && (
          <button type="button" className={removeButtonClass} onClick={onClear}>
            Clear team
          </button>
        )}
      </div>

      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {slots.map((pokemon, index) =>
          pokemon ? (
            <li key={pokemon.id} className={`${boxClass} flex flex-col items-center gap-2`}>
              <img src={artworkUrl(pokemon.id)} alt="" className="h-28 w-28 object-contain" />
              <Link to={`/pokemon/${pokemon.id}`} className="font-bold underline">
                {pokemon.name}
              </Link>
              <TypeBadges type={pokemon.type} />
              <button
                type="button"
                className={removeButtonClass}
                onClick={() => onToggle(pokemon.id)}
              >
                Remove
              </button>
            </li>
          ) : (
            <li key={`empty-${index}`}>
              <button
                type="button"
                onClick={goToPicker}
                className="h-full min-h-56 w-full rounded-2xl border-2 border-dashed border-[#BAC4B0] font-semibold"
              >
                + Empty slot
              </button>
            </li>
          )
        )}
      </ul>

      <TeamAnalysis members={members} />

      <section id="picker" className={`${boxClass} space-y-3`}>
        <h2 className="text-lg font-bold">Pick a Pokémon</h2>
        {isFull && <p>Your team is full. Remove a member to add another.</p>}
        <input
          type="search"
          aria-label="Search Pokémon to add"
          placeholder="Search by name"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full rounded-lg border border-[#BAC4B0] bg-white px-3 py-2"
        />
        <div className="grid max-h-80 grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-4">
          {choices.map((pokemon) => (
            <button
              key={pokemon.id}
              type="button"
              disabled={isFull}
              onClick={() => onToggle(pokemon.id)}
              className="rounded-lg bg-[#2D6A4F] px-3 py-2 text-sm font-semibold text-white disabled:opacity-40"
            >
              + {pokemon.name}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}