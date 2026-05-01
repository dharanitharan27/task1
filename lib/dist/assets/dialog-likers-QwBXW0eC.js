const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/zap-utils-BUWJ0brh.js","assets/base-styles-CaT-TTvM.js","assets/nostr-login-service-CQpoz-4_.js"])))=>i.map(i=>d[i]);
import{_ as x}from"./preload-helper-DJO94w6q.js";import{b as v,e as g}from"./zap-utils-BUWJ0brh.js";import{h as f,e as b,f as m,i as $}from"./base-styles-CaT-TTvM.js";import"./nostr-login-service-CQpoz-4_.js";function w(t="light"){const e=t==="dark";return`
    .likers-dialog-content {
      padding: 0;
      max-height: 60vh;
      overflow-y: auto;
    }

    .likers-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .like-entry {
      display: flex;
      align-items: center;
      padding: 12px;
      border-radius: 8px;
      background: ${e?"#2a2a2a":"#f8f9fa"};
      border: 1px solid ${e?"#3a3a3a":"#e9ecef"};
      transition: background-color 0.2s ease;
    }

    .like-entry:hover {
      background: ${e?"#3a3a3a":"#e9ecef"};
    }

    .like-author-info {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
    }

    .like-author-picture {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      object-fit: cover;
      flex-shrink: 0;
    }

    .like-author-picture-default {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: ${e?"#3a3a3a":"#e9ecef"};
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      flex-shrink: 0;
    }

    .like-author-details {
      display: flex;
      flex-direction: column;
      gap: 4px;
      flex: 1;
      min-width: 0;
    }

    .like-author-link {
      color: ${e?"#ffffff":"#000000"};
      text-decoration: none;
      font-weight: 500;
      font-size: 14px;
      transition: color 0.2s ease;
    }

    .like-author-link:hover {
      color: ${e?"#4a9eff":"#1877f2"};
      text-decoration: underline;
    }

    .like-date {
      color: ${e?"#b0b0b0":"#65676b"};
      font-size: 12px;
      font-weight: 400;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .like-status {
      font-weight: 500;
      font-size: 11px;
      padding: 2px 6px;
      border-radius: 4px;
    }

    .like-status.liked {
      color: ${e?"#4a9eff":"#1877f2"};
      background: ${e?"rgba(74, 158, 255, 0.1)":"rgba(24, 119, 242, 0.1)"};
    }

    .like-status.disliked {
      color: #d32f2f;
      background: rgba(211, 47, 47, 0.1);
    }

    .no-likes {
      text-align: center;
      color: ${e?"#b0b0b0":"#65676b"};
      font-size: 14px;
      padding: 40px 20px;
    }

    /* Skeleton loading states */
    .skeleton-entry {
      opacity: 0.7;
    }

    .skeleton-picture {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: linear-gradient(90deg, 
        ${e?"#3a3a3a":"#f0f0f0"} 25%, 
        ${e?"#4a4a4a":"#e0e0e0"} 50%, 
        ${e?"#3a3a3a":"#f0f0f0"} 75%
      );
      background-size: 200% 100%;
      animation: skeleton-loading 1.5s infinite;
      flex-shrink: 0;
    }

    .skeleton-name {
      width: 120px;
      height: 14px;
      background: linear-gradient(90deg, 
        ${e?"#3a3a3a":"#f0f0f0"} 25%, 
        ${e?"#4a4a4a":"#e0e0e0"} 50%, 
        ${e?"#3a3a3a":"#f0f0f0"} 75%
      );
      background-size: 200% 100%;
      animation: skeleton-loading 1.5s infinite;
      border-radius: 2px;
    }

    @keyframes skeleton-loading {
      0% {
        background-position: -200% 0;
      }
      100% {
        background-position: 200% 0;
      }
    }

    /* Responsive */
    @media (max-width: 480px) {
      .likers-dialog-content {
        max-height: 70vh;
      }

      .like-entry {
        padding: 10px;
      }

      .like-author-picture,
      .like-author-picture-default,
      .skeleton-picture {
        width: 36px;
        height: 36px;
      }

      .like-author-link {
        font-size: 13px;
      }

      .like-date {
        font-size: 11px;
      }
    }

    /* Scrollbar styling */
    .likers-dialog-content::-webkit-scrollbar {
      width: 6px;
    }

    .likers-dialog-content::-webkit-scrollbar-track {
      background: ${e?"#2a2a2a":"#f1f1f1"};
      border-radius: 3px;
    }

    .likers-dialog-content::-webkit-scrollbar-thumb {
      background: ${e?"#555":"#c1c1c1"};
      border-radius: 3px;
    }

    .likers-dialog-content::-webkit-scrollbar-thumb:hover {
      background: ${e?"#777":"#a8a8a8"};
    }
  `}const P=(t="light")=>{document.querySelectorAll("style[data-likers-dialog-styles]").forEach(r=>r.remove());const s=document.createElement("style");s.setAttribute("data-likers-dialog-styles","true"),s.textContent=w(t),document.head.appendChild(s)};function y(t,e){const s=b(t.authorName||"Unknown liker"),a=`https://njump.me/${t.authorNpub||f(t.authorPubkey)}`,c=$(t.authorPicture||"")&&t.authorPicture||"",i=c?`<img src="${c}" alt="${s}" class="like-author-picture" />`:'<div class="like-author-picture-default">👤</div>',n=t.content==="-",o=n?"Disliked":"Liked",l=n?"disliked":"liked";return`
    <div class="like-entry" data-like-index="${e}" data-author-pubkey="${t.authorPubkey}">
      <div class="like-author-info">
        ${i}
        <div class="like-author-details">
          <a href="${a}" target="_blank" rel="noopener noreferrer" class="like-author-link">
            ${s}
          </a>
          <div class="like-date">
            ${m(Math.floor(t.date.getTime()/1e3))}
            <span class="like-status ${l}">${o}</span>
          </div>
        </div>
      </div>
    </div>
  `}function L(t,e,s){const r=t.content==="-",a=r?"Disliked":"Liked",c=r?"disliked":"liked";return`
    <div class="like-entry skeleton-entry" data-like-index="${s}" data-author-pubkey="${t.authorPubkey}">
      <div class="like-author-info">
        <div class="skeleton-picture"></div>
        <div class="like-author-details">
          <div class="like-author-link skeleton-name">
            ${b(e)}
          </div>
          <div class="like-date">
            ${m(Math.floor(t.date.getTime()/1e3))}
            <span class="like-status ${c}">${a}</span>
          </div>
        </div>
      </div>
    </div>
  `}async function q(t){var o;const{likeDetails:e,theme:s="light",relays:r}=t;P(s),customElements.get("dialog-component")||await customElements.whenDefined("dialog-component");const a=document.createElement("dialog-component");a.setAttribute("header","Likers"),t.theme&&a.setAttribute("data-theme",t.theme);const c=await N(e);a.innerHTML=c,a.showModal();const i=a.querySelector(".nostr-base-dialog")||((o=a.shadowRoot)==null?void 0:o.querySelector(".nostr-base-dialog"))||document.body.querySelector(".nostr-base-dialog");if(!i)throw console.error("[openLikersDialog] Failed to find dialog element after showModal()"),new Error("Dialog element not found. The dialog may not have been created properly.");const n=i;return n&&e.length>0&&E(n,e,r),a}async function N(t){if(t.length===0)return`
      <div class="likers-dialog-content">
        <div class="likers-list">
          <div class="no-likes">No likes yet</div>
        </div>
      </div>
    `;const e=t.map(r=>f(r.authorPubkey));return`
    <div class="likers-dialog-content">
      <div class="likers-list">
        ${t.map((r,a)=>L(r,e[a],a)).join("")}
      </div>
    </div>
  `}async function E(t,e,s){const r=t.querySelector(".likers-list");if(!r)return;const a=[...new Set(e.map(c=>c.authorPubkey))];console.log("Nostr-Components: Likers dialog: Fetching profiles for",a.length,"unique authors");try{const c=await v(a,s),i=new Map;c.forEach(o=>{i.set(o.id,o.profile)});const n=new Map;a.forEach(o=>{n.set(o,f(o))});for(let o=0;o<e.length;o++){const l=e[o],d=i.get(l.authorPubkey),u=n.get(l.authorPubkey)||l.authorPubkey;let p;if(d){const h=g(d);p={...l,authorName:h.display_name||h.name||u,authorPicture:h.picture,authorNpub:u}}else p={...l,authorName:u,authorNpub:u};const k=r.querySelector(`[data-like-index="${o}"]`);if(k){const h=y(p,o);k.outerHTML=h}}console.log("Nostr-Components: Likers dialog: Progressive enhancement completed for",e.length,"like entries")}catch(c){console.error("Nostr-Components: Likers dialog: Error in batched profile enhancement",c),console.log("Nostr-Components: Likers dialog: Falling back to individual profile fetching"),await S(t,e,s)}}async function S(t,e,s){const r=t.querySelector(".likers-list");if(!r)return;const a=new Map,c=e.map(async(i,n)=>{if(a.has(i.authorPubkey)){const o=a.get(i.authorPubkey);return{index:n,enhanced:{...i,authorName:o.authorName,authorPicture:o.authorPicture,authorNpub:o.authorNpub}}}try{const{getProfileMetadata:o}=await x(async()=>{const{getProfileMetadata:k}=await import("./zap-utils-BUWJ0brh.js").then(h=>h.z);return{getProfileMetadata:k}},__vite__mapDeps([0,1,2])),l=await o(i.authorPubkey,s),d=g(l),u=f(i.authorPubkey),p={...i,authorName:d.display_name||d.name||u,authorPicture:d.picture,authorNpub:u};return a.set(i.authorPubkey,p),{index:n,enhanced:p}}catch(o){console.error("Nostr-Components: Likers dialog: Error fetching profile for",i.authorPubkey,o);const l=f(i.authorPubkey),d={...i,authorName:l,authorNpub:l};return a.set(i.authorPubkey,d),{index:n,enhanced:d}}});for(const i of c)try{const{index:n,enhanced:o}=await i,l=r.querySelector(`[data-like-index="${n}"]`);if(l){const d=y(o,n);l.outerHTML=d}}catch(n){console.error("Nostr-Components: Likers dialog: Error processing profile enhancement",n)}}export{P as injectLikersDialogStyles,q as openLikersDialog};
//# sourceMappingURL=dialog-likers-QwBXW0eC.js.map
