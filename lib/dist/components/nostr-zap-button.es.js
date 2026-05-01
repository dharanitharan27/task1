const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/zap-utils-BUWJ0brh.js","assets/base-styles-CaT-TTvM.js","assets/nostr-login-service-CQpoz-4_.js"])))=>i.map(i=>d[i]);
var Qt=Object.defineProperty;var Gt=(e,t,n)=>t in e?Qt(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var F=(e,t,n)=>Gt(e,typeof t!="symbol"?t+"":t,n);import{N as Wt}from"../assets/nostr-user-component-DfmdPDMu.js";import{d as Xt,g as Nt,h as tt,e as ot,f as xt,i as Tt,N as x}from"../assets/base-styles-CaT-TTvM.js";import{_ as te}from"../assets/preload-helper-DJO94w6q.js";import{g as ee,a as ne,f as oe,l as re,b as ae,e as Bt,i as ie,c as se}from"../assets/zap-utils-BUWJ0brh.js";import{e as ce}from"../assets/nostr-login-service-CQpoz-4_.js";import"../assets/user-resolver-VPyw-W6m.js";const le=(e="light")=>{const t=e==="dark";return`
    /* === ZAP DIALOG CONTENT STYLES === */
    .zap-dialog-content {
      text-align: center;
      color: ${t?"#ffffff":"#000000"};
    }

    .zap-dialog-content p {
      margin: 4px 0;
      word-break: break-word;
    }

    /* === AMOUNT BUTTONS === */
    .zap-dialog-content .amount-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 16px 0 8px;
    }

    .zap-dialog-content .amount-buttons button {
      flex: 1 1 30%;
      min-width: 72px;
      padding: 8px 0;
      border: 1px solid ${t?"#3a3a3a":"#e2e8f0"};
      border-radius: 6px;
      background: ${t?"#262626":"#f7fafc"};
      cursor: pointer;
      font-size: 14px;
      color: ${t?"#ffffff":"#000000"};
    }

    .zap-dialog-content .amount-buttons button.active {
      background: #7f00ff;
      color: #ffffff;
    }

    /* === ACTION BUTTONS === */
    .zap-dialog-content .cta-btn {
      width: 100%;
      padding: 12px 0;
      border: none;
      border-radius: 6px;
      font-size: 16px;
      margin-top: 16px;
      cursor: pointer;
      background: #7f00ff;
      color: #ffffff;
    }

    .zap-dialog-content .copy-btn {
      margin-top: 12px;
      cursor: pointer;
      font-size: 14px;
      background: none;
      border: none;
      color: #7f00ff;
    }

    .zap-dialog-content .update-zap-btn {
      background: #7f00ff;
      color: #ffffff;
    }

    /* === QR CODE === */
    .zap-dialog-content img.qr {
      margin-top: 16px;
      border: 1px solid ${t?"#3a3a3a":"#e2e8f0"};
      border-radius: 8px;
    }

    /* === INPUT CONTAINERS === */
    .zap-dialog-content .update-zap-container {
      display: flex;
      gap: 8px;
      align-items: center;
      margin-top: 8px;
    }

    .zap-dialog-content .update-zap-container .custom-amount {
      flex-grow: 1;
    }

    .zap-dialog-content .comment-container {
      display: flex;
      gap: 8px;
      align-items: center;
      margin-top: 8px;
    }

    .zap-dialog-content .comment-container .comment-input {
      flex-grow: 1;
    }

    .zap-dialog-content input {
      background: ${t?"#262626":"#ffffff"};
      border: 1px solid ${t?"#3a3a3a":"#e2e8f0"};
      color: ${t?"#ffffff":"#000000"};
    }

    /* === LOADING OVERLAY === */
    .nostr-base-dialog .loading-overlay {
      position: absolute;
      inset: 0;
      background: ${t?"rgba(0, 0, 0, 0.7)":"rgba(255, 255, 255, 0.7)"};
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 10px;
      opacity: 0;
      transition: opacity 0.2s ease;
      pointer-events: none;
    }

    .nostr-base-dialog.loading .loading-overlay {
      opacity: 1;
      pointer-events: auto;
    }

    .nostr-base-dialog .loading-overlay .loader {
      width: 40px;
      height: 40px;
      border: 4px solid ${t?"#3a3a3a":"#ccc"};
      border-top-color: #7f00ff;
      border-radius: 50%;
      animation: nstrc-spin 1s linear infinite;
    }

    /* === SUCCESS OVERLAY === */
    .nostr-base-dialog .success-overlay {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.65);
      display: flex;
      justify-content: center;
      align-items: center;
      color: #ffffff;
      font-size: 24px;
      border-radius: 10px;
      opacity: 0;
      transition: opacity 0.3s ease;
      pointer-events: none;
    }

    .nostr-base-dialog.success .success-overlay {
      opacity: 1;
      pointer-events: auto;
    }

    /* === ANIMATIONS === */
    @keyframes nstrc-spin {
      to {
        transform: rotate(360deg);
      }
    }
  `};var ue=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then},It={},L={};let bt;const de=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];L.getSymbolSize=function(t){if(!t)throw new Error('"version" cannot be null or undefined');if(t<1||t>40)throw new Error('"version" should be in range from 1 to 40');return t*4+17};L.getSymbolTotalCodewords=function(t){return de[t]};L.getBCHDigit=function(e){let t=0;for(;e!==0;)t++,e>>>=1;return t};L.setToSJISFunction=function(t){if(typeof t!="function")throw new Error('"toSJISFunc" is not a valid function.');bt=t};L.isKanjiModeEnabled=function(){return typeof bt<"u"};L.toSJIS=function(t){return bt(t)};var rt={};(function(e){e.L={bit:1},e.M={bit:0},e.Q={bit:3},e.H={bit:2};function t(n){if(typeof n!="string")throw new Error("Param is not a string");switch(n.toLowerCase()){case"l":case"low":return e.L;case"m":case"medium":return e.M;case"q":case"quartile":return e.Q;case"h":case"high":return e.H;default:throw new Error("Unknown EC Level: "+n)}}e.isValid=function(r){return r&&typeof r.bit<"u"&&r.bit>=0&&r.bit<4},e.from=function(r,o){if(e.isValid(r))return r;try{return t(r)}catch{return o}}})(rt);function Pt(){this.buffer=[],this.length=0}Pt.prototype={get:function(e){const t=Math.floor(e/8);return(this.buffer[t]>>>7-e%8&1)===1},put:function(e,t){for(let n=0;n<t;n++)this.putBit((e>>>t-n-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(e){const t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),e&&(this.buffer[t]|=128>>>this.length%8),this.length++}};var fe=Pt;function Q(e){if(!e||e<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}Q.prototype.set=function(e,t,n,r){const o=e*this.size+t;this.data[o]=n,r&&(this.reservedBit[o]=!0)};Q.prototype.get=function(e,t){return this.data[e*this.size+t]};Q.prototype.xor=function(e,t,n){this.data[e*this.size+t]^=n};Q.prototype.isReserved=function(e,t){return this.reservedBit[e*this.size+t]};var ge=Q,Lt={};(function(e){const t=L.getSymbolSize;e.getRowColCoords=function(r){if(r===1)return[];const o=Math.floor(r/7)+2,a=t(r),i=a===145?26:Math.ceil((a-13)/(2*o-2))*2,c=[a-7];for(let s=1;s<o-1;s++)c[s]=c[s-1]-i;return c.push(6),c.reverse()},e.getPositions=function(r){const o=[],a=e.getRowColCoords(r),i=a.length;for(let c=0;c<i;c++)for(let s=0;s<i;s++)c===0&&s===0||c===0&&s===i-1||c===i-1&&s===0||o.push([a[c],a[s]]);return o}})(Lt);var Mt={};const pe=L.getSymbolSize,St=7;Mt.getPositions=function(t){const n=pe(t);return[[0,0],[n-St,0],[0,n-St]]};var Rt={};(function(e){e.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const t={N1:3,N2:3,N3:40,N4:10};e.isValid=function(o){return o!=null&&o!==""&&!isNaN(o)&&o>=0&&o<=7},e.from=function(o){return e.isValid(o)?parseInt(o,10):void 0},e.getPenaltyN1=function(o){const a=o.size;let i=0,c=0,s=0,l=null,u=null;for(let y=0;y<a;y++){c=s=0,l=u=null;for(let g=0;g<a;g++){let d=o.get(y,g);d===l?c++:(c>=5&&(i+=t.N1+(c-5)),l=d,c=1),d=o.get(g,y),d===u?s++:(s>=5&&(i+=t.N1+(s-5)),u=d,s=1)}c>=5&&(i+=t.N1+(c-5)),s>=5&&(i+=t.N1+(s-5))}return i},e.getPenaltyN2=function(o){const a=o.size;let i=0;for(let c=0;c<a-1;c++)for(let s=0;s<a-1;s++){const l=o.get(c,s)+o.get(c,s+1)+o.get(c+1,s)+o.get(c+1,s+1);(l===4||l===0)&&i++}return i*t.N2},e.getPenaltyN3=function(o){const a=o.size;let i=0,c=0,s=0;for(let l=0;l<a;l++){c=s=0;for(let u=0;u<a;u++)c=c<<1&2047|o.get(l,u),u>=10&&(c===1488||c===93)&&i++,s=s<<1&2047|o.get(u,l),u>=10&&(s===1488||s===93)&&i++}return i*t.N3},e.getPenaltyN4=function(o){let a=0;const i=o.data.length;for(let s=0;s<i;s++)a+=o.data[s];return Math.abs(Math.ceil(a*100/i/5)-10)*t.N4};function n(r,o,a){switch(r){case e.Patterns.PATTERN000:return(o+a)%2===0;case e.Patterns.PATTERN001:return o%2===0;case e.Patterns.PATTERN010:return a%3===0;case e.Patterns.PATTERN011:return(o+a)%3===0;case e.Patterns.PATTERN100:return(Math.floor(o/2)+Math.floor(a/3))%2===0;case e.Patterns.PATTERN101:return o*a%2+o*a%3===0;case e.Patterns.PATTERN110:return(o*a%2+o*a%3)%2===0;case e.Patterns.PATTERN111:return(o*a%3+(o+a)%2)%2===0;default:throw new Error("bad maskPattern:"+r)}}e.applyMask=function(o,a){const i=a.size;for(let c=0;c<i;c++)for(let s=0;s<i;s++)a.isReserved(s,c)||a.xor(s,c,n(o,s,c))},e.getBestMask=function(o,a){const i=Object.keys(e.Patterns).length;let c=0,s=1/0;for(let l=0;l<i;l++){a(l),e.applyMask(l,o);const u=e.getPenaltyN1(o)+e.getPenaltyN2(o)+e.getPenaltyN3(o)+e.getPenaltyN4(o);e.applyMask(l,o),u<s&&(s=u,c=l)}return c}})(Rt);var at={};const U=rt,W=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],X=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];at.getBlocksCount=function(t,n){switch(n){case U.L:return W[(t-1)*4+0];case U.M:return W[(t-1)*4+1];case U.Q:return W[(t-1)*4+2];case U.H:return W[(t-1)*4+3];default:return}};at.getTotalCodewordsCount=function(t,n){switch(n){case U.L:return X[(t-1)*4+0];case U.M:return X[(t-1)*4+1];case U.Q:return X[(t-1)*4+2];case U.H:return X[(t-1)*4+3];default:return}};var Dt={},it={};const Y=new Uint8Array(512),et=new Uint8Array(256);(function(){let t=1;for(let n=0;n<255;n++)Y[n]=t,et[t]=n,t<<=1,t&256&&(t^=285);for(let n=255;n<512;n++)Y[n]=Y[n-255]})();it.log=function(t){if(t<1)throw new Error("log("+t+")");return et[t]};it.exp=function(t){return Y[t]};it.mul=function(t,n){return t===0||n===0?0:Y[et[t]+et[n]]};(function(e){const t=it;e.mul=function(r,o){const a=new Uint8Array(r.length+o.length-1);for(let i=0;i<r.length;i++)for(let c=0;c<o.length;c++)a[i+c]^=t.mul(r[i],o[c]);return a},e.mod=function(r,o){let a=new Uint8Array(r);for(;a.length-o.length>=0;){const i=a[0];for(let s=0;s<o.length;s++)a[s]^=t.mul(o[s],i);let c=0;for(;c<a.length&&a[c]===0;)c++;a=a.slice(c)}return a},e.generateECPolynomial=function(r){let o=new Uint8Array([1]);for(let a=0;a<r;a++)o=e.mul(o,new Uint8Array([1,t.exp(a)]));return o}})(Dt);const $t=Dt;function yt(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}yt.prototype.initialize=function(t){this.degree=t,this.genPoly=$t.generateECPolynomial(this.degree)};yt.prototype.encode=function(t){if(!this.genPoly)throw new Error("Encoder not initialized");const n=new Uint8Array(t.length+this.degree);n.set(t);const r=$t.mod(n,this.genPoly),o=this.degree-r.length;if(o>0){const a=new Uint8Array(this.degree);return a.set(r,o),a}return r};var he=yt,Ut={},_={},wt={};wt.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40};var R={};const _t="[0-9]+",me="[A-Z $%*+\\-./:]+";let J="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";J=J.replace(/u/g,"\\u");const be="(?:(?![A-Z0-9 $%*+\\-./:]|"+J+`)(?:.|[\r
]))+`;R.KANJI=new RegExp(J,"g");R.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");R.BYTE=new RegExp(be,"g");R.NUMERIC=new RegExp(_t,"g");R.ALPHANUMERIC=new RegExp(me,"g");const ye=new RegExp("^"+J+"$"),we=new RegExp("^"+_t+"$"),ve=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");R.testKanji=function(t){return ye.test(t)};R.testNumeric=function(t){return we.test(t)};R.testAlphanumeric=function(t){return ve.test(t)};(function(e){const t=wt,n=R;e.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},e.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},e.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},e.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},e.MIXED={bit:-1},e.getCharCountIndicator=function(a,i){if(!a.ccBits)throw new Error("Invalid mode: "+a);if(!t.isValid(i))throw new Error("Invalid version: "+i);return i>=1&&i<10?a.ccBits[0]:i<27?a.ccBits[1]:a.ccBits[2]},e.getBestModeForData=function(a){return n.testNumeric(a)?e.NUMERIC:n.testAlphanumeric(a)?e.ALPHANUMERIC:n.testKanji(a)?e.KANJI:e.BYTE},e.toString=function(a){if(a&&a.id)return a.id;throw new Error("Invalid mode")},e.isValid=function(a){return a&&a.bit&&a.ccBits};function r(o){if(typeof o!="string")throw new Error("Param is not a string");switch(o.toLowerCase()){case"numeric":return e.NUMERIC;case"alphanumeric":return e.ALPHANUMERIC;case"kanji":return e.KANJI;case"byte":return e.BYTE;default:throw new Error("Unknown mode: "+o)}}e.from=function(a,i){if(e.isValid(a))return a;try{return r(a)}catch{return i}}})(_);(function(e){const t=L,n=at,r=rt,o=_,a=wt,i=7973,c=t.getBCHDigit(i);function s(g,d,p){for(let C=1;C<=40;C++)if(d<=e.getCapacity(C,p,g))return C}function l(g,d){return o.getCharCountIndicator(g,d)+4}function u(g,d){let p=0;return g.forEach(function(C){const N=l(C.mode,d);p+=N+C.getBitsLength()}),p}function y(g,d){for(let p=1;p<=40;p++)if(u(g,p)<=e.getCapacity(p,d,o.MIXED))return p}e.from=function(d,p){return a.isValid(d)?parseInt(d,10):p},e.getCapacity=function(d,p,C){if(!a.isValid(d))throw new Error("Invalid QR Code version");typeof C>"u"&&(C=o.BYTE);const N=t.getSymbolTotalCodewords(d),m=n.getTotalCodewordsCount(d,p),v=(N-m)*8;if(C===o.MIXED)return v;const f=v-l(C,d);switch(C){case o.NUMERIC:return Math.floor(f/10*3);case o.ALPHANUMERIC:return Math.floor(f/11*2);case o.KANJI:return Math.floor(f/13);case o.BYTE:default:return Math.floor(f/8)}},e.getBestVersionForData=function(d,p){let C;const N=r.from(p,r.M);if(Array.isArray(d)){if(d.length>1)return y(d,N);if(d.length===0)return 1;C=d[0]}else C=d;return s(C.mode,C.getLength(),N)},e.getEncodedBits=function(d){if(!a.isValid(d)||d<7)throw new Error("Invalid QR Code version");let p=d<<12;for(;t.getBCHDigit(p)-c>=0;)p^=i<<t.getBCHDigit(p)-c;return d<<12|p}})(Ut);var qt={};const gt=L,Ft=1335,Ce=21522,kt=gt.getBCHDigit(Ft);qt.getEncodedBits=function(t,n){const r=t.bit<<3|n;let o=r<<10;for(;gt.getBCHDigit(o)-kt>=0;)o^=Ft<<gt.getBCHDigit(o)-kt;return(r<<10|o)^Ce};var Zt={};const Ee=_;function Z(e){this.mode=Ee.NUMERIC,this.data=e.toString()}Z.getBitsLength=function(t){return 10*Math.floor(t/3)+(t%3?t%3*3+1:0)};Z.prototype.getLength=function(){return this.data.length};Z.prototype.getBitsLength=function(){return Z.getBitsLength(this.data.length)};Z.prototype.write=function(t){let n,r,o;for(n=0;n+3<=this.data.length;n+=3)r=this.data.substr(n,3),o=parseInt(r,10),t.put(o,10);const a=this.data.length-n;a>0&&(r=this.data.substr(n),o=parseInt(r,10),t.put(o,a*3+1))};var ze=Z;const Se=_,ct=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function H(e){this.mode=Se.ALPHANUMERIC,this.data=e}H.getBitsLength=function(t){return 11*Math.floor(t/2)+6*(t%2)};H.prototype.getLength=function(){return this.data.length};H.prototype.getBitsLength=function(){return H.getBitsLength(this.data.length)};H.prototype.write=function(t){let n;for(n=0;n+2<=this.data.length;n+=2){let r=ct.indexOf(this.data[n])*45;r+=ct.indexOf(this.data[n+1]),t.put(r,11)}this.data.length%2&&t.put(ct.indexOf(this.data[n]),6)};var ke=H;const Ae=_;function O(e){this.mode=Ae.BYTE,typeof e=="string"?this.data=new TextEncoder().encode(e):this.data=new Uint8Array(e)}O.getBitsLength=function(t){return t*8};O.prototype.getLength=function(){return this.data.length};O.prototype.getBitsLength=function(){return O.getBitsLength(this.data.length)};O.prototype.write=function(e){for(let t=0,n=this.data.length;t<n;t++)e.put(this.data[t],8)};var Ne=O;const xe=_,Te=L;function V(e){this.mode=xe.KANJI,this.data=e}V.getBitsLength=function(t){return t*13};V.prototype.getLength=function(){return this.data.length};V.prototype.getBitsLength=function(){return V.getBitsLength(this.data.length)};V.prototype.write=function(e){let t;for(t=0;t<this.data.length;t++){let n=Te.toSJIS(this.data[t]);if(n>=33088&&n<=40956)n-=33088;else if(n>=57408&&n<=60351)n-=49472;else throw new Error("Invalid SJIS character: "+this.data[t]+`
Make sure your charset is UTF-8`);n=(n>>>8&255)*192+(n&255),e.put(n,13)}};var Be=V,Ht={exports:{}};(function(e){var t={single_source_shortest_paths:function(n,r,o){var a={},i={};i[r]=0;var c=t.PriorityQueue.make();c.push(r,0);for(var s,l,u,y,g,d,p,C,N;!c.empty();){s=c.pop(),l=s.value,y=s.cost,g=n[l]||{};for(u in g)g.hasOwnProperty(u)&&(d=g[u],p=y+d,C=i[u],N=typeof i[u]>"u",(N||C>p)&&(i[u]=p,c.push(u,p),a[u]=l))}if(typeof o<"u"&&typeof i[o]>"u"){var m=["Could not find a path from ",r," to ",o,"."].join("");throw new Error(m)}return a},extract_shortest_path_from_predecessor_list:function(n,r){for(var o=[],a=r;a;)o.push(a),n[a],a=n[a];return o.reverse(),o},find_path:function(n,r,o){var a=t.single_source_shortest_paths(n,r,o);return t.extract_shortest_path_from_predecessor_list(a,o)},PriorityQueue:{make:function(n){var r=t.PriorityQueue,o={},a;n=n||{};for(a in r)r.hasOwnProperty(a)&&(o[a]=r[a]);return o.queue=[],o.sorter=n.sorter||r.default_sorter,o},default_sorter:function(n,r){return n.cost-r.cost},push:function(n,r){var o={value:n,cost:r};this.queue.push(o),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};e.exports=t})(Ht);var Ie=Ht.exports;(function(e){const t=_,n=ze,r=ke,o=Ne,a=Be,i=R,c=L,s=Ie;function l(m){return unescape(encodeURIComponent(m)).length}function u(m,v,f){const b=[];let z;for(;(z=m.exec(f))!==null;)b.push({data:z[0],index:z.index,mode:v,length:z[0].length});return b}function y(m){const v=u(i.NUMERIC,t.NUMERIC,m),f=u(i.ALPHANUMERIC,t.ALPHANUMERIC,m);let b,z;return c.isKanjiModeEnabled()?(b=u(i.BYTE,t.BYTE,m),z=u(i.KANJI,t.KANJI,m)):(b=u(i.BYTE_KANJI,t.BYTE,m),z=[]),v.concat(f,b,z).sort(function(w,A){return w.index-A.index}).map(function(w){return{data:w.data,mode:w.mode,length:w.length}})}function g(m,v){switch(v){case t.NUMERIC:return n.getBitsLength(m);case t.ALPHANUMERIC:return r.getBitsLength(m);case t.KANJI:return a.getBitsLength(m);case t.BYTE:return o.getBitsLength(m)}}function d(m){return m.reduce(function(v,f){const b=v.length-1>=0?v[v.length-1]:null;return b&&b.mode===f.mode?(v[v.length-1].data+=f.data,v):(v.push(f),v)},[])}function p(m){const v=[];for(let f=0;f<m.length;f++){const b=m[f];switch(b.mode){case t.NUMERIC:v.push([b,{data:b.data,mode:t.ALPHANUMERIC,length:b.length},{data:b.data,mode:t.BYTE,length:b.length}]);break;case t.ALPHANUMERIC:v.push([b,{data:b.data,mode:t.BYTE,length:b.length}]);break;case t.KANJI:v.push([b,{data:b.data,mode:t.BYTE,length:l(b.data)}]);break;case t.BYTE:v.push([{data:b.data,mode:t.BYTE,length:l(b.data)}])}}return v}function C(m,v){const f={},b={start:{}};let z=["start"];for(let S=0;S<m.length;S++){const w=m[S],A=[];for(let B=0;B<w.length;B++){const P=w[B],D=""+S+B;A.push(D),f[D]={node:P,lastCount:0},b[D]={};for(let $=0;$<z.length;$++){const I=z[$];f[I]&&f[I].node.mode===P.mode?(b[I][D]=g(f[I].lastCount+P.length,P.mode)-g(f[I].lastCount,P.mode),f[I].lastCount+=P.length):(f[I]&&(f[I].lastCount=P.length),b[I][D]=g(P.length,P.mode)+4+t.getCharCountIndicator(P.mode,v))}}z=A}for(let S=0;S<z.length;S++)b[z[S]].end=0;return{map:b,table:f}}function N(m,v){let f;const b=t.getBestModeForData(m);if(f=t.from(v,b),f!==t.BYTE&&f.bit<b.bit)throw new Error('"'+m+'" cannot be encoded with mode '+t.toString(f)+`.
 Suggested mode is: `+t.toString(b));switch(f===t.KANJI&&!c.isKanjiModeEnabled()&&(f=t.BYTE),f){case t.NUMERIC:return new n(m);case t.ALPHANUMERIC:return new r(m);case t.KANJI:return new a(m);case t.BYTE:return new o(m)}}e.fromArray=function(v){return v.reduce(function(f,b){return typeof b=="string"?f.push(N(b,null)):b.data&&f.push(N(b.data,b.mode)),f},[])},e.fromString=function(v,f){const b=y(v,c.isKanjiModeEnabled()),z=p(b),S=C(z,f),w=s.find_path(S.map,"start","end"),A=[];for(let B=1;B<w.length-1;B++)A.push(S.table[w[B]].node);return e.fromArray(d(A))},e.rawSplit=function(v){return e.fromArray(y(v,c.isKanjiModeEnabled()))}})(Zt);const st=L,lt=rt,Pe=fe,Le=ge,Me=Lt,Re=Mt,pt=Rt,ht=at,De=he,nt=Ut,$e=qt,Ue=_,ut=Zt;function _e(e,t){const n=e.size,r=Re.getPositions(t);for(let o=0;o<r.length;o++){const a=r[o][0],i=r[o][1];for(let c=-1;c<=7;c++)if(!(a+c<=-1||n<=a+c))for(let s=-1;s<=7;s++)i+s<=-1||n<=i+s||(c>=0&&c<=6&&(s===0||s===6)||s>=0&&s<=6&&(c===0||c===6)||c>=2&&c<=4&&s>=2&&s<=4?e.set(a+c,i+s,!0,!0):e.set(a+c,i+s,!1,!0))}}function qe(e){const t=e.size;for(let n=8;n<t-8;n++){const r=n%2===0;e.set(n,6,r,!0),e.set(6,n,r,!0)}}function Fe(e,t){const n=Me.getPositions(t);for(let r=0;r<n.length;r++){const o=n[r][0],a=n[r][1];for(let i=-2;i<=2;i++)for(let c=-2;c<=2;c++)i===-2||i===2||c===-2||c===2||i===0&&c===0?e.set(o+i,a+c,!0,!0):e.set(o+i,a+c,!1,!0)}}function Ze(e,t){const n=e.size,r=nt.getEncodedBits(t);let o,a,i;for(let c=0;c<18;c++)o=Math.floor(c/3),a=c%3+n-8-3,i=(r>>c&1)===1,e.set(o,a,i,!0),e.set(a,o,i,!0)}function dt(e,t,n){const r=e.size,o=$e.getEncodedBits(t,n);let a,i;for(a=0;a<15;a++)i=(o>>a&1)===1,a<6?e.set(a,8,i,!0):a<8?e.set(a+1,8,i,!0):e.set(r-15+a,8,i,!0),a<8?e.set(8,r-a-1,i,!0):a<9?e.set(8,15-a-1+1,i,!0):e.set(8,15-a-1,i,!0);e.set(r-8,8,1,!0)}function He(e,t){const n=e.size;let r=-1,o=n-1,a=7,i=0;for(let c=n-1;c>0;c-=2)for(c===6&&c--;;){for(let s=0;s<2;s++)if(!e.isReserved(o,c-s)){let l=!1;i<t.length&&(l=(t[i]>>>a&1)===1),e.set(o,c-s,l),a--,a===-1&&(i++,a=7)}if(o+=r,o<0||n<=o){o-=r,r=-r;break}}}function Oe(e,t,n){const r=new Pe;n.forEach(function(s){r.put(s.mode.bit,4),r.put(s.getLength(),Ue.getCharCountIndicator(s.mode,e)),s.write(r)});const o=st.getSymbolTotalCodewords(e),a=ht.getTotalCodewordsCount(e,t),i=(o-a)*8;for(r.getLengthInBits()+4<=i&&r.put(0,4);r.getLengthInBits()%8!==0;)r.putBit(0);const c=(i-r.getLengthInBits())/8;for(let s=0;s<c;s++)r.put(s%2?17:236,8);return Ve(r,e,t)}function Ve(e,t,n){const r=st.getSymbolTotalCodewords(t),o=ht.getTotalCodewordsCount(t,n),a=r-o,i=ht.getBlocksCount(t,n),c=r%i,s=i-c,l=Math.floor(r/i),u=Math.floor(a/i),y=u+1,g=l-u,d=new De(g);let p=0;const C=new Array(i),N=new Array(i);let m=0;const v=new Uint8Array(e.buffer);for(let w=0;w<i;w++){const A=w<s?u:y;C[w]=v.slice(p,p+A),N[w]=d.encode(C[w]),p+=A,m=Math.max(m,A)}const f=new Uint8Array(r);let b=0,z,S;for(z=0;z<m;z++)for(S=0;S<i;S++)z<C[S].length&&(f[b++]=C[S][z]);for(z=0;z<g;z++)for(S=0;S<i;S++)f[b++]=N[S][z];return f}function je(e,t,n,r){let o;if(Array.isArray(e))o=ut.fromArray(e);else if(typeof e=="string"){let l=t;if(!l){const u=ut.rawSplit(e);l=nt.getBestVersionForData(u,n)}o=ut.fromString(e,l||40)}else throw new Error("Invalid data");const a=nt.getBestVersionForData(o,n);if(!a)throw new Error("The amount of data is too big to be stored in a QR Code");if(!t)t=a;else if(t<a)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+a+`.
`);const i=Oe(t,n,o),c=st.getSymbolSize(t),s=new Le(c);return _e(s,t),qe(s),Fe(s,t),dt(s,n,0),t>=7&&Ze(s,t),He(s,i),isNaN(r)&&(r=pt.getBestMask(s,dt.bind(null,s,n))),pt.applyMask(r,s),dt(s,n,r),{modules:s,version:t,errorCorrectionLevel:n,maskPattern:r,segments:o}}It.create=function(t,n){if(typeof t>"u"||t==="")throw new Error("No input text");let r=lt.M,o,a;return typeof n<"u"&&(r=lt.from(n.errorCorrectionLevel,lt.M),o=nt.from(n.version),a=pt.from(n.maskPattern),n.toSJISFunc&&st.setToSJISFunction(n.toSJISFunc)),je(t,o,r,a)};var Ot={},vt={};(function(e){function t(n){if(typeof n=="number"&&(n=n.toString()),typeof n!="string")throw new Error("Color should be defined as hex string");let r=n.slice().replace("#","").split("");if(r.length<3||r.length===5||r.length>8)throw new Error("Invalid hex color: "+n);(r.length===3||r.length===4)&&(r=Array.prototype.concat.apply([],r.map(function(a){return[a,a]}))),r.length===6&&r.push("F","F");const o=parseInt(r.join(""),16);return{r:o>>24&255,g:o>>16&255,b:o>>8&255,a:o&255,hex:"#"+r.slice(0,6).join("")}}e.getOptions=function(r){r||(r={}),r.color||(r.color={});const o=typeof r.margin>"u"||r.margin===null||r.margin<0?4:r.margin,a=r.width&&r.width>=21?r.width:void 0,i=r.scale||4;return{width:a,scale:a?4:i,margin:o,color:{dark:t(r.color.dark||"#000000ff"),light:t(r.color.light||"#ffffffff")},type:r.type,rendererOpts:r.rendererOpts||{}}},e.getScale=function(r,o){return o.width&&o.width>=r+o.margin*2?o.width/(r+o.margin*2):o.scale},e.getImageWidth=function(r,o){const a=e.getScale(r,o);return Math.floor((r+o.margin*2)*a)},e.qrToImageData=function(r,o,a){const i=o.modules.size,c=o.modules.data,s=e.getScale(i,a),l=Math.floor((i+a.margin*2)*s),u=a.margin*s,y=[a.color.light,a.color.dark];for(let g=0;g<l;g++)for(let d=0;d<l;d++){let p=(g*l+d)*4,C=a.color.light;if(g>=u&&d>=u&&g<l-u&&d<l-u){const N=Math.floor((g-u)/s),m=Math.floor((d-u)/s);C=y[c[N*i+m]?1:0]}r[p++]=C.r,r[p++]=C.g,r[p++]=C.b,r[p]=C.a}}})(vt);(function(e){const t=vt;function n(o,a,i){o.clearRect(0,0,a.width,a.height),a.style||(a.style={}),a.height=i,a.width=i,a.style.height=i+"px",a.style.width=i+"px"}function r(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}e.render=function(a,i,c){let s=c,l=i;typeof s>"u"&&(!i||!i.getContext)&&(s=i,i=void 0),i||(l=r()),s=t.getOptions(s);const u=t.getImageWidth(a.modules.size,s),y=l.getContext("2d"),g=y.createImageData(u,u);return t.qrToImageData(g.data,a,s),n(y,l,u),y.putImageData(g,0,0),l},e.renderToDataURL=function(a,i,c){let s=c;typeof s>"u"&&(!i||!i.getContext)&&(s=i,i=void 0),s||(s={});const l=e.render(a,i,s),u=s.type||"image/png",y=s.rendererOpts||{};return l.toDataURL(u,y.quality)}})(Ot);var Vt={};const Ke=vt;function At(e,t){const n=e.a/255,r=t+'="'+e.hex+'"';return n<1?r+" "+t+'-opacity="'+n.toFixed(2).slice(1)+'"':r}function ft(e,t,n){let r=e+t;return typeof n<"u"&&(r+=" "+n),r}function Ye(e,t,n){let r="",o=0,a=!1,i=0;for(let c=0;c<e.length;c++){const s=Math.floor(c%t),l=Math.floor(c/t);!s&&!a&&(a=!0),e[c]?(i++,c>0&&s>0&&e[c-1]||(r+=a?ft("M",s+n,.5+l+n):ft("m",o,0),o=0,a=!1),s+1<t&&e[c+1]||(r+=ft("h",i),i=0)):o++}return r}Vt.render=function(t,n,r){const o=Ke.getOptions(n),a=t.modules.size,i=t.modules.data,c=a+o.margin*2,s=o.color.light.a?"<path "+At(o.color.light,"fill")+' d="M0 0h'+c+"v"+c+'H0z"/>':"",l="<path "+At(o.color.dark,"stroke")+' d="'+Ye(i,a,o.margin)+'"/>',u='viewBox="0 0 '+c+" "+c+'"',g='<svg xmlns="http://www.w3.org/2000/svg" '+(o.width?'width="'+o.width+'" height="'+o.width+'" ':"")+u+' shape-rendering="crispEdges">'+s+l+`</svg>
`;return typeof r=="function"&&r(null,g),g};const Je=ue,mt=It,jt=Ot,Qe=Vt;function Ct(e,t,n,r,o){const a=[].slice.call(arguments,1),i=a.length,c=typeof a[i-1]=="function";if(!c&&!Je())throw new Error("Callback required as last argument");if(c){if(i<2)throw new Error("Too few arguments provided");i===2?(o=n,n=t,t=r=void 0):i===3&&(t.getContext&&typeof o>"u"?(o=r,r=void 0):(o=r,r=n,n=t,t=void 0))}else{if(i<1)throw new Error("Too few arguments provided");return i===1?(n=t,t=r=void 0):i===2&&!t.getContext&&(r=n,n=t,t=void 0),new Promise(function(s,l){try{const u=mt.create(n,r);s(e(u,t,r))}catch(u){l(u)}})}try{const s=mt.create(n,r);o(null,e(s,t,r))}catch(s){o(s)}}mt.create;Ct.bind(null,jt.render);var Ge=Ct.bind(null,jt.renderToDataURL);Ct.bind(null,function(e,t,n){return Qe.render(e,n)});const We=(e="light")=>{document.querySelectorAll("style[data-zap-dialog-styles]").forEach(r=>r.remove());const n=document.createElement("style");n.setAttribute("data-zap-dialog-styles","true"),n.textContent=le(e),document.head.appendChild(n)};async function Xe(e){var zt;const{npub:t,relays:n,cachedDialogComponent:r,buttonColor:o,fixedAmount:a,defaultAmount:i,initialAmount:c,url:s}=e,l=Xt(t);if(customElements.get("dialog-component")||await customElements.whenDefined("dialog-component"),r){const h=document.querySelector(".nostr-base-dialog");if(h){h.classList.remove("success"),h.querySelectorAll(".amount-buttons, .update-zap-container, .comment-container, .cta-btn, .copy-btn").forEach(M=>{M instanceof HTMLElement&&(M.style.display="")});const E=h.querySelector(".update-zap-btn");E&&(E.style.display="");const T=h.querySelector(".success-overlay");return T&&(T.style.opacity="0",T.style.pointerEvents="none"),v(h),r.showModal(),r}}const u=[21,100,1e3];let y;typeof a=="number"&&a>0?y=a:typeof i=="number"&&i>0?y=i:typeof c=="number"&&c>0?y=c:y=u[0];let g="",d="",p=null;async function C(h,k){const E=l,T=n.split(",").map(q=>q.trim()).filter(Boolean),M=await ee(E,T);if(!M)throw new Error("Profile not found. The user may not have a profile set up on the relays.");const j=await ne(M);if(!j)throw new Error("Zap endpoint not found. The user may not have a Lightning address configured.");const K=await oe({zapEndpoint:j,amount:h*1e3,comment:k,authorId:E,normalizedRelays:T,anon:e.anon,url:s});d=K,p&&p(),p=re({relays:T,receiversPubKey:l,invoice:K,onSuccess:Et})}async function N(h){if(!h||h.trim().length===0)throw console.error("Empty invoice provided to QR code generator"),new Error("Invoice is empty");try{const k=await Ge(h,{width:240,margin:1,color:{dark:"#000000",light:"#ffffff"}});if(!k||!k.startsWith("data:image"))throw new Error("Invalid QR code data URL generated");return k}catch(k){return console.error("Failed to generate QR code:",k),`data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 100 100">
        <rect width="100%" height="100%" fill="white"/>
        <text x="50%" y="50%" font-family="monospace" font-size="10" text-anchor="middle" dominant-baseline="middle" fill="black">
          Invoice: ${h.substring(0,20).replace(/[<>]/g,"")}...
        </text>
      </svg>`}}function m(h,k){h.querySelectorAll("button").forEach(E=>{E.dataset.val===String(k)?E.classList.add("active"):E.classList.remove("active")})}async function v(h){h.classList.add("loading");try{await C(y,g);const E=(h.querySelector(".dialog-content")||h).querySelector("img.qr");if(!E){console.error("QR image element not found in dialog");return}if(!d||d.trim().length===0){console.error("Invoice is empty, cannot generate QR code"),E.alt="No invoice available",E.style.display="none";return}try{const M=await N(d);E.src=M,E.style.display="block",E.onerror=()=>{console.error("Failed to load QR code image"),E.alt="QR code failed to load",E.style.display="none"}}catch(M){console.error("Failed to generate QR code:",M),E.alt="QR code generation failed",E.style.display="none"}const T=h.querySelector(".cta-btn");T&&(T.disabled=!1)}catch(k){console.error("Failed to load invoice:",k);const E=h.querySelector(".dialog-content");if(E){const j=(k==null?void 0:k.message)||"Failed to load invoice",K=E.querySelector(".zap-error-message");if(K)K.textContent=j;else{const q=document.createElement("div");q.className="zap-error-message",q.style.cssText="color: #dc3545; padding: 12px; margin: 16px 0; background: #f8d7da; border: 1px solid #f5c6cb; border-radius: 6px;",q.textContent=j;const G=E.querySelector("img.qr");G&&G.parentNode?G.parentNode.insertBefore(q,G):E.insertBefore(q,E.firstChild)}}const T=h.querySelector("img.qr");T&&(T.style.display="none");const M=h.querySelector(".cta-btn");M&&(M.disabled=!0)}finally{h.classList.remove("loading")}}We(e.theme||"light");const f=document.createElement("dialog-component");f.setAttribute("header","Send a Zap"),e.theme&&f.setAttribute("data-theme",e.theme);const b=u.map(h=>`<button type="button" data-val="${h}">${h} ⚡</button>`).join(""),z=typeof a=="number"&&a>0;f.innerHTML=`
      <div class="zap-dialog-content">
        ${z?"":`<div class="amount-buttons">${b}</div>`}
        ${z?`<p class="zapping-amount">Zapping ${a} sats</p>`:""}
        ${z?"":`<div class="update-zap-container">
          <input type="number" min="1" placeholder="Custom sats" class="custom-amount" style="width:100%;padding:8px;border:1px solid #e2e8f0;border-radius:6px" />
          <button type="button" class="update-zap-btn" style="padding:8px 12px;border:none;border-radius:6px;background:#7f00ff;color:#fff">Update Zap</button>
        </div>`}
        ${z?"":`<div class="comment-container">
          <input type="text" placeholder="Comment (optional)" class="comment-input" style="width:100%;padding:8px;border:1px solid #e2e8f0;border-radius:6px" />
          <button type="button" class="add-comment-btn" style="padding:8px 12px;border:none;border-radius:6px;background:#7f00ff;color:#fff">Add</button>
        </div>`}
        <img class="qr" width="240" height="240" alt="QR Code" style="cursor:pointer;display:block;margin:0 auto;" />
        <br />
        <button type="button" class="copy-btn">Copy invoice</button>
        <button type="button" class="cta-btn" disabled>Open in wallet</button>
        <div class="loading-overlay"><div class="loader"></div></div>
        <div class="success-overlay">⚡ Thank you!</div>
      </div>
  `,f.showModal();const S=f.querySelector(".nostr-base-dialog")||((zt=f.shadowRoot)==null?void 0:zt.querySelector(".nostr-base-dialog"))||document.body.querySelector(".nostr-base-dialog");if(!S)throw console.error("[showZapDialog] Failed to find dialog element after showModal()"),new Error("Dialog element not found. The dialog may not have been created properly.");const w=S,A=w.querySelector(".amount-buttons");A&&A.addEventListener("click",async h=>{const k=h.target;if(k.tagName==="BUTTON"){const E=Number(k.dataset.val);if(!isNaN(E)){y=E,m(A,E);const T=w.querySelector(".cta-btn");T.disabled=!0,await v(w)}}});const B=w.querySelector(".custom-amount");B&&B.addEventListener("input",async h=>{const k=Number(h.target.value);if(k>0){y=k,A&&m(A,-1);const E=w.querySelector(".cta-btn");E.disabled=!0}});const P=w.querySelector(".comment-input");P&&P.addEventListener("input",h=>{g=h.target.value.slice(0,200)});const D=async()=>{d&&(await navigator.clipboard.writeText(d),w.querySelector(".copy-btn").textContent="Copied!",setTimeout(()=>{w.querySelector(".copy-btn").textContent="Copy invoice"},1500))};w.querySelector(".copy-btn").onclick=D,w.querySelector("img.qr").onclick=D;const $=w.querySelector(".update-zap-btn");$&&$.addEventListener("click",async()=>{const h=Number(B==null?void 0:B.value);!isNaN(h)&&h>0&&(y=h,$.disabled=!0,await v(w),$.disabled=!1)});const I=w.querySelector(".add-comment-btn");I&&I.addEventListener("click",async()=>{I.disabled=!0,await v(w),I.disabled=!1}),w.querySelector(".cta-btn").onclick=async()=>{if(d){if(window.webln)try{await window.webln.enable(),await window.webln.sendPayment(d),Et();return}catch(h){console.error("Nostr-Components: Zap button: webln payment failed",h),w.close()}window.location.href=`lightning:${d}`}};function Et(){w.classList.add("success");const h=w.querySelector(".success-overlay");h.style.opacity="1",h.style.pointerEvents="none",w.querySelectorAll(".amount-buttons, .update-zap-container, .comment-container, .cta-btn, .copy-btn").forEach(E=>{E instanceof HTMLElement&&(E.style.display="none")})}if(w.addEventListener("close",()=>{p&&p()}),o){const h=o;w.querySelector(".cta-btn").style.background=h,w.querySelector(".cta-btn").style.color=tn(h)}if(await v(w),A&&u.includes(y))m(A,y);else if(!z){const h=w.querySelector(".custom-amount");h&&(h.value=String(y)),A&&m(A,-1)}return f}function tn(e){e=e.replace("#",""),e.length===3&&(e=e.split("").map(a=>a+a).join(""));const t=parseInt(e.slice(0,2),16),n=parseInt(e.slice(2,4),16),r=parseInt(e.slice(4,6),16);return(t*299+n*587+r*114)/1e3>125?"#000":"#fff"}const en=()=>`
    /* Help Dialog Content Styles */
    .help-content {
      padding: var(--nostrc-spacing-md, 12px);
    }

    .help-content p {
      margin: 0 0 var(--nostrc-spacing-md, 12px) 0;
      color: var(--nostrc-theme-text-primary, #333333);
      line-height: 1.5;
    }

    .help-content p:last-child {
      margin-bottom: 0;
    }

    .help-content ul {
      margin: 0 0 var(--nostrc-spacing-md, 12px) 0;
      padding-left: var(--nostrc-spacing-lg, 16px);
      color: var(--nostrc-theme-text-primary, #333333);
    }

    .help-content li {
      margin-bottom: var(--nostrc-spacing-xs, 4px);
      line-height: 1.5;
    }

    .help-content li:last-child {
      margin-bottom: 0;
    }

    .help-content strong {
      font-weight: 600;
      color: var(--nostrc-theme-text-primary, #333333);
    }

    .help-content a:not(.youtube-link) {
      color: var(--nostrc-theme-primary, #0066cc);
      text-decoration: underline;
    }

    .help-content a:not(.youtube-link):hover {
      color: var(--nostrc-theme-primary-hover, #0052a3);
    }

    .youtube-link {
      display: inline-block;
      background: var(--nostrc-color-primary, #7f00ff);
      color: var(--nostrc-color-text-on-primary, #ffffff);
      padding: var(--nostrc-spacing-sm, 8px) var(--nostrc-spacing-md, 12px);
      border-radius: var(--nostrc-border-radius-md, 6px);
      text-decoration: none;
      font-weight: var(--nostrc-font-weight-medium, 500);
      margin-top: var(--nostrc-spacing-md, 12px);
      transition: background-color 0.2s ease;
    }

    .youtube-link:hover {
      background: var(--nostrc-color-primary-hover, #6b00d9);
    }
  `,nn="https://www.youtube.com/shorts/PDnrh8pkF3g",on=()=>{if(document.querySelector("style[data-help-dialog-styles]"))return;const e=document.createElement("style");e.setAttribute("data-help-dialog-styles","true"),e.textContent=en(),document.head.appendChild(e)},rn=async e=>{on(),customElements.get("dialog-component")||await customElements.whenDefined("dialog-component");const t=document.createElement("dialog-component");t.setAttribute("header","What is a Zap?"),e&&t.setAttribute("data-theme",e),t.innerHTML=`
    <div class="help-content">
      <p>Send instant tips to support content creators! Zaps are small Bitcoin Lightning payments that go directly to creators—no middleman.</p>
      <ul>
        <li>Send any amount instantly</li>
        <li>Money goes straight to the creator</li>
        <li>Powered by Bitcoin Lightning Network</li>
      </ul>
      <p><strong>How it works:</strong> Click zap, choose amount, scan QR code with a Lightning wallet, done!</p>
      <a href="${nn}" target="_blank" rel="noopener noreferrer" class="youtube-link">
        Watch Tutorial
      </a>
    </div>
  `,t.showModal()};function an(e="light"){const t=e==="dark";return Nt(`
    /* === ZAPPERS DIALOG CONTENT STYLES === */
    .zappers-dialog-content {
      overflow: hidden;
    }

    .zappers-list {
      max-height: 60vh;
      overflow-y: auto;
    }

    /* Individual zap entry */
    .zap-entry {
      padding: var(--nostrc-spacing-md, 16px);
      border-bottom: 1px solid ${t?"#333333":"#f3f4f6"};
      transition: background-color 0.2s ease;
    }

    .zap-entry:last-child {
      border-bottom: none;
    }

    .zap-entry:hover {
      background: ${t?"#2a2a2a":"#f9fafb"};
    }

    .zap-author-info {
      display: flex;
      align-items: center;
      gap: var(--nostrc-spacing-md, 16px);
    }

    .zap-author-picture {
      width: 40px;
      height: 40px;
      border-radius: var(--nostrc-border-radius-full, 50%);
      object-fit: cover;
      border: 2px solid ${t?"#374151":"#e5e7eb"};
    }

    .zap-author-picture-default {
      width: 40px;
      height: 40px;
      border-radius: var(--nostrc-border-radius-full, 50%);
      background: ${t?"#374151":"#f3f4f6"};
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: var(--nostrc-font-size-lg, 18px);
      color: ${t?"#9ca3af":"#6b7280"};
      border: 2px solid ${t?"#4b5563":"#d1d5db"};
    }

    .zap-author-details {
      flex: 1;
      min-width: 0;
    }

    .zap-author-link {
      display: block;
      font-weight: 500;
      color: ${t?"#ffffff":"#1a1a1a"};
      text-decoration: none;
      font-size: var(--nostrc-font-size-base, 16px);
      margin-bottom: var(--nostrc-spacing-xs, 4px);
      transition: color 0.2s ease;
    }

    .zap-author-link:hover {
      color: var(--nostrc-color-primary, #7f00ff);
    }

    .zap-comment {
      font-size: var(--nostrc-font-size-sm, 14px);
      color: ${t?"#d1d5db":"#4b5563"};
      margin: var(--nostrc-spacing-xs, 4px) 0;
      line-height: 1.4;
      word-wrap: break-word;
      white-space: pre-wrap;
    }

    .zap-amount-date {
      font-size: var(--nostrc-font-size-sm, 14px);
      color: ${t?"#9ca3af":"#6b7280"};
      display: flex;
      align-items: center;
      gap: var(--nostrc-spacing-xs, 4px);
    }

    /* Loading skeleton with npub */
    .skeleton-entry {
      display: flex;
      align-items: center;
      gap: var(--nostrc-spacing-md, 16px);
      padding: var(--nostrc-spacing-md, 16px);
      border-bottom: 1px solid ${t?"#333333":"#f3f4f6"};
    }

    .skeleton-entry:last-child {
      border-bottom: none;
    }

    .skeleton-picture {
      width: 40px;
      height: 40px;
      border-radius: var(--nostrc-border-radius-full, 50%);
      background: linear-gradient(90deg, 
        ${t?"#374151":"#f0f0f0"} 25%, 
        ${t?"#4b5563":"#e0e0e0"} 50%, 
        ${t?"#374151":"#f0f0f0"} 75%
      );
      background-size: 200% 100%;
      animation: skeleton-loading 1.5s infinite;
    }

    .skeleton-name {
      font-size: var(--nostrc-font-size-base, 16px);
      font-weight: 500;
      color: ${t?"#9ca3af":"#6b7280"};
      font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace;
      word-break: break-all;
      line-height: 1.2;
    }

    @keyframes skeleton-loading {
      0% {
        background-position: 200% 0;
      }
      100% {
        background-position: -200% 0;
      }
    }

    /* Empty state */
    .no-zaps {
      text-align: center;
      padding: var(--nostrc-spacing-xl, 32px);
      color: ${t?"#9ca3af":"#6b7280"};
      font-size: var(--nostrc-font-size-base, 16px);
    }

    /* Responsive design */
    @media (max-width: 640px) {
      .zap-author-picture,
      .zap-author-picture-default,
      .skeleton-picture {
        width: 36px;
        height: 36px;
      }
      
      .zap-author-link {
        font-size: var(--nostrc-font-size-sm, 14px);
      }
      
      .zap-amount-date {
        font-size: var(--nostrc-font-size-xs, 12px);
      }
    }

    /* Scrollbar styling */
    .zappers-list::-webkit-scrollbar {
      width: 6px;
    }

    .zappers-list::-webkit-scrollbar-track {
      background: ${t?"#2a2a2a":"#f1f5f9"};
      border-radius: 3px;
    }

    .zappers-list::-webkit-scrollbar-thumb {
      background: ${t?"#4b5563":"#cbd5e1"};
      border-radius: 3px;
    }

    .zappers-list::-webkit-scrollbar-thumb:hover {
      background: ${t?"#6b7280":"#94a3b8"};
    }
  `)}const sn=(e="light")=>{document.querySelectorAll("style[data-zappers-dialog-styles]").forEach(r=>r.remove());const n=document.createElement("style");n.setAttribute("data-zappers-dialog-styles","true"),n.textContent=an(e),document.head.appendChild(n)};function Kt(e,t){const n=ot(e.authorName||"Unknown zapper"),o=`https://njump.me/${ie(e.authorNpub||"")?e.authorNpub:""}`,a=Tt(e.authorPicture||"")&&e.authorPicture||"",i=e.authorPicture?`<img src="${a}" alt="${n}" class="zap-author-picture" />`:'<div class="zap-author-picture-default">👤</div>',c=e.comment?`<div class="zap-comment">${e.comment}</div>`:"";return`
    <div class="zap-entry" data-zap-index="${t}" data-author-pubkey="${e.authorPubkey}">
      <div class="zap-author-info">
        ${i}
        <div class="zap-author-details">
          <a href="${o}" target="_blank" rel="noopener noreferrer" class="zap-author-link">
            ${n}
          </a>
          ${c}
          <div class="zap-amount-date">
            ${e.amount.toLocaleString()} ⚡ • ${xt(Math.floor(e.date.getTime()/1e3))}
          </div>
        </div>
      </div>
    </div>
  `}function cn(e,t,n){return`
    <div class="zap-entry skeleton-entry" data-zap-index="${n}" data-author-pubkey="${e.authorPubkey}">
      <div class="zap-author-info">
        <div class="skeleton-picture"></div>
        <div class="zap-author-details">
          <div class="zap-author-link skeleton-name">
            ${ot(t)}
          </div>
          <div class="zap-amount-date">
            ${e.amount.toLocaleString()} ⚡ • ${xt(Math.floor(e.date.getTime()/1e3))}
          </div>
        </div>
      </div>
    </div>
  `}async function ln(e){var s;const{zapDetails:t,theme:n="light",relays:r}=e;sn(n),customElements.get("dialog-component")||await customElements.whenDefined("dialog-component");const o=document.createElement("dialog-component");o.setAttribute("header","Zappers"),e.theme&&o.setAttribute("data-theme",e.theme);const a=await un(t);o.innerHTML=a,o.showModal();const i=o.querySelector(".nostr-base-dialog")||((s=o.shadowRoot)==null?void 0:s.querySelector(".nostr-base-dialog"))||document.body.querySelector(".nostr-base-dialog");if(!i)throw console.error("[showZappersDialog] Failed to find dialog element after showModal()"),new Error("Dialog element not found. The dialog may not have been created properly.");const c=i;return c&&t.length>0&&dn(c,t,r),o}async function un(e){if(e.length===0)return`
      <div class="zappers-dialog-content">
        <div class="zappers-list">
          <div class="no-zaps">No zaps received yet</div>
        </div>
      </div>
    `;const t=e.map(r=>tt(r.authorPubkey));return`
    <div class="zappers-dialog-content">
      <div class="zappers-list">
        ${e.map((r,o)=>cn(r,t[o],o)).join("")}
      </div>
    </div>
  `}async function dn(e,t,n){const r=e.querySelector(".zappers-list");if(!r)return;const o=[...new Set(t.map(a=>a.authorPubkey))];console.log("Nostr-Components: Zappers dialog: Fetching profiles for",o.length,"unique authors");try{const a=await ae(o,n),i=new Map;a.forEach(s=>{i.set(s.id,s.profile)});const c=new Map;o.forEach(s=>{c.set(s,tt(s))});for(let s=0;s<t.length;s++){const l=t[s],u=i.get(l.authorPubkey),y=c.get(l.authorPubkey)||l.authorPubkey;let g;if(u){const p=Bt(u);g={...l,authorName:p.display_name||p.name||y,authorPicture:p.picture,authorNpub:y}}else g={...l,authorName:y,authorNpub:y};const d=r.querySelector(`[data-zap-index="${s}"]`);if(d){const p=Kt(g,s);d.outerHTML=p}}console.log("Nostr-Components: Zappers dialog: Progressive enhancement completed for",t.length,"zap entries")}catch(a){console.error("Nostr-Components: Zappers dialog: Error in batched profile enhancement",a),console.log("Nostr-Components: Zappers dialog: Falling back to individual profile fetching"),await fn(e,t,n)}}async function fn(e,t,n){const r=e.querySelector(".zappers-list");if(!r)return;const o=new Map,a=t.map(async(i,c)=>{if(o.has(i.authorPubkey)){const s=o.get(i.authorPubkey);return{index:c,enhanced:{...i,authorName:s.authorName,authorPicture:s.authorPicture,authorNpub:s.authorNpub}}}try{const{getProfileMetadata:s}=await te(async()=>{const{getProfileMetadata:d}=await import("../assets/zap-utils-BUWJ0brh.js").then(p=>p.z);return{getProfileMetadata:d}},__vite__mapDeps([0,1,2])),l=await s(i.authorPubkey,n),u=Bt(l),y=tt(i.authorPubkey),g={...i,authorName:u.display_name||u.name||y,authorPicture:u.picture,authorNpub:y};return o.set(i.authorPubkey,g),{index:c,enhanced:g}}catch(s){console.error("Nostr-Components: Zappers dialog: Error fetching profile for",i.authorPubkey,s);const l=tt(i.authorPubkey),u={...i,authorName:l,authorNpub:l};return o.set(i.authorPubkey,u),{index:c,enhanced:u}}});for(const i of a)try{const{index:c,enhanced:s}=await i,l=r.querySelector(`[data-zap-index="${c}"]`);if(l){const u=Kt(s,c);l.outerHTML=u}}catch(c){console.error("Nostr-Components: Zappers dialog: Error processing profile enhancement",c)}}function gn({isLoading:e,isError:t,isSuccess:n,errorMessage:r,buttonText:o,totalZapAmount:a,isAmountLoading:i,hasZaps:c=!1}){if(t)return hn(r||"");if(e)return pn(i);const s=Jt(),l=`<span>${ot(o)}</span>`;return Yt(s,l,a,i,c)}function pn(e){return Yt(Jt(),'<span class="button-text-skeleton"></span>',null,e)}function hn(e){return mn('<div class="error-icon">&#9888;</div>',ot(e))}function mn(e,t){return`
    <div class="nostr-zap-button-container">
      <div class="nostr-zap-button-left-container">
        ${e}
      </div>
      <div class="nostr-zap-button-right-container">
        ${t}
      </div>
    </div>
  `}function Yt(e,t,n,r,o=!1){const a=r?'<span class="total-zap-amount skeleton"></span>':n!==null?`<span class="total-zap-amount${o?" clickable":""}">${n.toLocaleString()} ⚡ sats received</span>`:"";return`
    <div class="nostr-zap-button-container">
      <button class="nostr-zap-button">
        ${e}
        ${t}
      </button>
      ${a} <button class="help-icon" title="What is a zap?">?</button>
    </div>
  `}function Jt(){return'<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M13 2L3 14h7v8l10-12h-7z" fill="#FFC800"/></svg>'}function bn(){return Nt(`
    /* === ZAP BUTTON CONTAINER PATTERN === */
    :host {
      /* Icon sizing (overridable via CSS variables) */
      --nostrc-icon-height: 25px;
      --nostrc-icon-width: 25px;

      /* Zap button CSS variables (overridable by parent components) */
      --nostrc-zap-btn-padding: var(--nostrc-spacing-sm) var(--nostrc-spacing-md);
      --nostrc-zap-btn-border-radius: var(--nostrc-border-radius-md);
      --nostrc-zap-btn-border: var(--nostrc-border-width) solid var(--nostrc-color-border);
      --nostrc-zap-btn-min-height: 47px;
      --nostrc-zap-btn-width: auto;
      --nostrc-zap-btn-horizontal-alignment: left;
      --nostrc-zap-btn-bg: var(--nostrc-theme-bg, #ffffff);
      --nostrc-zap-btn-color: var(--nostrc-theme-text-primary, #333333);
      --nostrc-zap-btn-font-family: var(--nostrc-font-family-primary);
      --nostrc-zap-btn-font-size: var(--nostrc-font-size-base);
      
      /* Hover state variables */
      --nostrc-zap-btn-hover-bg: var(--nostrc-theme-hover-bg, rgba(0, 0, 0, 0.05));
      --nostrc-zap-btn-hover-color: var(--nostrc-theme-text-primary, #333333);
      --nostrc-zap-btn-hover-border: var(--nostrc-border-width) solid var(--nostrc-theme-border, var(--nostrc-color-border));

      /* Make the host a flex container for button + amount */
      display: inline-flex;
      flex-direction: row;
      align-items: center;
      gap: var(--nostrc-spacing-md);
      font-family: var(--nostrc-zap-btn-font-family);
      font-size: var(--nostrc-zap-btn-font-size);
    }

    /* Focus state for accessibility */
    :host(:focus-visible) {
      outline: 2px solid var(--nostrc-color-primary, #007bff);
      outline-offset: 2px;
    }

    :host(.is-error) .nostr-zap-button-container {
      border: var(--nostrc-border-width) solid var(--nostrc-color-error-text);
      border-radius: var(--nostrc-border-radius-md);
      padding: var(--nostrc-spacing-sm);
      color: var(--nostrc-color-error-text);
    }

    .nostr-zap-button-container {
      display: flex;
      align-items: center;
      gap: var(--nostrc-spacing-md);
      width: fit-content;
    }

    .nostr-zap-button-left-container {
      display: flex;
      align-items: center;
    }

    .nostr-zap-button-right-container {
      display: flex;
      align-items: center;
    }

    .nostr-zap-button {
      display: flex;
      align-items: center;
      justify-content: var(--nostrc-zap-btn-horizontal-alignment);
      gap: var(--nostrc-spacing-sm);
      background: var(--nostrc-zap-btn-bg);
      color: var(--nostrc-zap-btn-color);
      border: var(--nostrc-zap-btn-border);
      border-radius: var(--nostrc-zap-btn-border-radius);
      padding: var(--nostrc-zap-btn-padding);
      min-height: var(--nostrc-zap-btn-min-height);
      width: var(--nostrc-zap-btn-width);
      cursor: pointer;
      transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
      font-family: inherit;
      font-size: inherit;
    }

    /* Hover state on the button */
    .nostr-zap-button:hover {
      background: var(--nostrc-zap-btn-hover-bg);
      color: var(--nostrc-zap-btn-hover-color);
      border: var(--nostrc-zap-btn-hover-border);
    }

    .nostr-zap-button:disabled {
      pointer-events: none;
      user-select: none;
      opacity: 0.6;
    }

    :host:not([user-status="ready"]) .nostr-zap-button {
      cursor: not-allowed;
    }

    /* SVG Icon Styles */
    .nostr-zap-button svg {
      display: inline-block;
      vertical-align: middle;
      width: var(--nostrc-icon-width);
      height: var(--nostrc-icon-height);
    }

    /* Total zap amount display */
    .total-zap-amount {
      font-size: var(--nostrc-font-size-sm);
      color: var(--nostrc-theme-text-secondary, #666666);
      white-space: nowrap;
    }

    /* Clickable zap amount */
    .total-zap-amount.clickable {
      cursor: pointer;
      transition: color 0.2s ease;
    }

    .total-zap-amount.clickable:hover {
      color: var(--nostrc-color-primary, #7f00ff);
    }

    /* Help icon */
    .help-icon {
      background: none;
      border: 1px solid var(--nostrc-color-border, #e0e0e0);
      border-radius: var(--nostrc-border-radius-full, 50%);
      width: var(--nostrc-help-icon-size, 16px);
      height: var(--nostrc-help-icon-size, 16px);
      font-size: calc(var(--nostrc-help-icon-size, 16px) * 0.7);
      font-weight: bold;
      color: var(--nostrc-theme-text-secondary, #666666);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-left: var(--nostrc-spacing-xs, 4px);
      transition: all 0.2s ease;
    }

    .help-icon:hover {
      background: var(--nostrc-color-hover-background, rgba(0, 0, 0, 0.05));
      border-color: var(--nostrc-color-primary, #7f00ff);
      color: var(--nostrc-color-primary, #7f00ff);
    }

    /* Skeleton loader for zap amount */
    .total-zap-amount.skeleton {
      background: linear-gradient(90deg, 
        var(--nostrc-color-skeleton, #f0f0f0) 25%, 
        var(--nostrc-color-skeleton-highlight, #e0e0e0) 50%, 
        var(--nostrc-color-skeleton, #f0f0f0) 75%
      );
      background-size: 200% 100%;
      animation: skeleton-loading 1.5s infinite;
      border-radius: var(--nostrc-border-radius-sm);
      width: 80px;
      height: 1.2em;
      display: inline-block;
    }

    /* Skeleton loader for button text */
    .button-text-skeleton {
      background: linear-gradient(90deg, 
        var(--nostrc-color-skeleton, #f0f0f0) 25%, 
        var(--nostrc-color-skeleton-highlight, #e0e0e0) 50%, 
        var(--nostrc-color-skeleton, #f0f0f0) 75%
      );
      background-size: 200% 100%;
      animation: skeleton-loading 1.5s infinite;
      border-radius: var(--nostrc-border-radius-sm);
      width: 60px;
      height: 1em;
      display: inline-block;
    }

    @keyframes skeleton-loading {
      0% {
        background-position: 200% 0;
      }
      100% {
        background-position: -200% 0;
      }
    }

    /* Error message styling */
    .nostr-zap-button-error small {
      color: var(--nostrc-color-error-text);
      font-size: var(--nostrc-font-size-sm);
      line-height: 1em;
      max-width: 250px;
      white-space: pre-line;
    }
  `)}class yn extends Wt{constructor(){super();F(this,"zapActionStatus",this.channel("zapAction"));F(this,"zapListStatus",this.channel("zapList"));F(this,"totalZapAmount",null);F(this,"cachedZapDetails",[]);F(this,"cachedAmountDialog",null)}connectedCallback(){var n;(n=super.connectedCallback)==null||n.call(this),this.zapListStatus.get()==x.Idle&&this.initChannelStatus("zapList",x.Loading,{reflectOverall:!1}),this.attachDelegatedListeners(),this.render()}static get observedAttributes(){return[...super.observedAttributes,"text","amount","default-amount","url"]}attributeChangedCallback(n,r,o){r!==o&&(super.attributeChangedCallback(n,r,o),this.render())}disconnectedCallback(){this.cachedAmountDialog&&typeof this.cachedAmountDialog.close=="function"&&this.cachedAmountDialog.close()}onStatusChange(n){this.render()}onUserReady(n,r){this.render(),this.updateZapCount()}validateInputs(){if(!super.validateInputs())return this.zapActionStatus.set(x.Idle),this.zapListStatus.set(x.Idle),!1;const n=this.getAttribute("text"),r=this.getAttribute("amount"),o=this.getAttribute("default-amount"),a=this.getAttribute("url"),i=this.tagName.toLowerCase();let c=null;if(n&&n.length>128)c="Max text length: 128 characters";else if(r){const s=Number(r);isNaN(s)||s<=0?c="Invalid amount":s>21e4&&(c="Amount too high (max 210,000 sats)")}else if(o){const s=Number(o);isNaN(s)||s<=0?c="Invalid default-amount":s>21e4&&(c="Default-amount too high (max 210,000 sats)")}else a&&(Tt(a)||(c="Invalid URL format"));return c?(this.zapActionStatus.set(x.Error,c),this.zapListStatus.set(x.Error,c),this.userStatus.set(x.Idle),console.error(`Nostr-Components: ${i}: ${c}`),!1):!0}async handleZapClick(){if(this.userStatus.get()===x.Ready){this.zapActionStatus.set(x.Loading),this.render();try{if(await ce(),!this.user){this.zapActionStatus.set(x.Error,"Could not resolve user to zap."),this.render();return}const n=this.getRelays().join(","),r=this.user.npub;this.cachedAmountDialog=await Xe({npub:r,relays:n,cachedDialogComponent:this.cachedAmountDialog,theme:this.theme==="dark"?"dark":"light",fixedAmount:(()=>{const o=this.getAttribute("amount");if(!o)return;const a=Number(o);if(isNaN(a)||a<=0||a>21e4){console.error("Nostr-Components: Zap button: Max zap amount: 210,000 sats");return}return a})(),defaultAmount:(()=>{const o=this.getAttribute("default-amount");if(!o)return 21;const a=Number(o);return isNaN(a)||a<=0||a>21e4?(console.error("Nostr-Components: Zap button: Max zap amount: 210,000 sats"),21):a})(),url:this.getAttribute("url")||void 0,anon:!1}),this.zapActionStatus.set(x.Ready)}catch(n){this.zapActionStatus.set(x.Error,(n==null?void 0:n.message)||"Unable to zap")}finally{this.render()}}}async handleHelpClick(){try{await rn(this.theme==="dark"?"dark":"light")}catch(n){console.error("Error showing help dialog:",n)}}async handleZappersClick(){if(this.cachedZapDetails.length!==0)try{await ln({zapDetails:this.cachedZapDetails,theme:this.theme==="dark"?"dark":"light",relays:this.getRelays()})}catch(n){console.error("Nostr-Components: Zap button: Error opening zappers dialog",n)}}attachDelegatedListeners(){this.delegateEvent("click",".nostr-zap-button",n=>{var r,o;(r=n.preventDefault)==null||r.call(n),(o=n.stopPropagation)==null||o.call(n),this.handleZapClick()}),this.delegateEvent("click",".help-icon",n=>{var r,o;(r=n.preventDefault)==null||r.call(n),(o=n.stopPropagation)==null||o.call(n),this.handleHelpClick()}),this.delegateEvent("click",".total-zap-amount",n=>{var r,o;(r=n.preventDefault)==null||r.call(n),(o=n.stopPropagation)==null||o.call(n),this.handleZappersClick()})}async updateZapCount(){if(this.user)try{this.zapListStatus.set(x.Loading),this.render(),await this.ensureNostrConnected();const n=await se({pubkey:this.user.pubkey,relays:this.getRelays(),url:this.getAttribute("url")||void 0});this.totalZapAmount=n.totalAmount,this.cachedZapDetails=n.zapDetails,this.zapListStatus.set(x.Ready)}catch(n){console.error("Nostr-Components: Zap button: Failed to fetch zap count",n),this.totalZapAmount=null,this.zapListStatus.set(x.Error)}finally{this.render()}}renderContent(){const n=this.userStatus.get()==x.Loading,r=this.zapListStatus.get()==x.Loading,o=this.computeOverall()===x.Error,a=this.errorMessage,i=this.getAttribute("text")||"Zap",c={isLoading:n,isAmountLoading:r,isError:o,isSuccess:!1,errorMessage:a,buttonText:i,totalZapAmount:this.totalZapAmount,hasZaps:this.cachedZapDetails.length>0};this.shadowRoot.innerHTML=`
      ${bn()}
      ${gn(c)}
    `}}customElements.get("nostr-zap-button")||customElements.define("nostr-zap-button",yn);export{yn as default};
//# sourceMappingURL=nostr-zap-button.es.js.map
