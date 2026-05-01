const script = document.createElement("script");
script.type = "module";

function computeNostrUrl() {
  try {
    if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.getURL) {
      return chrome.runtime.getURL("lib/dist/nostr-components.es.js");
    }
  } catch (e) {}

  try {
    const current = document.currentScript && document.currentScript.src;
    if (current) {
      const base = current.replace(/inject\.js(?:\?.*)?$/, "");
      return base + "lib/dist/nostr-components.es.js";
    }
  } catch (e) {}

  return "lib/dist/nostr-components.es.js";
}

script.src = computeNostrUrl();
document.head.appendChild(script);

// Wait for component
customElements.whenDefined("nostr-like-button").then(() => {
  console.log("✅ Nostr Like Button loaded");
});

// Get tweet URL
function getTweetUrl(tweet) {
  const link = tweet.querySelector("a[href*='/status/']");
  return link ? "https://x.com" + link.getAttribute("href") : null;
}

// Inject button
function injectButton(tweet) {
  if (tweet.querySelector("nostr-like-button")) return;

  const url = getTweetUrl(tweet);
  if (!url) return;

  const btn = document.createElement("nostr-like-button");
  btn.setAttribute("url", url);
  btn.setAttribute("text", "❤️");

  const actionBar = tweet.querySelector("div[role='group']");
  if (!actionBar) return;

  actionBar.appendChild(btn);
}

// Observe tweets
const observer = new MutationObserver(() => {
  document.querySelectorAll("article").forEach(injectButton);
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});

// Initial load
document.querySelectorAll("article").forEach(injectButton);