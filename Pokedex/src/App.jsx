import { useState } from "react";
import { Route, Routes } from "react-router";
import Footer from "./Footer.jsx";
import Header from "./Header.jsx";
import PokemonCard from "./PokemonCard.jsx";
import PokemonDetails from "./PokemonDetails.jsx";
import PokemonPage, { MissingPage } from "./PokemonPage.jsx";
import ComparePage from "./ComparePage.jsx";
import QuizPage from "./QuizPage.jsx";
import TeamPage from "./TeamPage.jsx";
import TeamSummary from "./TeamSummary.jsx";
import TrainerNote from "./TrainerNote.jsx";
import { typeStyles } from "./TypeBadges.jsx";
import usePokemon from "./pokemon.js";
import useTeam, { MAX_TEAM_SIZE } from "./useTeam.js";

const pokemonTypes = Object.keys(typeStyles);
const PAGE_SIZE = 12;
const pageButtonClass =
  "rounded-lg bg-[#2D6A4F] px-3 py-2 text-sm font-semibold text-white hover:bg-[#24563F] disabled:opacity-40";
const fieldClass =
  "w-full rounded-lg border border-[#BAC4B0] bg-[#F0F4EB] px-3 py-2 text-sm text-[#1B261F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A4F]";

export default function App() {
  const { roster, error } = usePokemon();
  const { teamIds, toggleMember, clearTeam } = useTeam();
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [openPokemonId, setOpenPokemonId] = useState(null);
  const [page, setPage] = useState(1);

  const teamMembers = roster.filter((pokemon) => teamIds.includes(pokemon.id));
  const searchText = search.trim().toLowerCase();
  const matchingPokemon = roster.filter((pokemon) => {
    const matchesSearch =
      pokemon.name.toLowerCase().includes(searchText) ||
      (/^\d+$/.test(searchText) && pokemon.id === Number(searchText));
    const matchesType =
      selectedType === "" || pokemon.type.split(" / ").includes(selectedType);
    return matchesSearch && matchesType;
  });

  const totalPages = Math.ceil(matchingPokemon.length / PAGE_SIZE);
  const pagePokemon = matchingPokemon.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const pageNumbers = [];
  for (let number = 1; number <= totalPages; number++) {
    pageNumbers.push(number);
  }

  function goToPage(number) {
    setPage(number);
    document.getElementById("roster").scrollIntoView();
  }

  function clearFilters() {
    setPage(1);
    setSearch("");
    setSelectedType("");
  }

  const rosterPage = (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-6">
      <section className="space-y-2">
        <h1 className="text-4xl font-black tracking-tight text-[#1B261F] sm:text-5xl">
          Kanto Pokédex
        </h1>
        <p className="max-w-2xl text-[#4F5D54]">
          Browse the roster, check live facts, and build a team.
        </p>
      </section>

      <section id="roster" className="space-y-5">
        <div className="rounded-2xl border border-[#BAC4B0] bg-[#F0F4EB] p-5 shadow-sm">
          <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_200px_auto] md:items-end">
            <label className="grid gap-1.5 text-sm font-semibold text-[#4F5D54]">
              Search by name or number
              <input
                type="search"
                className={fieldClass}
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Try Pikachu"
              />
            </label>

            <label className="grid gap-1.5 text-sm font-semibold text-[#4F5D54]">
              Pokémon type
              <select
                className={fieldClass}
                value={selectedType}
                onChange={(event) => {
                  setSelectedType(event.target.value);
                  setPage(1);
                }}
              >
                <option value="">All Types</option>
                {pokemonTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              className="rounded-lg border border-[#BAC4B0] bg-[#F0F4EB] px-4 py-2 text-sm font-semibold text-[#1B261F] hover:bg-[#DDE3D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A4F]"
              onClick={clearFilters}
            >
              Clear filters
            </button>
          </div>
        </div>

        <TeamSummary
          members={teamMembers}
          onRemove={toggleMember}
          onClear={clearTeam}
        />

        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-2xl font-bold tracking-tight text-[#1B261F]">
            Pokémon roster
          </h2>
          <p role="status" className="text-sm text-[#4F5D54]">
            {matchingPokemon.length} Pokémon found
          </p>
        </div>

        {totalPages > 1 && (
          <nav aria-label="Pagination" className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              className={pageButtonClass}
              disabled={page === 1}
              onClick={() => goToPage(page - 1)}
            >
              Prev
            </button>

            {pageNumbers.map((number) => (
              <button
                key={number}
                type="button"
                className={pageButtonClass}
                disabled={page === number}
                onClick={() => goToPage(number)}
              >
                {number}
              </button>
            ))}

            <button
              type="button"
              className={pageButtonClass}
              disabled={page === totalPages}
              onClick={() => goToPage(page + 1)}
            >
              Next
            </button>
          </nav>
        )}

        {matchingPokemon.length === 0 ? (
          <p className="rounded-2xl border border-[#BAC4B0] bg-[#F0F4EB] p-6 text-[#4F5D54]">
            No Pokémon match your filters.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pagePokemon.map((pokemon) => (
              <PokemonCard
                key={pokemon.id}
                pokemon={pokemon}
                selected={teamIds.includes(pokemon.id)}
                onTeamToggle={toggleMember}
                teamFull={teamIds.length >= MAX_TEAM_SIZE}
                Details={PokemonDetails}
                open={openPokemonId === pokemon.id}
                onToggle={() =>
                  setOpenPokemonId((openId) =>
                    openId === pokemon.id ? null : pokemon.id
                  )
                }
              />
            ))}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight text-[#1B261F]">
          Trainer note
        </h2>
        <TrainerNote roster={roster} />
      </section>
    </main>
  );

  if (roster.length === 0) {
    return <p className="p-8">{error || "Loading Pokémon…"}</p>;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#DDE3D6] text-[#1B261F]">
      <Header teamCount={teamIds.length} />
      <Routes>
        <Route path="/" element={rosterPage} />
        <Route path="/pokemon/:id" element={<PokemonPage roster={roster} />} />
        <Route
          path="/team"
          element={
            <TeamPage
              roster={roster}
              members={teamMembers}
              onToggle={toggleMember}
              onClear={clearTeam}
            />
          }
        />
        <Route path="/compare" element={<ComparePage roster={roster} />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="*" element={<MissingPage title="Page not found" />} />
      </Routes>
      <Footer />
    </div>
  );
}