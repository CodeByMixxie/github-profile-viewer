function timeAgo(date) {
  const mins = Math.floor((Date.now() - new Date(date)) / 60000);
  if (mins < 60) return `${Math.max(mins, 1)}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function describe(e) {
  const repo = e.repo.name;
  switch (e.type) {
    case "PushEvent": return `⬆️ Pushed to ${repo}`;
    case "CreateEvent": return `✨ Created ${e.payload.ref_type} in ${repo}`;
    case "WatchEvent": return `⭐ Starred ${repo}`;
    case "ForkEvent": return `🍴 Forked ${repo}`;
    case "PullRequestEvent": return `🔀 ${e.payload.action} a pull request in ${repo}`;
    case "IssuesEvent": return `🐛 ${e.payload.action} an issue in ${repo}`;
    default: return `📌 Activity in ${repo}`;
  }
}

export default function ActivityFeed({ events }) {
  if (events.length === 0) return null;

  return (
    <>
      <h2>Recent Activity ⚡</h2>
      <ul className="feed">
        {events.slice(0, 8).map((e) => (
          <li key={e.id}>
            <span>{describe(e)}</span>
            <small>{timeAgo(e.created_at)}</small>
          </li>
        ))}
      </ul>
    </>
  );
}