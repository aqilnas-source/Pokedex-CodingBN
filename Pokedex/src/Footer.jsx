export default function Footer() {
  return (
    <footer className="border-t border-[#BAC4B0] bg-[#F0F4EB]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-sm text-[#4F5D54] sm:px-6">
        <p>Kanto Pokédex · CodingBN</p>
        <p>
          Data and artwork from{" "}
          <a
            className="font-semibold text-slate-800 underline underline-offset-4 hover:text-[#2D6A4F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A4F]"
            href="https://pokeapi.co/"
            target="_blank"
            rel="noreferrer"
          >
            PokéAPI
          </a>
        </p>
      </div>
    </footer>
  );
}