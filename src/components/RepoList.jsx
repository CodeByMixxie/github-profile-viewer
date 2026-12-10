import { useState } from "react";
import RepoCard from "./RepoCard";

const sorters = {
  stars: (a, b) => b.stargazers_count - a.stargazers_count,
  forks: (a, b) => b.forks_count - a.forks_count,
  updated: (a, b) => new Date(b.pushed_at) - new Date(a.pushed_at),
  name: (a, b) => a.name.localeCompare(b.name),
};

export default function RepoList({ repos }) {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("All");
  const [hideForks, setHideForks] = useState(false);
  const [sortBy, setSortBy] = useState("stars");

  if (repos.length === 0) return <p>No public repos yet 🌱</p>;

  const languages = ["All", ...new Set(repos.map((r) => r.language).filter(Boolean))];

  const top = repos
    .filter((r) => !r.fork)
    .sort(sorters.stars)
    .slice(0, 3);

  const shown = repos
    .filter((r) => r.name.toLowerCase().includes(query.toLowerCase()))
    .filter((r) => language === "All" || r.language === language)
    .filter((r) => !hideForks || !r.fork)
    .sort(sorters[sortBy]);

  return (
    <>
      {top.length > 0 && (
        <>
          <h2>Top Repos ⭐</h2>
          <div className="grid top">
            {top.map((r) => <RepoCard key={r.id} repo={r} />)}
          </div>
        </>
      )}

      <h2>All Repos ({shown.length})</h2>

      <div className="controls">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by name"
          aria-label="Filter by name"
        />
        <select value={language} onChange={(e) => setLanguage(e.target.value)} aria-label="Language">
          {languages.map((l) => <option key={l}>{l}</option>)}
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Sort by">
          <option value="stars">Sort: Stars</option>
          <option value="forks">Sort: Forks</option>
          <option value="updated">Sort: Recently updated</option>
          <option value="name">Sort: Name</option>
        </select>
        <label>
          <input type="checkbox" checked={hideForks} onChange={(e) => setHideForks(e.target.checked)} />
          Hide forks
        </label>
      </div>

      {shown.length === 0 ? (
        <p>No repos match those filters 🔍</p>
      ) : (
        <div className="grid">
          {shown.map((r) => <RepoCard key={r.id} repo={r} />)}
        </div>
      )}
    </>
  );
}