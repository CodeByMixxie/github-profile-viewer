function getTraits(repos, events) {
  const traits = [];

  const counts = {};
  repos.forEach((r) => {
    if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
  });
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  if (top) traits.push(`${top[0]} goblin 🧌`);

  if (events.length >= 5) {
    const dates = events.map((e) => new Date(e.created_at));
    const weekend = dates.filter((d) => d.getDay() === 0 || d.getDay() === 6).length;
    const night = dates.filter((d) => d.getHours() >= 22 || d.getHours() < 5).length;
    const morning = dates.filter((d) => d.getHours() >= 5 && d.getHours() < 11).length;

    if (weekend / dates.length > 0.5) traits.push("weekend warrior 🎮");
    if (night / dates.length > 0.4) traits.push("night owl 🦉");
    else if (morning / dates.length > 0.4) traits.push("early bird 🌅");
  }

  const own = repos.filter((r) => !r.fork);
  const stars = own.reduce((sum, r) => sum + r.stargazers_count, 0);
  if (stars >= 100) traits.push("star magnet 🌟");
  if (repos.length >= 30) traits.push("serial starter 🚀");
  if (repos.length > 0 && own.length / repos.length < 0.3) traits.push("fork collector 🍴");

  return traits;
}

export default function PersonalityCard({ repos, events }) {
  const traits = getTraits(repos, events);
  if (traits.length === 0) return null;

  return (
    <div className="personality">
      <h2>Dev Personality 🧬</h2>
      <div className="chips">
        {traits.map((t) => <span key={t} className="chip">{t}</span>)}
      </div>
    </div>
  );
}