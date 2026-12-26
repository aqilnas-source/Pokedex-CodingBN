import { useEffect, useState } from "react";
import { typeStyles } from "./TypeBadges.jsx";

export const typeNames = Object.keys(typeStyles);
const statNames = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Attack",
  "special-defense": "Sp. Defense",
  speed: "Speed",
};
const boxClass = "rounded-2xl border border-stone-200 bg-[#fffdf8] p-5 shadow-sm";

export async function loadType(name) {
  const response = await fetch(`https://pokeapi.co/api/v2/type/${name.toLowerCase()}`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  return [name.toLowerCase(), data.damage_relations];
}

export function damageMultiplier(attackType, member, chart) {
  let multiplier = 1;
  member.type.split(" / ").forEach((type) => {
    const relations = chart[type.toLowerCase()];
    const has = (list) => list.some((item) => item.name === attackType.toLowerCase());
    if (has(relations.double_damage_from)) multiplier *= 2;
    if (has(relations.half_damage_from)) multiplier *= 0.5;
    if (has(relations.no_damage_from)) multiplier *= 0;
  });
  return multiplier;
}

export default function TeamAnalysis({ members }) {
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

  if (members.length === 0) {
    return <p className={boxClass}>Add a Pokémon to see your team analysis.</p>;
  }

  if (!chart) {
    return <p className={boxClass}>{error || "Loading type data…"}</p>;
  }

  const average = (getValue) =>
    Math.round(members.reduce((sum, member) => sum + getValue(member), 0) / members.length);

  const averageTotal = average((member) =>
    Object.values(member.stats).reduce((sum, value) => sum + value, 0)
  );

  const covered = typeNames.filter((defender) =>
    members.some((member) =>
      member.type.split(" / ").some((type) =>
        chart[type.toLowerCase()].double_damage_to.some(
          (item) => item.name === defender.toLowerCase()
        )
      )
    )
  );
  const uncovered = typeNames.filter((type) => !covered.includes(type));

  const shared = typeNames
    .map((type) => ({
      type,
      count: members.filter((member) => damageMultiplier(type, member, chart) > 1).length,
    }))
    .filter((item) => item.count >= 2);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <section className={boxClass}>
        <h2 className="text-lg font-bold">Team summary</h2>
        <p>Members: {members.map((member) => member.name).join(", ")}</p>
        <p>Average base stat total: {averageTotal}</p>
        <p>Super-effective coverage: {covered.length} of 18</p>
        <p>Shared weaknesses: {shared.length}</p>
      </section>

      <section className={boxClass}>
        <h2 className="text-lg font-bold">Average base stats</h2>
        {Object.entries(statNames).map(([key, label]) => (
          <p key={key} className="flex justify-between">
            <span>{label}</span>
            <span className="font-semibold">{average((member) => member.stats[key])}</span>
          </p>
        ))}
      </section>

      <section className={boxClass}>
        <h2 className="text-lg font-bold">Super-effective coverage</h2>
        <p className="mt-2 font-semibold">Covered ({covered.length})</p>
        <p>{covered.join(", ") || "None"}</p>
        <p className="mt-2 font-semibold">Uncovered ({uncovered.length})</p>
        <p>{uncovered.join(", ") || "None"}</p>
      </section>

      <section className={boxClass}>
        <h2 className="text-lg font-bold">Shared weaknesses</h2>
        {shared.length === 0 && <p>None</p>}
        {shared.map((item) => (
          <p key={item.type}>
            {item.type}: {item.count} members
          </p>
        ))}
      </section>
    </div>
  );
}