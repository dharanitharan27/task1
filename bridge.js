(function(){
  if (window.__nostr_proxy_installed) return;
  window.__nostr_proxy_installed = true;
  console.log('[bridge] installing nostr proxy WebSocket');
  let idCounter = 1;
  const sockets = new Map();

  class ProxyWebSocket {
    constructor(url) {
      this.id = idCounter++;
      this.url = url;
      this.readyState = 0; // CONNECTING
      this.bufferedAmount = 0;
      this._listeners = {open:[],message:[],close:[],error:[]};
      sockets.set(this.id, this);
      console.log('[bridge] request connect', this.id, url);
      window.postMessage({direction:'to-extension', cmd:'connect', id:this.id, url}, '*');
    }
    send(data){
      window.postMessage({direction:'to-extension', cmd:'send', id:this.id, data}, '*');
    }
    close(code, reason){
      window.postMessage({direction:'to-extension', cmd:'close', id:this.id, code, reason}, '*');
    }
    addEventListener(name, fn){
      if (this._listeners[name]) this._listeners[name].push(fn);
    }
    removeEventListener(name, fn){
      if (!this._listeners[name]) return;
      const i = this._listeners[name].indexOf(fn);
      if (i!==-1) this._listeners[name].splice(i,1);
    }
    _emit(name, ev){
      ev.target = this;
      ev.currentTarget = this;
      ev.type = name;
      const list = this._listeners[name] || [];
      for (const fn of list) try { fn.call(this, ev); } catch(e){}
      const handler = this['on' + name];
      if (typeof handler === 'function') handler.call(this, ev);
    }
  }

  ProxyWebSocket.CONNECTING = 0;
  ProxyWebSocket.OPEN = 1;
  ProxyWebSocket.CLOSING = 2;
  ProxyWebSocket.CLOSED = 3;

  ProxyWebSocket.prototype.CONNECTING = 0;
  ProxyWebSocket.prototype.OPEN = 1;
  ProxyWebSocket.prototype.CLOSING = 2;
  ProxyWebSocket.prototype.CLOSED = 3;

    window.addEventListener('message', (e)=>{
    if (e.source !== window) return;
    const msg = e.data;
    if (!msg || msg.direction !== 'from-extension') return;
    const payload = msg;
    const id = payload.id;
    const socket = sockets.get(id);
    if (!socket) return;
    if (payload.event === 'open') {
      console.log('[bridge] got open for', id);
      socket.readyState = 1; // OPEN
      socket._emit('open', {type:'open'});
    } else if (payload.event === 'message') {
      // message payload may be binary or string
      // console.log('[bridge] got message for', id, payload.data);
      socket._emit('message', {data: payload.data});
    } else if (payload.event === 'close') {
      console.log('[bridge] got close for', id, payload.code, payload.reason);
      socket.readyState = 3; // CLOSED
      socket._emit('close', {code: payload.code, reason: payload.reason});
      sockets.delete(id);
    } else if (payload.event === 'error') {
      console.log('[bridge] got error for', id, payload.message);
      socket._emit('error', {message: payload.message});
    }
  });

  // Replace window.WebSocket
  try {
    window.OriginalWebSocket = window.WebSocket;
  } catch(e){}
  window.WebSocket = ProxyWebSocket;
})();
