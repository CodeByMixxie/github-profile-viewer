# GitHub Profile Viewer

Search any GitHub username and explore their profile, repos, languages and recent activity.

Live demo: https://github-profile-viewer-lake.vercel.app

## Features
- Profile search with error and rate limit handling
- Repo list with filter by name and language, hide forks, and sort by stars, forks, last updated or name
- Top repos highlights
- Language chart (repos by primary language)
- Recent public activity feed
- Dev personality card (simple rule-based traits)
- Light and dark mode, remembered between visits

## Tech Stack
React, Vite, Recharts, GitHub REST API

## Run Locally
    npm install
    npm run dev

## Notes
- Uses GitHub's unauthenticated API (60 requests per hour). For more, create a personal access token and put it in `.env.local` as `VITE_GITHUB_TOKEN`.
- Loads up to 100 repos per user and only recent public activity.
- GitHub doesn't expose repo views publicly, so sorting uses stars, forks and last updated.

## Future Improvements
- Serverless proxy to keep an API token private
- Compare two profiles side by side
- Shareable profile URLs
