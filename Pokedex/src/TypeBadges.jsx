export const typeStyles = {
  Bug: "border-lime-200 bg-lime-100 text-lime-900",
  Dark: "border-neutral-700 bg-neutral-800 text-white",
  Dragon: "border-violet-200 bg-violet-100 text-violet-900",
  Electric: "border-amber-200 bg-amber-100 text-amber-950",
  Fairy: "border-pink-200 bg-pink-100 text-pink-900",
  Fighting: "border-red-200 bg-red-100 text-red-900",
  Fire: "border-orange-200 bg-orange-100 text-orange-900",
  Flying: "border-indigo-200 bg-indigo-50 text-indigo-900",
  Ghost: "border-purple-200 bg-purple-100 text-purple-900",
  Grass: "border-emerald-200 bg-emerald-100 text-emerald-900",
  Ground: "border-yellow-200 bg-yellow-100 text-yellow-900",
  Ice: "border-cyan-200 bg-cyan-100 text-cyan-900",
  Normal: "border-stone-200 bg-stone-100 text-stone-800",
  Poison: "border-fuchsia-200 bg-fuchsia-100 text-fuchsia-900",
  Psychic: "border-rose-200 bg-rose-100 text-rose-900",
  Rock: "border-stone-400 bg-stone-300 text-stone-900",
  Steel: "border-slate-300 bg-slate-200 text-slate-900",
  Water: "border-sky-200 bg-sky-100 text-sky-900",
};

export default function TypeBadges({ type }) {
  const types = type.split(" / ");

  return (
    <div className="flex flex-wrap gap-1.5">
      {types.map((name) => (
        <span
          key={name}
          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
            typeStyles[name] ?? "border-stone-200 bg-stone-100 text-stone-800"
          }`}
        >
          {name}
        </span>
      ))}
    </div>
  );
}