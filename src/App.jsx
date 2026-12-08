import { useState } from "react";
import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchUser(username) {
    setLoading(true);
    setError("");
    setUser(null);
    try {
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}`
      );
      if (res.status === 404) throw new Error("User not found 👻");
      if (res.status === 403 || res.status === 429)
        throw new Error("Rate limit hit, try again later ⏳");
      if (!res.ok) throw new Error("Something went wrong");
      setUser(await res.json());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>GitHub Profile Viewer</h1>
      <SearchBar onSearch={searchUser} loading={loading} />
      {error && <p role="alert">{error}</p>}
      {user && <ProfileCard user={user} />}
    </main>
  );
}