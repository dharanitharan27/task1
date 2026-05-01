// Setup messaging proxy between page and extension
const port = chrome.runtime.connect({name: 'nostr'});
console.log('[content] connected port to background');

window.addEventListener('message', (e) => {
	if (e.source !== window) return;
	const msg = e.data;
	if (!msg || msg.direction !== 'to-extension') return;
	console.log('[content] forwarding to background', msg.cmd, msg.id);
	port.postMessage(msg);
});

port.onMessage.addListener((msg) => {
	console.log('[content] received from background', msg && msg.event, msg && msg.id);
	window.postMessage(Object.assign({direction: 'from-extension'}, msg), '*');
});

// Inject page script(s)
const script = document.createElement("script");
script.src = chrome.runtime.getURL("bridge.js");
document.documentElement.appendChild(script);

const script2 = document.createElement("script");
script2.src = chrome.runtime.getURL("inject.js");
document.documentElement.appendChild(script2);