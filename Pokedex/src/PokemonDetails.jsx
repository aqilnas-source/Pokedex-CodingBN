import { useEffect, useState } from "react";

const ENDPOINT = "https://pokeapi.co/api/v2/pokemon";
const buttonClass =
  "rounded-lg border border-[#BAC4B0] bg-[#F0F4EB] px-3 py-1.5 text-sm font-semibold text-[#1B261F] hover:bg-[#DDE3D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A4F]";

export default function PokemonDetails({ id }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function loadDetails() {
      try {
        const response = await fetch(`${ENDPOINT}/${id}/`, { cache: "no-store" });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const result = await response.json();
        if (!ignore) setData(result);
      } catch {
        if (!ignore) setError("Could not load Pokémon details.");
      }
    }

    loadDetails();
    return () => {
      ignore = true;
    };
  }, [id, attempt]);

  function retry() {
    setError("");
    setData(null);
    setAttempt((previous) => previous + 1);
  }

  if (error) {
    return (
      <div className="space-y-2">
        <p role="alert" className="text-sm font-medium text-red-700">
          {error}
        </p>
        <button type="button" onClick={retry} className={buttonClass}>
          Try again
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <p role="status" className="text-sm text-[#4F5D54]">
        Loading Pokémon details…
      </p>
    );
  }

  return (
    <dl className="grid grid-cols-2 gap-3 rounded-xl border border-[#BAC4B0] bg-[#DDE3D6] p-4 text-sm sm:grid-cols-3">
      <div>
        <dt className="font-semibold text-[#4F5D54]">Height</dt>
        <dd className="mt-0.5 font-bold text-[#1B261F]">{data.height / 10} m</dd>
      </div>
      <div>
        <dt className="font-semibold text-[#4F5D54]">Weight</dt>
        <dd className="mt-0.5 font-bold text-[#1B261F]">{data.weight / 10} kg</dd>
      </div>
      <div>
        <dt className="font-semibold text-[#4F5D54]">Primary type</dt>
        <dd className="mt-0.5 font-bold capitalize text-[#1B261F]">
          {data.types[0].type.name}
        </dd>
      </div>
    </dl>
  );
}