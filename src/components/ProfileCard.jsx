export default function ProfileCard({ user }) {
  return (
    <div className="card">
      <img src={user.avatar_url} alt={`${user.login}'s avatar`} />
      <h2>{user.name || user.login}</h2>
      <a href={user.html_url} target="_blank" rel="noreferrer">@{user.login}</a>
      {user.bio && <p>{user.bio}</p>}
      {user.location && <p>📍 {user.location}</p>}
      <p>
        {user.followers} followers · {user.following} following ·{" "}
        {user.public_repos} repos
      </p>
    </div>
  );
}