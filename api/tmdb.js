const TMDB_BASE = "https://api.themoviedb.org/3";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ status_message: "Method not allowed" });
  }

  const apiKey =
    process.env.TMDB_API_KEY ||
    process.env.VITE_TMDB_API_KEY ||
    process.env.VITE_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      status_message: "Server is missing TMDB_API_KEY",
    });
  }

  const endpoint = String(req.query.endpoint || "");
  if (!endpoint || endpoint.includes("://")) {
    return res.status(400).json({ status_message: "Invalid endpoint" });
  }

  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const url = new URL(`${TMDB_BASE}${path}`);

  Object.entries(req.query).forEach(([key, value]) => {
    if (key === "endpoint" || value == null) return;
    if (Array.isArray(value)) {
      value.forEach((item) => url.searchParams.append(key, String(item)));
    } else {
      url.searchParams.set(key, String(value));
    }
  });
  url.searchParams.set("api_key", apiKey);

  try {
    const tmdbRes = await fetch(url);
    const text = await tmdbRes.text();
    res.status(tmdbRes.status);
    res.setHeader("content-type", "application/json; charset=utf-8");
    return res.send(text);
  } catch {
    return res.status(502).json({ status_message: "TMDB request failed" });
  }
}
