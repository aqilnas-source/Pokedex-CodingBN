import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { damageMultiplier, loadType, typeNames } from "./TeamAnalysis.jsx";
import TypeBadges from "./TypeBadges.jsx";
import { artworkUrl } from "./pokemon.js";

const boxClass = "rounded-2xl border border-[#BAC4B0] bg-[#F0F4EB] p-4 shadow-sm";
const statNames = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Attack",
  "special-defense": "Sp. Defense",
  speed: "Speed",
};

export default function ComparePage({ roster }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [chart, setChart] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadChart() {
      try {
        const entries = await Promise.all(typeNames.map(loadType));
        setChart(Object.fromEntries(entries));
      } catch {
        setError("Could not load type data. Please refresh.");
      }
    }
    loadChart();
  }, []);

  function findPokemon(key) {
    return roster.find((pokemon) => String(pokemon.id) === searchParams.get(key)) ?? null;
  }

  const first = findPokemon("first");
  const secondChoice = findPokemon("second");
  const second = secondChoice === first ? null : secondChoice;
  const picked = [first, second];

  function setPicked([left, right]) {
    const params = {};
    if (left) params.first = left.id;
    if (right) params.second = right.id;
    setSearchParams(params);
  }

  const isFull = Boolean(first && second);
  const choices = roster.filter(
    (pokemon) =>
      !picked.includes(pokemon) &&
      pokemon.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  function addPokemon(pokemon) {
    setPicked(first ? [first, pokemon] : [pokemon, second]);
  }

  function removePokemon(index) {
    setPicked(picked.map((item, i) => (i === index ? null : item)));
  }

  function clearPicked() {
    if (window.confirm("Remove both Pokémon from the comparison?")) {
      setPicked([null, null]);
    }
  }

  function goToPicker() {
    document.getElementById("picker").scrollIntoView({ behavior: "smooth" });
  }

  function total(pokemon) {
    return Object.values(pokemon.stats).reduce((sum, value) => sum + value, 0);
  }

  function bestHit(attacker, defender) {
    return Math.max(
      ...attacker.type.split(" / ").map((type) => damageMultiplier(type, defender, chart))
    );
  }

  function weaknesses(pokemon) {
    return typeNames.filter((type) => damageMultiplier(type, pokemon, chart) > 1).join(", ");
  }

  function statRow(label, a, b) {
    return (
      <div key={label} className="grid grid-cols-3 border-t border-[#BAC4B0] py-2 text-center">
        <span className={a > b ? "font-black text-[#2D6A4F]" : ""}>{a}</span>
        <span className="text-[#4F5D54]">{label}</span>
        <span className={b > a ? "font-black text-[#2D6A4F]" : ""}>{b}</span>
      </div>
    );
  }

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-4xl font-black tracking-tight">Compare Pokémon</h1>
        {(first || second) && (
          <button
            type="button"
            onClick={clearPicked}
            className="rounded-lg bg-[#B56576] px-3 py-2 text-sm font-semibold text-white hover:bg-[#9C5264]"
          >
            Clear comparison
          </button>
        )}
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {picked.map((pokemon, index) =>
          pokemon ? (
            <li key={pokemon.id} className={`${boxClass} flex flex-col items-center gap-2`}>
              <img src={artworkUrl(pokemon.id)} alt="" className="h-28 w-28 object-contain" />
              <h2 className="font-bold">{pokemon.name}</h2>
              <TypeBadges type={pokemon.type} />
              <button
                type="button"
                onClick={() => removePokemon(index)}
                className="rounded-lg bg-[#B56576] px-3 py-2 text-sm font-semibold text-white"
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

      {isFull && (
        <section className={boxClass}>
          <h2 className="mb-2 text-lg font-bold">Base stats</h2>
          {Object.entries(statNames).map(([key, label]) =>
            statRow(label, first.stats[key], second.stats[key])
          )}
          {statRow("Total", total(first), total(second))}
        </section>
      )}

      {isFull && (
        <section className={`${boxClass} space-y-2`}>
          <h2 className="text-lg font-bold">Type matchup</h2>
          {!chart ? (
            <p>{error || "Loading type data…"}</p>
          ) : (
            <>
              <p>{first.name} hits {second.name} for up to {bestHit(first, second)}× damage.</p>
              <p>{second.name} hits {first.name} for up to {bestHit(second, first)}× damage.</p>
              <p>{first.name} is weak to: {weaknesses(first) || "None"}</p>
              <p>{second.name} is weak to: {weaknesses(second) || "None"}</p>
            </>
          )}
        </section>
      )}

      {isFull && (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {picked.map((pokemon) => (
            <div key={pokemon.id} className={boxClass}>
              <h2 className="mb-2 text-lg font-bold">{pokemon.name}’s attacks</h2>
              <ul className="max-h-64 overflow-y-auto">
                {pokemon.moves.map((move) => (
                  <li key={move} className="border-t border-[#BAC4B0] py-1">
                    {move}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      <section id="picker" className={`${boxClass} space-y-3`}>
        <h2 className="text-lg font-bold">Pick a Pokémon</h2>
        {isFull && <p>Remove one to choose another.</p>}
        <input
          type="search"
          aria-label="Search Pokémon to compare"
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
              onClick={() => addPokemon(pokemon)}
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