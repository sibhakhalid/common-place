(() => {
  "use strict";

  /* Duotone tint used over the photo for each mood, for legibility + atmosphere */
  const MOOD_TINTS = {
    warm:        ["rgba(255,150,60,0.55)",  "rgba(70,20,10,0.75)"],
    romantic:    ["rgba(214,80,120,0.5)",   "rgba(50,10,35,0.75)"],
    earthy:      ["rgba(140,150,70,0.45)",  "rgba(20,25,10,0.75)"],
    bold:        ["rgba(255,110,40,0.55)",  "rgba(40,5,10,0.78)"],
    serene:      ["rgba(60,150,160,0.42)",  "rgba(5,25,35,0.75)"],
    melancholic: ["rgba(90,100,140,0.45)",  "rgba(10,10,25,0.78)"],
    hopeful:     ["rgba(255,190,90,0.5)",   "rgba(50,15,35,0.72)"],
    mystic:      ["rgba(140,90,200,0.48)",  "rgba(20,10,35,0.78)"],
    fiery:       ["rgba(255,90,40,0.55)",   "rgba(35,5,5,0.78)"],
    minimal:     ["rgba(120,120,110,0.35)", "rgba(10,10,10,0.72)"]
  };

  function tintCSS(mood) {
    const [top, bottom] = MOOD_TINTS[mood] || MOOD_TINTS.minimal;
    return `linear-gradient(180deg, ${top} 0%, ${bottom} 100%)`;
  }

  function hashStr(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) { h = (h << 5) - h + str.charCodeAt(i); h |= 0; }
    return h;
  }

  /* ---------- DOM refs ---------- */
  const el = {
    searchForm: document.getElementById("searchForm"),
    topicInput: document.getElementById("topicInput"),
    findBtn: document.getElementById("findBtn"),
    heroSection: document.getElementById("heroSection"),
    stage: document.getElementById("stage"),
    quoteCard: document.getElementById("quoteCard"),
    quoteText: document.getElementById("quoteText"),
    quoteAuthor: document.getElementById("quoteAuthor"),
    quoteSource: document.getElementById("quoteSource"),
    quoteTopic: document.getElementById("quoteTopic"),
    photoCredit: document.getElementById("photoCredit"),
    anotherBtn: document.getElementById("anotherBtn"),
    saveBtn: document.getElementById("saveBtn"),
    copyBtn: document.getElementById("copyBtn"),
    shareBtn: document.getElementById("shareBtn"),
    downloadBtn: document.getElementById("downloadBtn"),
    newSearchBtn: document.getElementById("newSearchBtn"),
    emptyState: document.getElementById("emptyState"),
    emptyStateMsg: document.getElementById("emptyStateMsg"),
    chips: document.getElementById("suggestChips"),
    savedToggle: document.getElementById("savedToggle"),
    savedCount: document.getElementById("savedCount"),
    savedPanel: document.getElementById("savedPanel"),
    savedScrim: document.getElementById("savedScrim"),
    closeSaved: document.getElementById("closeSaved"),
    savedGrid: document.getElementById("savedGrid"),
    savedEmptyMsg: document.getElementById("savedEmptyMsg"),
    toast: document.getElementById("toast"),
    layerA: document.querySelector(".scene__layer--a"),
    layerB: document.querySelector(".scene__layer--b"),
    canvas: document.getElementById("downloadCanvas")
  };

  const SUGGESTED_WORDS = ["love", "courage", "growth", "healing", "hope", "confidence", "dreams", "peace"];
  const STORAGE_KEY = "commonplace.savedQuotes";

  let currentQuote = null;
  let currentImage = null;
  let recentIds = [];
  let recentTexts = [];
  let activeLayer = "a";
  let toastTimer = null;

  /* ---------- Init ---------- */
  function init() {
    SUGGESTED_WORDS.forEach((w) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip";
      chip.textContent = w;
      chip.addEventListener("click", () => {
        el.topicInput.value = w;
        requestQuote(w);
      });
      el.chips.appendChild(chip);
    });

    el.searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = el.topicInput.value.trim();
      if (val) requestQuote(val);
    });

    el.anotherBtn.addEventListener("click", () => {
      if (currentQuote) requestQuote(currentQuote._queryTopic, true);
    });

    el.newSearchBtn.addEventListener("click", () => {
      showHero();
      el.topicInput.focus();
    });

    el.saveBtn.addEventListener("click", toggleSaveCurrent);
    el.copyBtn.addEventListener("click", copyCurrent);
    el.shareBtn.addEventListener("click", shareCurrent);
    el.downloadBtn.addEventListener("click", downloadCurrent);

    el.savedToggle.addEventListener("click", openSavedPanel);
    el.closeSaved.addEventListener("click", closeSavedPanel);
    el.savedScrim.addEventListener("click", closeSavedPanel);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSavedPanel();
    });

    renderSavedCount();
    renderSavedGrid();
  }

  /* ---------- Fetch + display ---------- */
  async function requestQuote(topic, isAnother = false) {
    setLoading(true);
    hideEmptyState();

    const excludeParam = isAnother ? recentIds.join(",") : "";
    const excludeTexts = isAnother ? recentTexts.join("|||") : "";

    try {
      const res = await fetch(
        `/api/quote?topic=${encodeURIComponent(topic)}` +
          `&exclude=${encodeURIComponent(excludeParam)}` +
          `&excludeTexts=${encodeURIComponent(excludeTexts)}`
      );
      const data = await res.json();

      if (!res.ok) {
        showEmptyState(data.message || "No quote found for that word.");
        setLoading(false);
        return;
      }

      const quote = data.quote;
      quote._queryTopic = topic;
      await displayQuote(quote, data.image);
    } catch (err) {
      showEmptyState("Something went wrong reaching the quote service. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function displayQuote(quote, image) {
    currentQuote = quote;
    currentImage = image || null;
    recentIds.push(quote.id);
    recentTexts.push(quote.text);
    if (recentIds.length > 6) { recentIds.shift(); recentTexts.shift(); }

    el.quoteText.textContent = quote.text;
    el.quoteAuthor.textContent = `— ${quote.author}`;
    el.quoteSource.textContent = quote.source ? quote.source : "";
    el.quoteSource.style.display = quote.source ? "block" : "none";
    el.quoteTopic.textContent = quote.tags[0];

    if (image && image.credit) {
      el.photoCredit.textContent = `Photo: ${image.credit} / ${image.source}`;
      el.photoCredit.hidden = false;
    } else {
      el.photoCredit.hidden = true;
    }

    updateSaveButtonState();
    await swapBackground(quote, image);
    showStage();

    el.quoteCard.style.animation = "none";
    // eslint-disable-next-line no-unused-expressions
    el.quoteCard.offsetHeight;
    el.quoteCard.style.animation = "";
  }

  function preloadImage(url) {
    return new Promise((resolve) => {
      if (!url) return resolve(false);
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = url;
    });
  }

  async function swapBackground(quote, image) {
    const tint = tintCSS(quote.mood);
    const incoming = activeLayer === "a" ? el.layerB : el.layerA;
    const outgoing = activeLayer === "a" ? el.layerA : el.layerB;

    let ok = false;
    if (image && image.url) ok = await preloadImage(image.url);

    if (ok) {
      incoming.style.backgroundImage = `${tint}, url("${image.url}")`;
    } else {
      // graceful fallback: tint alone, doubled for depth if the photo can't load
      incoming.style.backgroundImage = `${tint}, ${tint}`;
    }
    incoming.style.opacity = "1";
    outgoing.style.opacity = "0";
    activeLayer = activeLayer === "a" ? "b" : "a";
  }

  /* ---------- View states ---------- */
  function showHero() {
    el.heroSection.hidden = false;
    el.stage.hidden = true;
    el.emptyState.hidden = true;
  }
  function showStage() {
    el.heroSection.hidden = true;
    el.stage.hidden = false;
    el.emptyState.hidden = true;
  }
  function showEmptyState(msg) {
    el.heroSection.hidden = false;
    el.stage.hidden = true;
    el.emptyState.hidden = false;
    el.emptyStateMsg.textContent = msg;
  }
  function hideEmptyState() { el.emptyState.hidden = true; }

  function setLoading(isLoading) {
    el.findBtn.disabled = isLoading;
    el.findBtn.querySelector("span").textContent = isLoading ? "Finding…" : "Find Quote";
    el.anotherBtn.disabled = isLoading;
  }

  /* ---------- Save / localStorage ---------- */
  function getSaved() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch { return []; }
  }
  function setSaved(list) { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); }
  function isSaved(id) { return getSaved().some((q) => q.id === id); }

  function toggleSaveCurrent() {
    if (!currentQuote) return;
    const saved = getSaved();
    const idx = saved.findIndex((q) => q.id === currentQuote.id);
    if (idx >= 0) {
      saved.splice(idx, 1);
      showToast("Removed from saved");
    } else {
      saved.unshift({ ...currentQuote, image: currentImage, savedAt: Date.now() });
      showToast("Saved ♡");
    }
    setSaved(saved);
    updateSaveButtonState();
    renderSavedCount();
    renderSavedGrid();
  }

  function updateSaveButtonState() {
    const saved = currentQuote && isSaved(currentQuote.id);
    el.saveBtn.setAttribute("aria-pressed", saved ? "true" : "false");
    el.saveBtn.lastChild.textContent = saved ? " Saved" : " Save";
  }

  function renderSavedCount() {
    el.savedCount.textContent = String(getSaved().length);
  }

  function renderSavedGrid() {
    const saved = getSaved();
    el.savedGrid.innerHTML = "";
    el.savedEmptyMsg.hidden = saved.length > 0;

    saved.forEach((q) => {
      const card = document.createElement("div");
      card.className = "saved-card";
      const tint = tintCSS(q.mood);
      if (q.image && q.image.url) {
        card.style.backgroundImage = `${tint}, url("${q.image.url}")`;
      } else {
        card.style.backgroundImage = `${tint}, ${tint}`;
      }

      const text = document.createElement("p");
      text.className = "saved-card__text";
      text.textContent = `"${q.text}"`;

      const author = document.createElement("p");
      author.className = "saved-card__author";
      author.textContent = `— ${q.author}`;

      const row = document.createElement("div");
      row.className = "saved-card__row";

      const removeBtn = document.createElement("button");
      removeBtn.className = "saved-card__btn";
      removeBtn.setAttribute("aria-label", "Remove from saved");
      removeBtn.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
      removeBtn.addEventListener("click", () => {
        const list = getSaved().filter((s) => s.id !== q.id);
        setSaved(list);
        renderSavedCount();
        renderSavedGrid();
        if (currentQuote && currentQuote.id === q.id) updateSaveButtonState();
      });

      const copyBtn = document.createElement("button");
      copyBtn.className = "saved-card__btn";
      copyBtn.setAttribute("aria-label", "Copy this quote");
      copyBtn.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><rect x="7.5" y="7.5" width="11" height="11" rx="1.8" stroke="currentColor" stroke-width="2"/><path d="M14.5 7.5V6a1.8 1.8 0 0 0-1.8-1.8H6a1.8 1.8 0 0 0-1.8 1.8v8a1.8 1.8 0 0 0 1.8 1.8h1.5" stroke="currentColor" stroke-width="2"/></svg>';
      copyBtn.addEventListener("click", () => copyQuoteObject(q));

      row.append(removeBtn, copyBtn);
      card.append(text, author, row);
      el.savedGrid.appendChild(card);
    });
  }

  function openSavedPanel() {
    el.savedPanel.classList.add("is-open");
    el.savedScrim.classList.add("is-visible");
    el.savedToggle.setAttribute("aria-expanded", "true");
  }
  function closeSavedPanel() {
    el.savedPanel.classList.remove("is-open");
    el.savedScrim.classList.remove("is-visible");
    el.savedToggle.setAttribute("aria-expanded", "false");
  }

  /* ---------- Copy / Share ---------- */
  function formatQuoteForSharing(q) {
    const src = q.source ? ` (${q.source})` : "";
    return `"${q.text}" — ${q.author}${src}`;
  }

  function copyQuoteObject(q) {
    const str = formatQuoteForSharing(q);
    navigator.clipboard?.writeText(str).then(
      () => showToast("Copied to clipboard"),
      () => showToast("Couldn't copy — try selecting the text")
    );
  }

  function copyCurrent() {
    if (!currentQuote) return;
    copyQuoteObject(currentQuote);
  }

  async function shareCurrent() {
    if (!currentQuote) return;
    const text = formatQuoteForSharing(currentQuote);
    if (navigator.share) {
      try { await navigator.share({ text, title: "Commonplace" }); }
      catch { /* user cancelled */ }
    } else {
      copyQuoteObject(currentQuote);
      showToast("Share isn't available here — copied instead");
    }
  }

  /* ---------- Download as image ---------- */
  function wrapText(ctx, text, maxWidth) {
    const words = text.split(" ");
    const lines = [];
    let line = "";
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  async function loadImageEl(url) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }

  async function downloadCurrent() {
    if (!currentQuote) return;
    const canvas = el.canvas;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    let photo = null;
    if (currentImage && currentImage.url) photo = await loadImageEl(currentImage.url);

    if (photo) {
      // cover-fit the photo into the canvas
      const scale = Math.max(W / photo.width, H / photo.height);
      const dw = photo.width * scale;
      const dh = photo.height * scale;
      ctx.drawImage(photo, (W - dw) / 2, (H - dh) / 2, dw, dh);
    } else {
      ctx.fillStyle = "#141414";
      ctx.fillRect(0, 0, W, H);
    }

    // duotone / legibility scrim (uses the mood tint colors)
    const [topTint, bottomTint] = MOOD_TINTS[currentQuote.mood] || MOOD_TINTS.minimal;
    const scrim = ctx.createLinearGradient(0, 0, 0, H);
    scrim.addColorStop(0, topTint);
    scrim.addColorStop(1, bottomTint);
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.font = "italic 340px Georgia, serif";
    ctx.fillText("\u201C", 60, 330);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "italic 500 56px Georgia, serif";
    ctx.textBaseline = "alphabetic";
    const maxWidth = W - 180;
    const lines = wrapText(ctx, currentQuote.text, maxWidth);
    let y = H * 0.42;
    const lineHeight = 74;
    lines.forEach((line) => { ctx.fillText(line, 90, y); y += lineHeight; });

    y += 30;
    ctx.font = "600 34px Arial, sans-serif";
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(`— ${currentQuote.author}`, 90, y);

    if (currentQuote.source) {
      y += 44;
      ctx.font = "26px monospace";
      ctx.fillStyle = "rgba(255,255,255,0.78)";
      ctx.fillText(currentQuote.source, 90, y);
    }

    ctx.font = "22px monospace";
    ctx.fillStyle = "rgba(255,255,255,0.6)";
    const creditLine = currentImage && currentImage.credit
      ? `commonplace · photo: ${currentImage.credit}`
      : "commonplace";
    ctx.fillText(creditLine, 90, H - 60);

    try {
      canvas.toBlob((blob) => {
        if (!blob) { showToast("Couldn't generate image — try again"); return; }
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `commonplace-${currentQuote.tags[0]}-${currentQuote.id}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast("Image downloaded");
      }, "image/png");
    } catch (err) {
      showToast("Couldn't export the photo — downloading text-only version");
    }
  }

  /* ---------- Toast ---------- */
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("is-visible"), 2200);
  }

  init();
})();
