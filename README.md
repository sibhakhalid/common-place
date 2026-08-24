# Commonplace

A Pinterest-inspired quote generator that turns a simple word or feeling into a quote worth saving.

Type something like **love, courage, growth, healing**, or any other word, and Commonplace uses **Groq** to find a relevant, real quote with its author and source when available. The quote is then displayed on top of a topic-matched photograph from **Pexels**.

## What I Built

I wanted to make something more interesting than a basic quote generator with a fixed list of quotes.

Instead, Commonplace uses AI to dynamically find quotes based on whatever the user types. I also added real photographs, smooth transitions, saving, sharing, and downloading so the result feels more like a visual discovery app.

## Features

* Search for quotes using any word or feeling
* AI-powered quote generation with Groq
* Author attribution and source information when available
* Topic-matched photos using Pexels
* Mood-based overlay for better readability
* Smooth background transitions
* Save favourite quotes
* Copy quotes to clipboard
* Share quotes using the native share option
* Download quote cards as images
* Pinterest-style masonry gallery for saved quotes
* Saved quotes persist using `localStorage`
* Responsive design
* Keyboard accessible
* Supports reduced-motion preferences

## How It Works

### Quote Generation

When a user enters a word, the frontend sends it to the backend through:

```text
/api/quote
```

The backend then sends the request to Groq with a prompt designed to reduce inaccurate or made-up quotes.

The model is instructed to:

* Return quotes it is confident are real
* Provide the correct author
* Include the source when it knows it
* Avoid guessing when it isn't confident

If the AI can't provide a reliable result, the app can use the verified fallback quotes stored in:

```text
data/quotes.js
```

### Background Images

For each quote, the app searches Pexels for a photograph related to the entered topic.

The image is displayed as the background with a subtle overlay so the text stays readable.

If the Pexels API isn't available, the app uses a fallback image source instead.

### Keeping API Keys Secure

The API keys are stored in the server-side `.env` file.

```env
GROQ_API_KEY=your_groq_api_key
PEXELS_API_KEY=your_pexels_api_key
```

The keys are never exposed directly to the frontend.

> Never commit your `.env` file or API keys to GitHub.

## Tech Stack

* HTML
* CSS
* JavaScript
* Node.js
* Express
* Groq API
* Pexels API
* LocalStorage
* Canvas API

## Project Structure

```text
quote-generator/
├── server.js
├── services/
│   ├── aiQuote.js
│   └── imageService.js
├── data/
│   └── quotes.js
├── public/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
├── .env.example
├── .gitignore
└── package.json
```

## Run Locally

Clone the repository:

```bash
git clone <your-repository-url>
```

Move into the project folder:

```bash
cd quote-generator
```

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` and add your API keys:

```env
GROQ_API_KEY=your_groq_api_key
PEXELS_API_KEY=your_pexels_api_key
```

Start the application:

```bash
npm start
```

Then open:

```text
http://localhost:3000
```

## API Keys

| Key              | Required    | Used For             |
| ---------------- | ----------- | -------------------- |
| `GROQ_API_KEY`   | Recommended | AI quote generation  |
| `PEXELS_API_KEY` | Optional    | Topic-matched photos |

The project can still run without the API keys because fallback quotes and images are included.

## About Quote Accuracy

The AI prompt is designed to reduce fabricated quotes by telling the model not to guess when it isn't confident.

However, AI-generated information can still contain mistakes. Quotes should be independently verified before being published or used as an authoritative source.

## Why I Made It

I wanted to experiment with combining **AI, APIs, frontend design, and a visual user experience** in one project.

The result is Commonplace — a small project focused on making quote discovery feel more visual, personal, and interactive.

---

Built with curiosity, AI, and a lot of experimenting.
