import { useState, useEffect, useCallback } from 'react';

const MAX_POKEMON = 151;
const primaryButtonClass =
  'rounded-lg bg-[#2D6A4F] px-4 py-3 font-semibold text-white hover:bg-[#24563F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B261F]';

export default function QuizPage() {
  const [options, setOptions] = useState([]);
  const [answer, setAnswer] = useState(null);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  const generateRound = useCallback(async () => {
    setLoading(true);
    setSelected(null);

    const ids = new Set();
    while (ids.size < 4) {
      ids.add(Math.floor(Math.random() * MAX_POKEMON) + 1);
    }

    try {
      const responses = await Promise.all(
        [...ids].map((id) =>
          fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((res) => res.json())
        )
      );

      const formatted = responses.map((p) => ({
        id: p.id,
        name: p.name,
        sprite: p.sprites.other['official-artwork'].front_default,
        types: p.types.map((t) => t.type.name),
      }));

      setOptions(formatted);
      setAnswer(formatted[Math.floor(Math.random() * formatted.length)]);
    } catch (error) {
      console.error('Failed to fetch Pokémon:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    generateRound();
  }, [generateRound]);

  const handleGuess = (pokemon) => {
    if (selected) return;
    setSelected(pokemon);
    if (pokemon.id === answer.id) {
      setScore((prev) => prev + 1);
    }
  };

  if (loading || !answer) {
    return <main className="flex-1 p-8 text-center font-bold">Loading Pokémon...</main>;
  }

  return (
    <main className="mx-auto w-full max-w-md flex-1 px-4 py-8">
      <div className="rounded-2xl border border-[#BAC4B0] bg-[#F0F4EB] p-6 text-center shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-sm font-semibold uppercase tracking-wider text-[#4F5D54]">
            Who’s That Pokémon?
          </h1>
          <span className="rounded-full bg-[#2D6A4F] px-3 py-1 text-sm font-bold text-white">
            Score: {score}
          </span>
        </div>

        <div className="mb-6 flex h-56 items-center justify-center rounded-xl border border-[#BAC4B0] bg-[#DDE3D6] p-6">
          <img
            src={answer.sprite}
            alt="Mystery Pokémon"
            className={`h-44 w-44 select-none object-contain transition-all duration-500 ${
              selected ? 'scale-105' : 'brightness-0'
            }`}
          />
        </div>

        <div className="mb-6 grid grid-cols-2 gap-3">
          {options.map((pokemon) => {
            const isCorrect = pokemon.id === answer.id;
            const isPicked = selected?.id === pokemon.id;

            let btnStyle = primaryButtonClass;
            if (selected) {
              const base = 'rounded-lg px-4 py-3 font-semibold text-white';
              if (isCorrect) btnStyle = `${base} bg-[#2D6A4F] ring-4 ring-[#1B261F]`;
              else if (isPicked) btnStyle = `${base} bg-[#B56576]`;
              else btnStyle = `${base} bg-[#4F5D54] opacity-50`;
            }

            return (
              <button
                key={pokemon.id}
                type="button"
                onClick={() => handleGuess(pokemon)}
                disabled={!!selected}
                className={`capitalize transition ${btnStyle}`}
              >
                {pokemon.name}
              </button>
            );
          })}
        </div>

        {selected && (
          <div className="space-y-3">
            <p className="text-lg font-bold capitalize">
              {selected.id === answer.id
                ? `Correct! It's ${answer.name}!`
                : `Wrong! It was ${answer.name}.`}
            </p>
            <button type="button" onClick={generateRound} className={`w-full ${primaryButtonClass}`}>
              Next Pokémon
            </button>
          </div>
        )}
      </div>
    </main>
  );
}