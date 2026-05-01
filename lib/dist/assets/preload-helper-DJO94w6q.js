var p=Object.defineProperty;var b=(a,r,e)=>r in a?p(a,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[r]=e;var c=(a,r,e)=>b(a,typeof r!="symbol"?r+"":r,e);const v=()=>`
    /* Base Dialog Styles */
    .nostr-dialog-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 8998;
    }

    .nostr-base-dialog {
      width: 400px;
      max-width: 90vw;
      border: none;
      border-radius: var(--nostrc-border-radius-lg, 10px);
      padding: var(--nostrc-spacing-xl, 20px);
      background: var(--nostrc-theme-bg, #ffffff);
      color: var(--nostrc-theme-text-primary, #000000);
      margin: auto;
      font-family: var(--nostrc-font-family-primary, ui-sans-serif, system-ui, sans-serif);
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 8999;
    }

    .nostr-base-dialog[open] {
      display: block;
    }

    .dialog-header {
      position: relative;
      margin-bottom: var(--nostrc-spacing-lg, 16px);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .dialog-header h2 {
      font-size: var(--nostrc-font-size-large, 1.25rem);
      font-weight: var(--nostrc-font-weight-bold, 700);
      margin: 0;
      flex: 1;
      text-align: left;
      padding-top: 2px;
      color: var(--nostrc-theme-text-primary, #000000);
    }

    .dialog-close-btn {
      border: none;
      background: var(--nostrc-theme-hover-bg, #f7fafc);
      border-radius: var(--nostrc-border-radius-full, 50%);
      width: 32px;
      height: 32px;
      min-width: 32px;
      font-size: var(--nostrc-font-size-base, 16px);
      cursor: pointer;
      color: var(--nostrc-theme-text-secondary, #666666);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .dialog-close-btn:hover {
      background: var(--nostrc-theme-border, rgba(0, 0, 0, 0.05));
      color: var(--nostrc-theme-text-primary, #000000);
    }

    .dialog-content {
      line-height: 1.6;
      color: var(--nostrc-theme-text-primary, #000000);
    }
  `;class y extends HTMLElement{constructor(){super();c(this,"dialog",null);c(this,"backdrop",null);c(this,"_escHandler",null);c(this,"_focusTrapHandler",null);c(this,"_previouslyFocused",null)}static get observedAttributes(){return["header","data-theme"]}injectStyles(){if(document.querySelector("style[data-dialog-component-styles]"))return;const e=document.createElement("style");e.setAttribute("data-dialog-component-styles","true"),e.textContent=v(),document.head.appendChild(e)}render(){this.injectStyles();const e=this.getAttribute("header")||"Dialog",n=this.getAttribute("data-theme");this.dialog=document.createElement("dialog"),this.dialog.className="nostr-base-dialog",n&&this.dialog.setAttribute("data-theme",n);const o=document.createElement("div");o.className="dialog-header";const s=document.createElement("h2");s.textContent=e;const t=document.createElement("button");t.className="dialog-close-btn",t.setAttribute("aria-label","Close dialog"),t.textContent="✕",o.appendChild(s),o.appendChild(t);const i=document.createElement("div");for(i.className="dialog-content";this.firstChild;)i.appendChild(this.firstChild);this.dialog.appendChild(o),this.dialog.appendChild(i),document.body.appendChild(this.dialog),this.setupEventListeners()}setupEventListeners(){if(!this.dialog)return;const e=this.dialog.querySelector(".dialog-close-btn");e==null||e.addEventListener("click",()=>{this.close()}),this.dialog.addEventListener("click",n=>{n.target===this.dialog&&this.close()}),this._escHandler=n=>{n.key==="Escape"&&(n.preventDefault(),this.close())},document.addEventListener("keydown",this._escHandler),this._focusTrapHandler=n=>{if(!this.dialog||n.key!=="Tab")return;const o=Array.from(this.dialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(i=>!i.hasAttribute("disabled")&&i.offsetParent!==null);if(o.length===0)return;const s=o[0],t=o[o.length-1];n.shiftKey?document.activeElement===s&&(n.preventDefault(),t.focus()):document.activeElement===t&&(n.preventDefault(),s.focus())},document.addEventListener("keydown",this._focusTrapHandler),this.dialog.addEventListener("close",()=>{this.cleanup()})}show(){this.showModal()}showModal(){if(this.dialog||this.backdrop)return;this._previouslyFocused=document.activeElement,this.render(),this.backdrop=document.createElement("div"),this.backdrop.className="nostr-dialog-backdrop",this.backdrop.addEventListener("click",()=>this.close()),document.body.appendChild(this.backdrop),this.dialog.setAttribute("aria-modal","true"),this.dialog.show(),(this.dialog.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')??this.dialog).focus()}close(){var e;(e=this.dialog)==null||e.close()}cleanup(){var e;this._escHandler&&(document.removeEventListener("keydown",this._escHandler),this._escHandler=null),this._focusTrapHandler&&(document.removeEventListener("keydown",this._focusTrapHandler),this._focusTrapHandler=null),(e=this._previouslyFocused)==null||e.focus(),this._previouslyFocused=null,this.backdrop&&this.backdrop.isConnected&&this.backdrop.remove(),this.backdrop=null,this.dialog&&this.dialog.isConnected&&this.dialog.remove(),this.isConnected&&this.remove(),this.dialog=null}disconnectedCallback(){this.cleanup()}attributeChangedCallback(e,n,o){if(e==="header"&&this.dialog){const s=this.dialog.querySelector(".dialog-header h2");s&&(s.textContent=o||"Dialog")}else e==="data-theme"&&this.dialog&&(o?this.dialog.setAttribute("data-theme",o):this.dialog.removeAttribute("data-theme"))}}customElements.get("dialog-component")||customElements.define("dialog-component",y);const x="modulepreload",E=function(a){return"/"+a},u={},C=function(r,e,n){let o=Promise.resolve();if(e&&e.length>0){document.getElementsByTagName("link");const t=document.querySelector("meta[property=csp-nonce]"),i=(t==null?void 0:t.nonce)||(t==null?void 0:t.getAttribute("nonce"));o=Promise.allSettled(e.map(l=>{if(l=E(l),l in u)return;u[l]=!0;const h=l.endsWith(".css"),m=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${m}`))return;const d=document.createElement("link");if(d.rel=h?"stylesheet":x,h||(d.as="script"),d.crossOrigin="",d.href=l,i&&d.setAttribute("nonce",i),document.head.appendChild(d),h)return new Promise((f,g)=>{d.addEventListener("load",f),d.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${l}`)))})}))}function s(t){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=t,window.dispatchEvent(i),!i.defaultPrevented)throw t}return o.then(t=>{for(const i of t||[])i.status==="rejected"&&s(i.reason);return r().catch(s)})};export{C as _};
//# sourceMappingURL=preload-helper-DJO94w6q.js.map
