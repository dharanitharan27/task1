var v=Object.defineProperty;var g=(o,r,t)=>r in o?v(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var d=(o,r,t)=>g(o,typeof r!="symbol"?r+"":r,t);import{e as a,g as m,N as s,a as p}from"../assets/base-styles-CaT-TTvM.js";import{N as y}from"../assets/nostr-user-component-DfmdPDMu.js";import{c as S,n as k,l as F}from"../assets/icons-Dr_d9MII.js";import{e as x}from"../assets/nostr-login-service-CQpoz-4_.js";import"../assets/user-resolver-VPyw-W6m.js";function A(o=21,r=24){return k(o,r)}function b(){return F()}function C(o="dark"){return S(o)}function N({isLoading:o,isError:r,errorMessage:t,isFollowed:n,isFollowing:e,showAvatar:l=!1,user:u,profile:i,customText:f="Follow me on nostr"}){if(e)return E();if(o)return L();if(r)return z(t||"");const h=n?C("light"):l&&u&&(i!=null&&i.image)?`<img src="${a(i.image)}" alt="${a(i.name||u.npub)}" class="user-avatar" />`:A(),w=n?"Followed":`<span>${a(f)}</span>`;return c(h,w)}function L(){return c(b(),"<span>Loading...</span>")}function E(){return c(b(),"<span>Following...</span>")}function z(o){return c('<div class="error-icon">&#9888;</div>',a(o))}function c(o,r){return`
    <div class='nostr-follow-button-container'>
      <div class='nostr-follow-button-left-container'>
        ${o}
      </div>
      <div class='nostr-follow-button-right-container'>
        ${r}
      </div>
    </div>
  `}function O(){return m(`
    /* === FOLLOW BUTTON CONTAINER PATTERN === */
    :host {
      /* Icon sizing (overridable) */
      --nostrc-icon-height: 25px;
      --nostrc-icon-width: 25px;

      /* Follow button CSS variables (overridable by parent components) */
      --nostrc-follow-btn-padding: var(--nostrc-spacing-sm) var(--nostrc-spacing-md);
      --nostrc-follow-btn-border-radius: var(--nostrc-border-radius-md);
      --nostrc-follow-btn-border: var(--nostrc-border-width) solid var(--nostrc-color-border);
      --nostrc-follow-btn-min-height: auto;
      --nostrc-follow-btn-width: auto;
      --nostrc-follow-btn-horizontal-alignment: left;
      --nostrc-follow-btn-bg: var(--nostrc-theme-bg, #ffffff);
      --nostrc-follow-btn-color: var(--nostrc-theme-text-primary, #333333);
      --nostrc-follow-btn-font-family: var(--nostrc-font-family-primary);
      --nostrc-follow-btn-font-size: var(--nostrc-font-size-base);
      
      /* Hover state variables */
      --nostrc-follow-btn-hover-bg: var(--nostrc-theme-hover-bg, rgba(0, 0, 0, 0.05));
      --nostrc-follow-btn-hover-color: var(--nostrc-theme-text-primary, #333333);
      --nostrc-follow-btn-hover-border: var(--nostrc-border-width) solid var(--nostrc-theme-border, var(--nostrc-color-border));
      
      /* Focus state variables */
      --nostrc-follow-button-focus-color: var(--nostrc-color-primary, #007bff);

      /* Make the host the visual button surface */
      display: inline-flex;
      align-items: center;
      justify-content: var(--nostrc-follow-btn-horizontal-alignment);
      gap: var(--nostrc-spacing-md);
      background: var(--nostrc-follow-btn-bg);
      color: var(--nostrc-follow-btn-color);
      border: var(--nostrc-follow-btn-border);
      border-radius: var(--nostrc-follow-btn-border-radius);
      font-family: var(--nostrc-follow-btn-font-family);
      font-size: var(--nostrc-follow-btn-font-size);
      min-height: var(--nostrc-follow-btn-min-height);
      width: var(--nostrc-follow-btn-width);
      cursor: pointer;
      transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
    }

    /* Hover state */
    :host(.is-clickable:hover) {
      background: var(--nostrc-follow-btn-hover-bg);
      color: var(--nostrc-follow-btn-hover-color);
      border: var(--nostrc-follow-btn-hover-border);
    }

    /* Focus state for accessibility (container has tabindex) */
    .nostr-follow-button-container:focus-visible {
      outline: 2px solid var(--nostrc-follow-button-focus-color);
      outline-offset: 2px;
    }

    :host(.is-error) .nostr-follow-button-container {
      color: var(--nostrc-color-error-text);
      border: var(--nostrc-border-width) solid var(--nostrc-color-error-text);
    }

    .nostr-follow-button-container {
      display: flex;
      gap: var(--nostrc-spacing-md);
      width: 100%;
      padding: var(--nostrc-follow-btn-padding);
    }
    
    .nostr-follow-button-right-container {
      margin: auto;
    }
    
    /* SVG Icon Styles */
    .nostr-follow-button-left-container svg {
      fill: var(--nostrc-follow-btn-color);
      display: inline-block;
      vertical-align: middle;
      width: var(--nostrc-icon-width);
      height: var(--nostrc-icon-height);
    }

    /* User Avatar Styles */
    .nostr-follow-button-left-container .user-avatar {
      width: var(--nostrc-icon-width);
      height: var(--nostrc-icon-height);
      border-radius: 50%;
      object-fit: cover;
      display: inline-block;
      vertical-align: middle;
    }
  `)}class D extends y{constructor(){super(...arguments);d(this,"followStatus",this.channel("follow"));d(this,"isFollowed",!1)}static get observedAttributes(){return[...super.observedAttributes,"show-avatar","text","disabled"]}connectedCallback(){var t;(t=super.connectedCallback)==null||t.call(this),this.attachDelegatedListeners(),this.render()}onStatusChange(){this.render()}onUserReady(){this.render()}attachDelegatedListeners(){this.delegateEvent("click",".nostr-follow-button-container",t=>{this.hasAttribute("disabled")||(t.preventDefault(),t.stopPropagation(),this.handleFollowClick())}),this.delegateEvent("keydown",".nostr-follow-button-container",t=>{this.hasAttribute("disabled")||(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),t.stopPropagation(),this.handleFollowClick())})}async handleFollowClick(){if(!this.hasAttribute("disabled")&&this.computeOverall()===s.Ready){this.followStatus.set(s.Loading),this.render();try{if(await x(),!this.user){this.followStatus.set(s.Error,"Could not resolve user to follow.");return}const t=new p,n=this.nostrService.getNDK();n.signer=t;const e=await t.user();e&&await e.follow(this.user),this.isFollowed=!0,this.followStatus.set(s.Ready)}catch(t){const n=t;this.followStatus.set(s.Error,n.message||"Please authorize, click the button to try again!")}finally{this.render()}}}renderContent(){var l;const t=this.hasAttribute("disabled"),n={isLoading:this.computeOverall()===s.Loading,isError:this.computeOverall()===s.Error,errorMessage:super.renderError(this.errorMessage),isFollowed:this.isFollowed,isFollowing:this.followStatus.get()===s.Loading,showAvatar:this.hasAttribute("show-avatar"),user:this.user,profile:this.profile,customText:this.getAttribute("text")||"Follow me on nostr"};this.shadowRoot.innerHTML=`
      ${O()}
      ${N(n)}
    `,this.setAttribute("role","button"),this.setAttribute("aria-pressed",String(this.isFollowed));const e=(l=this.shadowRoot)==null?void 0:l.querySelector(".nostr-follow-button-container");e&&(t?(e.setAttribute("aria-disabled","true"),e.removeAttribute("tabindex")):(e.removeAttribute("aria-disabled"),e.setAttribute("tabindex","0")))}}customElements.get("nostr-follow-button")||customElements.define("nostr-follow-button",D);export{D as default};
//# sourceMappingURL=nostr-follow-button.es.js.map
