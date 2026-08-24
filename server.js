require("dotenv").config();
const path = require("path");
const express = require("express");
const { quotes, synonyms } = require("./data/quotes");
const { getAIQuote } = require("./services/aiQuote");
const { getBackgroundImage } = require("./services/imageService");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

/* ---------- Curated-list fallback matching (used only if AI is unavailable) ---------- */
const wordToTopic = new Map();
for (const q of quotes) {
  for (const tag of q.tags) wordToTopic.set(tag, tag);
}
for (const [topic, words] of Object.entries(synonyms)) {
  for (const w of words) if (!wordToTopic.has(w)) wordToTopic.set(w, topic);
}

function normalize(str) {
  return String(str || "").toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "");
}

function findCuratedPool(rawInput) {
  const input = normalize(rawInput);
  if (!input) return [];

  let topic = wordToTopic.get(input);
  if (!topic && input.endsWith("s")) topic = wordToTopic.get(input.slice(0, -1));
  if (!topic) topic = wordToTopic.get(input + "s");
  if (topic) {
    const pool = quotes.filter((q) => q.tags.includes(topic));
    if (pool.length) return pool;
  }

  const inputWords = input.split(/\s+/).filter(Boolean);
  const overlap = quotes.filter((q) => q.tags.some((tag) => inputWords.includes(tag)));
  if (overlap.length) return overlap;

  if (input.length >= 4) {
    const loose = quotes.filter((q) => {
      const haystack = [q.author, ...q.tags].join(" ").toLowerCase();
      return haystack.includes(input) || q.tags.some((tag) => tag.includes(input) || input.includes(tag));
    });
    if (loose.length) return loose;
  }
  return [];
}

function createOriginalReflection(rawInput) {
  const topic = normalize(rawInput).slice(0, 80) || "this";
  const displayTopic = String(rawInput).trim().replace(/\s+/g, " ").slice(0, 80);

  return {
    id: `original-${topic.replace(/\s+/g, "-")}`,
    text: `“${displayTopic}” is worth sitting with; every honest question it raises is a place to begin.`,
    author: "Commonplace",
    source: "Original reflection",
    tags: [topic],
    imageQuery: topic,
    mood: "minimal",
    isOriginal: true
  };
}

app.get("/api/topics", (req, res) => {
  const topics = [...new Set(quotes.flatMap((q) => q.tags))].sort();
  res.json({ topics });
});

app.get("/api/quote", async (req, res) => {
  const { topic, exclude } = req.query;

  if (!topic || !normalize(topic)) {
    return res.status(400).json({
      error: "missing_topic",
      message: "Enter a word or short phrase to find a quote."
    });
  }

  const excludeTexts = String(req.query.excludeTexts || "")
    .split("|||")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 6);

  let quote = null;
  let usedAI = false;

  // 1. Try live AI lookup first (this is the primary path the app is built around)
  const aiResult = await getAIQuote(topic, { excludeTexts });
  if (aiResult && !aiResult.unavailable) {
    quote = aiResult;
    usedAI = true;
  }

  // 2. Fall back to the hand-verified curated list if the AI has no key
  //    configured, declined (couldn't verify anything), or errored.
  if (!quote) {
    const excludeIds = new Set(String(exclude || "").split(",").filter(Boolean));
    const pool = findCuratedPool(topic);
    let candidates = pool.filter((q) => !excludeIds.has(q.id));
    if (!candidates.length) candidates = pool;
    if (candidates.length) {
      quote = candidates[Math.floor(Math.random() * candidates.length)];
    }
  }

  // Any valid word or short phrase should still receive a meaningful response.
  // It is explicitly labelled so an original reflection is never presented as
  // a verified, attributed quotation.
  if (!quote) {
    quote = createOriginalReflection(topic);
  }

  if (!quote) {
    return res.status(404).json({
      error: "not_found",
      message:
        "No quote could be verified for that word. Try another word, like love, courage, growth, or healing."
    });
  }

  const image = await getBackgroundImage(quote.imageQuery || quote.tags[0] || topic);

  res.json({ quote, image, source: usedAI ? "ai" : "curated" });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Commonplace running at http://localhost:${PORT}`);
  if (!process.env.GROQ_API_KEY) {
    console.log(
      "Note: ANTHROPIC_API_KEY is not set — quotes will come from the built-in curated list instead of live AI lookup."
    );
  }
  if (!process.env.PEXELS_API_KEY && !process.env.UNSPLASH_ACCESS_KEY) {
    console.log(
      "Note: PEXELS_API_KEY is not set — backgrounds will use keyless Picsum photos instead of topic-matched Pexels photos."
    );
  }
});
