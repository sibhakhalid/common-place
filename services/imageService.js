/**
 * Looks up a real photograph matching a topic/mood, for use as the card's
 * background. Uses Pexels or Unsplash when one of their API keys is configured.
 * Both providers are searched with the quote's image query so every new quote
 * receives a relevant, fresh photograph.
 */

async function getBackgroundImage(query) {
  const pexelsKey = process.env.PEXELS_API_KEY;
  const unsplashKey = process.env.UNSPLASH_ACCESS_KEY;
  const searchQuery = String(query || "inspiring nature").trim().slice(0, 80);

  if (pexelsKey) {
    try {
      const res = await fetch(
        `https://api.pexels.com/v1/search?query=${encodeURIComponent(searchQuery)}&orientation=portrait&per_page=15`,
        { headers: { Authorization: pexelsKey } }
      );
      if (res.ok) {
        const data = await res.json();
        const photos = data.photos || [];
        if (photos.length) {
          const pick = photos[Math.floor(Math.random() * photos.length)];
          return {
            url: pick.src.large2x || pick.src.large,
            credit: pick.photographer,
            creditUrl: pick.photographer_url,
            source: "Pexels"
          };
        }
      } else {
        console.error("Pexels API error:", res.status, await res.text());
      }
    } catch (err) {
      console.error("Pexels lookup failed:", err.message);
    }
  }

  if (unsplashKey) {
    try {
      const res = await fetch(
        `https://api.unsplash.com/search/photos?query=${encodeURIComponent(searchQuery)}&orientation=portrait&per_page=15&order_by=relevant`,
        { headers: { Authorization: `Client-ID ${unsplashKey}` } }
      );
      if (res.ok) {
        const data = await res.json();
        const photos = data.results || [];
        if (photos.length) {
          const pick = photos[Math.floor(Math.random() * photos.length)];
          return {
            url: pick.urls.regular,
            credit: pick.user?.name || "Unsplash photographer",
            creditUrl: pick.user?.links?.html || pick.links?.html,
            source: "Unsplash"
          };
        }
      } else {
        console.error("Unsplash API error:", res.status, await res.text());
      }
    } catch (err) {
      console.error("Unsplash lookup failed:", err.message);
    }
  }

  return null;
}

module.exports = { getBackgroundImage };
