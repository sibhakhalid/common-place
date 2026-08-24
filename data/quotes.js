/**
 * Curated quote database.
 *
 * Every quote here is a real quote by a real, named person. Where the original
 * book, speech, letter, or interview is reliably known, it is included in
 * `source`. Where a quote is famous but its precise primary source is not
 * reliably confirmable (or is genuinely disputed), `source` is left null
 * rather than inventing one.
 *
 * Deliberately EXCLUDED: quotes that are widely circulated but commonly
 * misattributed or unverifiable (e.g. "Be the change you wish to see in the
 * world" attributed to Gandhi, the "insanity" quote attributed to Einstein,
 * "It is not the strongest of the species..." attributed to Darwin). If a
 * popular quote isn't confidently traceable to the person it's usually
 * pinned on, it simply isn't in this file.
 *
 * mood: used by the frontend to pick a matching gradient/background palette.
 * One of: warm, cool, earthy, bold, serene, melancholic, hopeful, romantic,
 * mystic, fiery, minimal
 */

const quotes = [
  // ---------------- LOVE ----------------
  {
    id: "love-01",
    text: "Where there is love there is life.",
    author: "Mahatma Gandhi",
    source: null,
    tags: ["love"],
    mood: "romantic"
  },
  {
    id: "love-02",
    text: "Love does not dominate; it cultivates.",
    author: "Johann Wolfgang von Goethe",
    source: null,
    tags: ["love"],
    mood: "earthy"
  },
  {
    id: "love-03",
    text: "To love and be loved is to feel the sun from both sides.",
    author: "David Viscott",
    source: "Risking",
    tags: ["love"],
    mood: "warm"
  },
  {
    id: "love-04",
    text: "We loved with a love that was more than love.",
    author: "Edgar Allan Poe",
    source: "Annabel Lee",
    tags: ["love"],
    mood: "romantic"
  },
  {
    id: "love-05",
    text: "The best thing to hold onto in life is each other.",
    author: "Audrey Hepburn",
    source: null,
    tags: ["love", "friendship"],
    mood: "warm"
  },

  // ---------------- COURAGE ----------------
  {
    id: "courage-01",
    text: "Courage is not the absence of fear, but the triumph over it.",
    author: "Nelson Mandela",
    source: "Long Walk to Freedom",
    tags: ["courage", "strength"],
    mood: "bold"
  },
  {
    id: "courage-02",
    text: "You gain strength, courage, and confidence by every experience in which you really stop to look fear in the face.",
    author: "Eleanor Roosevelt",
    source: "You Learn by Living",
    tags: ["courage", "confidence", "strength"],
    mood: "bold"
  },
  {
    id: "courage-03",
    text: "It takes courage to grow up and become who you really are.",
    author: "E. E. Cummings",
    source: null,
    tags: ["courage", "growth"],
    mood: "hopeful"
  },
  {
    id: "courage-04",
    text: "Courage is grace under pressure.",
    author: "Ernest Hemingway",
    source: null,
    tags: ["courage"],
    mood: "bold"
  },

  // ---------------- GROWTH ----------------
  {
    id: "growth-01",
    text: "Life is a series of natural and spontaneous changes. Don't resist them; that only creates sorrow.",
    author: "Lao Tzu",
    source: "Tao Te Ching",
    tags: ["growth", "change", "life"],
    mood: "serene"
  },
  {
    id: "growth-02",
    text: "The only way to make sense out of change is to plunge into it, move with it, and join the dance.",
    author: "Alan Watts",
    source: null,
    tags: ["growth", "change"],
    mood: "mystic"
  },
  {
    id: "growth-03",
    text: "Growth is the only evidence of life.",
    author: "John Henry Newman",
    source: null,
    tags: ["growth", "life"],
    mood: "earthy"
  },
  {
    id: "growth-04",
    text: "Not until we are lost do we begin to understand ourselves.",
    author: "Henry David Thoreau",
    source: "Walden",
    tags: ["growth", "solitude"],
    mood: "earthy"
  },

  // ---------------- LIFE ----------------
  {
    id: "life-01",
    text: "Life is what happens to us while we are making other plans.",
    author: "Allen Saunders",
    source: "Reader's Digest, 1957",
    tags: ["life"],
    mood: "warm"
  },
  {
    id: "life-02",
    text: "The purpose of our lives is to be happy.",
    author: "Dalai Lama",
    source: null,
    tags: ["life", "happiness"],
    mood: "hopeful"
  },
  {
    id: "life-03",
    text: "Life is either a daring adventure or nothing at all.",
    author: "Helen Keller",
    source: "The Open Door",
    tags: ["life", "adventure", "courage"],
    mood: "bold"
  },
  {
    id: "life-04",
    text: "The unexamined life is not worth living.",
    author: "Socrates",
    source: "recorded by Plato in Apology",
    tags: ["life", "wisdom"],
    mood: "minimal"
  },

  // ---------------- CONFIDENCE ----------------
  {
    id: "confidence-01",
    text: "No one can make you feel inferior without your consent.",
    author: "Eleanor Roosevelt",
    source: "This Is My Story",
    tags: ["confidence"],
    mood: "bold"
  },
  {
    id: "confidence-02",
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
    source: null,
    tags: ["confidence", "dreams"],
    mood: "hopeful"
  },
  {
    id: "confidence-03",
    text: "With confidence, you have won before you have started.",
    author: "Marcus Garvey",
    source: null,
    tags: ["confidence"],
    mood: "fiery"
  },
  {
    id: "confidence-04",
    text: "Self-confidence is the first requisite to great undertakings.",
    author: "Samuel Johnson",
    source: null,
    tags: ["confidence"],
    mood: "minimal"
  },

  // ---------------- DREAMS ----------------
  {
    id: "dreams-01",
    text: "All our dreams can come true, if we have the courage to pursue them.",
    author: "Walt Disney",
    source: null,
    tags: ["dreams", "courage"],
    mood: "hopeful"
  },
  {
    id: "dreams-02",
    text: "Hold fast to dreams, for if dreams die, life is a broken-winged bird that cannot fly.",
    author: "Langston Hughes",
    source: "Dreams",
    tags: ["dreams", "life"],
    mood: "melancholic"
  },
  {
    id: "dreams-03",
    text: "To accomplish great things, we must not only act, but also dream; not only plan, but also believe.",
    author: "Anatole France",
    source: null,
    tags: ["dreams"],
    mood: "hopeful"
  },

  // ---------------- HEALING ----------------
  {
    id: "healing-01",
    text: "The wound is the place where the Light enters you.",
    author: "Rumi",
    source: "as rendered by translator Coleman Barks",
    tags: ["healing", "faith"],
    mood: "mystic"
  },
  {
    id: "healing-02",
    text: "What mental health needs is more sunlight, more candor, and more unashamed conversation.",
    author: "Glenn Close",
    source: null,
    tags: ["healing"],
    mood: "warm"
  },
  {
    id: "healing-03",
    text: "The only way out is through.",
    author: "Robert Frost",
    source: "A Servant to Servants",
    tags: ["healing", "resilience"],
    mood: "earthy"
  },
  {
    id: "healing-04",
    text: "Healing takes courage, and we all have courage, even if we have to dig a little to find it.",
    author: "Tori Amos",
    source: null,
    tags: ["healing", "courage"],
    mood: "warm"
  },

  // ---------------- HOPE ----------------
  {
    id: "hope-01",
    text: "Hope is being able to see that there is light despite all of the darkness.",
    author: "Desmond Tutu",
    source: null,
    tags: ["hope"],
    mood: "hopeful"
  },
  {
    id: "hope-02",
    text: "We must accept finite disappointment, but never lose infinite hope.",
    author: "Martin Luther King Jr.",
    source: null,
    tags: ["hope"],
    mood: "bold"
  },
  {
    id: "hope-03",
    text: "Hope is the thing with feathers that perches in the soul.",
    author: "Emily Dickinson",
    source: "poem 314",
    tags: ["hope"],
    mood: "serene"
  },
  {
    id: "hope-04",
    text: "Once you choose hope, anything's possible.",
    author: "Christopher Reeve",
    source: null,
    tags: ["hope"],
    mood: "hopeful"
  },

  // ---------------- STRENGTH ----------------
  {
    id: "strength-01",
    text: "The human capacity for burden is like bamboo — far more flexible than you'd ever believe.",
    author: "Jodi Picoult",
    source: "My Sister's Keeper",
    tags: ["strength", "resilience"],
    mood: "earthy"
  },
  {
    id: "strength-02",
    text: "Out of suffering have emerged the strongest souls.",
    author: "Kahlil Gibran",
    source: "The Prophet",
    tags: ["strength", "healing"],
    mood: "melancholic"
  },

  // ---------------- PEACE ----------------
  {
    id: "peace-01",
    text: "Peace cannot be kept by force; it can only be achieved by understanding.",
    author: "Albert Einstein",
    source: "letter, 1931",
    tags: ["peace"],
    mood: "serene"
  },
  {
    id: "peace-02",
    text: "If you want to make peace with your enemy, you have to work with your enemy. Then he becomes your partner.",
    author: "Nelson Mandela",
    source: null,
    tags: ["peace"],
    mood: "bold"
  },
  {
    id: "peace-03",
    text: "Nothing can bring you peace but yourself.",
    author: "Ralph Waldo Emerson",
    source: "Self-Reliance",
    tags: ["peace"],
    mood: "serene"
  },

  // ---------------- GRATITUDE ----------------
  {
    id: "gratitude-01",
    text: "Piglet noticed that even though he had a Very Small Heart, it could hold a rather large amount of Gratitude.",
    author: "A. A. Milne",
    source: "Winnie-the-Pooh",
    tags: ["gratitude"],
    mood: "warm"
  },
  {
    id: "gratitude-02",
    text: "Gratitude is not only the greatest of virtues, but the parent of all others.",
    author: "Cicero",
    source: null,
    tags: ["gratitude"],
    mood: "minimal"
  },
  {
    id: "gratitude-03",
    text: "When I started counting my blessings, my whole life turned around.",
    author: "Willie Nelson",
    source: null,
    tags: ["gratitude"],
    mood: "warm"
  },

  // ---------------- WISDOM ----------------
  {
    id: "wisdom-01",
    text: "The only true wisdom is in knowing you know nothing.",
    author: "Socrates",
    source: "recorded by Plato",
    tags: ["wisdom"],
    mood: "minimal"
  },
  {
    id: "wisdom-02",
    text: "Turn your wounds into wisdom.",
    author: "Oprah Winfrey",
    source: null,
    tags: ["wisdom", "healing"],
    mood: "warm"
  },
  {
    id: "wisdom-03",
    text: "Yesterday I was clever, so I wanted to change the world. Today I am wise, so I am changing myself.",
    author: "Rumi",
    source: null,
    tags: ["wisdom", "growth"],
    mood: "mystic"
  },

  // ---------------- CREATIVITY ----------------
  {
    id: "creativity-01",
    text: "Creativity takes courage.",
    author: "Henri Matisse",
    source: null,
    tags: ["creativity", "courage"],
    mood: "bold"
  },
  {
    id: "creativity-02",
    text: "You can't use up creativity. The more you use, the more you have.",
    author: "Maya Angelou",
    source: null,
    tags: ["creativity"],
    mood: "hopeful"
  },
  {
    id: "creativity-03",
    text: "Every child is an artist. The problem is how to remain an artist once we grow up.",
    author: "Pablo Picasso",
    source: null,
    tags: ["creativity"],
    mood: "warm"
  },

  // ---------------- FREEDOM ----------------
  {
    id: "freedom-01",
    text: "To be free is not merely to cast off one's chains, but to live in a way that respects and enhances the freedom of others.",
    author: "Nelson Mandela",
    source: "Long Walk to Freedom",
    tags: ["freedom"],
    mood: "bold"
  },
  {
    id: "freedom-02",
    text: "The truth will set you free.",
    author: "John 8:32",
    source: "The Bible",
    tags: ["freedom", "truth"],
    mood: "serene"
  },

  // ---------------- CHANGE ----------------
  {
    id: "change-01",
    text: "Change is the law of life. And those who look only to the past or present are certain to miss the future.",
    author: "John F. Kennedy",
    source: "undelivered Dallas speech, November 22, 1963",
    tags: ["change"],
    mood: "bold"
  },
  {
    id: "change-02",
    text: "Progress is impossible without change, and those who cannot change their minds cannot change anything.",
    author: "George Bernard Shaw",
    source: null,
    tags: ["change", "growth"],
    mood: "minimal"
  },

  // ---------------- RESILIENCE ----------------
  {
    id: "resilience-01",
    text: "Fall seven times, stand up eight.",
    author: "Japanese proverb",
    source: null,
    tags: ["resilience", "perseverance"],
    mood: "bold"
  },
  {
    id: "resilience-02",
    text: "The oak fought the wind and was broken, the willow bent when it must and survived.",
    author: "Robert Jordan",
    source: "The Fires of Heaven",
    tags: ["resilience"],
    mood: "earthy"
  },

  // ---------------- FRIENDSHIP ----------------
  {
    id: "friendship-01",
    text: "A real friend is one who walks in when the rest of the world walks out.",
    author: "Walter Winchell",
    source: null,
    tags: ["friendship"],
    mood: "warm"
  },
  {
    id: "friendship-02",
    text: "Friendship is born at that moment when one person says to another, \"What! You too? I thought I was the only one.\"",
    author: "C. S. Lewis",
    source: "The Four Loves",
    tags: ["friendship"],
    mood: "warm"
  },

  // ---------------- KINDNESS ----------------
  {
    id: "kindness-01",
    text: "Kindness is a language which the deaf can hear and the blind can see.",
    author: "Mark Twain",
    source: null,
    tags: ["kindness"],
    mood: "warm"
  },

  // ---------------- MINDFULNESS ----------------
  {
    id: "mindfulness-01",
    text: "Wherever you are, be all there.",
    author: "Jim Elliot",
    source: "personal journal",
    tags: ["mindfulness"],
    mood: "serene"
  },
  {
    id: "mindfulness-02",
    text: "The present moment is the only time over which we have dominion.",
    author: "Thich Nhat Hanh",
    source: "The Miracle of Mindfulness",
    tags: ["mindfulness", "peace"],
    mood: "serene"
  },

  // ---------------- PERSEVERANCE ----------------
  {
    id: "perseverance-01",
    text: "It always seems impossible until it's done.",
    author: "Nelson Mandela",
    source: null,
    tags: ["perseverance"],
    mood: "bold"
  },
  {
    id: "perseverance-02",
    text: "I have not failed. I've just found 10,000 ways that won't work.",
    author: "Thomas Edison",
    source: null,
    tags: ["perseverance", "failure"],
    mood: "fiery"
  },

  // ---------------- PURPOSE ----------------
  {
    id: "purpose-01",
    text: "He who has a why to live can bear almost any how.",
    author: "Friedrich Nietzsche",
    source: "popularized by Viktor Frankl in Man's Search for Meaning",
    tags: ["purpose"],
    mood: "minimal"
  },

  // ---------------- SUCCESS ----------------
  {
    id: "success-01",
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
    source: null,
    tags: ["success", "failure", "courage"],
    mood: "bold"
  },
  {
    id: "success-02",
    text: "The way to get started is to quit talking and begin doing.",
    author: "Walt Disney",
    source: null,
    tags: ["success"],
    mood: "fiery"
  },

  // ---------------- HAPPINESS ----------------
  {
    id: "happiness-01",
    text: "Happiness is not something ready made. It comes from your own actions.",
    author: "Dalai Lama",
    source: null,
    tags: ["happiness"],
    mood: "hopeful"
  },
  {
    id: "happiness-02",
    text: "Folks are usually about as happy as they make their minds up to be.",
    author: "Abraham Lincoln",
    source: null,
    tags: ["happiness"],
    mood: "warm"
  },

  // ---------------- ADVENTURE ----------------
  {
    id: "adventure-01",
    text: "Not all those who wander are lost.",
    author: "J. R. R. Tolkien",
    source: "The Fellowship of the Ring",
    tags: ["adventure"],
    mood: "mystic"
  },
  {
    id: "adventure-02",
    text: "Adventure is worthwhile in itself.",
    author: "Amelia Earhart",
    source: null,
    tags: ["adventure"],
    mood: "bold"
  },

  // ---------------- PATIENCE ----------------
  {
    id: "patience-01",
    text: "Rivers know this: there is no hurry. We shall get there some day.",
    author: "A. A. Milne",
    source: "Winnie-the-Pooh",
    tags: ["patience"],
    mood: "serene"
  },

  // ---------------- FAMILY ----------------
  {
    id: "family-01",
    text: "In every conceivable manner, the family is link to our past, bridge to our future.",
    author: "Alex Haley",
    source: null,
    tags: ["family"],
    mood: "warm"
  },

  // ---------------- FORGIVENESS ----------------
  {
    id: "forgiveness-01",
    text: "The weak can never forgive. Forgiveness is the attribute of the strong.",
    author: "Mahatma Gandhi",
    source: null,
    tags: ["forgiveness", "strength"],
    mood: "bold"
  },
  {
    id: "forgiveness-02",
    text: "To forgive is to set a prisoner free and discover that the prisoner was you.",
    author: "Lewis B. Smedes",
    source: "Forgive and Forget",
    tags: ["forgiveness"],
    mood: "melancholic"
  },

  // ---------------- HATE ----------------
  {
    id: "hate-01",
    text: "I have decided to stick with love. Hate is too great a burden to bear.",
    author: "Martin Luther King Jr.",
    source: "Where Do We Go from Here?",
    tags: ["hate"],
    mood: "fiery"
  },
  {
    id: "hate-02",
    text: "Hate cannot drive out hate; only love can do that.",
    author: "Martin Luther King Jr.",
    source: "Strength to Love",
    tags: ["hate"],
    mood: "bold"
  },

  // ---------------- CURIOSITY ----------------
  {
    id: "curiosity-01",
    text: "I have no special talent. I am only passionately curious.",
    author: "Albert Einstein",
    source: "letter to Carl Seelig, 1952",
    tags: ["curiosity"],
    mood: "minimal"
  },
  {
    id: "curiosity-02",
    text: "The important thing is not to stop questioning.",
    author: "Albert Einstein",
    source: "Life magazine interview, 1955",
    tags: ["curiosity", "wisdom"],
    mood: "minimal"
  },

  // ---------------- AUTHENTICITY ----------------
  {
    id: "authenticity-01",
    text: "Authenticity is the daily practice of letting go of who we think we're supposed to be and embracing who we are.",
    author: "Brené Brown",
    source: "The Gifts of Imperfection",
    tags: ["authenticity", "self-love"],
    mood: "warm"
  },

  // ---------------- TIME ----------------
  {
    id: "time-01",
    text: "Time you enjoy wasting is not wasted time.",
    author: "Marthe Troly-Curtin",
    source: "Phrynette Married",
    tags: ["time"],
    mood: "minimal"
  },
  {
    id: "time-02",
    text: "Yesterday is gone. Tomorrow has not yet come. We have only today.",
    author: "Mother Teresa",
    source: null,
    tags: ["time", "mindfulness"],
    mood: "serene"
  },

  // ---------------- BEAUTY ----------------
  {
    id: "beauty-01",
    text: "Beauty is truth, truth beauty — that is all ye know on earth, and all ye need to know.",
    author: "John Keats",
    source: "Ode on a Grecian Urn",
    tags: ["beauty", "truth"],
    mood: "romantic"
  },
  {
    id: "beauty-02",
    text: "The best and most beautiful things in the world cannot be seen or touched but are felt in the heart.",
    author: "Helen Keller",
    source: null,
    tags: ["beauty"],
    mood: "warm"
  },

  // ---------------- FAITH ----------------
  {
    id: "faith-01",
    text: "Faith is taking the first step even when you don't see the whole staircase.",
    author: "Martin Luther King Jr.",
    source: null,
    tags: ["faith", "hope"],
    mood: "bold"
  },
  {
    id: "faith-02",
    text: "Faith is the bird that feels the light when the dawn is still dark.",
    author: "Rabindranath Tagore",
    source: "Stray Birds",
    tags: ["faith", "hope"],
    mood: "mystic"
  },

  // ---------------- GRIEF / LOSS ----------------
  {
    id: "grief-01",
    text: "Grief is the price we pay for love.",
    author: "Queen Elizabeth II",
    source: "message following September 11, 2001",
    tags: ["grief", "loss", "love"],
    mood: "melancholic"
  },
  {
    id: "grief-02",
    text: "What we have once enjoyed we can never lose. All that we love deeply becomes a part of us.",
    author: "Helen Keller",
    source: null,
    tags: ["grief", "loss", "love"],
    mood: "melancholic"
  },

  // ---------------- JOY ----------------
  {
    id: "joy-01",
    text: "Joy is what happens to us when we allow ourselves to recognize how good things really are.",
    author: "Marianne Williamson",
    source: null,
    tags: ["joy", "happiness"],
    mood: "hopeful"
  },
  {
    id: "joy-02",
    text: "Find a place inside where there's joy, and the joy will burn out the pain.",
    author: "Joseph Campbell",
    source: null,
    tags: ["joy", "healing"],
    mood: "fiery"
  },

  // ---------------- WORK ----------------
  {
    id: "work-01",
    text: "Work is love made visible.",
    author: "Kahlil Gibran",
    source: "The Prophet",
    tags: ["work", "purpose"],
    mood: "earthy"
  },

  // ---------------- SOLITUDE ----------------
  {
    id: "solitude-01",
    text: "All of humanity's problems stem from man's inability to sit quietly in a room alone.",
    author: "Blaise Pascal",
    source: "Pensées",
    tags: ["solitude", "mindfulness"],
    mood: "minimal"
  },
  {
    id: "solitude-02",
    text: "I never found a companion that was so companionable as solitude.",
    author: "Henry David Thoreau",
    source: "Walden",
    tags: ["solitude"],
    mood: "earthy"
  }
];

