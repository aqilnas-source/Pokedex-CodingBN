import { Link, useLocation, useParams } from "react-router";
import PokemonDetails from "./PokemonDetails.jsx";
import TypeBadges from "./TypeBadges.jsx";
import { artworkUrl } from "./pokemon.js";

const textLinkClass =
  "inline-flex items-center gap-2 text-sm font-semibold text-stone-700 underline-offset-4 hover:text-red-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400";

export default function PokemonPage({ roster }) {
  const { id } = useParams();
  const { state } = useLocation();
  const pokemon = roster.find((item) => String(item.id) === id);

  if (!pokemon) {
    return <MissingPage title="Pokémon not found" />;
  }

  const index = roster.indexOf(pokemon);
  const previous = roster[index - 1];
  const next = roster[index + 1];

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 underline-offset-4 hover:text-red-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
      >
        <span aria-hidden="true">←</span> Back to roster
      </Link>

      <article className="mt-5 grid gap-6 rounded-2xl border border-stone-200 bg-[#fffdf8] p-5 shadow-sm sm:p-8 md:grid-cols-[1fr_1.2fr]">
        <div className="flex items-center justify-center rounded-xl bg-[#f4efe4] p-6">
          <img
            src={artworkUrl(pokemon.id)}
            alt=""
            className="h-56 w-56 max-w-full object-contain sm:h-64 sm:w-64"
          />
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold tabular-nums text-stone-600">
              #{String(pokemon.id).padStart(3, "0")}
            </span>
            <TypeBadges type={pokemon.type} />
          </div>

          <div>
            <h1 className="text-4xl font-black tracking-tight text-slate-900">
              {pokemon.name}
            </h1>
            <p className="mt-1 text-stone-600">{pokemon.description}</p>
          </div>

          <PokemonDetails key={pokemon.id} id={pokemon.id} />
        </div>
      </article>

      <nav
        aria-label="Neighbouring Pokémon"
        className="mt-5 flex flex-wrap justify-between gap-3"
      >
        {previous && (
          <Link to={`/pokemon/${previous.id}`} state={state} className={textLinkClass}>
            <span aria-hidden="true">←</span> Previous Pokémon: {previous.name}
          </Link>
        )}
        {next && (
          <Link
            to={`/pokemon/${next.id}`}
            state={state}
            className={`${textLinkClass} ml-auto`}
          >
            Next Pokémon: {next.name} <span aria-hidden="true">→</span>
          </Link>
        )}
      </nav>
    </main>
  );
}

export function MissingPage({ title }) {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
      <section className="space-y-4 rounded-2xl border border-stone-200 bg-[#fffdf8] p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
          Kanto Pokédex
        </p>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h1>
        <p className="text-stone-600">
          Head back to the roster to keep browsing.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
        >
          <span aria-hidden="true">←</span> Back to roster
        </Link>
      </section>
    </main>
  );
}