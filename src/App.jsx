import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import PersonalityCard from "./components/PersonalityCard";
import LanguageChart from "./components/LanguageChart";
import RepoList from "./components/RepoList";
import ActivityFeed from "./components/ActivityFeed";
import "./App.css";

const headers = import.meta.env.VITE_GITHUB_TOKEN
  ? { Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}` }
  : {};

export default function App() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [repos, setRepos] = useState([]);
  const [events, setEvents] = useState([]);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  async function searchUser(username) {
    setLoading(true);
    setError("");
    setUser(null);
    setRepos([]);
    setEvents([]);
    try {
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}`,
        { headers }
      );
      if (res.status === 404) throw new Error("User not found 👻");
      if (res.status === 403 || res.status === 429) {
        const reset = res.headers.get("x-ratelimit-reset");
        const time = reset ? new Date(reset * 1000).toLocaleTimeString() : "a bit";
        throw new Error(`Rate limit hit, try again after ${time} ⏳`);
      }
      if (!res.ok) throw new Error("Something went wrong");
      const userData = await res.json();

      const [repoRes, eventRes] = await Promise.all([
        fetch(
          `https://api.github.com/users/${userData.login}/repos?per_page=100&sort=updated`,
          { headers }
        ),
        fetch(
          `https://api.github.com/users/${userData.login}/events/public?per_page=30`,
          { headers }
        ),
      ]);
      if (!repoRes.ok) throw new Error("Couldn't load repos, try again later ⏳");

      setRepos(await repoRes.json());
      setEvents(eventRes.ok ? await eventRes.json() : []);
      setUser(userData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <button
        className="theme-toggle"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      >
        {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
      </button>
      <h1>GitHub Profile Viewer</h1>
      <SearchBar onSearch={searchUser} loading={loading} />
      {error && <p role="alert">{error}</p>}
      {loading && <p className="hint">Fetching profile... ⏳</p>}
      {!user && !loading && !error && (
        <p className="hint">Try searching a username, like CodeByMixxie 👀</p>
      )}
      {user && <ProfileCard user={user} />}
      {user && <PersonalityCard repos={repos} events={events} />}
      {user && <LanguageChart repos={repos} />}
      {user && <ActivityFeed events={events} />}
      {user && <RepoList repos={repos} />}
      <footer>Built with React + the GitHub API 💚</footer>
    </main>
  );
}