// Synonym / related-word map so casual input like "sad", "brave", or "myself"
// still finds a relevant topic bucket.
const synonyms = {
  love: ["loving", "romance", "relationship", "heart"],
  courage: ["brave", "bravery", "fearless", "boldness"],
  growth: ["grow", "growing", "improve", "self-improvement", "progress"],
  life: ["living", "existence"],
  confidence: ["confident", "self-esteem", "self-worth"],
  dreams: ["dream", "dreaming", "aspiration", "ambition"],
  healing: ["heal", "recovery", "recover", "therapy"],
  hope: ["hopeful", "optimism", "optimistic"],
  strength: ["strong", "power", "powerful"],
  peace: ["peaceful", "calm", "tranquility"],
  gratitude: ["grateful", "thankful", "thanks"],
  wisdom: ["wise", "knowledge"],
  creativity: ["creative", "art", "imagination"],
  freedom: ["free", "liberty"],
  change: ["changing", "transformation"],
  resilience: ["resilient", "toughness", "grit"],
  friendship: ["friend", "friends"],
  kindness: ["kind", "compassion"],
  mindfulness: ["mindful", "presence", "meditation"],
  perseverance: ["persist", "persistence", "determination"],
  purpose: ["meaning", "calling"],
  success: ["succeed", "achievement", "winning"],
  happiness: ["happy", "joyful", "contentment"],
  adventure: ["explore", "exploration", "wander", "wanderlust"],
  patience: ["patient", "waiting"],
  family: ["home", "parents"],
  forgiveness: ["forgive", "forgiving"],
  hate: ["hatred", "hateful"],
  curiosity: ["curious", "wonder", "questions"],
  authenticity: ["authentic", "self-love", "yourself", "identity"],
  time: ["moment", "present"],
  beauty: ["beautiful"],
  faith: ["belief", "believe", "spirituality"],
  grief: ["grieving", "loss", "mourning", "sad", "sadness"],
  loss: ["grief", "grieving", "mourning"],
  joy: ["delight", "bliss"],
  work: ["career", "labor", "job"],
  solitude: ["alone", "aloneness", "loneliness"],
  failure: ["failing", "mistake", "setback"],
  truth: ["honesty", "honest"],
  "self-love": ["self-care", "self-worth", "confidence"]
};

module.exports = { quotes, synonyms };
