import { NavLink } from "react-router";

const linkClass = ({ isActive }) =>
  `rounded-lg border border-[#2D6A4F] px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6A4F] text-white ${
    isActive ? "bg-[#1B261F]" : "bg-[#2D6A4F] hover:bg-[#24563F]"
  }`;

export default function Header({ teamCount }) {
  return (
    <header className="border-b border-[#BAC4B0] bg-[#F0F4EB]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-4 sm:px-6">
        <span
          aria-hidden="true"
          className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-slate-900 bg-[#F0F4EB]"
        >
          <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-slate-900" />
          <span className="relative h-3 w-3 rounded-full border-2 border-slate-900 bg-red-600" />
        </span>
        <span className="text-lg font-black tracking-tight text-[#1B261F]">
          Kanto Pokédex
        </span>
        <nav aria-label="Main" className="ml-auto flex flex-wrap gap-2">
          <NavLink to="/" end className={linkClass}>Roster</NavLink>
          <NavLink to="/team" className={linkClass}>Team ({teamCount})</NavLink>
          <NavLink to="/compare" className={linkClass}>Compare</NavLink>
          <NavLink to="/quiz" className={linkClass}>Quiz</NavLink>
        </nav>
      </div>
    </header>
  );
}