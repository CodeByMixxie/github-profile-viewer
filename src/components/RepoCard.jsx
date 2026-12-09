export default function RepoCard({ repo }) {
  return (
    <div className="repo">
      <a href={repo.html_url} target="_blank" rel="noreferrer">{repo.name}</a>
      <p>{repo.description || "No description"}</p>
      <small>
        {repo.language || "Unknown"} · ⭐ {repo.stargazers_count} · 🍴 {repo.forks_count}
      </small>
    </div>
  );
}