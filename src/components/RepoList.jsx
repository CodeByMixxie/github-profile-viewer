import RepoCard from "./RepoCard";

export default function RepoList({ repos }) {
  if (repos.length === 0) return <p>No public repos yet 🌱</p>;

  const top = repos
    .filter((r) => !r.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 3);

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
      <h2>All Repos ({repos.length})</h2>
      <div className="grid">
        {repos.map((r) => <RepoCard key={r.id} repo={r} />)}
      </div>
    </>
  );
}