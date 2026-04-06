# Movie Explorer

React + Vite app that searches and browses movies using the [TMDB API](https://www.themoviedb.org/documentation/api).

## Setup

```bash
git clone https://github.com/AshtheDeveloper777/Movie_Application.git
cd Movie_Application
npm install
```

Copy `.env.example` to `.env` and set your key from [TMDB API settings](https://www.themoviedb.org/settings/api):

```env
VITE_TMDB_API_KEY=your_key_here
```

```bash
npm run dev
```

## Scripts

| Command        | Description        |
| -------------- | ------------------ |
| `npm run dev`  | Local dev server   |
| `npm run build`| Production build   |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint             |

## Deploy

### GitHub Pages

1. Repo → **Settings** → **Pages**: Source = **GitHub Actions**.
2. Repo → **Settings** → **Secrets and variables** → **Actions** → add secret `VITE_TMDB_API_KEY` (your TMDB key).
3. Push to `main`. Workflow sets `VITE_BASE_PATH=/Movie_Application/` for the project URL.

### Vercel / Netlify

Use the default base path `/` (do not set `VITE_BASE_PATH`).

- For Vercel (recommended): add `TMDB_API_KEY` in project environment variables.
- The app uses `/api/tmdb` serverless proxy in production, so it works across devices and keeps key server-side.
- For local `npm run dev`, use `.env` with `VITE_TMDB_API_KEY`.

## Push this folder to GitHub

From this directory (not the parent Desktop folder):

```bash
git init
git add .
git commit -m "Initial commit: Movie Explorer"
git branch -M main
git remote add origin https://github.com/AshtheDeveloper777/Movie_Application.git
git push -u origin main
```

If the remote already has a README commit, use `git pull origin main --rebase` once, then push.
