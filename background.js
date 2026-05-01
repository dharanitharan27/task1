console.log('[background] loaded');

// Maps url -> { ws: WebSocket, virtualIds: Set<number> }
const sharedSockets = new Map();
// Maps virtualId -> { port, url }
const virtualSockets = new Map();

chrome.runtime.onConnect.addListener((port) => {
  if (port.name !== 'nostr') return;
  console.log('[background] port connected');

  port.onMessage.addListener((msg) => {
    const { cmd, id, url, data, code, reason } = msg;

    if (cmd === 'connect') {
      try {
        console.log('[background] connecting virtual id', id, 'to', url);
        virtualSockets.set(id, { port, url });

        let shared = sharedSockets.get(url);
        if (!shared) {
          console.log('[background] creating real socket for', url);
          const ws = new WebSocket(url);
          shared = { ws, virtualIds: new Set([id]) };
          sharedSockets.set(url, shared);

          ws.addEventListener('open', () => {
            console.log('[background] real socket open', url);
            for (const vid of shared.virtualIds) {
              const v = virtualSockets.get(vid);
              if (v) v.port.postMessage({id: vid, event: 'open'});
            }
          });
          ws.addEventListener('message', (ev) => {
            for (const vid of shared.virtualIds) {
              const v = virtualSockets.get(vid);
              if (v) v.port.postMessage({id: vid, event: 'message', data: ev.data});
            }
          });
          ws.addEventListener('close', (ev) => {
            console.log('[background] real socket close', url, ev.code, ev.reason);
            for (const vid of shared.virtualIds) {
              const v = virtualSockets.get(vid);
              if (v) v.port.postMessage({id: vid, event: 'close', code: ev.code, reason: ev.reason});
              virtualSockets.delete(vid);
            }
            sharedSockets.delete(url);
          });
          ws.addEventListener('error', (ev) => {
            console.error('[background] real socket error', url);
            for (const vid of shared.virtualIds) {
              const v = virtualSockets.get(vid);
              if (v) v.port.postMessage({id: vid, event: 'error'});
            }
          });
        } else {
          // Already have a shared socket
          shared.virtualIds.add(id);
          // If it's already open, send 'open' immediately
          if (shared.ws.readyState === WebSocket.OPEN) {
            port.postMessage({id, event: 'open'});
          }
        }
      } catch (e) {
        console.error('[background] connect exception', e);
        port.postMessage({id, event: 'error', message: e && e.message});
      }
    } else if (cmd === 'send') {
      const v = virtualSockets.get(id);
      if (v) {
        const shared = sharedSockets.get(v.url);
        if (shared && shared.ws.readyState === WebSocket.OPEN) {
          shared.ws.send(data);
        }
      }
    } else if (cmd === 'close') {
      const v = virtualSockets.get(id);
      if (v) {
        const shared = sharedSockets.get(v.url);
        if (shared) {
          shared.virtualIds.delete(id);
          // Only close real socket if no more virtual sockets are using it
          if (shared.virtualIds.size === 0) {
            if (code) shared.ws.close(code, reason);
            else shared.ws.close();
            sharedSockets.delete(v.url);
          }
        }
        virtualSockets.delete(id);
      }
    }
  });

  port.onDisconnect.addListener(() => {
    console.log('[background] port disconnected, cleaning up virtual sockets');
    // Find all virtual sockets belonging to this port
    for (const [vid, v] of virtualSockets.entries()) {
      if (v.port === port) {
        const shared = sharedSockets.get(v.url);
        if (shared) {
          shared.virtualIds.delete(vid);
          if (shared.virtualIds.size === 0) {
            try { shared.ws.close(); } catch(e) {}
            sharedSockets.delete(v.url);
          }
        }
        virtualSockets.delete(vid);
      }
    }
  });
});
