import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import RepoList from "./components/RepoList";
import "./App.css";
import LanguageChart from "./components/LanguageChart";

export default function App() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [repos, setRepos] = useState([]);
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
    try {
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}`
      );
      if (res.status === 404) throw new Error("User not found 👻");
      if (res.status === 403 || res.status === 429)
        throw new Error("Rate limit hit, try again later ⏳");
      if (!res.ok) throw new Error("Something went wrong");
      const userData = await res.json();
      const repoRes = await fetch(
        `https://api.github.com/users/${userData.login}/repos?per_page=100&sort=updated`
      );
      if (!repoRes.ok) throw new Error("Couldn't load repos, try again later ⏳");
      setRepos(await repoRes.json());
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
      {user && <ProfileCard user={user} />}
      {user && <LanguageChart repos={repos} />}
      {user && <RepoList repos={repos} />}
    </main>
  );
}