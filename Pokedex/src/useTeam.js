import { useEffect, useState } from "react";

export const MAX_TEAM_SIZE = 6;
const TEAM_KEY = "pokedex.team.v1";

function loadTeam() {
  try {
    const saved = JSON.parse(localStorage.getItem(TEAM_KEY));
    if (!Array.isArray(saved)) return [];
    const ids = saved.filter((id) => Number.isInteger(id));
    return [...new Set(ids)].slice(0, MAX_TEAM_SIZE);
  } catch {
    return [];
  }
}

export default function useTeam() {
  const [teamIds, setTeamIds] = useState(loadTeam);

  useEffect(() => {
    try {
      localStorage.setItem(TEAM_KEY, JSON.stringify(teamIds));
    } catch {
      return;
    }
  }, [teamIds]);

  function toggleMember(id) {
    setTeamIds((current) => {
      if (current.includes(id)) {
        return current.filter((memberId) => memberId !== id);
      }
      if (current.length >= MAX_TEAM_SIZE) return current;
      return [...current, id];
    });
  }

  function clearTeam() {
    if (window.confirm("Remove every Pokémon from your team?")) {
      setTeamIds([]);
    }
  }

  return { teamIds, toggleMember, clearTeam };
}