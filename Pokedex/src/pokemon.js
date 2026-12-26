import { useEffect, useState } from "react";

export function artworkUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

const capitalize = (word) => word[0].toUpperCase() + word.slice(1);

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function loadPokemon(item) {
  const p = await getJson(item.url);
  const species = await getJson(p.species.url);
  const entry = species.flavor_text_entries.find((e) => e.language.name === "en");
  const name = species.names.find((n) => n.language.name === "en")?.name;
  const type = p.types.map((t) => capitalize(t.type.name)).join(" / ");

  return {
    id: p.id,
    name: name ?? capitalize(p.name),
    type,
    moves: p.moves
      .filter((m) =>
        m.version_group_details.some((d) => d.move_learn_method.name === "level-up")
      )
      .map((m) => m.move.name.split("-").map(capitalize).join(" "))
      .sort(),
    stats: Object.fromEntries(p.stats.map((s) => [s.stat.name, s.base_stat])),
    description:
      entry?.flavor_text.replace(/\s+/g, " ") ?? `A ${type}-type Pokémon.`,
  };
}

export default function usePokemon() {
  const [roster, setRoster] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const list = await getJson("https://pokeapi.co/api/v2/pokemon?limit=151");
        setRoster(await Promise.all(list.results.map(loadPokemon)));
      } catch {
        setError("Could not load Pokémon. Please refresh.");
      }
    }
    load();
  }, []);

  return { roster, error };
}