const ALLOWED_MOODS = [
  "warm", "romantic", "earthy", "bold", "serene",
  "melancholic", "hopeful", "mystic", "fiery", "minimal"
];

const SYSTEM_PROMPT = `You are a research-grade quotation librarian. A user gives you a single word or short phrase (a feeling or theme). Your job is to return ONE real quote by a real, named person that relates to that theme.

Hard rules — follow all of them:
1. Never invent a quote. Never invent, guess, or "clean up" an author's name.
2. Only return a quote you are genuinely confident is authentic and correctly attributed — the kind you could defend to a fact-checker.
3. Do NOT use quotes that are famous internet misattributions, even if commonly repeated. For example, do not attribute "Be the change you wish to see in the world" to Gandhi, do not attribute the "insanity" definition to Einstein, and do not attribute "It is not the strongest of the species that survives" to Darwin — these and quotes like them are not reliably verifiable and must be avoided.
4. If you know the original book, speech, letter, or interview the line comes from, include it in "source". If you are not confident of the exact primary source, set "source" to null — never fabricate a plausible-sounding source.
5. If you cannot think of a quote you're genuinely confident about for this theme, return {"found": false} rather than guessing.
6. Prefer quotes that are not extremely long (roughly under 220 characters) so they read well on a card.

Respond with ONLY raw JSON, no markdown fences, no commentary, matching exactly one of these shapes:

{"found": true, "text": "...", "author": "...", "source": "..." or null, "topic": "one lowercase word capturing the theme", "imageQuery": "2-5 English words describing a safe, literal photograph that visually fits this quote", "mood": "one of: ${ALLOWED_MOODS.join(", ")}"}

{"found": false}`;

/**
 * Ask Groq for a real, attributed quote matching the given topic.
 * Returns a normalized quote object, or null if unavailable/unverified.
 */
async function getAIQuote(topic, { excludeTexts = [] } = {}) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return { unavailable: true };

  const model = process.env.GROQ_MODEL || "openai/gpt-oss-20b";

  let userMsg = `Theme: "${topic}"`;
  if (excludeTexts.length) {
    userMsg += `\n\nDo not reuse any of these quotes already shown to this user:\n${excludeTexts
      .map((t) => `- ${t}`)
      .join("\n")}`;
  }

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        max_tokens: 400,
        temperature: 0.5,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userMsg }
        ]
      })
    });

    if (!response.ok) {
      console.error("Groq API error:", response.status, await response.text());
      return null;
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    if (!content) return null;

    const cleaned = content.trim().replace(/^```json\s*|```$/g, "");
    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch (e) {
      console.error("Failed to parse AI quote JSON:", cleaned);
      return null;
    }

    if (!parsed.found) return null;
    if (!parsed.text || !parsed.author) return null;

    const mood = ALLOWED_MOODS.includes(parsed.mood) ? parsed.mood : "minimal";
    const topicTag = (parsed.topic || topic).toLowerCase().trim().slice(0, 24);

    return {
      id: `ai-${hash(parsed.text + parsed.author)}`,
      text: String(parsed.text).trim(),
      author: String(parsed.author).trim(),
      source: parsed.source ? String(parsed.source).trim() : null,
      tags: [topicTag],
      imageQuery: sanitizeImageQuery(parsed.imageQuery, topicTag),
      mood,
      aiGenerated: true
    };
  } catch (err) {
    console.error("AI quote lookup failed:", err.message);
    return null;
  }
}

function sanitizeImageQuery(value, fallback) {
  const query = String(value || fallback)
    .replace(/[^a-zA-Z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
  return query || fallback;
}

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h).toString(36);
}

module.exports = { getAIQuote, ALLOWED_MOODS };
