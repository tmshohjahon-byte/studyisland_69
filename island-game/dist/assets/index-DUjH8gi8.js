(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();function f(e,t=``,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}var p={coins:`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#ffd23f" stroke="#b97f10" stroke-width="2"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="#e0a91b" stroke-width="2.2"/><circle cx="12" cy="12" r="1.6" fill="#b97f10"/></svg>`,wood:`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="6.5" width="19" height="11" rx="5.5" fill="#c98a4b" stroke="#7c4a22" stroke-width="2"/><ellipse cx="18.2" cy="12" rx="3.2" ry="4.4" fill="#f0d9a8" stroke="#7c4a22" stroke-width="1.6"/><ellipse cx="18.2" cy="12" rx="1.3" ry="1.9" fill="none" stroke="#c98a4b" stroke-width="1.2"/></svg>`,stone:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 19 L3 12 L7.5 5.5 L16 4 L21 10 L19.5 18.5 L12 21 Z" fill="#c3bdb2" stroke="#77706a" stroke-width="2" stroke-linejoin="round"/><path d="M8 6 L10.5 12 L8 18.5 M10.5 12 L20 11" fill="none" stroke="#8d857c" stroke-width="1.5"/></svg>`,gems:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4 H17 L21 9 L12 21 L3 9 Z" fill="#5fd8ff" stroke="#177fae" stroke-width="2" stroke-linejoin="round"/><path d="M3 9 H21 M9 9 L12 21 L15 9" fill="none" stroke="#177fae" stroke-width="1.5"/><path d="M9 4 L7 9 H3 M15 4 L17 9 H21" fill="none" stroke="#b6efff" stroke-width="1.2"/></svg>`,xp:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2 L5 13.5 H11 L9.8 22 L19 10 H13 Z" fill="#ffd23f" stroke="#b97f10" stroke-width="2" stroke-linejoin="round"/></svg>`},m={windmill:`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M11 30 L13 13 H19 L21 30 Z" fill="#f6e7cf" stroke="#9a8d78" stroke-width="1.6" stroke-linejoin="round"/><rect x="14" y="21" width="4" height="6" rx="1" fill="#7c4a22"/><g stroke="#7c4a22" stroke-width="1.2"><rect x="15" y="3" width="2" height="10" rx="1" fill="#ffd23f"/><rect x="15" y="13" width="2" height="10" rx="1" fill="#ffd23f"/><rect x="9" y="12" width="10" height="2" rx="1" fill="#ffd23f"/><rect x="13" y="12" width="10" height="2" rx="1" fill="#ffd23f"/></g><circle cx="16" cy="13" r="2" fill="#ef5a45" stroke="#9a2a20" stroke-width="1"/></svg>`,garden:`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 18 V29" stroke="#2f8f3a" stroke-width="2.4" stroke-linecap="round"/><path d="M16 24 C11 23 9 25 8 27 C11 28 14 27 16 24 Z" fill="#58c23c"/><g fill="#ff93b6" stroke="#c9567c" stroke-width="1"><circle cx="16" cy="8" r="4"/><circle cx="10" cy="12" r="3.6"/><circle cx="22" cy="12" r="3.6"/><circle cx="12" cy="17" r="3.4"/><circle cx="20" cy="17" r="3.4"/></g><circle cx="16" cy="13" r="2.6" fill="#ffd23f" stroke="#b97f10" stroke-width="1"/></svg>`,cottage:`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="6" y="15" width="20" height="14" rx="1.5" fill="#fff3df" stroke="#9a8d78" stroke-width="1.6"/><path d="M3 16 L16 5 L29 16 Z" fill="#ef5a45" stroke="#9a2a20" stroke-width="1.6" stroke-linejoin="round"/><rect x="18" y="6" width="3" height="5" fill="#cfc7b8" stroke="#8d857c" stroke-width="1"/><rect x="13.5" y="21" width="5" height="8" rx="1" fill="#7c4a22"/><rect x="8" y="19" width="4" height="4" fill="#ffe27a" stroke="#b97f10" stroke-width="1"/></svg>`,school:`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="16" width="24" height="12" rx="1.5" fill="#fff3df" stroke="#9a8d78" stroke-width="1.6"/><path d="M2 17 L16 8 L30 17 Z" fill="#2ec4b6" stroke="#157a71" stroke-width="1.6" stroke-linejoin="round"/><rect x="14" y="2" width="4" height="7" rx="1" fill="#f6e7cf" stroke="#9a8d78" stroke-width="1.2"/><path d="M18 2 L24 4 L18 6 Z" fill="#ef5a45"/><rect x="13.5" y="21" width="5" height="7" rx="1" fill="#7c4a22"/><rect x="7" y="20" width="4" height="4" fill="#ffe27a" stroke="#b97f10" stroke-width="1"/><rect x="21" y="20" width="4" height="4" fill="#ffe27a" stroke="#b97f10" stroke-width="1"/></svg>`,farm:`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="8" y="14" width="19" height="14" rx="1.5" fill="#ef5a45" stroke="#9a2a20" stroke-width="1.6"/><path d="M6 15 L17.5 6 L29 15 Z" fill="#c93f2f" stroke="#7d1f16" stroke-width="1.5" stroke-linejoin="round"/><rect x="13" y="19" width="8" height="9" fill="#fff3df" stroke="#9a8d78" stroke-width="1.4"/><path d="M13 19 L17 14 L21 19" fill="none" stroke="#9a8d78" stroke-width="1.4"/><rect x="2" y="11" width="6" height="17" rx="2" fill="#cfc7b8" stroke="#77706a" stroke-width="1.6"/><path d="M2 12 Q5 6 8 12 Z" fill="#4b8df5" stroke="#1f4fa8" stroke-width="1.2"/></svg>`,lumberyard:`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="19" width="26" height="5" rx="2.5" fill="#c98a4b" stroke="#7c4a22" stroke-width="1.6"/><rect x="6" y="13" width="20" height="5" rx="2.5" fill="#c98a4b" stroke="#7c4a22" stroke-width="1.6"/><circle cx="26" cy="21.5" r="1.6" fill="#f0d9a8"/><circle cx="26" cy="15.5" r="1.6" fill="#f0d9a8"/><path d="M3 27 C8 21 22 21 29 27 Z" fill="#ffd23f" stroke="#b97f10" stroke-width="1.5" stroke-linejoin="round"/><g stroke="#9aa6b5" stroke-width="1.4" stroke-linecap="round"><path d="M11 26 L11 23 M15.5 25.4 L15.5 22.4 M20 25.4 L20 22.4 M24.5 26 L24.5 23"/></g></svg>`,library:`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="14" width="22" height="15" rx="1.5" fill="#ece4d6" stroke="#8d857c" stroke-width="1.6"/><path d="M3 15 L16 7 L29 15 Z" fill="#4b8df5" stroke="#1f4fa8" stroke-width="1.6" stroke-linejoin="round"/><g fill="#ffffff" stroke="#8d857c" stroke-width="1.2"><rect x="8" y="17" width="3" height="12"/><rect x="13.5" y="17" width="3" height="12"/><rect x="19" y="17" width="3" height="12"/><rect x="24" y="17" width="2.4" height="12"/></g><circle cx="16" cy="11" r="2.2" fill="#ffd23f" stroke="#b97f10" stroke-width="1"/></svg>`,mine:`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 27 L8 13 L18 9 L28 16 L29 27 Z" fill="#a79d8c" stroke="#6a6258" stroke-width="1.6" stroke-linejoin="round"/><path d="M14 27 C13 21 17 17 22 18 L22 27 Z" fill="#2d2b3a" stroke="#16151f" stroke-width="1.2"/><path d="M6 27 L10 17 M12 27 L15 20" stroke="#7c4a22" stroke-width="1.8"/><path d="M16 4 L20 8 L17 14 L12 11 Z" fill="#ffd23f" stroke="#b97f10" stroke-width="1.4"/><path d="M24 6 L26.5 9 L24.5 12.5 L22 9.5 Z" fill="#ffe27a" stroke="#b97f10" stroke-width="1.2"/></svg>`,lab:`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M11 4 H21 V12 L28 27 H4 L11 12 Z" fill="#e8f7ff" stroke="#3b6c95" stroke-width="1.6" stroke-linejoin="round"/><path d="M7.5 20 H24.5 L28 27 H4 Z" fill="#8be9ff" stroke="#2aa9d6" stroke-width="1.2"/><circle cx="13" cy="23" r="1.6" fill="#ffffff"/><circle cx="19" cy="24.5" r="1.1" fill="#ffffff"/><circle cx="18" cy="17" r="1.8" fill="#ffd23f" stroke="#b97f10" stroke-width="0.8"/><rect x="10" y="3" width="12" height="2.6" rx="1.3" fill="#9fb0c4"/></svg>`,workshop:`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="14" width="22" height="15" rx="1.5" fill="#fff3df" stroke="#9a8d78" stroke-width="1.6"/><path d="M3 15 L16 5 L29 15 Z" fill="#ff9d3b" stroke="#a0521a" stroke-width="1.6" stroke-linejoin="round"/><rect x="20" y="4" width="4" height="7" fill="#a79d8c" stroke="#6a6258" stroke-width="1.2"/><rect x="13" y="19" width="7" height="10" rx="1" fill="#a9682f" stroke="#7c4a22" stroke-width="1.2"/><path d="M16.5 19 V29" stroke="#7c4a22" stroke-width="1.4"/><circle cx="16.5" cy="13" r="3" fill="#ffd23f" stroke="#b97f10" stroke-width="1.4"/><circle cx="16.5" cy="13" r="1.1" fill="#a9682f"/><rect x="7" y="19" width="4" height="4" fill="#ffe27a" stroke="#b97f10" stroke-width="1"/></svg>`,watchtower:`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M11 3 L8 29 H24 L21 3 Z" fill="#f6e7cf" stroke="#9a8d78" stroke-width="1.6" stroke-linejoin="round"/><path d="M10.5 11 H21.5 M9 19 H23" stroke="#cfc7b8" stroke-width="1.2"/><path d="M9 3 L16 -1 L23 3 Z" fill="url(#t)"/><path d="M8 4 L16 0 L24 4 L23 6 L9 6 Z" fill="#4b8df5" stroke="#1f4fa8" stroke-width="1.4" stroke-linejoin="round"/><rect x="14.5" y="14" width="3" height="4" fill="#ffe27a" stroke="#b97f10" stroke-width="1"/><path d="M16 1 V7" stroke="#7c4a22" stroke-width="1.4"/></svg>`,academy:`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="15" width="22" height="14" rx="1.5" fill="#fff3df" stroke="#9a8d78" stroke-width="1.6"/><path d="M3 16 L16 7 L29 16 Z" fill="#2ec4b6" stroke="#157a71" stroke-width="1.6" stroke-linejoin="round"/><rect x="13" y="3" width="6" height="6" rx="1.2" fill="#f6e7cf" stroke="#9a8d78" stroke-width="1.2"/><circle cx="16" cy="6" r="1.5" fill="#ffd23f" stroke="#b97f10" stroke-width="0.8"/><path d="M16 3 V0.5" stroke="#7c4a22" stroke-width="1.2"/><rect x="13.5" y="21" width="5" height="8" rx="1" fill="#7c4a22"/><rect x="7.5" y="19" width="4" height="5" fill="#ffe27a" stroke="#b97f10" stroke-width="1"/><rect x="21" y="19" width="4" height="5" fill="#ffe27a" stroke="#b97f10" stroke-width="1"/></svg>`,observatory:`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="20" width="22" height="9" rx="2" fill="#ece4d6" stroke="#8d857c" stroke-width="1.6"/><path d="M7 20 A9 9 0 0 1 25 20 Z" fill="#f6e7cf" stroke="#8d857c" stroke-width="1.6"/><rect x="13.5" y="24" width="5" height="5" rx="1" fill="#7c4a22"/><g transform="rotate(-32 16 16)"><rect x="15" y="1" width="6" height="16" rx="2.5" fill="#ffd23f" stroke="#b97f10" stroke-width="1.5"/><rect x="17" y="-1" width="2" height="4" rx="1" fill="#4b8df5"/></g><circle cx="16" cy="15" r="2.2" fill="#4b8df5" stroke="#1f4fa8" stroke-width="1.2"/></svg>`,castle:`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="14" width="22" height="15" rx="1.5" fill="#fff3df" stroke="#9a8d78" stroke-width="1.6"/><g fill="#fff3df" stroke="#9a8d78" stroke-width="1.4"><rect x="3" y="10" width="7" height="19"/><rect x="22" y="10" width="7" height="19"/><rect x="12" y="9" width="8" height="20"/></g><path d="M2 10 L6.5 3 L11 10 Z" fill="#4b8df5" stroke="#1f4fa8" stroke-width="1.4" stroke-linejoin="round"/><path d="M21 10 L25.5 3 L30 10 Z" fill="#ef5a45" stroke="#9a2a20" stroke-width="1.4" stroke-linejoin="round"/><path d="M11.5 9 L16 1 L20.5 9 Z" fill="#ef5a45" stroke="#9a2a20" stroke-width="1.4" stroke-linejoin="round"/><path d="M16 1 V-2" stroke="#7c4a22" stroke-width="1.4"/><rect x="14" y="21" width="4" height="8" rx="1" fill="#7c4a22"/><rect x="5" y="17" width="3" height="4" fill="#ffe27a" stroke="#b97f10" stroke-width="0.8"/><rect x="24" y="17" width="3" height="4" fill="#ffe27a" stroke="#b97f10" stroke-width="0.8"/></svg>`},h={tree:`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="14" y="20" width="4" height="10" rx="1.6" fill="#8a5a33" stroke="#5f3c1f" stroke-width="1.2"/><circle cx="16" cy="12" r="8" fill="#58c23c" stroke="#2f7d2a" stroke-width="1.5"/><circle cx="11" cy="15" r="4.4" fill="#83de5b" stroke="#3f9e3a" stroke-width="1.2"/><circle cx="21" cy="16" r="3.8" fill="#3f9e3a" stroke="#2f7d2a" stroke-width="1.2"/></svg>`,lamp:`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="11" y="27" width="10" height="3" rx="1.5" fill="#cfc7b8" stroke="#77706a" stroke-width="1.2"/><rect x="14.6" y="10" width="2.8" height="18" fill="#7c4a22"/><rect x="10.5" y="7" width="11" height="3" rx="1.2" fill="#7c4a22"/><rect x="11.5" y="10" width="9" height="9" rx="2" fill="#ffe38a" stroke="#b97f10" stroke-width="1.4"/><path d="M12 17 H20" stroke="#b97f10" stroke-width="1"/><circle cx="16" cy="14" r="2.1" fill="#fff7c7"/><path d="M9 7 L16 1.5 L23 7 Z" fill="#7c4a22"/></svg>`,bench:`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="10" width="24" height="4" rx="1.6" fill="#a9682f" stroke="#7c4a22" stroke-width="1.4"/><rect x="4" y="15" width="24" height="4" rx="1.6" fill="#c98a4b" stroke="#7c4a22" stroke-width="1.4"/><rect x="4" y="20" width="24" height="4.5" rx="1.8" fill="#c98a4b" stroke="#7c4a22" stroke-width="1.4"/><rect x="7" y="24" width="3.4" height="6" fill="#7c4a22"/><rect x="21.6" y="24" width="3.4" height="6" fill="#7c4a22"/><path d="M8 14 V28 M24 14 V28" stroke="#7c4a22" stroke-width="2.4"/></svg>`,flowerbed:`<svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="24" rx="13" ry="5.5" fill="#ece4d6" stroke="#8d857c" stroke-width="1.6"/><ellipse cx="16" cy="23" rx="10" ry="3.8" fill="#7a5236"/><g stroke="#2f8f3a" stroke-width="1.8" stroke-linecap="round"><path d="M9 22 V17 M16 23 V12 M23 22 V16"/></g><circle cx="9" cy="15" r="3.2" fill="#ff93b6" stroke="#c9567c" stroke-width="1.2"/><circle cx="16" cy="10" r="3.8" fill="#ffd23f" stroke="#b97f10" stroke-width="1.2"/><circle cx="23" cy="14" r="3.2" fill="#a57cf0" stroke="#6a45b3" stroke-width="1.2"/><circle cx="16" cy="10" r="1.3" fill="#ff9d3b"/></svg>`};function i(e){return h[e]}function a(e){return p[e]}function o(e,t=`res-icon`){let n=document.createElement(`span`);return n.className=t,n.innerHTML=p[e],n}function s(e){return m[e]}var c={game:`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M13 16h22c6 0 10 7 10 14 0 5-3 8-7 8-3 0-5-2-7-5H17c-2 3-4 5-7 5-4 0-7-3-7-8 0-7 4-14 10-14z" fill="#fff6df" stroke="#14572a" stroke-width="2.8" stroke-linejoin="round"/><path d="M16 22v8M12 26h8" stroke="#ef5a45" stroke-width="3.4" stroke-linecap="round"/><circle cx="32" cy="24" r="2.7" fill="#ffc531" stroke="#b97f10" stroke-width="1.3"/><circle cx="37.5" cy="29" r="2.7" fill="#4b93f2" stroke="#1f4fa8" stroke-width="1.3"/><path d="M27 31c0-1.7 1.5-3 3-3" fill="none" stroke="#c9b78f" stroke-width="1.5" stroke-linecap="round"/></svg>`,lessons:`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 15C19 10 11 9 6 11v24c5-2 13-1 18 4 5-5 13-6 18-4V11c-5-2-13-1-18 4z" fill="#ffffff" stroke="#0b5d7a" stroke-width="2.8" stroke-linejoin="round"/><path d="M24 15v24" stroke="#0b5d7a" stroke-width="2.4"/><path d="M10 18c4-1 8 0 10 2M10 24c4-1 8 0 10 2M10 30c4-1 8 0 10 2" fill="none" stroke="#7cc6e3" stroke-width="1.8" stroke-linecap="round"/><path d="M38 18c-4-1-8 0-10 2M38 24c-4-1-8 0-10 2" fill="none" stroke="#7cc6e3" stroke-width="1.8" stroke-linecap="round"/><path d="M33 6l2.2 4 4.5.7-3.3 3.1.8 4.4-4.2-2.1-4.2 2.1.8-4.4-3.3-3.1 4.5-.7z" fill="#ffd23f" stroke="#b97f10" stroke-width="1.3" stroke-linejoin="round"/></svg>`,league:`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 8h20v10c0 8-4 13-10 15-6-2-10-7-10-15z" fill="#ffd94a" stroke="#8a5600" stroke-width="2.8" stroke-linejoin="round"/><path d="M14 11H8c0 7 2 11 7 12M34 11h6c0 7-2 11-7 12" fill="none" stroke="#8a5600" stroke-width="2.8" stroke-linecap="round"/><path d="M24 34v6" stroke="#8a5600" stroke-width="3.2"/><rect x="15" y="39" width="18" height="5" rx="2" fill="#c98a4b" stroke="#5c3414" stroke-width="2"/><path d="M24 13l2.4 4.6 5 .8-3.6 3.5.8 5-4.6-2.4-4.6 2.4.8-5-3.6-3.5 5-.8z" fill="#fff6c2" stroke="#b97f10" stroke-width="1.2" stroke-linejoin="round"/></svg>`,friends:`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="33" cy="17" r="7" fill="#ffd9b0" stroke="#7a4319" stroke-width="2.4"/><path d="M26 16c1-5 5-7 8-7 4 0 7 3 7 7-3-2-5-3-8-3s-5 1-7 3z" fill="#7a4a2a" stroke="#4a2a14" stroke-width="1.6"/><path d="M25 40c0-6 4-10 9-10s9 4 9 10z" fill="#4b93f2" stroke="#1f4fa8" stroke-width="2.4" stroke-linejoin="round"/><circle cx="18" cy="20" r="8" fill="#ffe3bf" stroke="#7a4319" stroke-width="2.4"/><path d="M10 19c1-6 5-9 9-9 5 0 8 3 9 8-3-2-6-3-9-3-4 0-6 1-9 4z" fill="#ef5a45" stroke="#9a2a20" stroke-width="1.6"/><circle cx="15" cy="21" r="1.2" fill="#22314f"/><circle cx="21.5" cy="21" r="1.2" fill="#22314f"/><path d="M15.5 24.5c1.7 1.5 3.7 1.5 5.2 0" fill="none" stroke="#22314f" stroke-width="1.6" stroke-linecap="round"/><path d="M7 42c0-7 5-11 11-11s11 4 11 11z" fill="#ff9a3c" stroke="#a0521a" stroke-width="2.4" stroke-linejoin="round"/></svg>`,club:`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5l15 5v12c0 10-6 17-15 21-9-4-15-11-15-21V10z" fill="#fff5df" stroke="#7a1d16" stroke-width="2.8" stroke-linejoin="round"/><path d="M24 5l15 5v12c0 10-6 17-15 21z" fill="#4b93f2" opacity=".16"/><path d="M24 12l3.6 7.2 8 1.2-5.8 5.6 1.4 8-7.2-3.8-7.2 3.8 1.4-8-5.8-5.6 8-1.2z" fill="#ffd23f" stroke="#a86a00" stroke-width="1.8" stroke-linejoin="round"/></svg>`,daily:`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="11" width="34" height="31" rx="5" fill="#ffffff" stroke="#8a5600" stroke-width="2.8"/><path d="M7 16a5 5 0 0 1 5-5h24a5 5 0 0 1 5 5v6H7z" fill="#ef5a45" stroke="#9a2a20" stroke-width="2.4"/><path d="M16 7v9M32 7v9" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/><path d="M16 7v9M32 7v9" stroke="#8a5600" stroke-width="1.8" stroke-linecap="round"/><path d="M15 29l6 6 12-12" fill="none" stroke="#2fa84f" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,quest:`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M11 10c0-2 2-4 4-4h20c2 0 4 2 4 4v28c0 2-2 4-4 4H15c-2 0-4-2-4-4z" fill="#fff3cf" stroke="#6a4a1a" stroke-width="2.6"/><path d="M7 9c0-2 2-3 4-3h4v8h-4c-2 0-4-1-4-3zM37 39c0 2-2 3-4 3h-4v-8h4c2 0 4 1 4 3z" fill="#ffd98a" stroke="#6a4a1a" stroke-width="2.2"/><path d="M17 15h14M17 21h14M17 27h9" stroke="#c9a25c" stroke-width="2" stroke-linecap="round"/><circle cx="34" cy="34" r="6" fill="#ef5a45" stroke="#9a2a20" stroke-width="2"/><path d="M34 31v4M34 37.2v.3" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>`,study:`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 12c6-3 12-2 17 2v26c-5-4-11-5-17-2z" fill="#ffffff" stroke="#8a3a0a" stroke-width="2.8" stroke-linejoin="round"/><path d="M42 12c-6-3-12-2-17 2v26c5-4 11-5 17-2z" fill="#ffffff" stroke="#8a3a0a" stroke-width="2.8" stroke-linejoin="round"/><path d="M23 14v26" stroke="#8a3a0a" stroke-width="2.2"/><path d="M10 19c3-1 6 0 9 2M10 25c3-1 6 0 9 2M38 19c-3-1-6 0-9 2M38 25c-3-1-6 0-9 2" fill="none" stroke="#ffb26b" stroke-width="1.8" stroke-linecap="round"/><path d="M31 4l2 4 4.4.7-3.2 3.1.7 4.4-3.9-2-3.9 2 .7-4.4-3.2-3.1 4.4-.7z" fill="#ffe066" stroke="#b97f10" stroke-width="1.4" stroke-linejoin="round"/></svg>`,build:`<svg viewBox="0 0 48 48" aria-hidden="true"><g transform="rotate(-38 24 24)"><rect x="21.2" y="12" width="5.6" height="32" rx="2.8" fill="#d59557" stroke="#5c3414" stroke-width="2.2"/><path d="M23.4 19v16" stroke="#f5c591" stroke-width="1.4" stroke-linecap="round" opacity=".85"/><path d="M21.2 35.5h5.6M21.2 39.2h5.6" stroke="#8a5122" stroke-width="1.4" opacity=".8"/><path d="M8 6h32a4 4 0 0 1 4 4v10H4V10a4 4 0 0 1 4-4z" fill="#dbe7f6" stroke="#31486b" stroke-width="2.6" stroke-linejoin="round"/><path d="M4 17.5h40v2.5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#b3c7e2" opacity=".85"/><path d="M9 9.5h30" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".9"/><path d="M35.5 10v6" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity=".55"/></g><path d="M42.5 5l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z" fill="#fff7c2" stroke="#c98f14" stroke-width=".8" stroke-linejoin="round"/></svg>`,gear:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.9 1.9M16.6 16.6l1.9 1.9M18.5 5.5l-1.9 1.9M7.4 16.6l-1.9 1.9"/></svg>`};function l(e){return c[e]}var u={coins:`<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="hudCoinFace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6b5"/><stop offset=".46" stop-color="#ffd84a"/><stop offset="1" stop-color="#f2a91a"/></linearGradient><linearGradient id="hudCoinSide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d7860c"/><stop offset="1" stop-color="#a86305"/></linearGradient></defs><ellipse cx="32" cy="56.5" rx="22" ry="4.6" fill="#0a1e44" opacity=".28"/><ellipse cx="32" cy="48.2" rx="21" ry="9" fill="url(#hudCoinSide)" stroke="#8a5200" stroke-width="2.2"/><ellipse cx="32" cy="44.4" rx="21" ry="9" fill="url(#hudCoinFace)" stroke="#8a5200" stroke-width="2.2"/><ellipse cx="32" cy="44.4" rx="15.2" ry="6.1" fill="none" stroke="#e0a01a" stroke-width="1.6"/><ellipse cx="32" cy="39.2" rx="21" ry="9" fill="url(#hudCoinSide)" stroke="#8a5200" stroke-width="2.2"/><ellipse cx="32" cy="35.4" rx="21" ry="9" fill="url(#hudCoinFace)" stroke="#8a5200" stroke-width="2.2"/><ellipse cx="32" cy="35.4" rx="15.2" ry="6.1" fill="none" stroke="#e0a01a" stroke-width="1.6"/><ellipse cx="32" cy="30.2" rx="21" ry="9" fill="url(#hudCoinSide)" stroke="#8a5200" stroke-width="2.2"/><ellipse cx="32" cy="26.4" rx="21" ry="9" fill="url(#hudCoinFace)" stroke="#8a5200" stroke-width="2.2"/><ellipse cx="32" cy="26.4" rx="15.2" ry="6.1" fill="none" stroke="#e0a01a" stroke-width="1.6"/><path d="M32 20.6l1.7 3.5 3.9.6-2.8 2.7.7 3.9-3.5-1.9-3.5 1.9.7-3.9-2.8-2.7 3.9-.6z" fill="#d0900f" opacity=".82"/><path d="M14.5 42.2Q19 38.2 27 37.6M14.5 33.2Q19 29.2 27 28.6M14.5 24.2Q19 20.2 27 19.6" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity=".7"/><path d="M52 6.5l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z" fill="#fff9c9" stroke="#d99a14" stroke-width=".9" stroke-linejoin="round"/></svg>`,wood:`<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="woodBark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d99a5b"/><stop offset=".5" stop-color="#b37237"/><stop offset="1" stop-color="#8a5122"/></linearGradient><linearGradient id="woodEnd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9bf"/><stop offset="1" stop-color="#e2b476"/></linearGradient></defs><ellipse cx="30" cy="57" rx="22" ry="4.5" fill="#000" opacity=".22"/><rect x="12" y="13" width="40" height="14" rx="7" fill="url(#woodBark)" stroke="#5c3414" stroke-width="2.4"/><path d="M18 18h18M16 22h22" stroke="#7d4a20" stroke-width="1.6" stroke-linecap="round" opacity=".7"/><ellipse cx="50" cy="20" rx="6.5" ry="7" fill="url(#woodEnd)" stroke="#5c3414" stroke-width="2.4"/><ellipse cx="50" cy="20" rx="3.6" ry="3.9" fill="none" stroke="#c08a4c" stroke-width="1.4"/><ellipse cx="50" cy="20" rx="1.2" ry="1.3" fill="#a06f38"/><rect x="8" y="27" width="44" height="14" rx="7" fill="url(#woodBark)" stroke="#5c3414" stroke-width="2.4"/><path d="M14 32h20M12 36h24" stroke="#7d4a20" stroke-width="1.6" stroke-linecap="round" opacity=".7"/><ellipse cx="50" cy="34" rx="6.5" ry="7" fill="url(#woodEnd)" stroke="#5c3414" stroke-width="2.4"/><ellipse cx="50" cy="34" rx="3.6" ry="3.9" fill="none" stroke="#c08a4c" stroke-width="1.4"/><ellipse cx="50" cy="34" rx="1.2" ry="1.3" fill="#a06f38"/><rect x="5" y="41" width="44" height="14" rx="7" fill="url(#woodBark)" stroke="#5c3414" stroke-width="2.4"/><path d="M11 46h20M9 50h24" stroke="#7d4a20" stroke-width="1.6" stroke-linecap="round" opacity=".7"/><ellipse cx="47" cy="48" rx="6.5" ry="7" fill="url(#woodEnd)" stroke="#5c3414" stroke-width="2.4"/><ellipse cx="47" cy="48" rx="3.6" ry="3.9" fill="none" stroke="#c08a4c" stroke-width="1.4"/><ellipse cx="47" cy="48" rx="1.2" ry="1.3" fill="#a06f38"/><path d="M12 12c1-4 5-5 8-4-2 4-5 5-8 4z" fill="#77cf57" stroke="#2f7d2a" stroke-width="1.4"/><path d="M11 14C9 9 11 6 14 4c2 4 1 7-3 10z" fill="#9be36f" stroke="#2f7d2a" stroke-width="1.4"/></svg>`,stone:`<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="stoneA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef2f8"/><stop offset=".5" stop-color="#bcc6d6"/><stop offset="1" stop-color="#8895aa"/></linearGradient><linearGradient id="stoneB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dbe3ef"/><stop offset=".5" stop-color="#a8b4c8"/><stop offset="1" stop-color="#77869e"/></linearGradient></defs><ellipse cx="32" cy="57" rx="25" ry="5" fill="#000" opacity=".22"/><path d="M22 30L24 17L35 11L47 17L48 29L36 35Z" fill="url(#stoneA)" stroke="#46536a" stroke-width="2.4" stroke-linejoin="round"/><path d="M24 17L35 11L39 21L29 25Z" fill="#fff" opacity=".45"/><path d="M39 21L47 17L48 29L40 32Z" fill="#33405a" opacity=".18"/><path d="M7 51L8 36L19 27L32 31L35 44L27 54L13 55Z" fill="url(#stoneB)" stroke="#46536a" stroke-width="2.4" stroke-linejoin="round"/><path d="M8 36L19 27L24 36L15 43Z" fill="#fff" opacity=".4"/><path d="M24 36L32 31L35 44L27 52Z" fill="#33405a" opacity=".16"/><path d="M33 54L35 38L46 32L57 39L58 51L48 56Z" fill="url(#stoneA)" stroke="#46536a" stroke-width="2.4" stroke-linejoin="round"/><path d="M35 38L46 32L49 42L40 46Z" fill="#fff" opacity=".45"/><path d="M49 42L57 39L58 51L48 54Z" fill="#33405a" opacity=".16"/><path d="M16 46l4 3-2 4M44 47l4-2 3 3" fill="none" stroke="#5a6780" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="28" cy="56" rx="4" ry="2.2" fill="#a8b3c5" stroke="#46536a" stroke-width="1.4"/></svg>`,gems:`<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="gemCyan" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d6fdff"/><stop offset=".45" stop-color="#4fe0ff"/><stop offset="1" stop-color="#0d8ee6"/></linearGradient><linearGradient id="gemViolet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4dcff"/><stop offset=".5" stop-color="#b77bff"/><stop offset="1" stop-color="#6d36cc"/></linearGradient><linearGradient id="gemPink" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe0f4"/><stop offset=".5" stop-color="#ff82c8"/><stop offset="1" stop-color="#c93e95"/></linearGradient><radialGradient id="gemGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9af4ff" stop-opacity=".9"/><stop offset="1" stop-color="#9af4ff" stop-opacity="0"/></radialGradient></defs><circle cx="32" cy="32" r="30" fill="url(#gemGlow)" opacity=".7"/><path d="M12 48L8 34L17 24L26 34L23 48Z" fill="url(#gemViolet)" stroke="#3e2a86" stroke-width="2.2" stroke-linejoin="round"/><path d="M17 24L26 34L20 36Z" fill="#fff" opacity=".45"/><path d="M46 48L44 36L52 26L59 36L57 48Z" fill="url(#gemPink)" stroke="#8a2c63" stroke-width="2.2" stroke-linejoin="round"/><path d="M52 26L59 36L53 38Z" fill="#fff" opacity=".45"/><path d="M32 6L46 24L42 51L32 58L22 51L18 24Z" fill="url(#gemCyan)" stroke="#0b5c9e" stroke-width="2.4" stroke-linejoin="round"/><path d="M32 6L46 24L32 31Z" fill="#e9feff" opacity=".7"/><path d="M32 6L18 24L32 31Z" fill="#fff" opacity=".45"/><path d="M32 31L46 24L42 51L32 58Z" fill="#0a6fc0" opacity=".28"/><path d="M32 31L18 24L22 51L32 58Z" fill="#fff" opacity=".16"/><path d="M32 6V31M32 31V58M18 24H46" fill="none" stroke="#d9fdff" stroke-width="1.3" opacity=".6"/><path d="M9 12l1.6 3.6L14 17l-3.4 1.4L9 22l-1.6-3.6L4 17l3.4-1.4z" fill="#fff"/><path d="M52 8l1.3 3 3 1.3-3 1.3L52 16.6l-1.3-3-3-1.3 3-1.3z" fill="#fff" opacity=".9"/><circle cx="46" cy="14" r="1.6" fill="#fff" opacity=".9"/><circle cx="20" cy="9" r="1.2" fill="#fff" opacity=".8"/></svg>`};function d(e){return u[e]}var e=[{id:`cs-programming`,subjectId:`computer-science`,title:`Programming Basics`,description:`Learn what algorithms, variables, loops and conditions do in every program.`,difficulty:`easy`,estimatedMinutes:10,lesson:{title:`Programming Basics`,explanation:`A computer program is a list of instructions that tells a computer what to do. Programming is the skill of writing those instructions clearly and correctly.`,objectives:[`Define algorithm, variable, condition and loop.`,`Recognize the basic building blocks of a program.`,`Explain why clear steps matter for a computer.`],sections:[{heading:`Algorithms and sequence`,paragraphs:[`An algorithm is a step-by-step set of instructions for solving a problem or completing a task. A recipe is a familiar example: it lists steps in the right order.`,`Computers follow instructions in sequence, one after another. If the steps are in the wrong order, the result may be wrong even when every step is correct on its own.`]},{heading:`Variables and values`,paragraphs:[`A variable is a named box that stores a value. You can store numbers, text or other data in it, and you can change the value later. For example, score = 10 stores 10 in the variable score.`,`Good variable names describe what they hold, such as playerName or totalScore. This makes programs easier to read and fix.`]},{heading:`Conditions and loops`,paragraphs:[`An if statement runs a block of code only when a condition is true. If it is raining, take an umbrella. Conditions let programs make decisions.`,`A loop repeats instructions. A for loop repeats a set number of times, while a while loop repeats as long as a condition stays true. Loops save you from writing the same line many times.`]}],examples:[{title:`An everyday algorithm`,problem:`Write the steps to make a sandwich in the correct order.`,solution:`1. Take two slices of bread. 2. Spread filling on one slice. 3. Place the other slice on top. 4. Cut the sandwich in half.`},{title:`A condition and a loop`,problem:`Describe an algorithm that prints "Good job!" three times.`,solution:`Use a loop that repeats three times. Inside the loop, print "Good job!". The loop repeats the same instruction without writing it three separate times.`}],keyConcepts:[`An algorithm is a step-by-step solution.`,`A variable stores a value under a name.`,`If statements choose whether code runs.`,`Loops repeat code to avoid duplication.`]},quiz:[{id:`cs-programming-q1`,topicId:`cs-programming`,type:`multiple-choice`,text:`What is an algorithm?`,choices:[`A step-by-step list of instructions to solve a problem`,`A type of computer screen`,`A programming language`,`A piece of hardware`],answer:0,explanation:`An algorithm is a clear sequence of steps for solving a problem or completing a task.`,difficulty:`easy`},{id:`cs-programming-q2`,topicId:`cs-programming`,type:`multiple-choice`,text:`Which structure repeats a block of code?`,choices:[`A variable`,`A loop`,`A comment`,`A string`],answer:1,explanation:`A loop repeats instructions, either a set number of times or while a condition is true.`,difficulty:`easy`},{id:`cs-programming-q3`,topicId:`cs-programming`,type:`true-false`,text:`A variable is a named place to store a value that can change.`,choices:[`True`,`False`],answer:0,explanation:`A variable has a name and stores a value. The value can be read and changed while the program runs.`,difficulty:`easy`},{id:`cs-programming-q4`,topicId:`cs-programming`,type:`multiple-choice`,text:`Which statement runs code only when a condition is true?`,choices:[`A loop`,`A variable`,`An if statement`,`A comment`],answer:2,explanation:`An if statement checks a condition and runs its code block only when the condition is true.`,difficulty:`medium`},{id:`cs-programming-q5`,topicId:`cs-programming`,type:`multiple-choice`,text:`What is a bug in a program?`,choices:[`A helpful comment`,`A mistake that makes the program behave incorrectly`,`A type of loop`,`A saved file`],answer:1,explanation:`A bug is a mistake in code that causes the program to do something different from what was intended.`,difficulty:`medium`}]},{id:`cs-python`,subjectId:`computer-science`,title:`Python Basics`,description:`Read and write simple Python programs with variables, print and if statements.`,difficulty:`easy`,estimatedMinutes:12,prerequisites:[`cs-programming`],lesson:{title:`Python Basics`,explanation:`Python is a popular programming language known for clear, readable code. Small Python programs use variables to store data, print to show results and if statements to make decisions.`,objectives:[`Use print() to display output and variables to store values.`,`Explain why indentation matters in Python.`,`Read simple expressions and if statements in Python.`],sections:[{heading:`Your first Python lines`,paragraphs:[`In Python, print("Hello!") shows the text Hello! on the screen. Text inside quotes is called a string. A variable is created with an equals sign, as in score = 7.`,`Python uses ** for powers, so 2 ** 3 means 2 to the power of 3, which is 8. Division uses / and multiplication uses *.`]},{heading:`Making decisions with if`,paragraphs:[`An if statement runs a block of code when a condition is true. In Python, the condition ends with a colon and the next line is indented with spaces.`,`Indentation tells Python which lines belong inside the if or loop. For example, if score >= 10: print("Great!") runs the print only when the condition is true.`]},{heading:`Common tasks`,paragraphs:[`input() reads text typed by the user. To do math with that text, convert it with int() for a whole number or float() for a decimal number.`,`len("island") returns 6 because the word has six letters. Careful counting and clear variable names help prevent small bugs.`]}],examples:[{title:`Four lines of Python`,problem:`What does this program show? score = 3; score = score + 2; print(score)`,solution:`The variable score starts at 3. Then 2 is added, so score becomes 5. The program prints 5.`},{title:`An if statement`,problem:`When does print("Pass") run? if points >= 60: print("Pass")`,solution:`It runs only when points is at least 60. If points is 59 or lower, the indented print line is skipped.`}],keyConcepts:[`print() shows output on the screen.`,`Variables are assigned with =, as in score = 7.`,`Indentation groups code inside if statements and loops.`,`** means power, and len() counts characters in a string.`]},quiz:[{id:`cs-python-q1`,topicId:`cs-python`,type:`multiple-choice`,text:`Which Python statement shows text on the screen?`,choices:[`print("Hello")`,`echo "Hello"`,`console.log("Hello")`,`show "Hello"`],answer:0,explanation:`Python uses print() to display text. echo, console.log and show are not Python print statements.`,difficulty:`easy`},{id:`cs-python-q2`,topicId:`cs-python`,type:`true-false`,text:`In Python, indentation (spaces at the start of a line) is used to group code inside an if or a loop.`,choices:[`True`,`False`],answer:0,explanation:`Python uses indentation to show which lines belong inside an if statement, loop or function.`,difficulty:`easy`},{id:`cs-python-q3`,topicId:`cs-python`,type:`multiple-choice`,text:`What does the expression 2 ** 3 evaluate to in Python?`,choices:[`6`,`8`,`9`,`5`],answer:1,explanation:`The ** operator means power. 2 ** 3 = 2 × 2 × 2 = 8.`,difficulty:`medium`},{id:`cs-python-q4`,topicId:`cs-python`,type:`multiple-choice`,text:`Which line correctly assigns the number 7 to a variable named score?`,choices:[`score := 7`,`int score = 7`,`score = 7`,`7 = score`],answer:2,explanation:`In Python, the variable name goes on the left of = and the value goes on the right: score = 7.`,difficulty:`medium`},{id:`cs-python-q5`,topicId:`cs-python`,type:`multiple-choice`,text:`What is the result of len("island") in Python?`,choices:[`6`,`5`,`7`,`"island"`],answer:0,explanation:`len() counts the characters in the string. "island" has 6 letters, so the result is 6.`,difficulty:`medium`}]},{id:`cs-algorithms`,subjectId:`computer-science`,title:`Algorithms in Action`,description:`Compare linear and binary search and see why sorted data matters.`,difficulty:`medium`,estimatedMinutes:12,prerequisites:[`cs-programming`],lesson:{title:`Algorithms in Action`,explanation:`An algorithm is a clear set of steps for solving a problem. Different algorithms can solve the same problem, but one may be much faster than another when the data grows.`,objectives:[`Describe how linear search works.`,`Explain when binary search can be used and why it is faster.`,`Recognize that sorting puts data in a useful order.`],sections:[{heading:`Linear search`,paragraphs:[`Linear search checks items one at a time from the start of a list until it finds the target or reaches the end. It works on any list, sorted or unsorted.`,`If a list has n items, linear search may need up to n checks. That is fine for small lists, but slow for very large ones.`]},{heading:`Binary search`,paragraphs:[`Binary search works only on a sorted list. It checks the middle item. If the target is smaller, it searches the left half; if it is larger, it searches the right half. Each check throws away about half of the remaining items.`,`Because the list halves each time, binary search needs far fewer checks than linear search on large lists. Keeping the list sorted is important: if the order is wrong, the halving logic will not work.`]},{heading:`Sorting and efficiency`,paragraphs:[`A sorting algorithm rearranges items into order, such as from smallest to largest. Sorted lists are easier to search and easier for people to read.`,`In computer science, we describe how the work grows as the input grows. An algorithm that needs many more steps for slightly larger inputs will feel slow quickly.`]}],examples:[{title:`Linear search step by step`,problem:`Find 7 in the list [3, 9, 7, 1] using linear search.`,solution:`Check 3 (no), check 9 (no), check 7 (yes). Linear search stops after 3 checks.`},{title:`Binary search in a sorted list`,problem:`Find 8 in the sorted list [1, 3, 5, 7, 8, 10, 12] using binary search.`,solution:`Check the middle item, 7. Since 8 is larger, search the right half [8, 10, 12]. Check 10: 8 is smaller, so check 8. Found in 3 checks.`}],keyConcepts:[`Linear search checks items one by one and works on any list.`,`Binary search checks the middle and discards half the remaining list each time.`,`Binary search requires a sorted list.`,`Sorting puts data in order and makes searching easier.`]},quiz:[{id:`cs-algorithms-q1`,topicId:`cs-algorithms`,type:`multiple-choice`,text:`What does a linear search do?`,choices:[`Checks items one by one from the start until it finds the target`,`Sorts the list from smallest to largest`,`Halves the list before every check`,`Deletes the target from the list`],answer:0,explanation:`Linear search checks each item in turn from the start until it finds the target or reaches the end.`,difficulty:`easy`},{id:`cs-algorithms-q2`,topicId:`cs-algorithms`,type:`multiple-choice`,text:`Which list must be sorted before a binary search can work?`,choices:[`Any list`,`Only a list with one item`,`A list sorted in order`,`A list of text only`],answer:2,explanation:`Binary search decides which half to keep by comparing with the middle item, so the list must be sorted.`,difficulty:`medium`},{id:`cs-algorithms-q3`,topicId:`cs-algorithms`,type:`true-false`,text:`Binary search usually needs fewer checks than linear search on a large, sorted list.`,choices:[`True`,`False`],answer:0,explanation:`Binary search throws away about half of the remaining items with each check, so it needs far fewer checks.`,difficulty:`medium`},{id:`cs-algorithms-q4`,topicId:`cs-algorithms`,type:`multiple-choice`,text:`Which algorithm puts a list of numbers in order from smallest to largest?`,choices:[`A sorting algorithm`,`A delete operation`,`A variable declaration`,`A print statement`],answer:0,explanation:`A sorting algorithm rearranges items into order, such as smallest to largest.`,difficulty:`medium`},{id:`cs-algorithms-q5`,topicId:`cs-algorithms`,type:`multiple-choice`,text:`What is the main advantage of binary search over linear search on a large sorted list?`,choices:[`It uses fewer comparisons to find the target`,`It works without comparing values`,`It sorts the list automatically`,`It can find any item in zero steps`],answer:0,explanation:`Binary search removes about half of the remaining items at each step, so it usually finds the target with fewer comparisons.`,difficulty:`medium`}]}],t=[{id:`english-vocabulary`,subjectId:`english`,title:`Vocabulary in Context`,description:`Use context clues, word parts and synonyms to work out word meanings.`,difficulty:`easy`,estimatedMinutes:10,lesson:{title:`Vocabulary in Context`,explanation:`You do not need a dictionary to understand every new word. Context clues and word parts help you make a smart guess about what a word means while you read.`,objectives:[`Use nearby words and sentences as context clues.`,`Recognize common prefixes and suffixes that change meaning.`,`Choose precise words and synonyms that fit the sentence.`],sections:[{heading:`Using context clues`,paragraphs:[`Context clues are the words, phrases and sentences around an unfamiliar word. They can give a definition, an example, a contrast or a cause-and-effect hint.`,`Read the whole sentence: "The trail was narrow, so only one hiker could pass at a time." The result "only one hiker could pass" tells you that narrow means not wide.`]},{heading:`Word parts`,paragraphs:[`Many English words are built from prefixes, roots and suffixes. A prefix comes at the start: pre- means before, un- means not, and re- means again. A suffix comes at the end: -ful means full of, and -less means without.`,`If you know that pre- means before, you can work out that a preview is a look before the main event, and a pregame meeting happens before the game.`]},{heading:`Choosing precise words`,paragraphs:[`A synonym is a word with a similar meaning, but synonyms often differ in strength or tone. Rapid and fast both mean quick, while rapid often sounds more formal or more intense.`,`A generous person is willing to share and help others. Matching a word to the situation helps you understand both the word and the writer's meaning.`]}],examples:[{title:`Context clue for a new word`,problem:`Read: "The generous student shared her notes with the whole class." What does generous mean here?`,solution:`Sharing notes with the whole class is a helpful, giving action. Generous means willing to share and help others.`},{title:`Prefix power`,problem:`What does the word preview mean?`,solution:`The prefix pre- means before. A preview is a chance to see something before it is shown to everyone.`}],keyConcepts:[`Context clues are nearby words that help explain an unfamiliar word.`,`Prefixes go at the start of words; suffixes go at the end.`,`Synonyms have similar meanings but can differ in strength or tone.`,`Test your guessed meaning by reading the whole sentence again.`]},quiz:[{id:`english-vocab-q1`,topicId:`english-vocabulary`,type:`multiple-choice`,text:`Read: "The trail was narrow, so only one hiker could pass at a time." What does "narrow" mean?`,choices:[`Wide`,`Long`,`Not wide`,`Steep`],answer:2,explanation:`Only one hiker could pass at a time, so the trail was not wide. Narrow means not wide.`,difficulty:`easy`},{id:`english-vocab-q2`,topicId:`english-vocabulary`,type:`multiple-choice`,text:`What does the prefix "pre-" mean in the word "preview"?`,choices:[`After`,`Before`,`Against`,`Again`],answer:1,explanation:`The prefix pre- means before. A preview lets you see something before others do.`,difficulty:`medium`},{id:`english-vocab-q3`,topicId:`english-vocabulary`,type:`true-false`,text:`A context clue is a word or phrase nearby that helps you work out the meaning of an unfamiliar word.`,choices:[`True`,`False`],answer:0,explanation:`Context clues are the nearby words and sentences that help you understand an unfamiliar word.`,difficulty:`medium`},{id:`english-vocab-q4`,topicId:`english-vocabulary`,type:`multiple-choice`,text:`Which word is the best synonym for "rapid"?`,choices:[`Slow`,`Fast`,`Quiet`,`Large`],answer:1,explanation:`Rapid means very quick, so fast is the closest synonym.`,difficulty:`easy`},{id:`english-vocab-q5`,topicId:`english-vocabulary`,type:`multiple-choice`,text:`Read: "The generous student shared her notes with the whole class." What does "generous" mean?`,choices:[`Willing to share and help others`,`Careless with time`,`Angry about a test`,`Afraid of school`],answer:0,explanation:`The student shared her notes with everyone, which shows generosity: being willing to share and help others.`,difficulty:`easy`}]},{id:`english-grammar`,subjectId:`english`,title:`Grammar and Sentences`,description:`Build complete sentences and fix fragments, run-ons and comma mistakes.`,difficulty:`medium`,estimatedMinutes:10,lesson:{title:`Grammar and Sentences`,explanation:`A clear sentence tells the reader who or what is doing something and what is happening. Grammar helps your ideas arrive clearly and correctly.`,objectives:[`Identify the subject and predicate of a sentence.`,`Recognize and fix sentence fragments and run-on sentences.`,`Use commas correctly in lists and around extra information.`],sections:[{heading:`Complete sentences`,paragraphs:[`Every complete sentence needs a subject and a predicate. The subject tells who or what the sentence is about. The predicate tells what the subject is or does.`,`In "The dog barks at the mail carrier," the complete subject is "The dog" and the complete predicate is "barks at the mail carrier." Together they express a complete thought.`]},{heading:`Fragments and run-ons`,paragraphs:[`A sentence fragment is missing a subject, a predicate or a complete thought. "Because it was raining." and "Running down the hill." are fragments because they do not stand alone.`,`A run-on sentence joins two independent clauses without the right punctuation or connector. "I was tired I went to bed early" is a run-on. Fix it with a period, a semicolon or a comma plus a conjunction: "I was tired, so I went to bed early."`]},{heading:`Commas`,paragraphs:[`Commas separate items in a list, join two complete ideas with a conjunction, and set off extra information that could be removed.`,`In "My sister, a good cook, made dinner," the words "a good cook" are extra information about "my sister." Put a comma on both sides so the sentence stays clear.`]}],examples:[{title:`Finding the subject and predicate`,problem:`Find the subject and predicate in "The red boat floats on the lake."`,solution:`The complete subject is "The red boat." The complete predicate is "floats on the lake." The sentence is complete.`},{title:`Fixing a run-on`,problem:`Fix: "I was tired I went to bed early."`,solution:`Add a comma and a connecting word: "I was tired, so I went to bed early." Or use two sentences with a period.`}],keyConcepts:[`A complete sentence has a subject, a predicate and a complete thought.`,`A fragment is missing a necessary part of a sentence.`,`A run-on joins two complete ideas without the right punctuation or connector.`,`Use commas for lists, joining ideas with a conjunction, and extra information.`]},quiz:[{id:`english-grammar-q1`,topicId:`english-grammar`,type:`multiple-choice`,text:`Which sentence has a complete subject and a complete predicate?`,choices:[`Because it was raining.`,`Running down the hill.`,`The dog barks at the mail carrier.`,`The big red ball.`],answer:2,explanation:`The dog barks at the mail carrier has a subject (The dog) and a predicate (barks at the mail carrier). The other options are fragments.`,difficulty:`easy`},{id:`english-grammar-q2`,topicId:`english-grammar`,type:`true-false`,text:`A sentence fragment is a group of words that is missing a subject, a predicate, or a complete thought.`,choices:[`True`,`False`],answer:0,explanation:`A fragment cannot stand alone because it is missing a subject, a predicate or a complete thought.`,difficulty:`medium`},{id:`english-grammar-q3`,topicId:`english-grammar`,type:`multiple-choice`,text:`Which sentence is a run-on sentence?`,choices:[`I was tired, so I went to bed early.`,`I was tired I went to bed early.`,`After dinner, we walked home.`,`She read a book.`],answer:1,explanation:`I was tired I went to bed early joins two complete ideas with no punctuation or connecting word, so it is a run-on.`,difficulty:`medium`},{id:`english-grammar-q4`,topicId:`english-grammar`,type:`multiple-choice`,text:`Which sentence uses commas correctly?`,choices:[`My sister a good cook made dinner.`,`My sister, a good cook, made dinner.`,`My sister a good cook, made dinner.`,`My sister, a good cook made dinner.`],answer:1,explanation:`The extra information "a good cook" needs a comma on both sides: My sister, a good cook, made dinner.`,difficulty:`medium`},{id:`english-grammar-q5`,topicId:`english-grammar`,type:`multiple-choice`,text:`Which punctuation correctly joins two independent clauses?`,choices:[`I like tea, but my sister likes coffee.`,`I like tea but, my sister likes coffee.`,`I like tea but my sister, likes coffee.`,`I like tea but my sister likes coffee,`],answer:0,explanation:`A comma comes before the conjunction that joins two complete ideas: I like tea, but my sister likes coffee.`,difficulty:`medium`}]},{id:`english-reading`,subjectId:`english`,title:`Reading Comprehension`,description:`Find the main idea, support inferences with evidence and follow the sequence of a text.`,difficulty:`medium`,estimatedMinutes:12,lesson:{title:`Reading Comprehension`,explanation:`Reading comprehension is more than reading every word. Good readers find the main idea, notice how ideas are connected and use evidence to support their thinking.`,objectives:[`Identify the main idea and supporting details.`,`Make inferences that are supported by evidence from the text.`,`Recognize sequence and how one event leads to another.`],sections:[{heading:`Main idea and details`,paragraphs:[`The main idea is the most important point the writer wants you to understand. Supporting details are facts, examples or reasons that explain or prove the main idea.`,`Ask yourself: what is this paragraph mostly about? A single sentence can give the main idea, but sometimes you must put several details together to state it in your own words.`]},{heading:`Inferences and evidence`,paragraphs:[`An inference is a conclusion you reach by combining what the text says with what you already know. It is more than a guess because the text must support it.`,`If a character stands under an umbrella and looks at dark clouds, you can infer that it is probably raining or about to rain. The umbrella and clouds are evidence for that conclusion.`]},{heading:`Sequence and structure`,paragraphs:[`The order in which events happen is called the sequence. Words such as first, then, after and finally signal the order.`,`Authors also compare ideas, show cause and effect, or state a problem and solution. Recognizing these patterns helps you follow the text and remember it better.`]}],examples:[{title:`Main idea practice`,problem:`Read: "Bees do more than make honey. They carry pollen from flower to flower, which helps many plants produce fruit and seeds." What is the main idea?`,solution:`Bees help plants reproduce by carrying pollen. The honey detail is secondary; the paragraph focuses on pollination.`},{title:`Inference from evidence`,problem:`A character's hands shake before a speech and they forget where to stand. What can you infer?`,solution:`The character is likely nervous. Shaking hands and forgetting where to stand are evidence for that inference.`}],keyConcepts:[`The main idea is the most important point of a text.`,`Supporting details explain or prove the main idea.`,`An inference is a conclusion supported by evidence from the text.`,`Sequence words show the order of events.`]},quiz:[{id:`english-reading-q1`,topicId:`english-reading`,type:`multiple-choice`,text:`What is the main idea of a text?`,choices:[`The first sentence only`,`A list of every detail`,`The most important point the author wants to share`,`The name of the author`],answer:2,explanation:`The main idea is the most important point the author wants you to understand. Details support it.`,difficulty:`easy`},{id:`english-reading-q2`,topicId:`english-reading`,type:`multiple-choice`,text:`A character stands under an umbrella and looks at dark clouds. What can you infer?`,choices:[`It is probably raining or about to rain`,`It is a sunny day`,`The character is at the beach`,`The character is sleeping`],answer:0,explanation:`An umbrella and dark clouds are evidence that rain is likely.`,difficulty:`medium`},{id:`english-reading-q3`,topicId:`english-reading`,type:`true-false`,text:`An inference should be supported by details or evidence from the text.`,choices:[`True`,`False`],answer:0,explanation:`An inference is more than a guess. It must be supported by clues or evidence in the text.`,difficulty:`medium`},{id:`english-reading-q4`,topicId:`english-reading`,type:`multiple-choice`,text:`Which detail best supports the idea that a character is nervous?`,choices:[`Their hands shake before the speech and they forget where to stand.`,`They wear a blue shirt.`,`They live near the school.`,`They have a dog.`],answer:0,explanation:`Shaking hands and forgetting where to stand are signs of nervousness. The other details do not show how the character feels.`,difficulty:`medium`},{id:`english-reading-q5`,topicId:`english-reading`,type:`true-false`,text:`The order of events in a story is called the sequence.`,choices:[`True`,`False`],answer:0,explanation:`Sequence is the order in which events happen. Words such as first, then and finally signal sequence.`,difficulty:`easy`}]}],n=[{id:`math-algebra`,subjectId:`math`,title:`Algebra Basics`,description:`Use variables, expressions and like terms to describe patterns and find unknown values.`,difficulty:`easy`,estimatedMinutes:10,lesson:{title:`Algebra Basics`,explanation:`Algebra uses letters and symbols to stand for numbers. It helps us write rules, describe patterns and solve problems when some information is unknown.`,objectives:[`Identify variables, coefficients and constants in an expression.`,`Translate simple word phrases into algebraic expressions.`,`Simplify expressions by combining like terms.`],sections:[{heading:`Variables, coefficients and constants`,paragraphs:[`A variable is a letter, such as x or y, that represents a number we do not know yet or a number that can change. In 5y + 2, the letter y is the variable.`,`The number that multiplies a variable is called the coefficient. In 5y + 2, the coefficient is 5. A constant is a number on its own, like 2, because its value does not change.`]},{heading:`Writing and simplifying expressions`,paragraphs:[`An algebraic expression uses numbers, variables and operation signs, but it has no equals sign. The phrase "three times a number x, plus 4" becomes 3x + 4. The phrase "a number n divided by 3" becomes n/3.`,`Like terms have exactly the same variable part. To simplify 4a + 2a - 3, add the like terms 4a and 2a to get 6a, then keep the constant -3. The result is 6a - 3.`]},{heading:`Substituting values`,paragraphs:[`When we know the value of a variable, we substitute it into the expression and calculate. For example, if x = 4, then 2x + 5 means 2 × 4 + 5 = 13.`,`Always follow the order of operations: work inside brackets first, then exponents, then multiply or divide from left to right, and finally add or subtract from left to right.`]}],examples:[{title:`Writing an expression`,problem:`Write an expression for "five more than twice a number n".`,solution:`Twice n is 2n. Five more means add 5. The expression is 2n + 5.`},{title:`Simplifying like terms`,problem:`Simplify 7m + 3 - 2m.`,solution:`Group the like terms: 7m - 2m = 5m. The constant 3 stays. The simplified expression is 5m + 3.`}],keyConcepts:[`A variable is a letter that stands for a number.`,`A coefficient multiplies a variable; a constant is a number without a variable.`,`Combine like terms by adding or subtracting their coefficients.`,`Substitute values carefully and follow the order of operations.`]},quiz:[{id:`math-algebra-q1`,topicId:`math-algebra`,type:`multiple-choice`,text:`Which expression means "three times a number x, plus 4"?`,choices:[`3(x + 4)`,`x / 3 + 4`,`3x + 4`,`4x + 3`],answer:2,explanation:`Three times x is 3x, and 4 more gives 3x + 4. The expression 3(x + 4) would multiply the whole sum by 3.`,difficulty:`easy`},{id:`math-algebra-q2`,topicId:`math-algebra`,type:`true-false`,text:`In the expression 5y + 2, the number 5 is called the coefficient of y.`,choices:[`True`,`False`],answer:0,explanation:`The coefficient is the number that multiplies the variable. Here 5 multiplies y, so 5 is the coefficient.`,difficulty:`easy`},{id:`math-algebra-q3`,topicId:`math-algebra`,type:`multiple-choice`,text:`Simplify: 4a + 2a - 3.`,choices:[`6a - 3`,`3a`,`6a + 3`,`8a - 3`],answer:0,explanation:`4a and 2a are like terms: 4a + 2a = 6a. The constant -3 cannot combine with 6a, so the answer is 6a - 3.`,difficulty:`medium`},{id:`math-algebra-q4`,topicId:`math-algebra`,type:`multiple-choice`,text:`If x = 4, what is the value of 2x + 5?`,choices:[`9`,`11`,`18`,`13`],answer:3,explanation:`Substitute x = 4: 2 × 4 + 5 = 8 + 5 = 13.`,difficulty:`easy`},{id:`math-algebra-q5`,topicId:`math-algebra`,type:`multiple-choice`,text:`What is the value of 3 + 4 × 2?`,choices:[`14`,`11`,`10`,`7`],answer:1,explanation:`Multiply before you add: 4 × 2 = 8, then 3 + 8 = 11.`,difficulty:`medium`}]},{id:`math-linear-equations`,subjectId:`math`,title:`Linear Equations`,description:`Solve equations with one unknown by keeping both sides balanced.`,difficulty:`medium`,estimatedMinutes:12,prerequisites:[`math-algebra`],lesson:{title:`Solving Linear Equations`,explanation:`An equation says that two expressions have the same value. Solving a linear equation means finding the value of the variable that makes the equation true.`,objectives:[`Use inverse operations to isolate a variable.`,`Solve one-step and two-step linear equations.`,`Check a solution by substituting it back into the equation.`],sections:[{heading:`Keeping an equation balanced`,paragraphs:[`Think of an equation as a balanced scale. The equals sign means both sides weigh the same. If you add, subtract, multiply or divide one side by a number, you must do the same to the other side.`,`The goal is to get the variable alone on one side. We use inverse operations: addition undoes subtraction, and division undoes multiplication.`]},{heading:`One-step and two-step equations`,paragraphs:[`For x + 7 = 12, subtract 7 from both sides: x = 5. For 3x = 21, divide both sides by 3: x = 7.`,`For 2x - 5 = 11, first add 5 to both sides to get 2x = 16, then divide by 2 to get x = 8. Undo addition or subtraction before multiplication or division.`]},{heading:`Checking your answer`,paragraphs:[`After you find a value, substitute it back into the original equation. If both sides are equal, the solution is correct.`,`Example check: 2(8) - 5 = 16 - 5 = 11, which matches the right side of 2x - 5 = 11.`]}],examples:[{title:`One-step equation`,problem:`Solve x + 7 = 12.`,solution:`Subtract 7 from both sides: x + 7 - 7 = 12 - 7, so x = 5. Check: 5 + 7 = 12.`},{title:`Two-step equation`,problem:`Solve 2x - 5 = 11.`,solution:`Add 5 to both sides: 2x = 16. Divide both sides by 2: x = 8. Check: 2 × 8 - 5 = 11.`}],keyConcepts:[`An equation is balanced; do the same operation to both sides.`,`Use inverse operations to isolate the variable.`,`Undo addition or subtraction before multiplication or division.`,`Substitute the answer back to check it.`]},quiz:[{id:`math-linear-q1`,topicId:`math-linear-equations`,type:`multiple-choice`,text:`Solve: x + 7 = 12.`,choices:[`19`,`5`,`7`,`12`],answer:1,explanation:`Subtract 7 from both sides: x = 12 - 7 = 5.`,difficulty:`easy`},{id:`math-linear-q2`,topicId:`math-linear-equations`,type:`multiple-choice`,text:`Solve: 3x = 21.`,choices:[`18`,`24`,`7`,`3`],answer:2,explanation:`Divide both sides by 3: x = 21 ÷ 3 = 7.`,difficulty:`easy`},{id:`math-linear-q3`,topicId:`math-linear-equations`,type:`true-false`,text:`To keep an equation balanced, you must do the same operation to both sides.`,choices:[`True`,`False`],answer:0,explanation:`An equation stays true only when both sides change in the same way.`,difficulty:`medium`},{id:`math-linear-q4`,topicId:`math-linear-equations`,type:`multiple-choice`,text:`Solve: 2x - 5 = 11.`,choices:[`8`,`3`,`6`,`16`],answer:0,explanation:`Add 5 to both sides: 2x = 16. Divide by 2: x = 8.`,difficulty:`medium`},{id:`math-linear-q5`,topicId:`math-linear-equations`,type:`multiple-choice`,text:`Solve: 2(x + 1) = 10.`,choices:[`5`,`4`,`6`,`9`],answer:1,explanation:`Divide both sides by 2: x + 1 = 5. Subtract 1: x = 4. Expanding also works: 2x + 2 = 10, so x = 4.`,difficulty:`medium`}]},{id:`math-geometry`,subjectId:`math`,title:`Angles and Triangles`,description:`Classify angles, use complementary and supplementary pairs, and find missing triangle angles.`,difficulty:`medium`,estimatedMinutes:12,lesson:{title:`Angles and Triangles`,explanation:`Angles measure the turn between two rays that meet at a point. Understanding angle types and triangle rules helps you describe shapes and solve geometry problems.`,objectives:[`Classify angles as acute, right, obtuse or straight.`,`Use the facts that complementary angles add to 90° and supplementary angles add to 180°.`,`Find a missing angle in a triangle using the 180° rule.`],sections:[{heading:`Types of angles`,paragraphs:[`An acute angle is smaller than 90°. A right angle is exactly 90°, like the corner of this screen. An obtuse angle is greater than 90° and less than 180°. A straight angle is exactly 180° and forms a straight line.`,`Two angles are complementary when they add to 90°. Two angles are supplementary when they add to 180°.`]},{heading:`Angles in a triangle`,paragraphs:[`The three interior angles of any triangle always add to 180°. If two angles are known, subtract their sum from 180° to find the third.`,`For example, if two angles are 50° and 60°, the third angle is 180° - 50° - 60° = 70°.`]},{heading:`Classifying triangles`,paragraphs:[`A triangle with all angles less than 90° is acute. A triangle with one right angle is a right triangle. A triangle with one angle greater than 90° is obtuse.`,`Triangles can also be named by their sides: equilateral (all sides equal), isosceles (two sides equal) and scalene (all sides different).`]}],examples:[{title:`Finding a missing angle`,problem:`A triangle has angles of 35° and 75°. What is the third angle?`,solution:`The angles add to 180°. 35° + 75° = 110°, so the third angle is 180° - 110° = 70°.`},{title:`Complementary angles`,problem:`One angle is 32°. What angle is complementary to it?`,solution:`Complementary angles add to 90°, so the other angle is 90° - 32° = 58°.`}],keyConcepts:[`Acute is less than 90°, right is 90°, obtuse is between 90° and 180°, and straight is 180°.`,`Complementary angles add to 90°; supplementary angles add to 180°.`,`The three interior angles of a triangle add to 180°.`,`Triangles can be classified by angles or by side lengths.`]},quiz:[{id:`math-geometry-q1`,topicId:`math-geometry`,type:`multiple-choice`,text:`What type of angle measures exactly 90°?`,choices:[`Acute`,`Right`,`Obtuse`,`Straight`],answer:1,explanation:`A right angle is exactly 90°. Acute angles are less than 90° and obtuse angles are between 90° and 180°.`,difficulty:`easy`},{id:`math-geometry-q2`,topicId:`math-geometry`,type:`multiple-choice`,text:`The angles in any triangle add up to ___.`,choices:[`90°`,`180°`,`270°`,`360°`],answer:1,explanation:`The three interior angles of every triangle add to 180°.`,difficulty:`easy`},{id:`math-geometry-q3`,topicId:`math-geometry`,type:`true-false`,text:`Two angles that add to 90° are called supplementary angles.`,choices:[`True`,`False`],answer:1,explanation:`Angles that add to 90° are complementary. Supplementary angles add to 180°.`,difficulty:`medium`},{id:`math-geometry-q4`,topicId:`math-geometry`,type:`multiple-choice`,text:`One angle of a triangle is 50° and another is 60°. What is the third angle?`,choices:[`60°`,`70°`,`80°`,`90°`],answer:1,explanation:`50° + 60° = 110°. The third angle is 180° - 110° = 70°.`,difficulty:`medium`},{id:`math-geometry-q5`,topicId:`math-geometry`,type:`multiple-choice`,text:`An angle that is greater than 90° but less than 180° is called ___.`,choices:[`acute`,`right`,`obtuse`,`straight`],answer:2,explanation:`An obtuse angle is greater than 90° and less than 180°.`,difficulty:`easy`}]}],r=[{id:`physics-motion`,subjectId:`physics`,title:`Motion and Speed`,description:`Describe motion with distance, time and speed, and solve simple speed problems.`,difficulty:`easy`,estimatedMinutes:10,lesson:{title:`Motion and Speed`,explanation:`Motion is a change in position over time. Speed tells us how fast something moves by comparing the distance travelled with the time it takes.`,objectives:[`Calculate speed from distance and time.`,`Use correct units for distance, time and speed.`,`Understand what average speed means when speed changes.`],sections:[{heading:`Distance, time and speed`,paragraphs:[`Distance is how far an object travels, measured in units such as metres (m) or kilometres (km). Time is how long the motion takes, measured in seconds (s) or hours (h).`,`Speed is distance divided by time: speed = distance ÷ time. Common units are metres per second (m/s) and kilometres per hour (km/h).`]},{heading:`Average speed`,paragraphs:[`Objects do not always move at the same speed. A car may slow down for a corner and speed up on a straight road. Average speed uses the total distance and total time for the whole trip.`,`To find a missing distance, multiply speed by time. To find a missing time, divide distance by speed.`]},{heading:`Reading motion problems`,paragraphs:[`Start by writing down what is known and what you need to find. Check that units match before you calculate.`,`If distance is in metres and time is in seconds, your speed will be in m/s. If distance is in kilometres and time is in hours, your speed will be in km/h.`]}],examples:[{title:`Finding speed`,problem:`A runner covers 100 m in 20 s. What is the runner's average speed?`,solution:`Speed = distance ÷ time = 100 m ÷ 20 s = 5 m/s.`},{title:`Finding distance`,problem:`A cyclist rides at 12 km/h for 3 hours. How far does the cyclist travel?`,solution:`Distance = speed × time = 12 km/h × 3 h = 36 km.`}],keyConcepts:[`Speed = distance ÷ time.`,`Distance = speed × time and time = distance ÷ speed.`,`Average speed uses total distance and total time.`,`Use matching units such as m/s or km/h.`]},quiz:[{id:`physics-motion-q1`,topicId:`physics-motion`,type:`multiple-choice`,text:`Speed is calculated by dividing ___ by time.`,choices:[`mass`,`distance`,`force`,`temperature`],answer:1,explanation:`Speed compares distance with time: speed = distance ÷ time.`,difficulty:`easy`},{id:`physics-motion-q2`,topicId:`physics-motion`,type:`true-false`,text:`If a car travels 120 km in 2 hours, its average speed is 60 km/h.`,choices:[`True`,`False`],answer:0,explanation:`Speed = distance ÷ time = 120 km ÷ 2 h = 60 km/h.`,difficulty:`easy`},{id:`physics-motion-q3`,topicId:`physics-motion`,type:`multiple-choice`,text:`A runner covers 100 m in 20 s. What is the runner's average speed?`,choices:[`2 m/s`,`5 m/s`,`20 m/s`,`80 m/s`],answer:1,explanation:`Speed = distance ÷ time = 100 m ÷ 20 s = 5 m/s.`,difficulty:`medium`},{id:`physics-motion-q4`,topicId:`physics-motion`,type:`multiple-choice`,text:`Which unit is a unit of speed?`,choices:[`m/s`,`kg`,`N`,`s`],answer:0,explanation:`Metres per second (m/s) is a unit of speed. Kilograms measure mass, newtons measure force and seconds measure time.`,difficulty:`easy`},{id:`physics-motion-q5`,topicId:`physics-motion`,type:`true-false`,text:`Average speed uses total distance and total time, even if the speed changes during the trip.`,choices:[`True`,`False`],answer:0,explanation:`Average speed compares the whole distance with the whole time, so changes in speed during the trip are included.`,difficulty:`medium`}]},{id:`physics-forces`,subjectId:`physics`,title:`Forces and Newton's Laws`,description:`Understand pushes, pulls, balanced forces and Newton's laws of motion.`,difficulty:`medium`,estimatedMinutes:12,prerequisites:[`physics-motion`],lesson:{title:`Forces and Newton's Laws`,explanation:`A force is a push or a pull that can change an object's motion or shape. Forces explain why objects start moving, stop, slow down or change direction.`,objectives:[`Describe forces using size and direction.`,`Explain balanced and unbalanced forces.`,`Apply F = ma and recognize Newton's third law.`],sections:[{heading:`What forces do`,paragraphs:[`Forces are measured in newtons (N). Each force has a size and a direction. Friction opposes motion, gravity pulls objects toward Earth, and a surface pushes up on an object resting on it.`,`When forces on an object are balanced, their effects cancel. The object stays still or keeps moving at a steady speed in a straight line. When forces are unbalanced, the object's motion changes.`]},{heading:`Newton's laws`,paragraphs:[`Newton's first law says an object stays at rest or keeps moving at constant velocity unless an unbalanced force acts on it. This tendency is called inertia.`,`Newton's second law links force, mass and acceleration: F = ma. A larger force gives a larger acceleration, and a larger mass needs more force for the same acceleration. Newton's third law says every action has an equal and opposite reaction.`]},{heading:`Solving force problems`,paragraphs:[`To find net force, combine forces in the same direction by adding them and opposite forces by subtracting them. The direction of the larger force is the direction of the net force.`,`To find net force with F = ma, multiply mass in kilograms by acceleration in m/s². The answer is in newtons.`]}],examples:[{title:`Using F = ma`,problem:`A 4 kg cart accelerates at 3 m/s². What is the net force on it?`,solution:`F = ma = 4 kg × 3 m/s² = 12 N.`},{title:`Balanced forces`,problem:`A box sits still on a table. Are the forces on it balanced or unbalanced?`,solution:`They are balanced. Gravity pulls down and the table pushes up with the same size force, so the box does not move.`}],keyConcepts:[`A force is a push or a pull measured in newtons.`,`Balanced forces do not change motion; unbalanced forces do.`,`Newton's second law: F = ma.`,`For every action there is an equal and opposite reaction.`]},quiz:[{id:`physics-forces-q1`,topicId:`physics-forces`,type:`multiple-choice`,text:`What is a force?`,choices:[`Only a pull`,`A push or a pull`,`A type of energy`,`A measure of time`],answer:1,explanation:`A force is a push or a pull. It can change an object's motion or shape.`,difficulty:`easy`},{id:`physics-forces-q2`,topicId:`physics-forces`,type:`multiple-choice`,text:`Newton's second law is often written as ___.`,choices:[`F = ma`,`E = mc²`,`v = d/t`,`P = VI`],answer:0,explanation:`Newton's second law says force equals mass times acceleration: F = ma.`,difficulty:`medium`},{id:`physics-forces-q3`,topicId:`physics-forces`,type:`true-false`,text:`If the forces on an object are balanced, the object's motion does not change.`,choices:[`True`,`False`],answer:0,explanation:`Balanced forces cancel, so the object stays at rest or keeps moving at constant velocity.`,difficulty:`medium`},{id:`physics-forces-q4`,topicId:`physics-forces`,type:`multiple-choice`,text:`A 4 kg cart accelerates at 3 m/s². What is the net force?`,choices:[`7 N`,`12 N`,`1.33 N`,`4 N`],answer:1,explanation:`Use F = ma: 4 kg × 3 m/s² = 12 N.`,difficulty:`medium`},{id:`physics-forces-q5`,topicId:`physics-forces`,type:`multiple-choice`,text:`Which force pulls objects toward Earth?`,choices:[`Magnetism`,`Gravity`,`Friction`,`Tension`],answer:1,explanation:`Gravity is the force that pulls objects toward Earth.`,difficulty:`easy`}]},{id:`physics-energy`,subjectId:`physics`,title:`Energy and Conservation`,description:`Explore kinetic and potential energy and how energy changes from one form to another.`,difficulty:`medium`,estimatedMinutes:12,lesson:{title:`Energy and Conservation`,explanation:`Energy is the ability to do work or cause change. It comes in many forms, and it can move from one object to another or change from one form to another.`,objectives:[`Describe kinetic and potential energy.`,`Identify common forms of energy and energy transfers.`,`Explain the law of conservation of energy.`],sections:[{heading:`Kinetic and potential energy`,paragraphs:[`Kinetic energy is the energy of motion. Anything that is moving has kinetic energy, and a faster or heavier object has more of it.`,`Potential energy is stored energy due to position or condition. A book on a high shelf and a stretched spring both have potential energy. When the book falls or the spring is released, that stored energy can become kinetic energy.`]},{heading:`Forms and transfers`,paragraphs:[`Energy can appear as light, heat, sound, electrical, chemical, nuclear, kinetic or potential energy. A flashlight changes chemical energy from its battery into light and heat. A moving bicycle uses chemical energy from food to gain kinetic energy.`,`Energy is not used up; it changes form. Some energy often spreads out as heat and sound, which is less useful for doing work.`]},{heading:`Conservation of energy`,paragraphs:[`The law of conservation of energy says energy cannot be created or destroyed, only transferred or transformed. The total energy in a closed system stays the same.`,`For a falling ball, potential energy decreases as kinetic energy increases. If some energy goes into air resistance and sound, the ball gains slightly less kinetic energy than the potential energy it lost.`]}],examples:[{title:`Energy change on a hill`,problem:`A ball rolls down a hill and speeds up. What happens to its potential and kinetic energy?`,solution:`Its height decreases, so potential energy decreases. Its speed increases, so kinetic energy increases.`},{title:`Flashlight transfer`,problem:`What energy change happens in a flashlight?`,solution:`Chemical energy stored in the battery changes mainly into light energy and heat energy.`}],keyConcepts:[`Kinetic energy is the energy of motion.`,`Potential energy is stored energy from position or condition.`,`Energy changes form but is not created or destroyed.`,`Some energy spreads out as heat and sound.`]},quiz:[{id:`physics-energy-q1`,topicId:`physics-energy`,type:`multiple-choice`,text:`Energy stored in a stretched spring is an example of ___ energy.`,choices:[`kinetic`,`potential`,`sound`,`chemical`],answer:1,explanation:`A stretched spring stores energy because of its condition, so it has elastic potential energy.`,difficulty:`easy`},{id:`physics-energy-q2`,topicId:`physics-energy`,type:`multiple-choice`,text:`Which object has kinetic energy?`,choices:[`A book on a shelf`,`A moving bicycle`,`A cold rock`,`An empty box`],answer:1,explanation:`Kinetic energy is the energy of motion. Only the moving bicycle has kinetic energy.`,difficulty:`easy`},{id:`physics-energy-q3`,topicId:`physics-energy`,type:`true-false`,text:`Energy can be created from nothing.`,choices:[`True`,`False`],answer:1,explanation:`The law of conservation of energy says energy cannot be created or destroyed. It only changes form or moves between objects.`,difficulty:`medium`},{id:`physics-energy-q4`,topicId:`physics-energy`,type:`multiple-choice`,text:`A ball rolls down a hill and speeds up. What happens to its potential and kinetic energy?`,choices:[`Both increase`,`Potential decreases and kinetic increases`,`Both decrease`,`Potential increases and kinetic decreases`],answer:1,explanation:`The ball loses height, so potential energy decreases. It speeds up, so kinetic energy increases.`,difficulty:`medium`},{id:`physics-energy-q5`,topicId:`physics-energy`,type:`multiple-choice`,text:`In a flashlight, chemical energy in the battery changes mainly into ___ energy.`,choices:[`light and heat`,`sound and light`,`motion and wood`,`nuclear and light`],answer:0,explanation:`A flashlight turns chemical energy from the battery mainly into light, with some heat.`,difficulty:`medium`}]}],g=[{id:`math`,title:`Mathematics`,description:`Algebra, equations and geometry.`,badge:`M`},{id:`physics`,title:`Physics`,description:`Motion, forces and energy.`,badge:`P`},{id:`computer-science`,title:`Computer Science`,description:`Programming, Python and algorithms.`,badge:`C`},{id:`english`,title:`English`,description:`Vocabulary, grammar and reading.`,badge:`E`}],_=[...n,...r,...e,...t],v=Object.fromEntries(g.map(e=>[e.id,e])),y=Object.fromEntries(_.map(e=>[e.id,e])),b=Object.fromEntries(_.flatMap(e=>e.quiz).map(e=>[e.id,e])),x=Object.fromEntries(_.flatMap(e=>e.quiz.map(t=>[t.id,e.id])));function S(e){return _.filter(t=>t.subjectId===e)}function C(e){return y[e]?.title??`Unknown topic`}function w(e,t){return x[t]===e?b[t]??null:null}function T(e,t){return x[t]===e}var E=[`easy`,`medium`,`hard`];function D(e){return typeof e==`string`&&e.trim().length>0}function O(e,t,n){typeof e!=`object`||!e?n.push(`${t}: lesson is missing.`):(D(e.title)||n.push(`${t}: lesson title is missing.`),D(e.explanation)||n.push(`${t}: lesson explanation is missing.`),Array.isArray(e.objectives)&&e.objectives.length!==0&&e.objectives.every(D)||n.push(`${t}: lesson needs at least one learning objective.`),!Array.isArray(e.sections)||e.sections.length===0?n.push(`${t}: lesson needs at least one content section.`):e.sections.forEach((e,r)=>{D(e?.heading)||n.push(`${t}: section ${r+1} needs a heading.`),Array.isArray(e?.paragraphs)&&e.paragraphs.length!==0&&e.paragraphs.every(D)||n.push(`${t}: section ${r+1} needs at least one paragraph.`)}),!Array.isArray(e.examples)||e.examples.length===0?n.push(`${t}: lesson needs at least one example.`):e.examples.forEach((e,r)=>{D(e?.title)&&D(e?.problem)&&D(e?.solution)||n.push(`${t}: example ${r+1} needs a title, problem and solution.`)}),Array.isArray(e.keyConcepts)&&e.keyConcepts.length!==0&&e.keyConcepts.every(D)||n.push(`${t}: lesson needs at least one key concept.`))}function k(e,t,n,r){let i=`Question ${t}`;typeof e!=`object`||!e?r.push(`${i}: question is missing.`):(D(e.id)?n.has(e.id)?r.push(`${i}: duplicate question id "${e.id}".`):n.add(e.id):r.push(`${i}: question id is missing.`),e.topicId!==t&&r.push(`${i}: question topicId must match "${t}".`),e.type!==`multiple-choice`&&e.type!==`true-false`&&r.push(`${i}: unsupported question type.`),D(e.text)||r.push(`${i}: question text is missing.`),D(e.explanation)||r.push(`${i}: explanation is missing.`),E.includes(e.difficulty)||r.push(`${i}: difficulty is invalid.`),!Array.isArray(e.choices)||!e.choices.every(D)?r.push(`${i}: choices must be non-empty text.`):(e.type===`true-false`?(e.choices.length!==2||e.choices[0]!==`True`||e.choices[1]!==`False`)&&r.push(`${i}: true/false choices must be ["True", "False"].`):(e.choices.length<2||e.choices.length>4)&&r.push(`${i}: multiple choice needs 2 to 4 options.`),new Set(e.choices).size!==e.choices.length&&r.push(`${i}: choices must be different.`),(typeof e.answer!=`number`||!Number.isInteger(e.answer)||e.answer<0||e.answer>=e.choices.length)&&r.push(`${i}: correct answer index is out of range.`)))}(function(e,t){let n=[],r=new Set;Array.isArray(e)&&e.length!==0||n.push(`At least one subject is required.`);for(let t of e){if(typeof t!=`object`||!t){n.push(`Subject is not an object.`);continue}let e=t;D(e.id)?r.has(e.id)?n.push(`Duplicate subject id "${e.id}".`):r.add(e.id):n.push(`Subject id is missing.`),D(e.title)||n.push(`Subject "${String(e.id)}": title is missing.`),D(e.description)||n.push(`Subject "${String(e.id)}": description is missing.`),D(e.badge)||n.push(`Subject "${String(e.id)}": badge is missing.`)}let i=Array.isArray(t)?t:[];i.length===0&&n.push(`At least one topic is required.`);let a=new Set,o=new Set;for(let e of i){if(typeof e!=`object`||!e){n.push(`Topic is not an object.`);continue}let t=`Topic "${String(e.id)}"`;if(D(e.id)?a.has(e.id)?n.push(`Duplicate topic id "${e.id}".`):a.add(e.id):n.push(`${t}: id is missing.`),r.has(e.subjectId)||n.push(`${t}: unknown subject "${String(e.subjectId)}".`),D(e.title)||n.push(`${t}: title is missing.`),D(e.description)||n.push(`${t}: description is missing.`),E.includes(e.difficulty)||n.push(`${t}: difficulty is invalid.`),(!Number.isInteger(e.estimatedMinutes)||e.estimatedMinutes<=0)&&n.push(`${t}: estimated learning time must be a positive whole number.`),O(e.lesson,t,n),!Array.isArray(e.quiz)||e.quiz.length===0)n.push(`${t}: quiz needs at least one question.`);else for(let t of e.quiz)k(t,e.id,o,n)}return function(e,t){let n=e.filter(e=>{if(typeof e!=`object`||!e)return!1;let t=e.id;return typeof t==`string`&&t.trim().length>0}),r=new Map(n.map(e=>[e.id,e]));for(let e of n)if(e.prerequisites!==void 0){if(!Array.isArray(e.prerequisites))t.push(`Topic "${e.id}": prerequisites must be a list.`);else for(let n of e.prerequisites)n===e.id?t.push(`Topic "${e.id}": cannot require itself.`):r.has(n)||t.push(`Topic "${e.id}": unknown prerequisite "${String(n)}".`)}let i=new Map,a=(e,n)=>{if(i.get(e)===`done`)return;if(i.get(e)===`visiting`){t.push(`Topic prerequisites have a cycle: ${[...n,e].join(` -> `)}.`);return}i.set(e,`visiting`);let o=r.get(e)?.prerequisites;if(Array.isArray(o))for(let t of o)typeof t==`string`&&a(t,[...n,e]);i.set(e,`done`)};for(let e of n)a(e.id,[])}(i,n),n})(g,_).length;function A(e){return!e||!e.lessonStarted&&e.quizAttempts===0?`not-started`:e.bestScore!==null&&e.bestScore>=80?`mastered`:e.quizAttempts>0?`practicing`:`learning`}function j(e){return!!(e&&e.lessonCompleted&&e.quizAttempts>0)}function ee(e){return!!(e&&(e.lessonStarted||e.quizAttempts>0))}var M={"not-started":`Not Started`,learning:`Learning`,practicing:`Practicing`,mastered:`Mastered`},te={easy:`Easy`,medium:`Medium`,hard:`Hard`};function ne(e){if(!e)return`No attempts yet`;let t=new Date(e);return Number.isNaN(t.getTime())?`Unknown time`:t.toLocaleString(`en-US`,{month:`short`,day:`numeric`,hour:`numeric`,minute:`2-digit`})}function re(e){return e===null?`-`:`${e}%`}function ie(e,t){return!Number.isInteger(t)||t<0||t>=e.choices.length?null:{correct:t===e.answer,selectedIndex:t,correctIndex:e.answer,selectedAnswer:e.choices[t]??``,correctAnswer:e.choices[e.answer]??``,explanation:e.explanation}}function ae(e){return ne(e)}var oe=class{handlers;overlay;panel;open=!1;snapshot=null;tab=`learn`;selectedSubjectId=g[0]?.id??`math`;selectedTopicId=null;resetConfirming=!1;retry=null;constructor(e,t){this.handlers=t,this.overlay=f(`div`,`overlay learning-overlay`),this.overlay.hidden=!0,this.overlay.dataset.testid=`learning-layer`,this.overlay.addEventListener(`pointerdown`,e=>{e.target===this.overlay&&this.handlers.onClose()}),this.panel=f(`div`,`panel learning-panel`),this.panel.tabIndex=-1,this.panel.setAttribute(`role`,`dialog`),this.panel.setAttribute(`aria-modal`,`true`),this.panel.setAttribute(`aria-labelledby`,`learning-panel-title`),this.panel.dataset.testid=`learning-panel`,this.overlay.append(this.panel),e.append(this.overlay)}isOpen(){return this.open}show(e){this.open=!0,this.snapshot=e,this.tab=`learn`,this.selectedTopicId=null,this.resetConfirming=!1,this.retry=null,v[this.selectedSubjectId]||(this.selectedSubjectId=g[0]?.id??`math`),this.overlay.hidden=!1,this.renderPanel(),this.panel.focus({preventScroll:!0})}render(e){this.snapshot=e,this.open&&this.renderPanel()}hide(){this.open=!1,this.overlay.hidden=!0,this.panel.replaceChildren(),this.tab=`learn`,this.selectedTopicId=null,this.resetConfirming=!1,this.retry=null,this.snapshot=null}renderOverview(e){let t=v[this.selectedSubjectId]??g[0],n=f(`div`,`learning-overview`);return n.append(function(e,t,n,r){let i=f(`div`,`learning-subjects`);i.setAttribute(`role`,`group`),i.setAttribute(`aria-label`,`Subjects`);for(let a of e){let e=S(a.id),o=e.filter(e=>A(n.topics[e.id])===`mastered`).length,s=a.id===t,c=f(`button`,`learning-subject subject-${a.id}${s?` active`:``}`);c.type=`button`,c.dataset.subject=a.id,c.dataset.testid=`learning-subject-${a.id}`,c.setAttribute(`aria-pressed`,s?`true`:`false`);let l=f(`span`,`subject-badge`,a.badge);l.setAttribute(`aria-hidden`,`true`);let u=f(`span`,`subject-text`),d=f(`span`,`subject-title`,a.title),p=f(`span`,`subject-desc`,a.description),m=f(`span`,`subject-progress`,`${o}/${e.length} mastered`);u.append(d,p,m),c.append(l,u),c.addEventListener(`click`,()=>r.onSelect(a.id)),i.append(c)}return i}(g,t.id,e.progress,{onSelect:e=>{let t=v[e];t&&(this.selectedSubjectId=t.id,this.selectedTopicId=null,this.renderPanel())}}),function(e,t,n,r){let i=f(`div`,`learning-topic-section`),a=f(`div`,`learning-section-head`);a.append(f(`h3`,`learning-section-title`,`${e.title} topics`),f(`span`,`learning-section-count`,`${t.length} topics`)),i.append(a);let o=f(`div`,`learning-topics`);for(let e of t){let t=n.topics[e.id],i=A(t),a=f(`article`,`learning-topic status-${i}`);a.dataset.topicId=e.id,a.dataset.testid=`learning-topic-${e.id}`;let s=f(`div`,`learning-topic-head`),c=f(`h4`,`learning-topic-title`,e.title),l=f(`span`,`mastery-badge mastery-${i}`,M[i]);l.dataset.testid=`learning-mastery-${e.id}`,s.append(c,l);let u=f(`div`,`learning-topic-meta`),d=f(`span`,`difficulty-tag ${e.difficulty}`,te[e.difficulty]),p=f(`span`,`learning-meta-text`,`${e.estimatedMinutes} min lesson`),m=f(`span`,`learning-meta-text`,`${e.quiz.length} quiz questions`);u.append(d,p,m);let h=f(`p`,`learning-topic-desc`,e.description);if(a.append(s,u,h),e.prerequisites&&e.prerequisites.length>0){let t=f(`p`,`learning-prereq`,`Recommended after: ${e.prerequisites.map(e=>r.titleOf(e)).join(`, `)}`);a.append(t)}let g=f(`div`,`learning-topic-progress`);g.dataset.testid=`learning-topic-progress-${e.id}`,g.textContent=t?t.quizAttempts>0?`Lesson ${j(t)?`completed`:`in progress`} · Attempts: ${t.quizAttempts} · Best: ${re(t.bestScore)} · Latest: ${re(t.latestScore)}`:t.lessonCompleted?`Lesson completed · Quiz not tried yet`:`Lesson started · Quiz not tried yet`:`Not started yet · Best score: -`,a.append(g);let _=f(`div`,`learning-topic-footer`),v=f(`button`,`btn btn-blue btn-small learning-open`,t?.lessonStarted?`Open lesson again`:`Open lesson`);v.type=`button`,v.dataset.testid=`learning-open-${e.id}`,v.setAttribute(`aria-label`,`Open lesson: ${e.title}`),v.addEventListener(`click`,()=>r.onOpen(e.id)),_.append(v),a.append(_),o.append(a)}return i.append(o),i}(t,S(t.id),e.progress,{titleOf:e=>y[e]?.title??e,onOpen:e=>{y[e]&&(this.selectedTopicId=e,this.tab=`learn`,this.handlers.onOpenTopic(e))}})),n}renderLearn(e){if(e.session&&!e.result){let t=y[e.session.topicId];if(t)return function(e,t,n,r){let i=f(`div`,`learning-quiz`);i.dataset.testid=`learning-quiz`,i.dataset.topicId=e.id;let a=t.questions[t.index];if(!a)return i;i.dataset.questionId=a.id;let o=f(`div`,`learning-quiz-top`),s=f(`button`,`learning-link learning-quiz-back`,`Back to topics`);s.type=`button`,s.dataset.testid=`learning-quiz-back`,s.addEventListener(`click`,()=>r.onBack());let c=f(`span`,`learning-quiz-progress`,`Question ${t.index+1} of ${t.questions.length}`);c.dataset.testid=`learning-quiz-progress`,o.append(s,c),i.append(o);let l=f(`div`,`learning-quiz-meta`);l.append(f(`span`,`learning-quiz-topic`,e.title),f(`span`,`difficulty-tag ${a.difficulty}`,te[a.difficulty])),i.append(l);let u=f(`div`,`learning-quiz-dots`);u.setAttribute(`aria-hidden`,`true`),t.questions.forEach((e,n)=>{let r=t.answers[n],i=`learning-dot`;r?i+=r.correct?` done-correct`:` done-wrong`:n===t.index&&(i+=` current`),u.append(f(`span`,i))}),i.append(u);let d=f(`h3`,`quiz-question learning-question`,a.text);d.dataset.testid=`learning-question`,i.append(d);let p=f(`div`,`quiz-choices learning-choices`),m=[`A`,`B`,`C`,`D`];if(a.choices.forEach((e,t)=>{let i=`choice learning-choice`;n&&(t===n.correctIndex?i+=` correct`:t===n.selectedIndex&&(i+=` wrong`));let a=f(`button`,i);a.type=`button`,a.dataset.testid=`learning-choice-${t}`,a.dataset.choice=String(t),a.disabled=!!n,n&&t===n.selectedIndex&&a.setAttribute(`aria-pressed`,`true`),a.append(f(`span`,`choice-key`,m[t]??String(t+1)),f(`span`,`learning-choice-text`,e)),a.addEventListener(`click`,()=>{n||r.onAnswer(t)}),p.append(a)}),i.append(p),n){let e=f(`div`,`feedback learning-feedback ${n.correct?`good`:`bad`}`);if(e.dataset.testid=`learning-feedback`,e.dataset.correct=n.correct?`true`:`false`,e.setAttribute(`role`,`status`),e.append(f(`p`,`feedback-title`,n.correct?`Correct!`:`Not quite. The correct answer is: ${n.correctAnswer}`),f(`p`,`feedback-why`,n.explanation)),!n.correct){let t=f(`p`,`learning-wrong-note`,`Your answer: ${n.selectedAnswer}. This question was added to Mistake Review.`);t.dataset.testid=`learning-wrong-note`,e.append(t)}i.append(e)}else i.append(f(`p`,`quiz-keys learning-quiz-hint`,`Choose one answer. You can answer each question once.`));if(n){let e=f(`div`,`learning-quiz-footer`),t=f(`button`,`btn btn-green learning-next`,n.isLast?`See results`:`Next question`);t.type=`button`,t.dataset.testid=`learning-next`,t.addEventListener(`click`,()=>r.onNext()),e.append(t),i.append(e)}let h=f(`p`,`learning-quiz-note`,`Learning quizzes do not give coins or XP. Your score updates mastery for this topic.`);return i.append(h),i}(t,e.session,e.feedback,{onAnswer:e=>this.handlers.onAnswer(e),onNext:()=>this.handlers.onNext(),onBack:()=>{this.selectedTopicId=null,this.handlers.onBackToTopics()}})}if(e.result){let t=y[e.result.topicId];if(t)return function(e,t,n,r){let i=f(`div`,`learning-results`);i.dataset.testid=`learning-results`,i.dataset.topicId=e.id;let a=A(n),o=a===`mastered`?`Topic mastered!`:t.scorePercent>=60?`Good progress!`:`Keep practicing!`,s=f(`div`,`summary-score learning-score`),c=f(`div`,`summary-circle`,`${t.correct}/${t.total}`),l=f(`div`,`learning-score-text`),u=f(`h3`,`quiz-question`,o),d=f(`p`,`feedback-why learning-score-line`,`You answered ${t.correct} of ${t.total} correctly (${t.scorePercent}%). Best score: ${re(n?.bestScore??t.scorePercent)} · Latest: ${re(n?.latestScore??t.scorePercent)}.`);d.dataset.testid=`learning-result-score`,l.append(u,d),s.append(c,l),i.append(s);let p=f(`div`,`learning-result-mastery-row`),m=f(`span`,`mastery-badge mastery-${a}`,M[a]);m.dataset.testid=`learning-result-mastery`;let h=f(`p`,`learning-result-note`,a===`mastered`?`Great work! Your best quiz score is at least 80%, so this topic is Mastered.`:`Reach at least 80% on your best quiz to master this topic. You can retry as often as you like.`);p.append(m,h),i.append(p);let g=f(`section`,`learning-block learning-result-review`);g.append(f(`h4`,`learning-block-title`,`This attempt`));let _=f(`ul`,`learning-result-list`);t.answers.forEach((t,n)=>{let r=e.quiz.find(e=>e.id===t.questionId),i=f(`li`,`learning-result-item ${t.correct?`correct`:`wrong`}`);i.dataset.testid=`learning-result-answer-${n}`;let a=f(`span`,`learning-result-mark`,t.correct?`✓`:`✕`);a.setAttribute(`aria-hidden`,`true`);let o=f(`div`,`learning-result-body`);o.append(f(`span`,`learning-result-question`,r?.text??t.questionId)),!t.correct&&r&&o.append(f(`span`,`learning-result-wrong`,`Correct answer: ${r.choices[r.answer]??``}. Saved to Mistake Review.`)),i.append(a,o),_.append(i)}),g.append(_),i.append(g);let v=f(`div`,`panel-footer learning-results-footer`);if(t.incorrect>0){let e=f(`button`,`btn btn-blue`,`Review mistakes`);e.type=`button`,e.dataset.testid=`learning-go-mistakes`,e.addEventListener(`click`,()=>r.onMistakes()),v.append(e)}let y=f(`button`,`btn btn-blue`,`Back to topics`);y.type=`button`,y.dataset.testid=`learning-topics-back`,y.addEventListener(`click`,()=>r.onBack());let b=f(`button`,`btn btn-green`,`Retry quiz`);return b.type=`button`,b.dataset.testid=`learning-retry`,b.addEventListener(`click`,()=>r.onRetry()),v.append(y,b),i.append(v),i}(t,e.result,e.progress.topics[t.id],{onRetry:()=>this.handlers.onRetry(),onBack:()=>{this.selectedTopicId=null,this.handlers.onBackToTopics()},onMistakes:()=>{this.tab=`mistakes`,this.retry=null,this.renderPanel()}})}if(this.selectedTopicId){let t=y[this.selectedTopicId];if(t)return function(e,t,n,r,i){let a=f(`div`,`learning-lesson`);a.dataset.topicId=t.id,a.dataset.testid=`learning-lesson`;let o=f(`button`,`learning-link learning-lesson-back`,`Back to topics`);o.type=`button`,o.dataset.testid=`learning-lesson-back`,o.addEventListener(`click`,()=>i.onBack()),a.append(o);let s=f(`div`,`learning-lesson-meta`);s.append(f(`span`,`subject-pill subject-${e.id}`,e.title),f(`span`,`difficulty-tag ${t.difficulty}`,te[t.difficulty]),f(`span`,`learning-meta-text`,`${t.estimatedMinutes} min`),f(`span`,`mastery-badge mastery-${A(n)}`,M[A(n)])),a.append(s);let c=f(`h3`,`learning-lesson-title`,t.lesson.title);c.dataset.testid=`learning-lesson-title`;let l=f(`p`,`learning-lesson-explanation`,t.lesson.explanation);a.append(c,l),r.length>0&&a.append(f(`p`,`learning-prereq`,`Recommended after: ${r.join(`, `)}`));let u=f(`section`,`learning-block learning-objectives-block`);u.append(f(`h4`,`learning-block-title`,`Learning objectives`));let d=f(`ul`,`learning-objectives`);for(let e of t.lesson.objectives)d.append(f(`li`,``,e));u.append(d),a.append(u);for(let e of t.lesson.sections){let t=f(`section`,`learning-block learning-section`);t.append(f(`h4`,`learning-block-title`,e.heading));for(let n of e.paragraphs)t.append(f(`p`,`learning-paragraph`,n));a.append(t)}let p=f(`section`,`learning-block learning-examples`);p.append(f(`h4`,`learning-block-title`,`Examples`)),t.lesson.examples.forEach((e,t)=>{let n=f(`div`,`learning-example`);n.dataset.testid=`learning-example-${t}`,n.append(f(`h5`,`learning-example-title`,e.title));let r=f(`p`,`learning-example-line`);r.append(f(`strong`,``,`Problem: `),document.createTextNode(e.problem));let i=f(`p`,`learning-example-line learning-example-solution`);i.append(f(`strong`,``,`Solution: `),document.createTextNode(e.solution)),n.append(r,i),p.append(n)}),a.append(p);let m=f(`section`,`learning-block learning-key-concepts-block`);m.append(f(`h4`,`learning-block-title`,`Key concepts`));let h=f(`ul`,`learning-key-concepts`);for(let e of t.lesson.keyConcepts)h.append(f(`li`,``,e));m.append(h),a.append(m);let g=f(`div`,`learning-lesson-footer`),_=f(`button`,`btn btn-green learning-start-quiz`,`Start Quiz`);return _.type=`button`,_.dataset.testid=`learning-start-quiz`,_.setAttribute(`aria-label`,`Start quiz: ${t.title}`),_.addEventListener(`click`,()=>i.onStartQuiz()),g.append(_,f(`p`,`learning-quiz-note`,`${t.quiz.length} questions · No coins or XP are given in Learning quizzes.`)),a.append(g),a}(v[t.subjectId]??g[0],t,e.progress.topics[t.id],(t.prerequisites??[]).map(e=>y[e]?.title??e),{onBack:()=>{this.selectedTopicId=null,this.renderPanel()},onStartQuiz:()=>this.handlers.onStartQuiz(t.id)});this.selectedTopicId=null}return this.renderOverview(e)}renderPanel(){let e=this.snapshot;if(!e)return;this.panel.replaceChildren();let t=f(`div`,`panel-header learning-header`),n=f(`div`,`learning-head-icon`);n.innerHTML=l(`lessons`),n.setAttribute(`aria-hidden`,`true`);let r=f(`div`,`learning-head-text`),i=f(`h2`,`panel-title`,`Learning`);i.id=`learning-panel-title`,r.append(i,f(`p`,`panel-sub`,`Lessons, quizzes, progress and mistake review.`));let a=f(`button`,`close-btn learning-close`,`✕`);a.type=`button`,a.setAttribute(`aria-label`,`Close learning and go back to the island`),a.dataset.testid=`learning-close`,a.addEventListener(`click`,()=>this.handlers.onClose()),t.append(n,r,a);let o=e.progress.mistakes.filter(e=>!e.reviewed).length,s=f(`div`,`learning-tabs`);s.setAttribute(`role`,`tablist`),s.setAttribute(`aria-label`,`Learning sections`);let c=[{id:`learn`,label:`Learn`},{id:`progress`,label:`Progress`},{id:`mistakes`,label:`Mistakes`,...o>0?{badge:o}:{}}];for(let e of c){let t=e.id===this.tab,n=f(`button`,`learning-tab${t?` active`:``}`);if(n.type=`button`,n.setAttribute(`role`,`tab`),n.setAttribute(`aria-selected`,t?`true`:`false`),n.dataset.testid=`learning-tab-${e.id}`,n.append(f(`span`,``,e.label)),e.badge!==void 0){let t=f(`span`,`learning-tab-badge`,String(e.badge));t.setAttribute(`aria-label`,`${e.badge} mistakes to review`),n.append(t)}n.addEventListener(`click`,()=>{this.tab!==e.id&&(this.tab=e.id,this.resetConfirming=!1,this.retry=null,this.renderPanel())}),s.append(n)}let u=f(`div`,`panel-body learning-body`);this.tab===`progress`?u.append(function(e,t,n){let r=f(`div`,`learning-progress`);r.dataset.testid=`learning-progress`;let i=function(e,t){let n=0,r=0,i=0,a=0,o=0,s=0,c=0,l=null,u=null,d=-1/0;for(let f of t){let t=e.topics[f.id];if(t&&(ee(t)&&(n+=1),j(t)&&(r+=1),A(t)===`mastered`&&(i+=1),t.lessonCompleted&&(a+=1),o+=t.quizAttempts,s+=t.correctAnswers,c+=t.incorrectAnswers,t.bestScore!==null&&(l===null||t.bestScore>l)&&(l=t.bestScore),t.latestScore!==null)){let e=t.lastAttemptAt?Date.parse(t.lastAttemptAt):-1/0;(u===null||e>d)&&(u=t.latestScore,d=e)}}return{totalTopics:t.length,topicsStarted:n,topicsCompleted:r,topicsMastered:i,lessonsCompleted:a,quizAttempts:o,correctAnswers:s,incorrectAnswers:c,bestScore:l,latestScore:u,totalMistakes:e.mistakes.length,unreviewedMistakes:e.mistakes.filter(e=>!e.reviewed).length}}(e,_),a=f(`div`,`learning-stats`),o=(e,t,n)=>{let r=f(`div`,`learning-stat`),i=f(`span`,`learning-stat-value`,n);i.dataset.testid=`learning-stat-${e}`,r.append(i,f(`span`,`learning-stat-label`,t)),a.append(r)};o(`topics-started`,`Topics started`,`${i.topicsStarted}/${i.totalTopics}`),o(`topics-completed`,`Topics completed`,`${i.topicsCompleted}/${i.totalTopics}`),o(`lessons-completed`,`Lessons completed`,`${i.lessonsCompleted}/${i.totalTopics}`),o(`topics-mastered`,`Topics mastered`,`${i.topicsMastered}/${i.totalTopics}`),o(`quiz-attempts`,`Quiz attempts`,String(i.quizAttempts)),o(`best-score`,`Best quiz score`,re(i.bestScore)),o(`latest-score`,`Latest quiz score`,re(i.latestScore)),o(`correct-answers`,`Correct answers`,String(i.correctAnswers)),o(`incorrect-answers`,`Incorrect answers`,String(i.incorrectAnswers)),r.append(a),r.append(f(`p`,`learning-hint`,`Mastery levels: Not Started → Learning → Practicing → Mastered. A topic is Mastered when your best quiz score is at least 80%. A topic is completed when you finish its lesson and try its quiz.`));let s=f(`div`,`learning-progress-list`);for(let t of g){let n=f(`section`,`learning-progress-group`);n.append(f(`h4`,`learning-progress-subject`,t.title));for(let r of S(t.id)){let t=e.topics[r.id],i=A(t),a=f(`div`,`learning-progress-row status-${i}`);a.dataset.testid=`learning-progress-topic-${r.id}`;let o=f(`div`,`learning-progress-row-head`);o.append(f(`span`,`learning-progress-topic`,r.title),f(`span`,`mastery-badge mastery-${i}`,M[i]));let s=f(`p`,`learning-progress-facts`,t?`Lesson: ${t.lessonCompleted?`Completed`:`Started`} · Attempts: ${t.quizAttempts} · Best: ${re(t.bestScore)} · Latest: ${re(t.latestScore)} · Correct: ${t.correctAnswers} · Incorrect: ${t.incorrectAnswers} · Last attempt: ${ne(t.lastAttemptAt)}`:`Not started · Lesson: Not started · Attempts: 0 · Best: - · Latest: - · Correct: 0 · Incorrect: 0`);a.append(o,s),n.append(a)}s.append(n)}r.append(s);let c=f(`section`,`learning-reset`);if(c.append(f(`h4`,`learning-block-title`,`Reset learning progress`)),c.append(f(`p`,`learning-hint`,`Deletes lessons, quiz attempts, mastery and mistake review saved in this browser. Your island progress and quests are not changed.`)),t){let e=f(`div`,`confirm-box learning-reset-box`);e.dataset.testid=`learning-reset-box`,e.append(f(`p`,`confirm-text`,`Reset all learning progress? You cannot undo this.`));let t=f(`div`,`learning-reset-actions`),r=f(`button`,`btn btn-blue btn-small`,`Cancel`);r.type=`button`,r.dataset.testid=`learning-reset-cancel`,r.addEventListener(`click`,()=>n.onResetCancel());let i=f(`button`,`btn btn-danger btn-small`,`Yes, reset learning`);i.type=`button`,i.dataset.testid=`learning-reset-confirm`,i.addEventListener(`click`,()=>n.onResetConfirm()),t.append(r,i),e.append(t),c.append(e)}else{let e=f(`button`,`btn btn-danger btn-small learning-reset-start`,`Reset learning progress`);e.type=`button`,e.dataset.testid=`learning-reset-start`,e.addEventListener(`click`,()=>n.onResetStart()),c.append(e)}return r.append(c),r}(e.progress,this.resetConfirming,{onResetStart:()=>{this.resetConfirming=!0,this.renderPanel()},onResetCancel:()=>{this.resetConfirming=!1,this.renderPanel()},onResetConfirm:()=>{this.resetConfirming=!1,this.handlers.onResetProgress()}})):this.tab===`mistakes`?u.append(function(e,t,n){let r=f(`div`,`learning-mistakes`);r.dataset.testid=`learning-mistakes`;let i=e.mistakes.filter(e=>!e.reviewed).length,a=f(`p`,`learning-mistakes-summary`,`To review: ${i} · Reviewed: ${e.mistakes.length-i} · Total: ${e.mistakes.length}`);if(a.dataset.testid=`learning-mistakes-summary`,r.append(a),e.mistakes.length===0){let e=f(`div`,`learning-empty`);return e.dataset.testid=`learning-mistakes-empty`,e.append(f(`strong`,``,`No mistakes to review`),f(`p`,``,`When you answer a quiz question incorrectly, it appears here with your answer, the correct answer and the explanation.`)),r.append(e),r}let o=[...e.mistakes].sort((e,t)=>e.reviewed===t.reviewed?Date.parse(t.timestamp)-Date.parse(e.timestamp):e.reviewed?1:-1),s=f(`div`,`learning-mistake-list`);for(let e of o){let r=w(e.topicId,e.questionId),i=f(`article`,`learning-mistake-card${e.reviewed?` reviewed`:``}`);i.dataset.testid=`learning-mistake-${e.id}`,i.dataset.mistakeId=e.id,i.dataset.questionId=e.questionId,i.dataset.reviewed=e.reviewed?`true`:`false`;let a=f(`div`,`learning-mistake-head`);a.append(f(`span`,`learning-topic-tag`,C(e.topicId)),f(`span`,`mastery-badge ${e.reviewed?`mastery-mastered`:`mastery-practicing`}`,e.reviewed?`Reviewed`:`Needs review`)),i.append(a),i.append(f(`h4`,`learning-mistake-question`,r?.text??`This question is no longer in the lesson data.`));let o=f(`p`,`learning-mistake-answer wrong`);o.append(f(`strong`,``,`Your answer: `),document.createTextNode(e.selectedAnswer));let c=f(`p`,`learning-mistake-answer correct`);c.append(f(`strong`,``,`Correct answer: `),document.createTextNode(e.correctAnswer));let l=f(`p`,`feedback-why learning-mistake-why`,e.explanation),u=f(`p`,`learning-mistake-time`,`Answered ${ae(e.timestamp)}`);i.append(o,c,l,u);let d=t?.mistakeId===e.id,p=f(`div`,`learning-mistake-actions`),m=f(`button`,`btn btn-blue btn-small`,d?`Close retry`:`Retry question`);m.type=`button`,m.dataset.testid=`learning-mistake-retry-${e.id}`,m.addEventListener(`click`,()=>{d?n.onRetryClose():n.onRetryOpen(e.id)});let h=f(`button`,`btn btn-small ${e.reviewed?`btn-blue`:`btn-green`}`,e.reviewed?`Mark as not reviewed`:`Mark as reviewed`);if(h.type=`button`,h.dataset.testid=`learning-mistake-mark-${e.id}`,h.addEventListener(`click`,()=>n.onMarkReviewed(e.id,!e.reviewed)),p.append(m,h),i.append(p),d&&t){let a=f(`div`,`learning-mistake-retry`);if(a.dataset.testid=`learning-mistake-retry-panel-${e.id}`,!r)a.append(f(`p`,`learning-hint`,`This question cannot be retried because its content is missing.`));else{a.append(f(`p`,`learning-hint`,`Try the question again. This practice does not change your quiz attempts.`));let i=f(`div`,`quiz-choices learning-choices`),o=[`A`,`B`,`C`,`D`];if(r.choices.forEach((a,s)=>{let c=`choice learning-choice`;t.selectedIndex!==null&&(s===r.answer?c+=` correct`:s===t.selectedIndex&&(c+=` wrong`));let l=f(`button`,c);l.type=`button`,l.disabled=t.selectedIndex!==null,l.dataset.testid=`learning-mistake-choice-${e.id}-${s}`,l.append(f(`span`,`choice-key`,o[s]??String(s+1)),f(`span`,`learning-choice-text`,a)),l.addEventListener(`click`,()=>n.onRetrySelect(s)),i.append(l)}),a.append(i),t.selectedIndex!==null){let i=ie(r,t.selectedIndex);if(i){let t=f(`div`,`feedback learning-feedback ${i.correct?`good`:`bad`}`);t.dataset.testid=`learning-mistake-feedback-${e.id}`,t.append(f(`p`,`feedback-title`,i.correct?`Correct!`:`Not quite. The correct answer is: ${i.correctAnswer}`),f(`p`,`feedback-why`,i.explanation)),a.append(t);let r=f(`button`,`btn btn-blue btn-small`,`Try again`);r.type=`button`,r.dataset.testid=`learning-mistake-again-${e.id}`,r.addEventListener(`click`,()=>n.onRetryAgain(e.id)),a.append(r)}}}i.append(a)}s.append(i)}return r.append(s),r}(e.progress,this.retry,{onRetryOpen:e=>{this.retry={mistakeId:e,selectedIndex:null},this.renderPanel()},onRetryAgain:e=>{this.retry={mistakeId:e,selectedIndex:null},this.renderPanel()},onRetryClose:()=>{this.retry=null,this.renderPanel()},onRetrySelect:e=>{this.retry&&this.retry.selectedIndex===null&&(this.retry={...this.retry,selectedIndex:e},this.renderPanel())},onMarkReviewed:(e,t)=>this.handlers.onMarkReviewed(e,t)})):u.append(this.renderLearn(e));let d=f(`div`,`panel-footer learning-footer`);d.append(f(`span`,`learning-footer-note`,`Learning progress is saved in this browser only. It is not cloud sync.`));let p=f(`button`,`btn btn-blue learning-back`,`Back to the island`);p.type=`button`,p.dataset.testid=`learning-back`,p.addEventListener(`click`,()=>this.handlers.onClose()),d.append(p),this.panel.append(t,s,u,d)}},se=.5,ce=.5,N={coins:45,wood:6,stone:2,gems:0},le=`study-island-3d-v1`,ue=`study-island-questions-v1`,de=`study-island-quests-v1`,fe=`study-island-learning-v1`,pe=`study-island-questions`,me=[`math`,`science`,`history`,`geography`,`language`],he=[`easy`,`medium`,`hard`],ge=[`multiple-choice`,`true-false`,`short-answer`],_e=[`multiple-choice`,`true-false`],ve=/^[a-z0-9][a-z0-9_-]{0,63}$/;function ye(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function be(e){if(!ye(e))return{ok:!1,errors:[`The file is not a question bank object.`]};let t=[];if(e.schema!==`study-island-questions`&&t.push(`The "schema" field must be "${pe}".`),typeof e.version==`number`&&Number.isFinite(e.version)||t.push(`The "version" field must be a number.`),Array.isArray(e.questions)||t.push(`The "questions" field must be a list.`),t.length>0)return{ok:!1,errors:t};let n=e.questions;if(n.length===0)return{ok:!1,errors:[`The question bank is empty.`]};let r=[],i=new Set;return n.forEach((e,n)=>{let a=function(e,t){let n=`Question ${t+1}`;if(!ye(e))return{errors:[`${n} is not an object.`]};let r=[],i=typeof e.id==`string`?e.id.trim().toLowerCase():``;i===``?r.push(`${n}: id is missing.`):ve.test(i)||r.push(`${n}: id "${i}" may only use letters, numbers, "-" and "_".`);let a=typeof e.topic==`string`?e.topic.trim().toLowerCase():``;a===``&&r.push(`${n}: topic is missing.`);let o=typeof e.type==`string`?e.type.trim():`multiple-choice`;ge.includes(o)?_e.includes(o)||r.push(`${n}: type "${o}" is not supported in this version.`):r.push(`${n}: type "${String(e.type)}" is not known.`);let s=typeof e.difficulty==`string`?e.difficulty.trim().toLowerCase():`medium`;he.includes(s)||r.push(`${n}: difficulty must be easy, medium or hard.`);let c=typeof e.text==`string`?e.text.trim():``;c===``&&r.push(`${n}: question text is missing.`);let l=(Array.isArray(e.choices)?e.choices:[]).map(e=>typeof e==`string`?e.trim():``);o===`true-false`?(l.length!==2||l[0].toLowerCase()!==`true`||l[1].toLowerCase()!==`false`)&&r.push(`${n}: true-false questions need the choices ["True", "False"].`):(l.length<2||l.length>6)&&r.push(`${n}: a question needs 2 to 6 answer choices.`),l.some(e=>e===``)&&r.push(`${n}: answer choices must not be empty.`),new Set(l.map(e=>e.toLowerCase())).size!==l.length&&r.push(`${n}: answer choices must be different.`);let u=typeof e.answer==`number`&&Number.isInteger(e.answer)?e.answer:NaN;(!Number.isInteger(u)||u<0||u>=l.length)&&r.push(`${n}: the correct answer must point to one of the choices.`);let d=typeof e.why==`string`?e.why.trim():``,f=typeof e.source==`string`?e.source.trim():``;return r.length>0?{errors:r}:{question:{id:i,topic:a,type:o,difficulty:s,text:c,choices:l,answer:u,why:d,...f===``?{}:{source:f}},errors:[]}}(e,n);a.question?i.has(a.question.id)?t.push(`Question ${n+1}: id "${a.question.id}" is used more than once.`):(i.add(a.question.id),r.push(a.question)):t.push(...a.errors)}),t.length>0?{ok:!1,errors:t}:{ok:!0,bank:{schema:pe,version:1,questions:r,...typeof e.updatedAt==`string`?{updatedAt:e.updatedAt}:{}}}}function xe(e){let t;try{t=JSON.parse(e)}catch(e){return{ok:!1,errors:[`The file is not valid JSON: ${e instanceof Error?e.message:String(e)}`]}}return be(t)}function Se(e){let t={schema:pe,version:1,updatedAt:e.updatedAt??new Date().toISOString().slice(0,10),questions:e.questions.map(e=>({id:e.id,topic:e.topic,type:e.type,difficulty:e.difficulty,text:e.text,choices:e.choices,answer:e.answer,why:e.why,...e.source?{source:e.source}:{}}))};return`${JSON.stringify(t,null,2)}
`}var Ce={schema:`study-island-questions`,version:1,updatedAt:`2026-12-26`,questions:[{id:`math-01`,topic:`math`,type:`multiple-choice`,difficulty:`easy`,text:`What is 7 × 8?`,choices:[`54`,`56`,`63`,`48`],answer:1,why:`7 × 8 = 56. A nearby fact helps: 7 × 7 = 49, and 49 + 7 = 56.`,source:`Study Island legacy bank (game.js)`},{id:`math-02`,topic:`math`,type:`multiple-choice`,difficulty:`easy`,text:`What is 25% of 80?`,choices:[`15`,`20`,`25`,`30`],answer:1,why:`25% means one quarter. 80 ÷ 4 = 20.`,source:`Study Island legacy bank (game.js)`},{id:`math-03`,topic:`math`,type:`multiple-choice`,difficulty:`easy`,text:`Solve for x: 3x + 6 = 21`,choices:[`3`,`5`,`7`,`9`],answer:1,why:`Subtract 6 from both sides: 3x = 15. Then divide by 3: x = 5.`,source:`Study Island legacy bank (game.js)`},{id:`math-04`,topic:`math`,type:`multiple-choice`,difficulty:`easy`,text:`A rectangle is 6 cm long and 4 cm wide. What is its area?`,choices:[`10 cm²`,`20 cm²`,`24 cm²`,`28 cm²`],answer:2,why:`Area of a rectangle = length × width = 6 × 4 = 24 cm².`,source:`Study Island legacy bank (game.js)`},{id:`math-05`,topic:`math`,type:`multiple-choice`,difficulty:`medium`,text:`Which of these numbers is prime?`,choices:[`21`,`27`,`29`,`33`],answer:2,why:`29 has only two factors: 1 and 29. The others can be divided by 3 or 7.`,source:`Study Island legacy bank (game.js)`},{id:`math-06`,topic:`math`,type:`multiple-choice`,difficulty:`medium`,text:`What is 1/2 + 1/4?`,choices:[`2/6`,`3/4`,`1/6`,`2/4`],answer:1,why:`Change 1/2 to 2/4. Then 2/4 + 1/4 = 3/4.`,source:`Study Island legacy bank (game.js)`},{id:`math-07`,topic:`math`,type:`multiple-choice`,difficulty:`medium`,text:`A square has a side length of 9 cm. What is its perimeter?`,choices:[`18 cm`,`27 cm`,`36 cm`,`81 cm`],answer:2,why:`Perimeter of a square = 4 × side = 4 × 9 = 36 cm. (81 cm² is its area.)`,source:`Study Island legacy bank (game.js)`},{id:`math-08`,topic:`math`,type:`multiple-choice`,difficulty:`medium`,text:`What is 12 ÷ 0.5?`,choices:[`6`,`12`,`24`,`0.24`],answer:2,why:`Dividing by 0.5 is the same as multiplying by 2. So 12 ÷ 0.5 = 24.`,source:`Study Island legacy bank (game.js)`},{id:`math-09`,topic:`math`,type:`multiple-choice`,difficulty:`hard`,text:`The angles inside a triangle always add up to what?`,choices:[`90°`,`180°`,`270°`,`360°`],answer:1,why:`The three angles of any triangle add up to 180°.`,source:`Study Island legacy bank (game.js)`},{id:`math-10`,topic:`math`,type:`multiple-choice`,difficulty:`hard`,text:`What is the square root of 144?`,choices:[`10`,`11`,`12`,`14`],answer:2,why:`12 × 12 = 144, so √144 = 12.`,source:`Study Island legacy bank (game.js)`},{id:`math-11`,topic:`math`,type:`multiple-choice`,difficulty:`hard`,text:`What is (-3) × (-5)?`,choices:[`-15`,`-8`,`8`,`15`],answer:3,why:`A negative number times a negative number gives a positive answer: 3 × 5 = 15.`,source:`Study Island legacy bank (game.js)`},{id:`math-12`,topic:`math`,type:`multiple-choice`,difficulty:`hard`,text:`What is 2³ + 3²?`,choices:[`12`,`17`,`25`,`35`],answer:1,why:`2³ = 8 and 3² = 9. Then 8 + 9 = 17.`,source:`Study Island legacy bank (game.js)`},{id:`science-01`,topic:`science`,type:`multiple-choice`,difficulty:`easy`,text:`What is the chemical formula for water?`,choices:[`CO₂`,`H₂O`,`O₂`,`NaCl`],answer:1,why:`Water is H₂O: two hydrogen atoms and one oxygen atom.`,source:`Study Island legacy bank (game.js)`},{id:`science-02`,topic:`science`,type:`multiple-choice`,difficulty:`easy`,text:`Which planet is closest to the Sun?`,choices:[`Venus`,`Earth`,`Mercury`,`Mars`],answer:2,why:`Mercury is the closest planet to the Sun.`,source:`Study Island legacy bank (game.js)`},{id:`science-03`,topic:`science`,type:`multiple-choice`,difficulty:`easy`,text:`Which gas do plants take from the air to make food?`,choices:[`Oxygen`,`Carbon dioxide`,`Nitrogen`,`Hydrogen`],answer:1,why:`In photosynthesis, plants take in carbon dioxide and water, and release oxygen.`,source:`Study Island legacy bank (game.js)`},{id:`science-04`,topic:`science`,type:`multiple-choice`,difficulty:`easy`,text:`What is the basic unit of life?`,choices:[`Atom`,`Cell`,`Organ`,`Tissue`],answer:1,why:`All living things are made of cells. A cell is the smallest unit that can be called alive.`,source:`Study Island legacy bank (game.js)`},{id:`science-05`,topic:`science`,type:`multiple-choice`,difficulty:`medium`,text:`Which force pulls objects toward the Earth?`,choices:[`Magnetism`,`Friction`,`Gravity`,`Electricity`],answer:2,why:`Gravity pulls objects toward the center of the Earth.`,source:`Study Island legacy bank (game.js)`},{id:`science-06`,topic:`science`,type:`multiple-choice`,difficulty:`medium`,text:`Which organ pumps blood around your body?`,choices:[`Lungs`,`Heart`,`Liver`,`Stomach`],answer:1,why:`The heart pumps blood through the blood vessels to the whole body.`,source:`Study Island legacy bank (game.js)`},{id:`science-07`,topic:`science`,type:`multiple-choice`,difficulty:`medium`,text:`Which state of matter has a fixed volume but no fixed shape?`,choices:[`Solid`,`Liquid`,`Gas`,`Plasma`],answer:1,why:`Liquid particles can slide past each other. So a liquid takes the shape of its container but keeps its volume.`,source:`Study Island legacy bank (game.js)`},{id:`science-08`,topic:`science`,type:`multiple-choice`,difficulty:`medium`,text:`What is the smallest particle that still has the properties of an element?`,choices:[`Cell`,`Atom`,`Molecule`,`Crystal`],answer:1,why:`An atom is the basic building block of an element. Atoms join to form molecules.`,source:`Study Island legacy bank (game.js)`},{id:`science-09`,topic:`science`,type:`multiple-choice`,difficulty:`hard`,text:`Energy that comes from the Sun is called what?`,choices:[`Wind energy`,`Solar energy`,`Nuclear energy`,`Chemical energy`],answer:1,why:`Solar energy is energy from sunlight. Plants use it to make food.`,source:`Study Island legacy bank (game.js)`},{id:`science-10`,topic:`science`,type:`multiple-choice`,difficulty:`hard`,text:`Which of these is a renewable source of energy?`,choices:[`Coal`,`Oil`,`Wind`,`Natural gas`],answer:2,why:`Wind is renewable: nature replaces it and it does not run out. Coal, oil and gas are fossil fuels.`,source:`Study Island legacy bank (game.js)`},{id:`science-11`,topic:`science`,type:`multiple-choice`,difficulty:`hard`,text:`What is the process plants use to make their own food called?`,choices:[`Digestion`,`Photosynthesis`,`Respiration`,`Evaporation`],answer:1,why:`Photosynthesis uses sunlight, water and carbon dioxide to make sugar and release oxygen.`,source:`Study Island legacy bank (game.js)`},{id:`history-01`,topic:`history`,type:`multiple-choice`,difficulty:`easy`,text:`In which year did World War II end?`,choices:[`1918`,`1939`,`1941`,`1945`],answer:3,why:`World War II ended in 1945.`,source:`Study Island legacy bank (game.js)`},{id:`history-02`,topic:`history`,type:`multiple-choice`,difficulty:`easy`,text:`Who was the first President of the United States?`,choices:[`Abraham Lincoln`,`George Washington`,`Thomas Jefferson`,`John Adams`],answer:1,why:`George Washington became the first U.S. President in 1789.`,source:`Study Island legacy bank (game.js)`},{id:`history-03`,topic:`history`,type:`multiple-choice`,difficulty:`easy`,text:`Which ancient civilization built the pyramids of Giza?`,choices:[`Ancient Greeks`,`Ancient Romans`,`Ancient Egyptians`,`Ancient Chinese`],answer:2,why:`The pyramids of Giza were built in ancient Egypt as tombs for pharaohs.`,source:`Study Island legacy bank (game.js)`},{id:`history-04`,topic:`history`,type:`multiple-choice`,difficulty:`easy`,text:`Who was the first person to walk on the Moon?`,choices:[`Yuri Gagarin`,`Buzz Aldrin`,`Neil Armstrong`,`Michael Collins`],answer:2,why:`Neil Armstrong stepped onto the Moon on 20 July 1969.`,source:`Study Island legacy bank (game.js)`},{id:`history-05`,topic:`history`,type:`multiple-choice`,difficulty:`medium`,text:`The Great Wall was built in which country?`,choices:[`Japan`,`India`,`China`,`Mongolia`],answer:2,why:`The Great Wall of China was built to protect Chinese lands from invaders.`,source:`Study Island legacy bank (game.js)`},{id:`history-06`,topic:`history`,type:`multiple-choice`,difficulty:`medium`,text:`Who wrote the play 'Romeo and Juliet'?`,choices:[`Charles Dickens`,`William Shakespeare`,`Jane Austen`,`Mark Twain`],answer:1,why:`William Shakespeare wrote 'Romeo and Juliet' in the 1590s.`,source:`Study Island legacy bank (game.js)`},{id:`history-07`,topic:`history`,type:`multiple-choice`,difficulty:`medium`,text:`Julius Caesar was a leader of which ancient civilization?`,choices:[`Greece`,`Egypt`,`Rome`,`Persia`],answer:2,why:`Julius Caesar was a Roman general and statesman.`,source:`Study Island legacy bank (game.js)`},{id:`history-08`,topic:`history`,type:`multiple-choice`,difficulty:`medium`,text:`In which country did the Industrial Revolution begin?`,choices:[`France`,`Great Britain`,`Germany`,`The United States`],answer:1,why:`The Industrial Revolution began in Great Britain in the 1700s, with new machines and factories.`,source:`Study Island legacy bank (game.js)`},{id:`history-09`,topic:`history`,type:`multiple-choice`,difficulty:`hard`,text:`Who led India's nonviolent movement for independence?`,choices:[`Nelson Mandela`,`Mahatma Gandhi`,`Martin Luther King Jr.`,`Jawaharlal Nehru`],answer:1,why:`Mahatma Gandhi led India to independence using nonviolent protest.`,source:`Study Island legacy bank (game.js)`},{id:`history-10`,topic:`history`,type:`multiple-choice`,difficulty:`hard`,text:`In which year did the Berlin Wall fall?`,choices:[`1961`,`1979`,`1989`,`1991`],answer:2,why:`The Berlin Wall fell on 9 November 1989.`,source:`Study Island legacy bank (game.js)`},{id:`history-11`,topic:`history`,type:`multiple-choice`,difficulty:`hard`,text:`Which explorer reached the Americas in 1492?`,choices:[`Ferdinand Magellan`,`Christopher Columbus`,`James Cook`,`Vasco da Gama`],answer:1,why:`Christopher Columbus sailed from Spain and reached the Americas in 1492.`,source:`Study Island legacy bank (game.js)`},{id:`geography-01`,topic:`geography`,type:`multiple-choice`,difficulty:`easy`,text:`What is the capital of Japan?`,choices:[`Osaka`,`Kyoto`,`Tokyo`,`Seoul`],answer:2,why:`Tokyo is the capital of Japan.`,source:`Study Island legacy bank (game.js)`},{id:`geography-02`,topic:`geography`,type:`multiple-choice`,difficulty:`easy`,text:`Which is the longest river in South America?`,choices:[`Paraná`,`Amazon`,`Orinoco`,`Magdalena`],answer:1,why:`The Amazon is the longest river in South America. It also carries more water than any other river on Earth.`,source:`Study Island legacy bank (game.js)`},{id:`geography-03`,topic:`geography`,type:`multiple-choice`,difficulty:`easy`,text:`Which is the largest ocean on Earth?`,choices:[`Atlantic`,`Indian`,`Pacific`,`Arctic`],answer:2,why:`The Pacific Ocean is the largest and deepest ocean.`,source:`Study Island legacy bank (game.js)`},{id:`geography-04`,topic:`geography`,type:`multiple-choice`,difficulty:`easy`,text:`The Sahara Desert is on which continent?`,choices:[`Asia`,`Africa`,`Australia`,`South America`],answer:1,why:`The Sahara is in northern Africa. It is the largest hot desert in the world.`,source:`Study Island legacy bank (game.js)`},{id:`geography-05`,topic:`geography`,type:`multiple-choice`,difficulty:`medium`,text:`What is the capital of France?`,choices:[`Lyon`,`Marseille`,`Paris`,`Nice`],answer:2,why:`Paris is the capital of France.`,source:`Study Island legacy bank (game.js)`},{id:`geography-06`,topic:`geography`,type:`multiple-choice`,difficulty:`medium`,text:`Which mountain is the highest above sea level?`,choices:[`K2`,`Mount Kilimanjaro`,`Mount Everest`,`Mont Blanc`],answer:2,why:`Mount Everest is about 8,849 meters high. It is the highest peak above sea level.`,source:`Study Island legacy bank (game.js)`},{id:`geography-07`,topic:`geography`,type:`multiple-choice`,difficulty:`medium`,text:`Which is the largest country in the world by land area?`,choices:[`Canada`,`China`,`The United States`,`Russia`],answer:3,why:`Russia is the largest country by land area. Canada is second.`,source:`Study Island legacy bank (game.js)`},{id:`geography-08`,topic:`geography`,type:`multiple-choice`,difficulty:`medium`,text:`Which line divides the Earth into Northern and Southern Hemispheres?`,choices:[`Prime Meridian`,`Equator`,`Tropic of Cancer`,`Arctic Circle`],answer:1,why:`The Equator is at 0° latitude. It divides the Earth into the Northern and Southern Hemispheres.`,source:`Study Island legacy bank (game.js)`},{id:`geography-09`,topic:`geography`,type:`multiple-choice`,difficulty:`hard`,text:`Which country is shaped like a boot?`,choices:[`Spain`,`Greece`,`Italy`,`Portugal`],answer:2,why:`Italy is shaped like a boot, with Sicily at the 'toe'.`,source:`Study Island legacy bank (game.js)`},{id:`geography-10`,topic:`geography`,type:`multiple-choice`,difficulty:`hard`,text:`What is the capital of Australia?`,choices:[`Sydney`,`Melbourne`,`Canberra`,`Perth`],answer:2,why:`Canberra is the capital of Australia. Sydney is its largest city.`,source:`Study Island legacy bank (game.js)`},{id:`geography-11`,topic:`geography`,type:`multiple-choice`,difficulty:`hard`,text:`Which is the largest island in the world?`,choices:[`Madagascar`,`Greenland`,`Borneo`,`New Guinea`],answer:1,why:`Greenland is the largest island in the world. Australia is counted as a continent, not an island.`,source:`Study Island legacy bank (game.js)`},{id:`language-01`,topic:`language`,type:`multiple-choice`,difficulty:`easy`,text:`What is the past tense of 'go'?`,choices:[`goed`,`gone`,`went`,`going`],answer:2,why:`'Go' is an irregular verb. Its past tense is 'went'.`,source:`Study Island legacy bank (game.js)`},{id:`language-02`,topic:`language`,type:`multiple-choice`,difficulty:`easy`,text:`Which word is an adjective?`,choices:[`bright`,`run`,`slowly`,`table`],answer:0,why:`'Bright' describes a noun, so it is an adjective. 'Run' is a verb and 'slowly' is an adverb.`,source:`Study Island legacy bank (game.js)`},{id:`language-03`,topic:`language`,type:`multiple-choice`,difficulty:`easy`,text:`Which sentence is correct?`,choices:[`She don't like coffee.`,`She doesn't likes coffee.`,`She doesn't like coffee.`,`She not like coffee.`],answer:2,why:`With he, she and it, use 'doesn't' plus the base verb: 'She doesn't like coffee.'`,source:`Study Island legacy bank (game.js)`},{id:`language-04`,topic:`language`,type:`multiple-choice`,difficulty:`easy`,text:`What is the plural of 'child'?`,choices:[`childs`,`childes`,`children`,`childrens`],answer:2,why:`'Child' has an irregular plural: one child, two children.`,source:`Study Island legacy bank (game.js)`},{id:`language-05`,topic:`language`,type:`multiple-choice`,difficulty:`medium`,text:`Which word is a synonym of 'happy'?`,choices:[`angry`,`joyful`,`tired`,`quiet`],answer:1,why:`A synonym has a similar meaning. 'Joyful' means almost the same as 'happy'.`,source:`Study Island legacy bank (game.js)`},{id:`language-06`,topic:`language`,type:`multiple-choice`,difficulty:`medium`,text:`Which word is the opposite of 'ancient'?`,choices:[`old`,`modern`,`historic`,`aged`],answer:1,why:`'Ancient' means very old. Its opposite is 'modern'.`,source:`Study Island legacy bank (game.js)`},{id:`language-07`,topic:`language`,type:`multiple-choice`,difficulty:`medium`,text:`In the sentence 'The dog runs fast', which word is the verb?`,choices:[`The`,`dog`,`runs`,`fast`],answer:2,why:`'Runs' shows the action, so it is the verb.`,source:`Study Island legacy bank (game.js)`},{id:`language-08`,topic:`language`,type:`multiple-choice`,difficulty:`medium`,text:`Choose the correct word: 'If I ___ richer, I would travel the world.'`,choices:[`am`,`was`,`were`,`be`],answer:2,why:`For unreal or imaginary situations, use 'were': 'If I were richer...'`,source:`Study Island legacy bank (game.js)`},{id:`language-09`,topic:`language`,type:`multiple-choice`,difficulty:`hard`,text:`Which word correctly fills the gap? '___ going to the park.'`,choices:[`Their`,`There`,`They're`,`Theyre`],answer:2,why:`'They're' is short for 'they are'. 'Their' shows possession, and 'there' means a place.`,source:`Study Island legacy bank (game.js)`},{id:`language-10`,topic:`language`,type:`multiple-choice`,difficulty:`hard`,text:`Which punctuation mark ends a question?`,choices:[`A period (.)`,`A comma (,)`,`A question mark (?)`,`An exclamation mark (!)`],answer:2,why:`A question mark (?) goes at the end of a direct question.`,source:`Study Island legacy bank (game.js)`},{id:`language-11`,topic:`language`,type:`multiple-choice`,difficulty:`hard`,text:`What does the prefix 'pre-' mean?`,choices:[`after`,`before`,`again`,`not`],answer:1,why:`'Pre-' means before, as in 'preview' (see before) or 'prehistoric' (before written history).`,source:`Study Island legacy bank (game.js)`},{id:`language-12`,topic:`language`,type:`multiple-choice`,difficulty:`hard`,text:`Which word is spelled correctly?`,choices:[`neccessary`,`necesary`,`necessary`,`necessery`],answer:2,why:`The correct spelling is 'necessary': one 'c' and two 's' letters.`,source:`Study Island legacy bank (game.js)`}]};function we(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function P(e,t=Math.random){let n=e.slice();for(let e=n.length-1;e>0;--e){let r=Math.floor(t()*(e+1)),i=n[e],a=n[r];n[e]=a,n[r]=i}return n}var Te=[{id:`mixed`,name:`Mixed`},{id:`math`,name:`Math`},{id:`science`,name:`Science`},{id:`history`,name:`History`},{id:`geography`,name:`Geography`},{id:`language`,name:`Language`}],Ee=function(){let e=be(Ce);if(!e.ok)throw Error(`The shared question bank (shared/questions.json) is not valid: ${e.errors.slice(0,3).join(` | `)}`);return e.bank.questions}(),et=Ee,F=`built-in`;function tt(){return et}function I(e,t=`imported file`){et=e,F=t}function L(){et=Ee,F=`built-in`}function nt(e){return Te.some(t=>t.id===e)}function rt(e=5,t=Math.random,n=`mixed`,r={}){let i=n===`mixed`?et:et.filter(e=>e.topic===n),a=e=>(r[e.id]?.correct??0)===0,o=P(i.filter(a),t),s=P(i.filter(e=>!a(e)),t);return[...o,...s].slice(0,Math.min(e,i.length))}var it=[`windmill`,`garden`,`cottage`,`school`,`farm`,`lumberyard`,`library`,`mine`,`lab`,`workshop`,`watchtower`,`academy`,`observatory`,`castle`],at=[`tree`,`lamp`,`bench`,`flowerbed`],ot=[`mixed`,...me];function st(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function ct(e,t){return typeof e==`number`&&Number.isFinite(e)?Math.max(0,e):t}function lt(e){return Math.max(0,Math.floor(e))}function ut(e){if(!st(e))return null;let{x:t,z:n,rotY:r}=e;return typeof t!=`number`||typeof n!=`number`||typeof r!=`number`||!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(r)||Math.abs(t)>17||Math.abs(n)>17?null:{x:t,z:n,rotY:r}}function dt(){return{version:2,level:1,xp:0,totalXp:0,...N,buildings:{},positions:{},decorations:{},topic:`mixed`,learning:{},tutorialStep:0,settings:{reducedMotion:!1},totalAnswered:0,totalCorrect:0,streak:0,bestStreak:0}}function ft(e){let t=dt();if(!st(e))return t;let n={};if(st(e.buildings))for(let t of it){let r=e.buildings[t];if(typeof r==`number`&&Number.isFinite(r)){let e=Math.min(3,Math.floor(r));e>0&&(n[t]=e)}}let r={};if(st(e.positions))for(let t of it){if(t===`castle`)continue;let i=ut(e.positions[t]);i&&(n[t]??0)>0&&(r[t]=i)}let i={};if(st(e.decorations))for(let t of at){let n=e.decorations[t];if(!Array.isArray(n))continue;let r=[];for(let e of n){let t=ut(e);t&&r.push(t)}r.length>0&&(i[t]=r)}let a=Math.max(1,Math.floor(ct(e.level,t.level))),o=ct(e.totalAnswered,t.totalAnswered),s=a>1||o>0||Object.keys(n).length>0,c=0;typeof e.tutorialStep==`number`&&Number.isFinite(e.tutorialStep)?c=Math.min(4,Math.max(0,Math.floor(e.tutorialStep))):s&&(c=4);let l={reducedMotion:(st(e.settings)?e.settings:{}).reducedMotion===!0};return{version:2,level:a,xp:ct(e.xp,t.xp),totalXp:ct(e.totalXp,t.totalXp),coins:ct(e.coins,t.coins),wood:ct(e.wood,t.wood),stone:ct(e.stone,t.stone),gems:ct(e.gems,t.gems),buildings:n,positions:r,decorations:i,topic:typeof e.topic==`string`&&ot.includes(e.topic)?e.topic:`mixed`,learning:function(e){let t={};if(!st(e))return t;for(let n of Object.keys(e)){if(n.trim()===``)continue;let r=e[n];if(!st(r))continue;let i=lt(ct(r.correct,0)),a=lt(ct(r.wrong,0));(i>0||a>0)&&(t[n]={correct:i,wrong:a})}return t}(e.learning),tutorialStep:c,settings:l,totalAnswered:o,totalCorrect:ct(e.totalCorrect,t.totalCorrect),streak:ct(e.streak,t.streak),bestStreak:ct(e.bestStreak,t.bestStreak)}}function pt(){try{return typeof localStorage>`u`?null:localStorage}catch(e){return console.warn(`Local storage is not available.`,e),null}}function mt(e=pt()){if(!e)return dt();try{let t=e.getItem(le);return t?ft(JSON.parse(t)):dt()}catch(e){return console.warn(`Saved island data could not be read. A new island starts.`,e),dt()}}function ht(e,t=pt()){if(t)try{t.setItem(le,JSON.stringify(e))}catch(e){console.warn(`The island could not be saved.`,e)}}function gt(e=pt()){try{e?.removeItem(le)}catch(e){console.warn(`The saved island could not be deleted.`,e)}return dt()}function _t(){let e=F;return{source:e,count:tt().length,custom:e!==`built-in`}}function vt(e=pt()){if(L(),!e)return _t();try{let t=e.getItem(ue);if(!t)return _t();let n=xe(t);n.ok?I(n.bank.questions,`imported file`):(console.warn(`The saved question file is not valid. The built-in questions are used.`,n.errors.slice(0,3)),e.removeItem(ue))}catch(e){console.warn(`The saved question file could not be read.`,e)}return _t()}function yt(e,t=pt()){let n=xe(e);if(!n.ok)return{ok:!1,count:tt().length,errors:n.errors};if(I(n.bank.questions,`imported file`),t)try{t.setItem(ue,Se(n.bank))}catch(e){console.warn(`The imported questions could not be saved.`,e)}return{ok:!0,count:n.bank.questions.length,errors:[]}}function bt(e=pt()){L();try{e?.removeItem(ue)}catch(e){console.warn(`The imported question file could not be deleted.`,e)}return _t()}var xt=1e3,St=1001,Ct=1002,wt=1003,Tt=1004,Et=1005,en=1006,tn=1007,nn=1008,rn=1009,an=1010,on=1011,sn=1012,cn=1013,ln=1014,un=1015,dn=1016,fn=1017,pn=1018,mn=1020,hn=35902,gn=35899,_n=1021,vn=1022,yn=1023,bn=1026,xn=1027,Sn=1028,Cn=1029,wn=1030,Tn=1031,En=1033,er=33776,tr=33777,nr=33778,rr=33779,ir=35840,ar=35841,or=35842,sr=35843,cr=36196,lr=37492,ur=37496,dr=37488,fr=37489,pr=37490,mr=37491,hr=37808,gr=37809,_r=37810,vr=37811,yr=37812,br=37813,xr=37814,Sr=37815,Cr=37816,wr=37817,Tr=37818,Er=37819,ei=37820,ti=37821,ni=36492,ri=36494,ii=36495,ai=36283,oi=36284,si=36285,ci=36286,li=2300,ui=2301,di=2302,fi=2303,pi=2400,mi=2401,hi=2402,gi=3200,_i=`srgb`,vi=`srgb-linear`,yi=`linear`,bi=`srgb`,xi=7680,Si=35044,Ci=2e3;function wi(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Ti={};function Ei(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ea(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=ea(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=ea(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ta(...e){let t=e.join(` `);t in Ti||(Ti[t]=!0,R(...e))}var na={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ra=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ia=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),aa=Math.PI/180,oa=180/Math.PI;function sa(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ia[e&255]+ia[e>>8&255]+ia[e>>16&255]+ia[e>>24&255]+`-`+ia[t&255]+ia[t>>8&255]+`-`+ia[t>>16&15|64]+ia[t>>24&255]+`-`+ia[n&63|128]+ia[n>>8&255]+`-`+ia[n>>16&255]+ia[n>>24&255]+ia[r&255]+ia[r>>8&255]+ia[r>>16&255]+ia[r>>24&255]).toLowerCase()}function ca(e,t,n){return Math.max(t,Math.min(n,e))}function la(e,t,n){return(1-n)*e+n*t}function ua(e){return 2**Math.floor(Math.log2(e))}function da(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ca(this.x,e.x,t.x),this.y=ca(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ca(this.x,e,t),this.y=ca(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ca(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ca(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fa=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ca(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ma.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ma.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ca(this.x,e.x,t.x),this.y=ca(this.y,e.y,t.y),this.z=ca(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ca(this.x,e,t),this.y=ca(this.y,e,t),this.z=ca(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ca(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pa.copy(this).projectOnVector(e),this.sub(pa)}reflect(e){return this.sub(pa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ca(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pa=new V,ma=new fa,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ta(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ha.makeScale(e,t)),this}rotate(e){return ta(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ha.makeRotation(-e)),this}translate(e,t){return ta(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ha=new H,ga=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_a=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),va=function(){let e={enabled:!0,workingColorSpace:vi,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ya(e.r),e.g=ya(e.g),e.b=ya(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ba(e.r),e.g=ba(e.g),e.b=ba(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?yi:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[vi]:{primaries:t,whitePoint:r,transfer:yi,toXYZ:ga,fromXYZ:_a,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:t,whitePoint:r,transfer:bi,toXYZ:ga,fromXYZ:_a,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),e}();function ya(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ba(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xa,Sa=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xa===void 0&&(xa=wi(`canvas`)),xa.width=e.width,xa.height=e.height;let t=xa.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=wi(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ya(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ya(t[e]/255)*255):t[e]=ya(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ca=0,wa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ca++}),this.uuid=sa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ta(r[t].image)):e.push(Ta(r[t]))}else e=Ta(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ta(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Sa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var Ea=0,eo=new V,to=class e extends ra{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=St,i=St,a=en,o=nn,s=yn,c=rn,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=sa(),this.name=``,this.source=new wa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eo).x}get height(){return this.source.getSize(eo).y}get depth(){return this.source.getSize(eo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xt:e.x-=Math.floor(e.x);break;case St:e.x=e.x<0?0:1;break;case Ct:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case xt:e.y-=Math.floor(e.y);break;case St:e.y=e.y<0?0:1;break;case Ct:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};to.DEFAULT_IMAGE=null,to.DEFAULT_MAPPING=300,to.DEFAULT_ANISOTROPY=1;var no=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ca(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ca(this.x,e.x,t.x),this.y=ca(this.y,e.y,t.y),this.z=ca(this.z,e.z,t.z),this.w=ca(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ca(this.x,e,t),this.y=ca(this.y,e,t),this.z=ca(this.z,e,t),this.w=ca(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ca(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ro=class extends ra{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new no(0,0,e,t),this.scissorTest=!1,this.viewport=new no(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new to({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wa(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},io=class extends ro{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ao=class extends to{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wt,this.minFilter=wt,this.wrapR=St,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},oo=class extends to{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wt,this.minFilter=wt,this.wrapR=St,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},so=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/co.setFromMatrixColumn(e,0).length(),i=1/co.setFromMatrixColumn(e,1).length(),a=1/co.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uo,e,fo)}lookAt(e,t,n){let r=this.elements;return ho.subVectors(e,t),ho.lengthSq()===0&&(ho.z=1),ho.normalize(),po.crossVectors(n,ho),po.lengthSq()===0&&(Math.abs(n.z)===1?ho.x+=1e-4:ho.z+=1e-4,ho.normalize(),po.crossVectors(n,ho)),po.normalize(),mo.crossVectors(ho,po),r[0]=po.x,r[4]=mo.x,r[8]=ho.x,r[1]=po.y,r[5]=mo.y,r[9]=ho.y,r[2]=po.z,r[6]=mo.z,r[10]=ho.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=co.set(r[0],r[1],r[2]).length(),o=co.set(r[4],r[5],r[6]).length(),s=co.set(r[8],r[9],r[10]).length();i<0&&(a=-a),lo.copy(this);let c=1/a,l=1/o,u=1/s;return lo.elements[0]*=c,lo.elements[1]*=c,lo.elements[2]*=c,lo.elements[4]*=l,lo.elements[5]*=l,lo.elements[6]*=l,lo.elements[8]*=u,lo.elements[9]*=u,lo.elements[10]*=u,t.setFromRotationMatrix(lo),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ci,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ci,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},co=new V,lo=new so,uo=new V(0,0,0),fo=new V(1,1,1),po=new V,mo=new V,ho=new V,go=new so,_o=new fa,vo=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ca(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ca(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ca(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ca(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ca(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ca(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return go.makeRotationFromQuaternion(e),this.setFromRotationMatrix(go,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _o.setFromEuler(this),this.setFromQuaternion(_o,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vo.DEFAULT_ORDER=`XYZ`;var yo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},bo=0,xo=new V,So=new fa,Co=new so,wo=new V,To=new V,Eo=new V,es=new fa,ts=new V(1,0,0),ns=new V(0,1,0),rs=new V(0,0,1),is={type:`added`},as={type:`removed`},os={type:`childadded`,child:null},ss={type:`childremoved`,child:null},cs=!0,ls=!0,us=class e extends ra{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bo++}),this.uuid=sa(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new vo,r=new fa,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new so},normalMatrix:{value:new H}}),this.matrix=new so,this.matrixWorld=new so,this.matrixAutoUpdate=cs,this.matrixWorldAutoUpdate=ls,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return So.setFromAxisAngle(e,t),this.quaternion.multiply(So),this}rotateOnWorldAxis(e,t){return So.setFromAxisAngle(e,t),this.quaternion.premultiply(So),this}rotateX(e){return this.rotateOnAxis(ts,e)}rotateY(e){return this.rotateOnAxis(ns,e)}rotateZ(e){return this.rotateOnAxis(rs,e)}translateOnAxis(e,t){return xo.copy(e).applyQuaternion(this.quaternion),this.position.add(xo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ts,e)}translateY(e){return this.translateOnAxis(ns,e)}translateZ(e){return this.translateOnAxis(rs,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Co.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wo.copy(e):wo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Co.lookAt(To,wo,this.up):Co.lookAt(wo,To,this.up),this.quaternion.setFromRotationMatrix(Co),r&&(Co.extractRotation(r.matrixWorld),So.setFromRotationMatrix(Co),this.quaternion.premultiply(So.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(is),os.child=e,this.dispatchEvent(os),os.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(as),ss.child=e,this.dispatchEvent(ss),ss.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Co.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Co.multiply(e.parent.matrixWorld)),e.applyMatrix4(Co),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(is),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,Eo),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,es,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ta(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),cs}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ta(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),cs=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ta(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ls}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ta(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ls=e}};us.DEFAULT_UP=new V(0,1,0);var U=class extends us{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ds={type:`move`},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new U,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new U,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new U,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ds)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new U;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ps={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ms={h:0,s:0,l:0},hs={h:0,s:0,l:0};function gs(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,va.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=va.workingColorSpace){return this.r=e,this.g=t,this.b=n,va.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=va.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=ca(t,0,1),n=ca(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=gs(i,r,e+1/3),this.g=gs(i,r,e),this.b=gs(i,r,e-1/3)}return va.colorSpaceToWorking(this,r),this}setStyle(e,t=_i){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_i){let n=ps[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ya(e.r),this.g=ya(e.g),this.b=ya(e.b),this}copyLinearToSRGB(e){return this.r=ba(e.r),this.g=ba(e.g),this.b=ba(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_i){return va.workingToColorSpace(_s.copy(this),e),Math.round(ca(_s.r*255,0,255))*65536+Math.round(ca(_s.g*255,0,255))*256+Math.round(ca(_s.b*255,0,255))}getHexString(e=_i){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=va.workingColorSpace){va.workingToColorSpace(_s.copy(this),t);let n=_s.r,r=_s.g,i=_s.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=va.workingColorSpace){return va.workingToColorSpace(_s.copy(this),t),e.r=_s.r,e.g=_s.g,e.b=_s.b,e}getStyle(e=_i){va.workingToColorSpace(_s.copy(this),e);let t=_s.r,n=_s.g,r=_s.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(hs),ms.s===0&&(ms.h=hs.h),hs.s===0&&(hs.h=ms.h);let n=la(ms.h,hs.h,t),r=la(ms.s,hs.s,t),i=la(ms.l,hs.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_s=new W;W.NAMES=ps;var vs=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ys=class extends us{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vo,this.environmentIntensity=1,this.environmentRotation=new vo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bs=new V,xs=new V,Ss=new V,Cs=new V,ws=new V,Ts=new V,Es=new V,ec=new V,tc=new V,nc=new V,rc=new no,ic=new no,ac=new no,oc=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bs.subVectors(e,t),r.cross(bs);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bs.subVectors(r,t),xs.subVectors(n,t),Ss.subVectors(e,t);let a=bs.dot(bs),o=bs.dot(xs),s=bs.dot(Ss),c=xs.dot(xs),l=xs.dot(Ss),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Cs)!==null&&Cs.x>=0&&Cs.y>=0&&Cs.x+Cs.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Cs)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Cs.x),s.addScaledVector(a,Cs.y),s.addScaledVector(o,Cs.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return rc.setScalar(0),ic.setScalar(0),ac.setScalar(0),rc.fromBufferAttribute(e,t),ic.fromBufferAttribute(e,n),ac.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(rc,i.x),a.addScaledVector(ic,i.y),a.addScaledVector(ac,i.z),a}static isFrontFacing(e,t,n,r){return bs.subVectors(n,t),xs.subVectors(e,t),bs.cross(xs).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bs.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),bs.cross(xs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ws.subVectors(r,n),Ts.subVectors(i,n),ec.subVectors(e,n);let s=ws.dot(ec),c=Ts.dot(ec);if(s<=0&&c<=0)return t.copy(n);tc.subVectors(e,r);let l=ws.dot(tc),u=Ts.dot(tc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ws,a);nc.subVectors(e,i);let f=ws.dot(nc),p=Ts.dot(nc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ts,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Es.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Es,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ws,a).addScaledVector(Ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sc=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(lc.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(lc.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=lc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,lc):lc.fromBufferAttribute(r,t),lc.applyMatrix4(e.matrixWorld),this.expandByPoint(lc);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),uc.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),uc.copy(e.boundingBox)),uc.applyMatrix4(e.matrixWorld),this.union(uc)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,lc),lc.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_c),vc.subVectors(this.max,_c),dc.subVectors(e.a,_c),fc.subVectors(e.b,_c),pc.subVectors(e.c,_c),!Sc(xc,dc,fc,pc,vc)))return!1;mc.subVectors(fc,dc),hc.subVectors(pc,fc),gc.subVectors(dc,pc);let t=[0,-mc.z,mc.y,0,-hc.z,hc.y,0,-gc.z,gc.y,mc.z,0,-mc.x,hc.z,0,-hc.x,gc.z,0,-gc.x,-mc.y,mc.x,0,-hc.y,hc.x,0,-gc.y,gc.x,0];return Sc(t,dc,fc,pc,vc)?(yc.crossVectors(mc,hc),t=[yc.x,yc.y,yc.z],Sc(t,dc,fc,pc,vc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lc).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(lc).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(cc[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cc[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cc[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cc[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cc[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cc[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cc[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cc[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cc)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cc=[new V,new V,new V,new V,new V,new V,new V,new V],lc=new V,uc=new sc,dc=new V,fc=new V,pc=new V,mc=new V,hc=new V,gc=new V,_c=new V,vc=new V,yc=new V,bc=new V,xc=[1,0,0,0,1,0,0,0,1];function Sc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){bc.fromArray(e,a);let o=i.x*Math.abs(bc.x)+i.y*Math.abs(bc.y)+i.z*Math.abs(bc.z),s=t.dot(bc),c=n.dot(bc),l=r.dot(bc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Cc=new V,wc=new B,Tc=0,Ec=class extends ra{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Si,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=e===void 0?void 0:da(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wc.fromBufferAttribute(this,t),wc.applyMatrix3(e),this.setXY(t,wc.x,wc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Cc.fromBufferAttribute(this,t),Cc.applyMatrix3(e),this.setXYZ(t,Cc.x,Cc.y,Cc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Cc.fromBufferAttribute(this,t),Cc.applyMatrix4(e),this.setXYZ(t,Cc.x,Cc.y,Cc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cc.fromBufferAttribute(this,t),Cc.applyNormalMatrix(e),this.setXYZ(t,Cc.x,Cc.y,Cc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cc.fromBufferAttribute(this,t),Cc.transformDirection(e),this.setXYZ(t,Cc.x,Cc.y,Cc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=da(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=da(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},el=class extends Ec{constructor(e,t,n){super(new Uint16Array(e),t,n)}},tl=class extends Ec{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends Ec{constructor(e,t,n){super(new Float32Array(e),t,n)}},nl=new sc,rl=new V,il=new V,al=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?nl.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rl.subVectors(e,this.center);let t=rl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(rl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rl.copy(e.center).add(il)),this.expandByPoint(rl.copy(e.center).sub(il)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ol=0,sl=new so,cl=new us,ll=new V,ul=new sc,dl=new sc,fl=new V,pl=new V,ml=new V,hl=class e extends ra{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ol++}),this.uuid=sa(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?tl:el)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return sl.makeRotationFromQuaternion(e),this.applyMatrix4(sl),this}rotateX(e){return sl.makeRotationX(e),this.applyMatrix4(sl),this}rotateY(e){return sl.makeRotationY(e),this.applyMatrix4(sl),this}rotateZ(e){return sl.makeRotationZ(e),this.applyMatrix4(sl),this}translate(e,t,n){return sl.makeTranslation(e,t,n),this.applyMatrix4(sl),this}scale(e,t,n){return sl.makeScale(e,t,n),this.applyMatrix4(sl),this}lookAt(e){return cl.lookAt(e),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ll).negate(),this.translate(ll.x,ll.y,ll.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ul.setFromBufferAttribute(n),this.morphTargetsRelative?(pl.addVectors(this.boundingBox.min,ul.min),ml.addVectors(this.boundingBox.max,ul.max),this.boundingBox.expandByPoint(pl),this.boundingBox.expandByPoint(ml)):(this.boundingBox.expandByPoint(ul.min),this.boundingBox.expandByPoint(ul.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new al);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(ul.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];dl.setFromBufferAttribute(n),this.morphTargetsRelative?(pl.addVectors(ul.min,dl.min),ml.addVectors(ul.max,dl.max),ul.expandByPoint(pl),ul.expandByPoint(ml)):(ul.expandByPoint(dl.min),ul.expandByPoint(dl.max))}ul.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fl.fromBufferAttribute(a,t),o&&(ll.fromBufferAttribute(e,t),fl.add(ll)),r=Math.max(r,n.distanceToSquared(fl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ec(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ec(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fl.fromBufferAttribute(e,t),fl.normalize(),e.setXYZ(t,fl.x,fl.y,fl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ec(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},gl=new V,_l=new V,vl=new H,yl=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=gl.subVectors(n,t).cross(_l.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(gl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vl.getNormalMatrix(e),r=this.coplanarPoint(gl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bl=0,xl=class extends ra{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bl++}),this.uuid=sa(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new yl().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Sl=new V,Cl=new V,wl=new V,Tl=new V,El=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Sl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sl.copy(this.origin).addScaledVector(this.direction,t),Sl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Cl.copy(e).add(t).multiplyScalar(.5),wl.copy(t).sub(e).normalize(),Tl.copy(this.origin).sub(Cl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(wl),o=Tl.dot(this.direction),s=-Tl.dot(wl),c=Tl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Cl).addScaledVector(wl,d),f}intersectSphere(e,t){if(e.radius<0)return null;Sl.subVectors(e.center,this.origin);let n=Sl.dot(this.direction),r=Sl.dot(Sl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Sl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,N=ee-ne*M,le=ce*se-N*oe,ue=ie*N-ae*ce,de=oe*ae-se*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},eu=class extends xl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vo,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tu=new so,nu=new El,ru=new al,iu=new V,au=new V,ou=new V,su=new V,cu=new V,lu=new V,uu=new V,du=new B,fu=new B,pu=new B,mu=new no,hu=new no,gu=new V,_u=new V,K=class extends us{constructor(e=new hl,t=new eu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){hu.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(mu.fromBufferAttribute(a[e],t),o?hu.addScaledVector(mu,r):hu.addScaledVector(mu.sub(n),r))}n.add(hu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ru.copy(n.boundingSphere),ru.applyMatrix4(i),nu.copy(e.ray).recast(e.near),ru.containsPoint(nu.origin)===!1&&(nu.intersectSphere(ru,iu)===null||nu.origin.distanceToSquared(iu)>(e.far-e.near)**2)||(tu.copy(i).invert(),nu.copy(e.ray).applyMatrix4(tu),(n.boundingBox===null||nu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,nu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=vu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=vu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=vu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=vu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function vu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,au),e.getVertexAttribute(`position`,c,ou),e.getVertexAttribute(`position`,l,su);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;_u.copy(s),_u.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(_u);return c<n.near||c>n.far?null:{distance:c,point:_u.clone(),object:e}}(e,t,n,r,au,ou,su,gu);if(u){let t=new V;oc.getBarycoord(gu,au,ou,su,t),i&&(e.getVertexAttribute(`uv`,s,du),e.getVertexAttribute(`uv`,c,fu),e.getVertexAttribute(`uv`,l,pu),u.uv=new B().addScaledVector(du,t.x).addScaledVector(fu,t.y).addScaledVector(pu,t.z)),a&&(e.getVertexAttribute(`uv1`,s,du),e.getVertexAttribute(`uv1`,c,fu),e.getVertexAttribute(`uv1`,l,pu),u.uv1=new B().addScaledVector(du,t.x).addScaledVector(fu,t.y).addScaledVector(pu,t.z)),o&&(e.getVertexAttribute(`normal`,s,cu),e.getVertexAttribute(`normal`,c,lu),e.getVertexAttribute(`normal`,l,uu),u.normal=new V().addScaledVector(cu,t.x).addScaledVector(lu,t.y).addScaledVector(uu,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};oc.getNormal(au,ou,su,n.normal),u.face=n,u.barycoord=t}return u}var yu=class extends to{constructor(e=null,t=1,n=1,r,i,a,o,s,c=wt,l=wt,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bu=new al,xu=new B(.5,.5),Su=new V,Cu=class{constructor(e=new yl,t=new yl,n=new yl,r=new yl,i=new yl,a=new yl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ci,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bu)}intersectsSprite(e){return bu.center.set(0,0,0),bu.radius=.7071067811865476+xu.distanceTo(e.center),bu.applyMatrix4(e.matrixWorld),this.intersectsSphere(bu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Su.x=r.normal.x>0?e.max.x:e.min.x,Su.y=r.normal.y>0?e.max.y:e.min.y,Su.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Su)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wu=new so,Tu=class e{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];wu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Cu),n[e].setFromProjectionMatrix(wu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Cu),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Eu=class extends to{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ed=class extends to{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},td=class extends to{constructor(e,t,n=ln,r,i,a,o=wt,s=wt,c,l=bn,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nd=class extends td{constructor(e,t=ln,n=301,r,i,a=wt,o=wt,s,c=bn){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},rd=class extends to{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},id=class e extends hl{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ad=class e extends hl{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},od=class e extends hl{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sd=class e extends od{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cd=class e extends hl{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ld=class e extends cd{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ud=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new so;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ca(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ca(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},dd=class extends ud{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fd=class extends dd{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function pd(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var md=new V,hd=new V,gd=new pd,_d=new pd,vd=new pd,yd=class extends ud{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(hd.subVectors(n[0],n[1]).add(n[0]),s=hd);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(md.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=md),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),gd.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),_d.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),vd.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(gd.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),_d.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),vd.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(gd.calc(o),_d.calc(o),vd.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bd(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function xd(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Sd(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var Cd=class extends ud{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Sd(e,n.x,r.x,i.x,a.x),Sd(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wd=class extends ud{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Sd(e,n.x,r.x,i.x,a.x),Sd(e,n.y,r.y,i.y,a.y),Sd(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Td=class extends ud{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ed=class extends ud{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ef=class extends ud{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(xd(e,n.x,r.x,i.x),xd(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tf=class extends ud{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(xd(e,n.x,r.x,i.x),xd(e,n.y,r.y,i.y),xd(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nf=class extends ud{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(bd(a,o.x,s.x,c.x,l.x),bd(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},rf=Object.freeze({__proto__:null,ArcCurve:fd,CatmullRomCurve3:yd,CubicBezierCurve:Cd,CubicBezierCurve3:wd,EllipseCurve:dd,LineCurve:Td,LineCurve3:Ed,QuadraticBezierCurve:ef,QuadraticBezierCurve3:tf,SplineCurve:nf}),af=class extends ud{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new rf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new rf[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},of=class extends af{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Td(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ef(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Cd(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new nf([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new dd(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sf=class extends of{constructor(e){super(e),this.uuid=sa(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new of().fromJSON(n))}return this}};function cf(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=lf(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=lf(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(bf(o))}i.sort(gf);for(let e=0;e<i.length;e++)n=_f(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return df(a,o,n,s,c,l,0),o}function lf(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ip(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ip(i/r|0,e[i],e[i+1],a);return a&&Tf(a,a.next)&&(ap(a),a=a.next),a}function uf(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Tf(n,n.next)||wf(n.prev,n,n.next)===0)){if(ap(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function df(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=yf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?pf(e,r,i,a):ff(e))t.push(c.i,e.i,l.i),ap(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=mf(uf(e),t),df(e,t,n,r,i,a,2)):o===2&&hf(e,t,n,r,i,a):df(uf(e),t,n,r,i,a,1);break}}}function ff(e){let t=e.prev,n=e.next;if(wf(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&Sf(r,o,i,s,a,c,p.x,p.y)&&wf(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function pf(e,t,n,r){let i=e.prev,a=e.next;if(wf(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=yf(f,p,t,n,r),_=yf(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Sf(o,l,s,u,c,d,v.x,v.y)&&wf(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Sf(o,l,s,u,c,d,y.x,y.y)&&wf(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Sf(o,l,s,u,c,d,v.x,v.y)&&wf(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Sf(o,l,s,u,c,d,y.x,y.y)&&wf(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function mf(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Tf(r,i)&&Ef(r,n,n.next,i)&&np(r,i)&&np(i,r)&&(t.push(r.i,n.i,i.i),ap(n),ap(n.next),n=e=i),n=n.next}while(n!==e);return uf(n)}function hf(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Cf(o,e)){let s=rp(o,e);o=uf(o,o.next),s=uf(s,s.next),df(o,t,n,r,i,a,0),df(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function gf(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function _f(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Tf(e,n))return n;do{if(Tf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&xf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);np(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&vf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=rp(n,e);return uf(r,r.next),uf(n,n.next)}function vf(e,t){return wf(e.prev,e,t.prev)<0&&wf(t.next,e,e.next)<0}function yf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function bf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function xf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Sf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&xf(e,t,n,r,i,a,o,s)}function Cf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ef(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(np(e,t)&&np(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(wf(e.prev,e,t.prev)||wf(e,t.prev,t))||Tf(e,t)&&wf(e.prev,e,e.next)>0&&wf(t.prev,t,t.next)>0)}function wf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Tf(e,t){return e.x===t.x&&e.y===t.y}function Ef(e,t,n,r){let i=tp(wf(e,t,n)),a=tp(wf(e,t,r)),o=tp(wf(n,r,e)),s=tp(wf(n,r,t));return!!(i!==a&&o!==s||i===0&&ep(e,n,t)||a===0&&ep(e,r,t)||o===0&&ep(n,e,r)||s===0&&ep(n,t,r))}function ep(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function tp(e){return e>0?1:e<0?-1:0}function np(e,t){return wf(e.prev,e,e.next)<0?wf(e,t,e.next)>=0&&wf(e,e.prev,t)>=0:wf(e,t,e.prev)<0||wf(e,e.next,t)<0}function rp(e,t){let n=op(e.i,e.x,e.y),r=op(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ip(e,t,n,r){let i=op(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ap(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function op(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var sp=class{static triangulate(e,t,n=2){return cf(e,t,n)}},cp=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];lp(e),up(n,e);let a=e.length;t.forEach(lp);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,up(n,t[e]);let o=sp.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function lp(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function up(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var dp=class e extends hl{constructor(e=new sf([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new G(r,3)),this.setAttribute(`uv`,new G(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?fp:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;cp.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];cp.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=cp.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=cp.triangulateShape(e,t)}let re=ne.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];se(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){N(e),N(t),N(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function ce(e,t,i,a){N(e),N(t),N(a),N(t),N(i),N(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function N(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new rf[i.type]().fromJSON(i)),new e(r,t.options)}},fp={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}},pp=class e extends cd{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},mp=class e extends cd{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},hp=class e extends hl{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},gp=class e extends hl{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},_p=class e extends hl{constructor(e=new sf([new B(0,.5),new B(-.5,-.5),new B(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new G(r,3)),this.setAttribute(`normal`,new G(i,3)),this.setAttribute(`uv`,new G(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;cp.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];cp.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=cp.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},vp=class e extends hl{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},yp=class e extends hl{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function bp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Sp(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Sp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function xp(e){let t={};for(let n=0;n<e.length;n++){let r=bp(e[n]);for(let e in r)t[e]=r[e]}return t}function Sp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Cp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:va.workingColorSpace}var wp={clone:bp,merge:xp},Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,em=class extends xl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bp(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new no().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new so().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tm=class extends em{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},nm=class extends xl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vo,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rm=class extends xl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=gi,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},im=class extends xl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function am(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function om(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cm=class extends sm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pi,endingEnd:pi}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case mi:i=e,o=2*t-n;break;case hi:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case mi:a=e,s=2*n-t;break;case hi:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},lm=class extends sm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},um=class extends sm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dm=class extends sm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=mm(n,t,g,y,r);i[p]=fm(x,o,_,b,m)}return i}};function fm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function mm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=am(t,this.TimeBufferType),this.values=am(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:am(e.times,Array),values:am(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),om(e.settings)&&(n.settings={inTangents:am(e.settings.inTangents,Array),outTangents:am(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new um(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case li:t=this.InterpolantFactoryMethodDiscrete;break;case ui:t=this.InterpolantFactoryMethodLinear;break;case di:t=this.InterpolantFactoryMethodSmooth;break;case fi:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return li;case this.InterpolantFactoryMethodLinear:return ui;case this.InterpolantFactoryMethodSmooth:return di;case this.InterpolantFactoryMethodBezier:return fi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;om(this.settings)&&(gm(this.settings.inTangents,e),gm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;om(this.settings)&&(_m(this.settings.inTangents,e),_m(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===di,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,om(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _m(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hm.prototype.ValueTypeName=``,hm.prototype.TimeBufferType=Float32Array,hm.prototype.ValueBufferType=Float32Array,hm.prototype.DefaultInterpolation=ui;var vm=class extends hm{constructor(e,t,n){super(e,t,n)}};vm.prototype.ValueTypeName=`bool`,vm.prototype.ValueBufferType=Array,vm.prototype.DefaultInterpolation=li,vm.prototype.InterpolantFactoryMethodLinear=void 0,vm.prototype.InterpolantFactoryMethodSmooth=void 0;var ym=class extends hm{constructor(e,t,n,r){super(e,t,n,r)}};ym.prototype.ValueTypeName=`color`;var bm=class extends hm{constructor(e,t,n,r){super(e,t,n,r)}};bm.prototype.ValueTypeName=`number`;var xm=class extends sm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)fa.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sm=class extends hm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xm(this.times,this.values,this.getValueSize(),e)}};Sm.prototype.ValueTypeName=`quaternion`,Sm.prototype.InterpolantFactoryMethodSmooth=void 0;var Cm=class extends hm{constructor(e,t,n){super(e,t,n)}};Cm.prototype.ValueTypeName=`string`,Cm.prototype.ValueBufferType=Array,Cm.prototype.DefaultInterpolation=li,Cm.prototype.InterpolantFactoryMethodLinear=void 0,Cm.prototype.InterpolantFactoryMethodSmooth=void 0;var wm=class extends hm{constructor(e,t,n,r){super(e,t,n,r)}};wm.prototype.ValueTypeName=`vector`;var Tm=class extends us{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Em=class extends Tm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(us.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},eh=new so,th=new V,nh=new V,rh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new so,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cu,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new no(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;th.setFromMatrixPosition(e.matrixWorld),t.position.copy(th),nh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eh,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ih=new V,ah=new fa,oh=new V,sh=class extends us{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new so,this.projectionMatrix=new so,this.projectionMatrixInverse=new so,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ih,ah,oh),oh.x===1&&oh.y===1&&oh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ih,ah,oh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ih,ah,oh),oh.x===1&&oh.y===1&&oh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ih,ah,oh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ch=new V,lh=new B,uh=new B,dh=class extends sh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=oa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oa*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ch.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ch.x,ch.y).multiplyScalar(-e/ch.z),ch.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ch.x,ch.y).multiplyScalar(-e/ch.z)}getViewSize(e,t){return this.getViewBounds(e,lh,uh),t.subVectors(uh,lh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(aa*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fh=class extends sh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ph=class extends rh{constructor(){super(new fh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mh=class extends Tm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(us.DEFAULT_UP),this.updateMatrix(),this.target=new us,this.shadow=new ph}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hh=-90,gh=1,_h=class extends us{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dh(hh,gh,e,t);r.layers=this.layers,this.add(r);let i=new dh(hh,gh,e,t);i.layers=this.layers,this.add(i);let a=new dh(hh,gh,e,t);a.layers=this.layers,this.add(a);let o=new dh(hh,gh,e,t);o.layers=this.layers,this.add(o);let s=new dh(hh,gh,e,t);s.layers=this.layers,this.add(s);let c=new dh(hh,gh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vh=class extends dh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},yh=RegExp(`[\\[\\]\\.:\\/]`,`g`),bh=`[^\\[\\]\\.:\\/]`,xh=`((?:WC+[\\/:])*)`.replace(`WC`,bh),Sh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,bh),Ch=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,bh),wh=RegExp(`^`+xh+`([^\\[\\]:\\/]+)?`+Sh+Ch+`$`),Th=[`material`,`materials`,`bones`,`map`],Eh=[`__proto__`,`constructor`,`prototype`],eg=class{constructor(e,t,n){let r=n||tg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(yh,``)}static parseTrackName(e){let t=wh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Th.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Eh.includes(r)||Eh.includes(n.objectIndex)||Eh.includes(i)||Eh.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tg.Composite=eg,tg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},tg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},tg.prototype.GetterByBindingType=[tg.prototype._getValue_direct,tg.prototype._getValue_array,tg.prototype._getValue_arrayElement,tg.prototype._getValue_toArray],tg.prototype.SetterByBindingTypeAndVersioning=[[tg.prototype._setValue_direct,tg.prototype._setValue_direct_setNeedsUpdate,tg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tg.prototype._setValue_array,tg.prototype._setValue_array_setNeedsUpdate,tg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tg.prototype._setValue_arrayElement,tg.prototype._setValue_arrayElement_setNeedsUpdate,tg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tg.prototype._setValue_fromArray,tg.prototype._setValue_fromArray_setNeedsUpdate,tg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ng=new so,rg=class{constructor(e,t,n=0,r=1/0){this.ray=new El(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ng.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ng),this}intersectObject(e,t=!0,n=[]){return ag(e,this,n,t),n.sort(ig),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ag(e[r],this,n,t);return n.sort(ig),n}};function ig(e,t){return e.distance-t.distance}function ag(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ag(r[e],t,n,!0)}}function og(e,t,n,r){let i=function(e){switch(e){case rn:case an:return{byteLength:1,components:1};case sn:case on:case dn:return{byteLength:2,components:1};case fn:case pn:return{byteLength:2,components:4};case ln:case cn:case un:return{byteLength:4,components:1};case hn:case gn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case _n:return e*t;case Sn:case Cn:return e*t/i.components*i.byteLength;case wn:case Tn:return e*t*2/i.components*i.byteLength;case vn:return e*t*3/i.components*i.byteLength;case yn:case En:return e*t*4/i.components*i.byteLength;case er:case tr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case nr:case rr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ar:case sr:return Math.max(e,16)*Math.max(t,8)/4;case ir:case or:return Math.max(e,8)*Math.max(t,8)/2;case cr:case lr:case dr:case fr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ur:case pr:case mr:case hr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case gr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _r:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case vr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case yr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case br:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Sr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Cr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case wr:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Tr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Er:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ei:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ti:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ni:case ri:case ii:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ai:case oi:return Math.ceil(e/4)*Math.ceil(t/4)*8;case si:case ci:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function sg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function cg(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},lg=class extends io{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Eu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new id(5,5,5),i=new em({name:`CubemapFromEquirect`,uniforms:bp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=en),new _h(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ug=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _h(1,10,null),this._boxMesh=new K(new id(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=mg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dg(e,t,n){return new lg(e,{minFilter:nn,generateMipmaps:t,type:dn,colorSpace:vi,depthBuffer:n})}function fg(e,t,n){return new em({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function pg(e){return fg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function mg(e){return fg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hg=256,gg=256,_g=512,vg=class{constructor(e){this._cubeMapGenerator=new ug(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ua(6/i),16),hg),o=Math.min(2*a,gg),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=dg(a,!1,!1),n.texture.minFilter=en);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=fg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ua(n),gg),_g);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},yg={basic:{uniforms:xp([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:xp([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:xp([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:xp([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:xp([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new W(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:xp([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:xp([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:xp([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:xp([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:xp([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:xp([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:xp([J.common,J.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:xp([J.lights,J.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};yg.physical={uniforms:xp([yg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var bg={r:0,b:0,g:0},xg=new so,Sg=new H;Sg.set(-1,0,0,0,1,0,0,0,1);function Cg(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new vg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(bg,Cp(e)),n.buffers.color.setClear(bg.r,bg.g,bg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new id(1,1,1),new em({name:`BackgroundCubeMaterial`,uniforms:bp(yg.backgroundCube.uniforms),vertexShader:yg.backgroundCube.vertexShader,fragmentShader:yg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(xg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Sg),l.material.toneMapped=va.getTransfer(i.colorSpace)!==bi,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new hp(2,2),new em({name:`BackgroundMaterial`,uniforms:bp(yg.background.uniforms),vertexShader:yg.background.vertexShader,fragmentShader:yg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=va.getTransfer(i.colorSpace)!==bi,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function wg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Tg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Eg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function e_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new yl,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var t_=256,n_=3,r_=20,i_=256,a_=16,o_=3,s_=new V,c_=new W,l_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ug(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=s_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(c_));let h=new _h(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(t_,ua(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?t_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dg(e,!1,!1),n=Math.log2(e)-n_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${i_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=fg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:a_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/a_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-o_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(i_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function u_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new l_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new l_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new lg(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function d_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ta(`WebGLRenderer: `+e+` extension not supported.`),t}}}function f_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?tl:el)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function p_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function m_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function h_(e,t,n){let r=new WeakMap,i=new no;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ao(h,p,m,u);g.type=un,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function g_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var __={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function v_(e,t,n,r,i,a){let o=new io(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new hl;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new tm({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new fh(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new io(t,n,{type:dn,depthBuffer:!1,stencilBuffer:!1}),c=new io(t,n,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new td(t,n),a===!0&&(l.format=xn,l.type=mn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},va.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=__[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var y_=new to,b_=new td(1,1),x_=new nd(1),S_=new ao,C_=new oo,w_=new Eu,T_=[],E_=[],e1=new Float32Array(16),t1=new Float32Array(9),n1=new Float32Array(4);function r1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=T_[i];if(a===void 0&&(a=new Float32Array(i),T_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function i1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function a1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function o1(e,t){let n=E_[t];n===void 0&&(n=new Int32Array(t),E_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function s1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function c1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i1(n,t))return;e.uniform2fv(this.addr,t),a1(n,t)}}function l1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(i1(n,t))return;e.uniform3fv(this.addr,t),a1(n,t)}}function u1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i1(n,t))return;e.uniform4fv(this.addr,t),a1(n,t)}}function d1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),a1(n,t)}else{if(i1(n,r))return;n1.set(r),e.uniformMatrix2fv(this.addr,!1,n1),a1(n,r)}}function f1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),a1(n,t)}else{if(i1(n,r))return;t1.set(r),e.uniformMatrix3fv(this.addr,!1,t1),a1(n,r)}}function p1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),a1(n,t)}else{if(i1(n,r))return;e1.set(r),e.uniformMatrix4fv(this.addr,!1,e1),a1(n,r)}}function m1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function h1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i1(n,t))return;e.uniform2iv(this.addr,t),a1(n,t)}}function g1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i1(n,t))return;e.uniform3iv(this.addr,t),a1(n,t)}}function _1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i1(n,t))return;e.uniform4iv(this.addr,t),a1(n,t)}}function v1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function y1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i1(n,t))return;e.uniform2uiv(this.addr,t),a1(n,t)}}function b1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i1(n,t))return;e.uniform3uiv(this.addr,t),a1(n,t)}}function x1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i1(n,t))return;e.uniform4uiv(this.addr,t),a1(n,t)}}function S1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function C1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?S1(b_):y_,n.setTexture2D(t||a,i)}function w1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||C_,i)}function T1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?S1(x_):w_,n.setTextureCube(t||a,i)}function E1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||S_,i)}function e0(e,t){e.uniform1fv(this.addr,t)}function t0(e,t){let n=r1(t,this.size,2);e.uniform2fv(this.addr,n)}function n0(e,t){let n=r1(t,this.size,3);e.uniform3fv(this.addr,n)}function r0(e,t){let n=r1(t,this.size,4);e.uniform4fv(this.addr,n)}function i0(e,t){let n=r1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function a0(e,t){let n=r1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function o0(e,t){let n=r1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function s0(e,t){e.uniform1iv(this.addr,t)}function c0(e,t){e.uniform2iv(this.addr,t)}function l0(e,t){e.uniform3iv(this.addr,t)}function u0(e,t){e.uniform4iv(this.addr,t)}function d0(e,t){e.uniform1uiv(this.addr,t)}function f0(e,t){e.uniform2uiv(this.addr,t)}function p0(e,t){e.uniform3uiv(this.addr,t)}function m0(e,t){e.uniform4uiv(this.addr,t)}function h0(e,t,n){let r=this.cache,i=t.length,a=o1(n,i),o;i1(r,a)||(e.uniform1iv(this.addr,a),a1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?S1(b_):y_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function g0(e,t,n){let r=this.cache,i=t.length,a=o1(n,i);i1(r,a)||(e.uniform1iv(this.addr,a),a1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||C_,a[e])}function _0(e,t,n){let r=this.cache,i=t.length,a=o1(n,i),o;i1(r,a)||(e.uniform1iv(this.addr,a),a1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?S1(x_):w_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function v0(e,t,n){let r=this.cache,i=t.length,a=o1(n,i);i1(r,a)||(e.uniform1iv(this.addr,a),a1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||S_,a[e])}var y0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return s1;case 35664:return c1;case 35665:return l1;case 35666:return u1;case 35674:return d1;case 35675:return f1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return h1;case 35668:case 35672:return g1;case 35669:case 35673:return _1;case 5125:return v1;case 36294:return y1;case 36295:return b1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return E1}}(t.type)}},b0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return e0;case 35664:return t0;case 35665:return n0;case 35666:return r0;case 35674:return i0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return s0;case 35667:case 35671:return c0;case 35668:case 35672:return l0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return f0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return v0}}(t.type)}},x0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},S0=/(\w+)(\])?(\[|\.)?/g;function C0(e,t){e.seq.push(t),e.map[t.id]=t}function w0(e,t,n){let r=e.name,i=r.length;for(S0.lastIndex=0;;){let a=S0.exec(r),o=S0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){C0(n,l===void 0?new y0(s,e,t):new b0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new x0(s),C0(n,e)),n=e}}}var T0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);w0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function E0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ev=37297,tv=0,nv=new H;function rv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var iv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},av=new V;function ov(e){return e!==``}function sv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function uv(e){return e.replace(lv,dv)}function dv(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return uv(n)}var fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pv(e){return e.replace(fv,mv)}function mv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function hv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var gv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},_v={302:`ENVMAP_MODE_REFRACTION`},vv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function yv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return gv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:_v[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:vv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ov).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ov).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ov).join(`
`)).length>0&&(g+=`
`)):(h=[hv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ov).join(`
`),g=[hv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=iv[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){va._getMatrix(nv,va.workingColorSpace,e);let t=`mat3( ${nv.elements.map(e=>e.toFixed(4))} )`;switch(va.getTransfer(e)){case yi:return[t,`LinearTransferOETF`];case bi:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(va.getLuminanceCoefficients(av),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${av.x.toFixed(4)}, ${av.y.toFixed(4)}, ${av.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ov).join(`
`)),o=uv(o),o=sv(o,n),o=cv(o,n),s=uv(s),s=sv(s,n),s=cv(s,n),o=pv(o),s=pv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=E0(i,i.VERTEX_SHADER,v),x=E0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=rv(i,b,`vertex`),n=rv(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new T0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ev)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=tv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var bv=0,xv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sv(e),t.set(e,n)),n}},Sv=class{constructor(e){this.id=bv++,this.code=e,this.usedTimes=0}};function Cv(e,t,n,r,i,a){let o=new yo,s=new xv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=yg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,N=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,P=he&&!!i.diffuseRoughnessMap,Te=ve&&!!i.iridescenceMap,Ee=ve&&!!i.iridescenceThicknessMap,et=ye&&!!i.sheenColorMap,F=ye&&!!i.sheenRoughnessMap,tt=!!i.specularMap,I=!!i.specularColorMap,L=!!i.specularIntensityMap,nt=be&&!!i.transmissionMap,rt=be&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:va.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ut.length-1:null,envMapSize:ae?ut[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:N,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:N&&i.normalMapType===1,normalMapTangentSpace:N&&i.normalMapType===0,packedNormalMap:N&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:P,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ye,sheenColorMap:et,sheenRoughnessMap:F,specularMap:tt,specularColorMap:I,specularIntensityMap:L,transmission:be,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:N&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:P&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:F&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:I&&p(i.specularColorMap.channel),specularIntensityMapUv:L&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(N||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&N===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&va.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&va.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=yg[t];n=wp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new yv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function wv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Tv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ev(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ey(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Tv),r.length>1&&r.sort(t||Ev),i.length>1&&i.sort(t||Ev)}}}function ty(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ey,e.set(t,[i])):n>=r.length?(i=new ey,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ny(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new W};break;case`SpotLight`:n={position:new V,direction:new V,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var ry=0;function iy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ay(e){let t=new ny,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new so,o=new so;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(iy);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ry++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function oy(e){let t=new ay(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function sy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new oy(e),t.set(n,[a])):r>=i.length?(a=new oy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,uy=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],dy=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],fy=new so,py=new V,my=new V;function hy(e,t,n){let r=new Cu,i=new B,a=new B,o=new no,s=new rm,c=new im,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new em({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:cy,fragmentShader:ly}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new hl;m.setAttribute(`position`,new Ec(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new K(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new io(i.x,i.y,{format:wn,type:dn,minFilter:en,magFilter:en,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new td(i.x,i.y,un),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=bn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=wt,d.map.depthTexture.magFilter=wt}else l.isPointLight?(d.map=new lg(i.x),d.map.depthTexture=new nd(i.x,ln)):(d.map=new io(i.x,i.y),d.map.depthTexture=new td(i.x,i.y,ln)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=bn,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=en,d.map.depthTexture.magFilter=en):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=wt,d.map.depthTexture.magFilter=wt);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),py.setFromMatrixPosition(l.matrixWorld),e.position.copy(py),my.copy(e.position),my.add(uy[t]),e.up.copy(dy[t]),e.lookAt(my),e.updateMatrixWorld(),n.makeTranslation(-py.x,-py.y,-py.z),fy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(fy,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new io(i.x,i.y,{format:wn,type:dn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function gy(e,t){let n=new function(){let t=!1,n=new no,r=null,i=new no(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):N(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=na[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):N(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new no().fromArray(ne),ae=new no().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),ce(e.CULL_FACE),de(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function N(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(N(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?N(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):N(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:N,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?N(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):N(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):N(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function _y(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):wi(`canvas`)}function v(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?yi:va.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=va.getPrimaries(va.workingColorSpace),r=o.colorSpace===``?null:va.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=he(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ae(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===xn,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[xt]:e.REPEAT,[St]:e.CLAMP_TO_EDGE,[Ct]:e.MIRRORED_REPEAT},re={[wt]:e.NEAREST,[Tt]:e.NEAREST_MIPMAP_NEAREST,[Et]:e.NEAREST_MIPMAP_LINEAR,[en]:e.LINEAR,[tn]:e.LINEAR_MIPMAP_NEAREST,[nn]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ta(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=wt,s=s!==1003&&s!==1006&&a.mipmaps.length>0?Tt:wt),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=va.getPrimaries(va.workingColorSpace),r=o.colorSpace===``?null:va.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=he(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===xn,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=og(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=og(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ge(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ge(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function N(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(va.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&N(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)N(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else N(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),N(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)N(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else N(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=N,this.useMultisampledRTT=me,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function vy(e,t){return{convert:function(n,r=``){let i,a=va.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var yy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,by=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,xy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new rd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new em({vertexShader:yy,fragmentShader:by,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new hp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sy=class extends ra{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new xy,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=null,T=new dh;T.viewport=new no;let E=new dh;E.viewport=new no;let D=[T,E],O=new vh,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new fs,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new fs,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new fs,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?xn:bn,a=_.stencil?mn:ln);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new io(d.textureWidth,d.textureHeight,{format:yn,type:rn,depthTexture:new td(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new io(f.framebufferWidth,f.framebufferHeight,{format:yn,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=oa*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new sg;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new dh,o.layers.enable(n),o.viewport=new no,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new rd,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},Cy=new so,wy=new H;wy.set(-1,0,0,0,1,0,0,0,1);function Ty(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(wy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Cp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function Ey(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var e2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),t2=null,n2=class{constructor(e={}){let{canvas:t=function(){let e=wi(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=rn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([En,Tn,Cn]),g=new Set([rn,ln,sn,mn,fn,pn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=_i;let j=0,ee=0,M=null,te=-1,ne=null,re=new no,ie=new no,ae=null,oe=new W(0),se=0,ce=t.width,N=t.height,le=1,ue=null,de=null,fe=new no(0,0,ce,N),pe=new no(0,0,ce,N),me=!1,he=new Cu,ge=new Tu,_e=!1,ve=!1,ye=new so,be=new V,xe=new no,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return M===null?le:1}let P=n;function Te(e,n){return t.getContext(e,n)}let Ee,et,F,tt,I,L,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,xt,!1),t.addEventListener(`webglcontextrestored`,Ct,!1),t.addEventListener(`webglcontextcreationerror`,wt,!1),P===null){let t=`webgl2`;if((P=Te(t,e))===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}yt()}catch(e){throw t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,Ct,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),z(`WebGLRenderer: `+e.message),e}function yt(){Ee=new d_(P),Ee.init(),gt=new vy(P,Ee),et=new Eg(P,Ee,e,gt),F=new gy(P,Ee),et.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),tt=new m_(P),I=new wv,L=new _y(P,Ee,F,I,et,gt,tt),nt=new u_(T),rt=new cg(P),_t=new wg(P,rt),it=new f_(P,rt,tt,_t),at=new g_(P,it,rt,_t,tt),pt=new h_(P,et,L),ut=new e_(I),ot=new Cv(T,nt,Ee,et,_t,ut),st=new Ty(T,I),ct=new ty,lt=new sy(Ee),ft=new Cg(T,nt,F,at,p,s),dt=new hy(T,at,et),vt=new Ey(P,tt,et,F),mt=new Tg(P,Ee,tt),ht=new p_(P,Ee,tt),tt.programs=ot.programs,T.capabilities=et,T.extensions=Ee,T.properties=I,T.renderLists=ct,T.shadowMap=dt,T.state=F,T.info=tt}m!==1009&&(w=new v_(m,t.width,t.height,o,r,i));let bt=new Sy(T,P);function xt(e){e.preventDefault(),Ei(`WebGLRenderer: Context Lost.`),E=!0}function Ct(){Ei(`WebGLRenderer: Context Restored.`),E=!1;let e=tt.autoReset,t=dt.enabled,n=dt.autoUpdate,r=dt.needsUpdate,i=dt.type;yt(),tt.autoReset=e,dt.enabled=t,dt.autoUpdate=n,dt.needsUpdate=r,dt.type=i}function wt(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Tt(e){let t=e.target;t.removeEventListener(`dispose`,Tt),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){ot.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ot.releaseShaderCache(e)})(e),I.remove(e)}(t)}function Et(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&ut.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,bn(e,t,r),e.side=0,e.needsUpdate=!0,bn(e,t,r),e.side=2):bn(e,t,r)}this.xr=bt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&e!==le&&(le=e,this.setSize(ce,N,!1))},this.getSize=function(e){return e.set(ce,N)},this.setSize=function(e,n,r=!0){bt.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,N=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*le,N*le).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,N=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),F.viewport(re.copy(fe).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.scissor(ie.copy(pe).multiplyScalar(we()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){F.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ft.getClearColor(),r=ft.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,Ct,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),w!==null&&w.dispose(),ft.dispose(),ct.dispose(),lt.dispose(),L.dispose(),I.dispose(),nt.dispose(),at.dispose(),it.dispose(),_t.dispose(),vt.dispose(),ot.dispose(),bt.dispose(),bt.removeEventListener(`sessionstart`,an),bt.removeEventListener(`sessionend`,on),cn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=Se),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:va.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=nt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==ne)){let t=e===ne&&r.id===te;ut.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ut.numPlanes||v.numIntersection!==ut.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===yn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=bn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):bn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),et.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,L),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&pt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(t2===null&&(t2=new yu(e2,16,16,wn,dn),t2.name=`DFG_LUT`,t2.minFilter=en,t2.magFilter=en,t2.wrapS=St,t2.wrapT=St,t2.generateMipmaps=!1,t2.needsUpdate=!0),t2)),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&st.refreshFogUniforms(j,a),st.refreshMaterialUniforms(j,r,le,N,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}T0.upload(P,xn(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(T0.upload(P,xn(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];vt.update(n,w),vt.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=it.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;_t.setup(i,r,s,n,c);let h,g=mt;if(c!==null&&(h=rt.get(c),(g=ht).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*we()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*we()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Ee.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?rt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=lt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,(_e=ut.init(this.clippingPlanes,ve))===!0&&ut.setGlobalState(this.clippingPlanes,t),D!==null&&dt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Et(o,n,t,e),r.add(o)}else Et(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ee.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let tn=null;function an(){cn.stop()}function on(){cn.start()}let cn=new sg;function un(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=at.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=at.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)un(i[e],t,n,r)}function hn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&ut.setGlobalState(T.clippingPlanes,n),r&&F.viewport(re.copy(r)),i.length>0&&_n(i,t,n),a.length>0&&_n(a,t,n),o.length>0&&_n(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function gn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ee.has(`EXT_color_buffer_half_float`)||Ee.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new io(1,1,{generateMipmaps:!0,type:e?dn:rn,minFilter:nn,samples:Math.max(4,et.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:va.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&ft.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&ut.setGlobalState(T.clippingPlanes,r),_n(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),Ee.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,vn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function _n(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&vn(o,t,n,s,l,c)}}function vn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function yn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function bn(e,t,n){t.isScene!==!0&&(t=Se);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ot.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ot.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=nt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Tt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Sn(e,s),d}else s.uniforms=ot.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ot.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ut.uniform),Sn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=yn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function xn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=T0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Sn(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=et.textureFormatReadable(e.format),t.__typeReadable=et.textureTypeReadable(e.type)),t}cn.setAnimationLoop(function(e){tn&&tn(e)}),typeof self<`u`&&cn.setContext(self),this.setAnimationLoop=function(e){tn=e,bt.setAnimationLoop(e),e===null?cn.stop():cn.start()},bt.addEventListener(`sessionstart`,an),bt.addEventListener(`sessionend`,on),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=bt.enabled===!0&&bt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(t),t=bt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=lt.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,Ci,t.reversedDepth),ve=this.localClippingEnabled,_e=ut.init(this.clippingPlanes,ve),b=ct.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&un(e,t,-1/0,T.sortObjects)}un(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),(Ce=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1)&&ft.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&ut.beginShadows();let i=x.state.shadowsArray;if(dt.render(i,e,t),_e===!0&&ut.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gn(n,r,e,i[t]);Ce&&ft.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];hn(b,e,n,n.viewport)}}else r.length>0&&gn(n,r,e,t),Ce&&ft.render(e),hn(b,e,t)}M!==null&&ee===0&&(L.updateMultisampleRenderTarget(M),L.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),_t.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),_e===!0&&ut.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,F.viewport(re),F.scissor(ie),F.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(fe).multiplyScalar(le).round(),ie.copy(pe).multiplyScalar(le).round(),ae=me;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(re),F.scissor(ie),F.setScissorTest(ae),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,gt.convert(c),gt.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=er(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,gt.convert(u),gt.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gt.convert(t.format),_=gt.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,F.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=va._getDrawingBufferColorSpace(e),t.unpackColorSpace=va._getUnpackColorSpace()}},r2=[`coins`,`wood`,`stone`,`gems`],i2=[`castle`];function a2(e){if(!Number.isInteger(e)||e<1)throw RangeError(`Level must be a positive integer. Got: ${e}`);return 60+(e-1)*35}function o2(e){return(4+function(e){return Object.keys(e.buildings).filter(t=>!i2.includes(t)&&(e.buildings[t]??0)>0).length}(e))*5}function s2(e,t){return e.buildings[t.id]??t.baseLevel??0}function c2(e,t){if(!Number.isFinite(t)||t<0)throw RangeError(`XP amount must be 0 or more. Got: ${t}`);let n=e.level,r=e.xp+t,i=0;for(;r>=a2(n);)r-=a2(n),n+=1,i+=1;return{state:{...e,level:n,xp:r,totalXp:e.totalXp+t,coins:e.coins+i*40,gems:e.gems+i*1},levelsGained:i}}function l2(e,t,n=e){return t>0&&e>=t&&n>=t?2:+(n>=4)}function u2(e,t){return r2.every(n=>e[n]>=(t[n]??0))}function d2(e,t){if(t<=1)return{...e};let n=t===2?.6:.95,r={};for(let t of[`coins`,`wood`,`stone`]){let i=e[t];i&&(r[t]=Math.ceil(i*n/5)*5)}return e.gems&&(r.gems=t===2?e.gems:e.gems+1),r}function f2(e,t){if(e.level<t.unlockLevel)return`locked`;let n=s2(e,t);return n>=3?`max-level`:u2(e,d2(t.cost,n+1))?null:`cost`}function p2(e,t,n){let r=s2(e,t);if(e.level<t.unlockLevel)return{ok:!1,state:e,reason:`locked`,levelsGained:0};if(r>=3)return{ok:!1,state:e,reason:`max-level`,levelsGained:0};let i=r+1,a=d2(t.cost,i),o=!t.fixed&&r===0;if(o&&(!n||!Number.isFinite(n.x)||!Number.isFinite(n.z)||!Number.isFinite(n.rotY)||n.x>17||n.x<-17||n.z>17||n.z<-17))return{ok:!1,state:e,reason:`spot`,cost:a,levelsGained:0};if(!u2(e,a))return{ok:!1,state:e,reason:`cost`,cost:a,levelsGained:0};let{state:s,levelsGained:c}=c2({...e,coins:e.coins-(a.coins??0),wood:e.wood-(a.wood??0),stone:e.stone-(a.stone??0),gems:e.gems-(a.gems??0),buildings:{...e.buildings,[t.id]:i},positions:n&&o?{...e.positions,[t.id]:{...n}}:e.positions},25);return{ok:!0,state:s,cost:a,levelsGained:c}}function m2(e,t,n){return e.level<t.unlockLevel?{ok:!1,state:e,reason:`locked`}:!n||!Number.isFinite(n.x)||!Number.isFinite(n.z)||!Number.isFinite(n.rotY)||n.x>17||n.x<-17||n.z>17||n.z<-17?{ok:!1,state:e,reason:`spot`,cost:{...t.cost}}:u2(e,t.cost)?{ok:!0,state:{...e,coins:e.coins-(t.cost.coins??0),wood:e.wood-(t.cost.wood??0),stone:e.stone-(t.cost.stone??0),gems:e.gems-(t.cost.gems??0),decorations:{...e.decorations,[t.id]:[...e.decorations[t.id]??[],{...n}]}},cost:{...t.cost}}:{ok:!1,state:e,reason:`cost`,cost:{...t.cost}}}var h2=1e6,g2=300;function _2(){return{version:1,topics:{},mistakes:[]}}function v2(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function y2(e){return typeof e==`string`&&e.trim().length>0}function b2(e,t){return typeof e!=`number`||!Number.isFinite(e)?0:Math.min(t,Math.max(0,Math.floor(e)))}function x2(e){return typeof e!=`number`||!Number.isFinite(e)?null:Math.min(100,Math.max(0,Math.floor(e)))}function S2(e){return typeof e!=`string`||e.trim()===``||Number.isNaN(Date.parse(e))?null:e}function C2(e){if(!v2(e))return null;let t=e.lessonStarted===!0,n=e.lessonCompleted===!0,r=b2(e.quizAttempts,h2),i=x2(e.bestScore),a=x2(e.latestScore),o=b2(e.correctAnswers,h2*10),s=b2(e.incorrectAnswers,h2*10),c=S2(e.lastAttemptAt);return r===0?(a=i=null,s=o=0,c=null):(n=t=!0,a===null&&(a=0),i===null&&(i=a),i=Math.max(i,a)),n&&(t=!0),!t&&!n&&r===0?null:{lessonStarted:t,lessonCompleted:n,quizAttempts:r,bestScore:i,latestScore:a,correctAnswers:o,incorrectAnswers:s,lastAttemptAt:c}}function w2(e){let t=_2();if(!v2(e)||e.version!==1)return t;let n={};if(v2(e.topics))for(let t of _){let r=C2(e.topics[t.id]);r&&(n[t.id]=r)}let r=[];if(Array.isArray(e.mistakes)){let t=new Set,n=new Set;for(let i of e.mistakes){if(r.length>=g2)break;if(!v2(i))continue;let{questionId:e,topicId:a,attemptId:o,selectedAnswer:s,correctAnswer:c,explanation:l}=i;if(!y2(a)||!y[a]||!y2(e)||!T(a,e)||!y2(o)||!y2(s)||!y2(c)||!y2(l))continue;let u=S2(i.timestamp);if(!u)continue;let d=`${o}::${e}`;if(n.has(d))continue;let f=y2(i.id)?i.id:`${o}--${e}`;if(t.has(f)){let n=`${o}--${e}`;if(t.has(n))continue;f=n}t.add(f),n.add(d),r.push({id:f,questionId:e,topicId:a,attemptId:o,selectedAnswer:s,correctAnswer:c,explanation:l,timestamp:u,reviewed:i.reviewed===!0})}}return{version:1,topics:n,mistakes:r}}function T2(e){return JSON.stringify(e)}function E2(e){try{return w2(JSON.parse(e))}catch(e){return console.warn(`Saved learning progress could not be read. Learning starts fresh.`,e),_2()}}function e4(e=pt()){if(!e)return _2();try{let t=e.getItem(fe);return t?E2(t):_2()}catch(e){return console.warn(`Saved learning progress could not be read. Learning starts fresh.`,e),_2()}}function t4(e,t=pt()){if(t)try{t.setItem(fe,T2(e))}catch(e){console.warn(`Learning progress could not be saved.`,e)}}function n4(e=pt()){try{e?.removeItem(fe)}catch(e){console.warn(`Saved learning progress could not be deleted.`,e)}return _2()}function r4(e,t={}){let n=t.now??new Date,r=t.attemptId??`${e.id}-${n.getTime().toString(36)}-${Math.random().toString(36).slice(2,8)}`;return{topicId:e.id,attemptId:r,questions:e.quiz.map(e=>({...e,choices:[...e.choices]})),index:0,selectedIndex:null,answered:!1,answers:[],startedAt:n.toISOString(),completedAt:null}}function i4(e,t=new Date){return!e.answered||e.completedAt!==null?null:e.index>=e.questions.length-1?{session:{...e,completedAt:t.toISOString()},done:!0}:{session:{...e,index:e.index+1,selectedIndex:null,answered:!1},done:!1}}function a4(){return{lessonStarted:!1,lessonCompleted:!1,quizAttempts:0,bestScore:null,latestScore:null,correctAnswers:0,incorrectAnswers:0,lastAttemptAt:null}}var o4=class{storage;options;progress;session=null;result=null;attemptSerial=0;constructor(e=pt(),t={}){this.storage=e,this.options=t,this.progress=e4(e)}now(){return this.options.now?this.options.now():new Date}progressState(){return this.progress}sessionState(){return this.session}resultState(){return this.result}feedbackState(){return this.session?function(e){if(!e.answered)return null;let t=e.questions[e.index];if(!t||e.selectedIndex===null)return null;let n=t.answer,r=e.selectedIndex;return{question:t,index:e.index,total:e.questions.length,selectedIndex:r,correctIndex:n,correct:r===n,selectedAnswer:t.choices[r]??``,correctAnswer:t.choices[n]??``,explanation:t.explanation,isLast:e.index===e.questions.length-1}}(this.session):null}snapshot(){return{progress:this.progress,session:this.session,result:this.result,feedback:this.feedbackState()}}save(){t4(this.progress,this.storage)}setTopic(e,t){this.progress={...this.progress,topics:{...this.progress.topics,[e]:t}}}startLesson(e){let t=y[e];if(!t)return null;let n=this.progress.topics[e]??a4();return n.lessonStarted||(this.setTopic(e,{...n,lessonStarted:!0}),this.save()),t}startQuiz(e){let t=y[e];if(!t)return null;let n=this.progress.topics[e]??a4();this.setTopic(e,{...n,lessonStarted:!0,lessonCompleted:!0});let r=this.now();this.attemptSerial+=1;let i=`${t.id}-${r.getTime().toString(36)}-${this.attemptSerial.toString(36)}`;return this.session=r4(t,{now:r,attemptId:i}),this.result=null,this.save(),this.session}answer(e){if(!this.session)return null;let t=function(e,t){if(e.completedAt!==null||e.answered)return null;let n=e.questions[e.index];if(!n||!Number.isInteger(t)||t<0||t>=n.choices.length)return null;let r=n.answer,i=t===r,a={questionId:n.id,selectedIndex:t,correct:i};return{session:{...e,selectedIndex:t,answered:!0,answers:[...e.answers,a]},feedback:{question:n,index:e.index,total:e.questions.length,selectedIndex:t,correctIndex:r,correct:i,selectedAnswer:n.choices[t]??``,correctAnswer:n.choices[r]??``,explanation:n.explanation,isLast:e.index===e.questions.length-1}}}(this.session,e);if(!t)return null;if(this.session=t.session,!t.feedback.correct){let e=function(e,t,n){return e.correct?null:{id:function(e,t){return`${e}--${t}`}(t,e.question.id),questionId:e.question.id,topicId:e.question.topicId,attemptId:t,selectedAnswer:e.selectedAnswer,correctAnswer:e.correctAnswer,explanation:e.explanation,timestamp:n,reviewed:!1}}(t.feedback,this.session.attemptId,this.now().toISOString());if(e){let t=function(e,t){return e.some(e=>e.id===t.id||e.attemptId===t.attemptId&&e.questionId===t.questionId)?{mistakes:[...e],added:!1}:{mistakes:[...e,t],added:!0}}(this.progress.mistakes,e);t.added&&(this.progress={...this.progress,mistakes:t.mistakes})}}return this.save(),t.feedback}advance(){if(!this.session)return null;let e=i4(this.session,this.now());if(!e)return null;if(this.session=e.session,!e.done)return{done:!1,result:null};let t=function(e){var t,n;if(e.completedAt===null)return null;let r=(t=e.questions.length,n=e.answers.filter(e=>e.correct).length,{total:t,correct:n,incorrect:t-n,scorePercent:t===0?0:Math.round(n/t*100)});return{topicId:e.topicId,attemptId:e.attemptId,total:r.total,correct:r.correct,incorrect:r.incorrect,scorePercent:r.scorePercent,answers:e.answers.map(e=>({...e})),completedAt:e.completedAt}}(e.session);if(!t)return{done:!1,result:null};this.result=t;let n=this.progress.topics[t.topicId]??a4(),r=n.bestScore===null?t.scorePercent:Math.max(n.bestScore,t.scorePercent);return this.setTopic(t.topicId,{lessonStarted:!0,lessonCompleted:!0,quizAttempts:n.quizAttempts+1,bestScore:r,latestScore:t.scorePercent,correctAnswers:n.correctAnswers+t.correct,incorrectAnswers:n.incorrectAnswers+t.incorrect,lastAttemptAt:t.completedAt}),this.save(),{done:!0,result:t}}retry(){let e=this.result?.topicId??this.session?.topicId;return e?this.startQuiz(e):null}clearSession(){this.session=null,this.result=null}markMistakeReviewed(e,t=!0){let n=function(e,t,n){let r=!1,i=e.map(e=>e.id!==t||e.reviewed===n?e:(r=!0,{...e,reviewed:n}));return r?i:e}(this.progress.mistakes,e,t);return n!==this.progress.mistakes&&(this.progress={...this.progress,mistakes:n},this.save(),!0)}reset(){this.progress=n4(this.storage),this.session=null,this.result=null,this.attemptSerial=0}reader(){return{topicProgress:e=>this.progress.topics[e],masteredCount:()=>Object.values(this.progress.topics).filter(e=>A(e)===`mastered`).length}}},s4=[{id:`windmill`,name:`Windmill`,desc:`Turns grain into flour with its spinning sails.`,cost:{coins:60,wood:8},unlockLevel:1,plot:{x:-7.2,z:-2.6,rotY:.5},radius:1.45,levelNotes:[`A wooden windmill with four spinning sails.`,`Level 2: a taller tower, a stone base and warm windows.`,`Level 3: gold trim, a blue roof and extra banners.`]},{id:`garden`,name:`Flower Garden`,desc:`A bright spot for study breaks.`,cost:{coins:70,wood:6,stone:6},unlockLevel:1,plot:{x:-4,z:4.6,rotY:.15},radius:1.45,levelNotes:[`A small flower bed with a hedge.`,`Level 2: more flowers and a little fence.`,`Level 3: a fountain and a rose arch.`]},{id:`cottage`,name:`Sunset House`,desc:`A cozy home with a red roof.`,cost:{coins:85,wood:12,stone:4},unlockLevel:1,plot:{x:4.6,z:-.6,rotY:-.25},radius:1.45,levelNotes:[`A cozy house with a red roof and a chimney.`,`Level 2: a second floor and a garden wall.`,`Level 3: a teal roof, a balcony and golden lights.`]},{id:`school`,name:`School`,desc:`A bright school with a bell for daily lessons.`,cost:{coins:80,wood:8,stone:4},unlockLevel:2,plot:{x:-10.2,z:-.6,rotY:1.4},radius:1.45,levelNotes:[`A one-room school with a teal roof and a bell tower.`,`Level 2: a side wing, a clock and more desks.`,`Level 3: a gold bell, white columns and school banners.`]},{id:`farm`,name:`Farm`,desc:`Grows food for the whole island.`,cost:{coins:90,wood:8,stone:6},unlockLevel:2,plot:{x:7,z:3.2,rotY:-.6},radius:1.45,levelNotes:[`A red barn with a small field.`,`Level 2: a silo and more crops.`,`Level 3: a big field, a windmill pump and golden wheat.`]},{id:`lumberyard`,name:`Lumber Yard`,desc:`Cuts wood for new buildings.`,cost:{coins:100,wood:8,stone:6},unlockLevel:2,plot:{x:-9,z:2.6,rotY:.75},radius:1.45,levelNotes:[`A small shed with log stacks.`,`Level 2: a roof, a saw table and more logs.`,`Level 3: a crane and a tall wood tower.`]},{id:`library`,name:`Library`,desc:`A quiet place to read and review.`,cost:{coins:120,wood:10,stone:10,gems:1},unlockLevel:3,plot:{x:-6.2,z:-5.6,rotY:.45},radius:1.45,levelNotes:[`A stone library with tall columns.`,`Level 2: a bigger reading room and a blue dome.`,`Level 3: a clock tower, gold trim and more windows.`]},{id:`mine`,name:`Gold Mine`,desc:`Digs up stone and shiny gold.`,cost:{coins:130,wood:14,stone:8},unlockLevel:4,plot:{x:9.4,z:-2.4,rotY:-1.1},radius:1.45,levelNotes:[`A mine entrance with a cart and gold rocks.`,`Level 2: rails, more crystals and a crate stack.`,`Level 3: a tall lift tower and a big gold vein.`]},{id:`lab`,name:`Laboratory`,desc:`Bubbling flasks and big ideas.`,cost:{coins:140,wood:12,stone:12,gems:1},unlockLevel:4,plot:{x:11,z:1.6,rotY:-1.6},radius:1.45,levelNotes:[`A round lab with a glass dome and a bubbling flask.`,`Level 2: a second tank, a glowing green flask and an antenna.`,`Level 3: a glass tower, a gold cap and spinning atoms.`]},{id:`workshop`,name:`Workshop`,desc:`Saws planks and fixes things for the whole island.`,cost:{coins:90,wood:10,stone:6},unlockLevel:2,plot:{x:0,z:-9.5,rotY:0},radius:1.45,levelNotes:[`A timber workshop with a glowing window and a gear sign.`,`Level 2: a side annex, plank stacks and a water barrel.`,`Level 3: a tall gold-capped chimney, a crane and a red banner.`]},{id:`watchtower`,name:`Watchtower`,desc:`Keeps the island safe from above.`,cost:{coins:150,wood:12,stone:14,gems:1},unlockLevel:5,plot:{x:4.2,z:-7.6,rotY:-.2},radius:1.45,levelNotes:[`A stone tower with a lookout and a flag.`,`Level 2: a taller tower with a glowing beacon.`,`Level 3: a blue roof, gold trim and a second flag.`]},{id:`academy`,name:`Academy`,desc:`A school for curious minds.`,cost:{coins:160,wood:12,stone:14,gems:1},unlockLevel:6,plot:{x:8.6,z:6.6,rotY:-.7},radius:1.45,levelNotes:[`An academy with a teal roof and a bell tower.`,`Level 2: a side hall with tall windows.`,`Level 3: a gold dome, banners and a grand entrance.`]},{id:`observatory`,name:`Observatory`,desc:`Study the stars after sunset.`,cost:{coins:180,wood:14,stone:16,gems:2},unlockLevel:8,plot:{x:-3,z:8.6,rotY:.3},radius:1.45,levelNotes:[`A white dome with a small telescope.`,`Level 2: a bigger dome and a long telescope.`,`Level 3: a golden dome, a ring and a star map.`]},{id:`castle`,name:`Sky Castle`,desc:`The heart of the island. Upgrade it to make the whole island proud.`,cost:{coins:200,wood:30,stone:30,gems:3},unlockLevel:1,plot:{x:0,z:-4.4,rotY:0},radius:3.4,fixed:!0,baseLevel:1,levelNotes:[`The first castle of the island.`,`Level 2: golden finials, torches at the gate and more flags.`,`Level 3: golden roofs, a crown ring and a big gold star.`]}],c4=s4.filter(e=>!e.fixed),l4=Object.fromEntries(s4.map(e=>[e.id,e])),u4=[{id:`tree`,name:`Island Tree`,desc:`A leafy tree for a green corner.`,cost:{coins:35,wood:2},unlockLevel:1,radius:.8,plot:{x:5.2,z:-3,rotY:0}},{id:`flowerbed`,name:`Flower Bed`,desc:`A stone ring full of bright flowers.`,cost:{coins:30},unlockLevel:1,radius:.85,plot:{x:2.6,z:6.4,rotY:0}},{id:`bench`,name:`Park Bench`,desc:`A wooden bench to rest and read.`,cost:{coins:45,wood:4},unlockLevel:2,radius:.75,plot:{x:-2.2,z:6.4,rotY:.3}},{id:`lamp`,name:`Path Lamp`,desc:`A warm glowing lamp for the paths.`,cost:{coins:40,wood:2},unlockLevel:3,radius:.65,plot:{x:1.8,z:3.4,rotY:0}}],d4=Object.fromEntries(u4.map(e=>[e.id,e])),f4=14.2,p4=-.38,m4=.68,h4=2.5,g4=5.5;function _4(e){return f4+.75*Math.sin(e*2+.7)+.5*Math.sin(e*3+1.9)+.28*Math.sin(e*5+.2)+.16*Math.sin(e*7+2.8)}function v4(e){return 2.1+.75*Math.sin(e*3+.9)+.35*Math.sin(e*5+2.2)+.2*Math.sin(e*8+.4)+.15*Math.sin(e*11+1.7)}function y4(e){return-.68*e}var b4=.38/m4;function x4(e){return _4(e)+v4(e)*b4}function S4(e,t,n,r,i,a){let o=(e-n)/i,s=(t-r)/a;return Math.exp(-.5*(o*o+s*s))}function C4(e,t){let n=Math.hypot(e,t),r=_4(Math.atan2(t,e)),i=Math.min(1,n/r);if(i>=.999)return 0;let a=1.8*(1-i*i)**1.3,o=1.25*S4(e,t,0,-4.4,4.8,3.7),s=1.05*S4(e,t,-6.2,-1.8,2.9,3.3),c=.78*S4(e,t,5.6,3.2,2.7,2.5),l=-.3*S4(e,t,3.1,-.9,2.4,2.6),u=.16*Math.sin(e*.42+.8)*Math.cos(t*.47-.3)+.07*Math.sin(e*.85+t*.65),d=1-function(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/.19999999999999996));return r*r*(3-2*r)}(.8,1,i);return(a+o+s+c+l)*d+u*(1-i)}var w4=`island-guide`,T4=`knowledge-crystal`,E4={id:w4,name:`Island Guide`,hint:`click to talk`,x:3.4,z:4},e3=[{index:0,x:4.2,z:8.6},{index:1,x:4.6,z:6.2},{index:2,x:-3.2,z:2.2}],t3=[{id:`old-library`,name:`Old Library`,x:6,z:-4.9,radius:1.6,hint:`old stone house on the east hill`},{id:`sunset-deck`,name:`Sunset Deck`,x:2,z:9,radius:1.6,hint:`wooden deck at the front of the island`}];Object.fromEntries(t3.map(e=>[e.id,e])),[...t3.map(e=>e.id)];function n3(){return[{x:E4.x,z:E4.z,r:1.15,label:`island-guide`},...e3.map(e=>({x:e.x,z:e.z,r:.95,label:`knowledge-crystal`})),...t3.map(e=>({x:e.x,z:e.z,r:e.radius-.2,label:e.id}))]}var r3={castle:{x:0,z:-4.4,rotY:0},fountain:{x:0,z:1.4,rotY:0},old_house:{x:8,z:-6.6,rotY:-.55},deck:{x:0,z:10.9,rotY:0}},i3={castle:3.7,fountain:2.3,old_house:2,deck:2.2},a3=[-7.4,6.2],o3=1.95,s3=(()=>{let e=_4(o3)-.2,t=Math.cos(o3)*e,n=Math.sin(o3)*e,r=a3;return[r,[r[0]-.35,r[1]+1.15],[t+.45,n-.95],[t,n]]})(),c3=[[0,10.5],[0,8],[0,5.2],[0,2.4],[0,-.4],[0,-1.3]];function l3(e,t,n,r){let i=r[0]-n[0],a=r[1]-n[1],o=i*i+a*a;if(o===0)return Math.hypot(e-n[0],t-n[1]);let s=Math.max(0,Math.min(1,((e-n[0])*i+(t-n[1])*a)/o));return Math.hypot(e-(n[0]+s*i),t-(n[1]+s*a))}function u3(e,t,n){let r=1/0;for(let i=0;i<n.length-1;i+=1){let a=n[i],o=n[i+1];r=Math.min(r,l3(e,t,a,o))}return r}function d3(e,t,n=0){for(let r of Object.keys(r3)){let i=r3[r];if(Math.hypot(e-i.x,t-i.z)<i3[r]+n)return!0}for(let r of c4)if(Math.hypot(e-r.plot.x,t-r.plot.z)<2.1+n)return!0;if(u3(e,t,s3)<1.5+n||u3(e,t,c3)<1+n)return!0;for(let r of n3())if(Math.hypot(e-r.x,t-r.z)<r.r+n)return!0;return!1}var f3={outside:`Too close to the edge of the island.`,fixed:`That spot is taken by a landmark.`,river:`The river is in the way.`,path:`Do not block the stone path.`,blocked:`Something is in the way here.`,building:`Too close to another building or decoration.`};function p3(e,t,n,r){let i=r[0]-n[0],a=r[1]-n[1],o=i*i+a*a;if(o===0)return Math.hypot(e-n[0],t-n[1]);let s=Math.max(0,Math.min(1,((e-n[0])*i+(t-n[1])*a)/o));return Math.hypot(e-(n[0]+s*i),t-(n[1]+s*a))}function m3(e,t,n){let r=1/0;for(let i=0;i<n.length-1;i+=1){let a=n[i],o=n[i+1];r=Math.min(r,p3(e,t,a,o))}return r}function h3(e,t){return e.positions[t.id]??t.plot}function g3(e,t,n,r,i=[],a){if(!Number.isFinite(e)||!Number.isFinite(t))return`outside`;let o=Math.atan2(t,e);if(Math.hypot(e,t)+n.radius+.5>_4(o))return`outside`;for(let r of Object.keys(r3)){let i=r3[r];if(Math.hypot(e-i.x,t-i.z)<i3[r]+n.radius-.45)return`fixed`}if(m3(e,t,s3)<1+n.radius*.55)return`river`;if(m3(e,t,c3)<.85+n.radius*.5)return`path`;for(let i of c4){if(i.id===a||i.id===n.id||(r.buildings[i.id]??0)<=0)continue;let o=h3(r,i);if(Math.hypot(e-o.x,t-o.z)<n.radius+i.radius+.05)return`building`}for(let i of u4){let a=r.decorations[i.id]??[];for(let r of a)if(Math.hypot(e-r.x,t-r.z)<n.radius+i.radius+.05)return`building`}for(let r of n3())if(Math.hypot(e-r.x,t-r.z)<r.r+n.radius*.55)return`fixed`;for(let r of i)if(Math.hypot(e-r.x,t-r.z)<r.r+n.radius*.55)return`blocked`;return null}function _3(e,t,n=[]){if(g3(e.plot.x,e.plot.z,e,t,n,e.id)===null)return{...e.plot};let r=[];for(let t=-12.5;t<=12.5;t+=1.15)for(let n=-12.5;n<=12.5;n+=1.15)r.push({x:t,z:n,d:Math.hypot(t-e.plot.x,n-e.plot.z)});r.sort((e,t)=>e.d-t.d);for(let i of r)if(g3(i.x,i.z,e,t,n,e.id)===null)return{x:i.x,z:i.z,rotY:e.plot.rotY};return null}var v3={locked:`Locked`,available:`Available`,active:`Active`,completed:`Completed`};function y3(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function b3(e,t={},n=!1){return e.objectives.map(e=>{let r=t[e.id],i=typeof r==`number`&&Number.isFinite(r)?Math.max(0,Math.floor(r)):0,a=n?e.requiredAmount:Math.min(e.requiredAmount,i);return{...e,currentAmount:a,completed:a>=e.requiredAmount}})}function x3(e,t){if(e.completed||e.type!==t.type||e.targetId!==t.targetId)return!1;let n=e.currentAmount,r=Math.min(e.requiredAmount,n+function(e,t){if(e.type!==`collect`)return 1;let n=t.amount;return typeof n!=`number`||!Number.isFinite(n)?1:Math.max(1,Math.floor(n))}(e,t));return e.currentAmount=r,e.completed=r>=e.requiredAmount,r!==n}function S3(e){return e.length>0&&e.every(e=>e.completed)}function C3(){return{version:1,active:{},completed:[]}}function w3(e,t){return typeof e!=`number`||!Number.isFinite(e)?0:Math.min(t,Math.max(0,Math.floor(e)))}function T3(e,t){let n=C3();if(!y3(e))return n;let r=new Map(t.map(e=>[e.id,e])),i=[];if(Array.isArray(e.completed))for(let t of e.completed)typeof t==`string`&&r.has(t)&&!i.includes(t)&&i.push(t);let a=new Set(i),o={};if(y3(e.active))for(let n of t){if(a.has(n.id))continue;let t=e.active[n.id];if(!y3(t)||!(n.prerequisites??[]).every(e=>a.has(e)))continue;let r={},s=n.objectives.length>0;for(let e of n.objectives){let n=w3(t[e.id],e.requiredAmount);r[e.id]=n,n<e.requiredAmount&&(s=!1)}s?(i.push(n.id),a.add(n.id)):o[n.id]=r}return{version:1,active:o,completed:i}}function E3(e,t=pt()){if(!t)return C3();try{let n=t.getItem(de);return n?T3(JSON.parse(n),e):C3()}catch(e){return console.warn(`Saved quest progress could not be read. Quests start fresh.`,e),C3()}}function e6(e,t=pt()){if(t)try{t.setItem(de,JSON.stringify(e))}catch(e){console.warn(`Quest progress could not be saved.`,e)}}function t6(e=pt()){try{e?.removeItem(de)}catch(e){console.warn(`Saved quest progress could not be deleted.`,e)}return C3()}var n6=class{defs;byId=new Map;progress;constructor(e,t=C3()){this.defs=[...e];for(let e of this.defs)this.byId.set(e.id,e);this.progress=function(e,t){let n=new Map(e.map(e=>[e.id,e])),r=[];for(let e of t.completed)n.has(e)&&!r.includes(e)&&r.push(e);let i={};for(let n of e){if(r.includes(n.id))continue;let e=t.active[n.id];if(!e||!(n.prerequisites??[]).every(e=>r.includes(e)))continue;let a={},o=n.objectives.length>0;for(let t of n.objectives){let n=e[t.id],r=typeof n==`number`&&Number.isFinite(n)?Math.min(t.requiredAmount,Math.max(0,Math.floor(n))):0;a[t.id]=r,r<t.requiredAmount&&(o=!1)}o?r.push(n.id):i[n.id]=a}return{version:t.version,active:i,completed:r}}(this.defs,t)}progressState(){let e={};for(let[t,n]of Object.entries(this.progress.active))e[t]={...n};return{version:this.progress.version,active:e,completed:[...this.progress.completed]}}reset(){this.progress=C3()}statusOf(e){let t=this.byId.get(e);return t?this.progress.completed.includes(t.id)?`completed`:Object.prototype.hasOwnProperty.call(this.progress.active,t.id)?`active`:(t.prerequisites??[]).every(e=>this.progress.completed.includes(e))?`available`:`locked`:null}quest(e){let t=this.byId.get(e);if(!t)return null;let n=this.statusOf(e)??`locked`,r;return r=n===`completed`?b3(t,{},!0):n===`active`?b3(t,this.progress.active[t.id]??{}):b3(t),{id:t.id,title:t.title,description:t.description,prerequisites:[...t.prerequisites??[]],objectives:r,status:n}}snapshot(){return this.defs.map(e=>this.quest(e.id)).filter(e=>e!==null)}activeQuests(){return this.snapshot().filter(e=>e.status===`active`)}markersNeeded(){let e=new Set;for(let t of this.snapshot())if(t.status===`available`||t.status===`active`)for(let n of t.objectives)e.add(n.targetId);return[...e]}canProgress(e){if(!r6(e))return!1;for(let t of Object.keys(this.progress.active)){let n=this.byId.get(t);if(n&&n.objectives.some(t=>t.type===e.type&&t.targetId===e.targetId)&&b3(n,this.progress.active[t]??{}).some(t=>!t.completed&&t.type===e.type&&t.targetId===e.targetId))return!0}return!1}accept(e){let t=this.statusOf(e);if(t===null)return{ok:!1,reason:`unknown`,quest:null};if(t===`completed`)return{ok:!1,reason:`completed`,quest:this.quest(e)};if(t===`active`)return{ok:!1,reason:`active`,quest:this.quest(e)};if(t===`locked`)return{ok:!1,reason:`locked`,quest:this.quest(e)};let n=this.byId.get(e),r={};for(let e of n.objectives)r[e.id]=0;return this.progress.active[e]=r,{ok:!0,quest:this.quest(e)}}handleEvent(e){let t={changed:!1,objectiveCompleted:[],questCompleted:[]};if(!r6(e))return t;let n=new Set(this.defs.filter(e=>this.statusOf(e.id)===`locked`).map(e=>e.id));for(let r of this.defs){if(!Object.prototype.hasOwnProperty.call(this.progress.active,r.id))continue;let i=this.progress.active[r.id],a=b3(r,i),o=!1;for(let n of a){let a=n.completed;x3(n,e)&&(o=!0,t.changed=!0,i[n.id]=n.currentAmount),!a&&n.completed&&t.objectiveCompleted.push({questId:r.id,questTitle:r.title,objectiveId:n.id,description:n.description,currentAmount:n.currentAmount,requiredAmount:n.requiredAmount})}if(o&&S3(a)){delete this.progress.active[r.id],this.progress.completed.includes(r.id)||this.progress.completed.push(r.id);let e=[];for(let t of this.defs)n.has(t.id)&&this.statusOf(t.id)===`available`&&e.push({id:t.id,title:t.title});t.questCompleted.push({questId:r.id,questTitle:r.title,unlocked:e})}}return t}statusLabels(){let e={};for(let t of this.snapshot())e[t.id]=v3[t.status];return e}collectedCount(e){let t=0;for(let n of this.snapshot())for(let r of n.objectives)r.type===`collect`&&r.targetId===e&&(t=Math.max(t,r.currentAmount));return t}};function r6(e){return!(!e||typeof e!=`object`||![`interact`,`reach-location`,`collect`].includes(e.type)||typeof e.targetId!=`string`||e.targetId.trim()===``||e.amount!==void 0&&(typeof e.amount!=`number`||!Number.isFinite(e.amount)))}function i6(e,t,n,r,i=1){return{id:e,description:t,type:n,targetId:r,requiredAmount:i}}var a6=[{id:`welcome`,title:`Welcome to Study Island`,description:`The Island Guide is waiting beside the stone path. Say hello to start your island adventure.`,objectives:[i6(`talk-guide`,`Talk to the Island Guide`,`interact`,w4)]},{id:`explore`,title:`Explore the Island`,description:`The Island Guide told you about an old stone house on the east hill. Walk over and visit the Old Library.`,prerequisites:[`welcome`],objectives:[i6(`visit-library`,`Visit the Old Library`,`reach-location`,t3[0].id)]},{id:`discover`,title:`Discover Knowledge`,description:`Three glowing Knowledge Crystals appeared around the island. Find them all and collect them.`,prerequisites:[`explore`],objectives:[i6(`collect-crystals`,`Collect 3 Knowledge Crystals`,`collect`,T4,3)]},{id:`island-explorer`,title:`Island Explorer`,description:`You know your way around the island now. Visit the Sunset Deck and tell the Island Guide what you found.`,prerequisites:[`discover`],objectives:[i6(`visit-deck`,`Visit the Sunset Deck`,`reach-location`,t3[1].id),i6(`report-guide`,`Talk to the Island Guide again`,`interact`,w4)]}];Object.fromEntries(a6.map(e=>[e.id,e]));var Y={cream:`#fff3df`,plaster:`#f6e7cf`,white:`#ffffff`,stone:`#cfc7b8`,stoneDark:`#a79d8c`,stoneLight:`#ece4d6`,wood:`#a9682f`,woodDark:`#7c4a22`,woodLight:`#c98a4b`,roofRed:`#ef5a45`,roofRedDark:`#c93f2f`,roofBlue:`#4b8df5`,roofBlueDark:`#3568c7`,roofTeal:`#2ec4b6`,roofTealDark:`#1d9c90`,roofGold:`#ffc93c`,gold:`#ffd23f`,goldDark:`#e0a91b`,window:`#ffe27a`,water:`#3fc9ff`,leaf:`#58c23c`,leafDark:`#3f9e3a`,leafLight:`#83de5b`,trunk:`#8a5a33`,soil:`#8a5a3a`,metal:`#9fb0c4`,silver:`#dfe7f0`,red:`#e64c3c`,pink:`#ff93b6`,purple:`#a57cf0`,orange:`#ff9d3b`,dark:`#2d2b3a`},o6={emissive:`#ffd97a`,emissiveIntensity:.9,roughness:.4};function X(e,t={}){return new nm({color:e,roughness:.78,metalness:.03,flatShading:!0,...t})}function s6(e,t=1.1){return new nm({color:e,emissive:e,emissiveIntensity:t,roughness:.4,flatShading:!0})}function c6(e){return e.castShadow=!0,e.receiveShadow=!0,e}function Z(e,t,n,r,i=0,a=0,o=0,s){let c=c6(new K(new id(e,t,n),X(r,s)));return c.position.set(i,a,o),c}function Q(e,t,n,r,i=0,a=0,o=0,s=10,c){let l=c6(new K(new od(e,t,n,s),X(r,c)));return l.position.set(i,a,o),l}function l6(e,t,n,r=0,i=0,a=0,o=10,s){let c=c6(new K(new sd(e,t,o),X(n,s)));return c.position.set(r,i,a),c}function $(e,t,n=0,r=0,i=0,a=0,o){let s=c6(new K(new pp(e,a),X(t,o)));return s.position.set(n,r,i),s}function u6(e,t,n=0,r=0,i=0){let a=c6(new K(new ld(e,0),X(t)));return a.position.set(n,r,i),a.rotation.set(e*1.7,e*2.3,e*.9),a}function d6(e,t,n=0,r=0,i=0){let a=c6(new K(new mp(e,0),X(t,{emissive:t,emissiveIntensity:.35,roughness:.3,metalness:.1})));return a.position.set(n,r,i),a.scale.set(.8,1.4,.8),a}function f6(e,t,n,r,i=0,a=0,o=0,s){let c=new sf;c.moveTo(-e/2,0),c.lineTo(e/2,0),c.lineTo(0,n),c.closePath();let l=new dp(c,{depth:t,bevelEnabled:!1});l.translate(0,0,-t/2);let u=c6(new K(l,X(r,s)));return u.position.set(i,a,o),u}function p6(e,t=.9){let n=new U,r=Q(.03,.035,t,`#f4f1e8`,0,t/2,0,6);r.castShadow=!1;let i=Z(.44,.26,.04,e,.23,t-.15,0);return n.add(r,i),{group:n,wave:e=>{i.rotation.y=Math.sin(e*3.4)*.4,i.position.x=.23+Math.sin(e*2.2)*.025}}}var m6=[{id:`orchard`,name:`Sunny Orchard`,unlockLevel:2,blurb:`Apple trees and a picnic bench.`},{id:`crystal`,name:`Crystal Grove`,unlockLevel:4,blurb:`Glowing crystals near the waterfall.`},{id:`islets`,name:`Floating Sky Islets`,unlockLevel:6,blurb:`Little islands that float beside the main island.`},{id:`festival`,name:`Festival Garden`,unlockLevel:8,blurb:`Balloons, gifts and a golden star.`}];function h6(e,t){return C4(e,t)}function g6(){let e=new U;X(Y.leaf),X(Y.leafLight);let t=X(Y.red,{roughness:.5}),n=[];for(let[r,i,a]of[[-10.6,-6.6,.95],[-8.7,-8.6,.8],[-11.1,-4.4,.75]]){let o=new U;o.add(Q(.1,.16,.8,Y.trunk,0,.4,0,6)),o.add($(.72,Y.leaf,0,1.28,0,0)),o.add($(.46,Y.leafLight,.34,1.72,.12,0)),o.add($(.42,Y.leafDark,-.36,1.1,.2,0)),o.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)});let s=[];for(let e=0;e<7;e+=1){let n=e/7*Math.PI*2,r=new K(new pp(.09,0),t);r.position.set(Math.cos(n)*.58,1.2+e*3%5*.12,Math.sin(n)*.55+.18),o.add(r),s.push(r)}o.position.set(r,h6(r,i),i),o.scale.setScalar(a),e.add(o),n.push({group:o,phase:r})}let r=-8.2,i=h6(-9.9,r);e.add(Z(1.15,.09,.42,Y.woodLight,-9.9,i+.42,r)),e.add(Z(.14,.4,.36,Y.woodDark,-10.32,i+.2,r)),e.add(Z(.14,.4,.36,Y.woodDark,-9.48,i+.2,r)),e.add(Z(.34,.34,.34,Y.orange,-9.8,i+.63,r)),e.add(Z(.3,.3,.3,Y.gold,-10.200000000000001,i+.61,r));let a=(()=>{let e=7;return()=>((e=e*16807%0x7fffffff)-1)/0x7ffffffe})(),o=[Y.pink,Y.gold,Y.purple,Y.white];for(let t=0;t<16;t+=1){let n=a()*Math.PI*2,r=1.2+a()*1.6,i=-9.9+Math.cos(n)*r,s=-7.2+Math.sin(n)*r*.8,c=new K(new od(.02,.025,.22,5),X(Y.leafDark));c.position.set(i,h6(i,s)+.11,s);let l=new K(new pp(.1,0),X(o[t%o.length]));l.position.set(i,h6(i,s)+.26,s),e.add(c,l)}return{group:e,tick:e=>{for(let t of n)t.group.rotation.z=Math.sin(e*1.1+t.phase)*.025}}}function _6(){let e=new U,t=[`#6fe3ff`,`#b78cff`,`#ff8fbf`,`#7df0c4`],n=[[-9.9,7.5,1],[-11.1,6.2,.75],[-8.6,9,.7]],r=[],i=0;for(let[a,o,s]of n){let n=h6(a,o),c=new K(new ld(.55*s,0),X(`#9b9184`));c.position.set(a,n+.18*s,o),c.scale.y=.55,c.castShadow=!0,e.add(c);for(let c=0;c<5;c+=1){let l=c/5*Math.PI*2+i,u=(.65+c*3%4*.22)*s,d=d6(.2*s,t[i%t.length],a+Math.cos(l)*.32*s,n+u*.55,o+Math.sin(l)*.32*s);d.scale.set(.8,1.5+c%2*.5,.8),d.rotation.z=Math.cos(l)*.35,d.rotation.x=Math.sin(l)*.35,e.add(d),r.push(d),i+=1}}let a=h6(-8.2,8);e.add(Q(.9,.96,.12,Y.stoneLight,-8.2,a+.06,8,12));let o=new K(new pp(.26,1),s6(`#8be9ff`,1.3));return o.position.set(-8.2,a+.75,8),o.castShadow=!1,e.add(o),{group:e,tick:e=>{r.forEach((t,n)=>{let r=t.material;r.emissiveIntensity=.35+Math.sin(e*2+n*.7)*.2}),o.position.y=a+.75+Math.sin(e*1.7)*.12,o.rotation.y=e*.8}}}function v6(){let e=new U,t=[],n=[{angle:-.35,radius:24.5,y:5.6,size:1},{angle:1.15,radius:25.5,y:6.8,size:1.15},{angle:2.55,radius:24,y:5.2,size:.85},{angle:-1.6,radius:25,y:7,size:.95}],r=X(`#74d94c`),i=X(`#9a7b58`);return n.forEach((n,a)=>{let o=new U,s=n.size,c=new K(new sd(1.5*s,2.6*s,8),i);c.rotation.x=Math.PI,c.position.y=-1.4*s,c.castShadow=!0;let l=new K(new od(1.55*s,1.5*s,.24*s,9),r);if(l.position.y=-.02*s,l.castShadow=!0,l.receiveShadow=!0,o.add(c,l),a%2==0)o.add(Q(.08*s,.12*s,.7*s,Y.trunk,0,.45*s,0,6)),o.add(l6(.55*s,1.15*s,Y.leaf,0,1.25*s,0,7)),o.add(l6(.4*s,.9*s,Y.leafLight,0,1.85*s,0,7));else{o.add(d6(.22*s,`#8fe9ff`,.2*s,.55*s,0)),o.add(Z(.22*s,.54*s,.22*s,Y.woodDark,-.4*s,.3*s,.1*s));let e=new K(new vp(.14*s,8,6),s6(`#ffe38a`,1.3));e.position.set(-.4*s,.66*s,.1*s),o.add(e)}let u=Math.cos(n.angle)*n.radius,d=Math.sin(n.angle)*n.radius;o.position.set(u,n.y,d),e.add(o),t.push({g:o,baseY:n.y,phase:a*1.7})}),{group:e,tick:(e,n)=>{for(let r of t)r.g.position.y=r.baseY+Math.sin(e*.75+r.phase)*.3,r.g.rotation.y+=n*.05}}}function y6(){let e=new U,t=[Y.red,Y.roofBlue,Y.gold,Y.roofTeal,Y.pink],n=[];[[4.8,9.7],[5.8,8.7],[3.7,10.3]].forEach(([r,i],a)=>{let o=h6(r,i);e.add(Q(.045,.06,1.7,Y.woodDark,r,o+.85,i,6));for(let s=0;s<2;s+=1){let c=t[(a*2+s)%t.length],l=new K(new pp(.32,1),X(c,{roughness:.35})),u=o+2.15+s*.38;l.position.set(r+(s===0?.18:-.22),u,i+(s===0?.05:-.08)),l.scale.set(1,1.18,1),e.add(l),n.push({mesh:l,baseY:u,phase:a+s})}});let r=h6(4.7,8.5);e.add(Z(.42,.36,.42,Y.red,4.7,r+.18,8.5)),e.add(Z(.46,.08,.46,Y.gold,4.7,r+.28,8.5)),e.add(Z(.34,.3,.34,Y.roofBlue,5.220000000000001,r+.15,8.78)),e.add(Z(.38,.07,.38,Y.gold,5.220000000000001,r+.24,8.78));let i=h6(5.4,10.2);e.add(Q(.3,.4,.5,Y.stoneLight,5.4,i+.25,10.2,8));let a=new K(new mp(.36,0),s6(`#ffd23f`,.9));return a.position.set(5.4,i+1,10.2),a.scale.set(1,1.35,1),a.castShadow=!0,e.add(a),{group:e,tick:e=>{for(let t of n)t.mesh.position.y=t.baseY+Math.sin(e*1.5+t.phase)*.08,t.mesh.rotation.z=Math.sin(e*1.3+t.phase)*.08;a.position.y=i+1+Math.sin(e*1.8)*.08,a.rotation.y=e*.9}}}var b6=class{world;hud;buildPanel;buildingPanel;quizPanel;tutorialPanel;settingsPanel;featurePanel;questPanel;questTracker;questNotification;learningPanel;state;round=null;placement=null;storage;quests;learning;lastIssueText=``;lastIssueAt=0;lastQuestHintText=``;lastQuestHintAt=0;constructor(e,t,n,r,i,a,o,s,c,l,u,d,f=pt()){this.world=e,this.hud=t,this.buildPanel=n,this.buildingPanel=r,this.quizPanel=i,this.tutorialPanel=a,this.settingsPanel=o,this.featurePanel=s,this.questPanel=c,this.questTracker=l,this.questNotification=u,this.learningPanel=d,this.storage=f,this.state=mt(f),this.quests=new n6(a6,E3(a6,f)),this.learning=new o4(f),window.addEventListener(`keydown`,this.onKeyDown)}start(){this.reconcilePositions()&&ht(this.state,this.storage),this.syncWorld(),this.syncQuests(),this.applyReducedMotion(),this.hud.fadeHint(),this.state.tutorialStep<4&&this.tutorialPanel.show(this.state.tutorialStep)}syncWorld(){for(let e of c4){let t=this.state.buildings[e.id]??0,n=t>0?h3(this.state,e):e.plot;this.world.setBuilding(e.id,t,n,!1)}this.world.setCastleLevel(this.state.buildings.castle??1,!1),this.world.restoreZones(this.state.level),this.world.clearDecor();for(let e of u4)for(let t of this.state.decorations[e.id]??[])this.world.addDecor(e.id,t,!1);this.refreshMarkers(),this.refreshHud()}isBusy(){return this.round!==null||this.placement!==null||this.tutorialPanel.isOpen()||this.settingsPanel.isOpen()||this.featurePanel.isOpen()||this.questPanel.isOpen()||this.learningPanel.isOpen()}openFeature(e){if(!(this.round||this.placement||this.tutorialPanel.isOpen()||this.settingsPanel.isOpen())){if(e===`learning`){if(this.questPanel.isOpen()||this.featurePanel.isOpen())return;this.buildingPanel.hide(),this.buildPanel.hide(),this.hud.setTip(null),this.learning.clearSession(),this.learningPanel.show(this.learning.snapshot()),this.hud.setActiveFeature(`learning`)}else if(e===`quest`){if(this.learningPanel.isOpen())return;this.buildingPanel.hide(),this.buildPanel.hide(),this.featurePanel.hide(),this.hud.setTip(null),this.hud.setActiveFeature(null),this.questPanel.show(this.quests.snapshot())}else this.questPanel.isOpen()||this.learningPanel.isOpen()||(this.buildingPanel.hide(),this.buildPanel.hide(),this.hud.setTip(null),this.featurePanel.show(e),this.hud.setActiveFeature(e))}}closeFeature(){this.learningPanel.isOpen()?(this.learningPanel.hide(),this.learning.clearSession(),this.hud.setActiveFeature(null)):this.questPanel.isOpen()?(this.questPanel.hide(),this.hud.setActiveFeature(null)):this.featurePanel.isOpen()&&(this.featurePanel.hide(),this.hud.setActiveFeature(null))}currentFeature(){return this.learningPanel.isOpen()?`learning`:this.questPanel.isOpen()?`quest`:this.featurePanel.current()}openBuildPanel(e){this.isBusy()||(this.buildingPanel.hide(),this.buildPanel.show(this.state,e))}closeBuildPanel(){this.buildPanel.hide()}openInfo(e){if(this.isBusy())return;let t=l4[e];t&&(!t.fixed&&s2(this.state,t)===0?this.buildPanel.show(this.state,e):(this.buildPanel.hide(),this.buildingPanel.show(this.state,t)))}closeInfo(){this.buildingPanel.hide()}openQuizPicker(){this.isBusy()||(this.buildPanel.hide(),this.buildingPanel.hide(),this.quizPanel.showPicker(this.pickerTopics(),this.state.topic))}openSettings(){this.round||this.placement||this.tutorialPanel.isOpen()||this.settingsPanel.isOpen()||this.featurePanel.isOpen()||this.questPanel.isOpen()||this.learningPanel.isOpen()||(this.buildPanel.hide(),this.buildingPanel.hide(),this.settingsPanel.show(this.state,_t()))}closeSettings(){this.settingsPanel.hide()}toggleReducedMotion(e){this.state={...this.state,settings:{...this.state.settings,reducedMotion:e}},ht(this.state,this.storage),this.applyReducedMotion(),this.settingsPanel.render(this.state,_t())}applyReducedMotion(){let e=this.state.settings.reducedMotion;this.world.setReducedMotion(e),document.documentElement.classList.toggle(`reduce-motion`,e)}replayTutorial(){this.settingsPanel.hide(),this.state={...this.state,tutorialStep:0},ht(this.state,this.storage),this.tutorialPanel.show(0)}tutorialNext(){if(!this.tutorialPanel.isOpen())return;let e=Math.min(4,this.state.tutorialStep+1);this.state={...this.state,tutorialStep:e},ht(this.state,this.storage),e>=4?this.tutorialPanel.hide():this.tutorialPanel.show(e)}tutorialSkip(){this.tutorialPanel.isOpen()&&(this.state={...this.state,tutorialStep:4},ht(this.state,this.storage),this.tutorialPanel.hide())}importQuestions(e){let t=yt(e,this.storage);return t.ok?(this.settingsPanel.render(this.state,_t()),{ok:!0,message:`Question file imported: ${t.count} questions are ready for new study rounds.`}):{ok:!1,message:`The file was not imported. ${t.errors.slice(0,3).join(` `)}${t.errors.length>3?` (${t.errors.length-3} more problems)`:``}`}}useBuiltInQuestions(){let e=bt(this.storage);return this.settingsPanel.render(this.state,e),{ok:!0,message:`The built-in question bank is in use again (${e.count} questions).`}}resetProgress(){this.round=null,this.placement=null,this.world.endPlacement(),this.quizPanel.hide(),this.buildPanel.hide(),this.buildingPanel.hide(),this.settingsPanel.hide(),this.featurePanel.hide(),this.questPanel.hide(),this.learningPanel.hide(),this.hud.setActiveFeature(null),this.state=gt(this.storage),this.quests.reset(),t6(this.storage),this.learning.clearSession(),this.learning.reset(),this.questNotification.clear(),this.world.resetAvatar(),this.world.setCollectedCrystals(0),this.syncWorld(),this.syncQuests(),this.applyReducedMotion(),this.tutorialPanel.show(0),this.hud.toast(`Progress reset. Your island starts fresh.`,`info`)}persistQuests(){e6(this.quests.progressState(),this.storage)}syncQuests(){let e=this.quests.snapshot();this.questTracker.render(e),this.questPanel.render(e),this.world.setQuestMarkers(this.quests.markersNeeded()),this.world.setCollectedCrystals(this.quests.collectedCount(T4))}acceptQuest(e){let t=this.quests.accept(e);return!t.ok||!t.quest?!1:(this.persistQuests(),this.questNotification.show({kind:`accepted`,key:`accepted-${e}`,title:`Quest accepted`,detail:t.quest.title}),this.syncQuests(),!0)}applyQuestEvent(e,t){if(!this.quests.canProgress(e))return!1;let n=this.quests.handleEvent(e);if(!n.changed)return!1;this.persistQuests(),e.type===`collect`&&t!==void 0&&this.world.collectCrystal(t);for(let e of n.objectiveCompleted)this.questNotification.show({kind:`objective`,key:`objective-${e.questId}-${e.objectiveId}`,title:`Objective complete`,detail:e.description});for(let e of n.questCompleted){this.questNotification.show({kind:`quest`,key:`quest-${e.questId}`,title:`Quest complete!`,detail:e.questTitle});for(let t of e.unlocked)this.questNotification.show({kind:`unlock`,key:`unlock-${t.id}`,title:`New quest unlocked`,detail:t.title})}return this.syncQuests(),!0}questTip(e){let t=performance.now();e===this.lastQuestHintText&&t-this.lastQuestHintAt<2500||(this.lastQuestHintText=e,this.lastQuestHintAt=t,this.hud.toast(e,`info`))}handleQuestTarget(e,t,n){if(this.isBusy())return;let r={type:e,targetId:t,...e===`collect`?{amount:1}:{}};this.applyQuestEvent(r,n)||(e===`collect`?this.questTip(`Knowledge Crystals belong to the "Discover Knowledge" quest. Open Quest to check your goals.`):t===E4.id&&this.questTip(`Island Guide: Check the Quest panel for your next adventure.`))}handleQuestHover(e){this.placement||this.hud.setTip(e)}handleAvatarArrive(e,t){let n=function(e,t){for(let n of t3)if(Math.hypot(e-n.x,t-n.z)<=n.radius)return n;return null}(e,t);n&&this.applyQuestEvent({type:`reach-location`,targetId:n.id})}handleGroundClick(e,t){this.placement?this.placementClick(e,t):this.round||this.tutorialPanel.isOpen()||this.settingsPanel.isOpen()||this.featurePanel.isOpen()||this.questPanel.isOpen()||this.learningPanel.isOpen()||this.world.moveAvatarTo(e,t)}questInfo(){return{quests:this.quests.snapshot(),progress:this.quests.progressState(),markers:this.quests.markersNeeded(),collectedCrystals:this.world.collectedCrystals(),avatar:this.world.avatarSpot()}}syncLearning(){this.learningPanel.render(this.learning.snapshot())}learningInfo(){let e=this.learning.snapshot(),t=e.session,n=t&&!e.result?t.questions[t.index]:void 0;return{...e,panelOpen:this.learningPanel.isOpen(),currentQuestionAnswer:n?n.answer:null}}learningOpenTopic(e){this.learningPanel.isOpen()&&this.learning.startLesson(e)&&this.syncLearning()}learningStartQuiz(e){this.learningPanel.isOpen()&&this.learning.startQuiz(e)&&this.syncLearning()}learningAnswer(e){this.learningPanel.isOpen()&&this.learning.answer(e)&&this.syncLearning()}learningNext(){this.learningPanel.isOpen()&&this.learning.advance()&&this.syncLearning()}learningRetry(){this.learningPanel.isOpen()&&this.learning.retry()&&this.syncLearning()}learningBackToTopics(){this.learning.clearSession(),this.syncLearning()}learningMarkReviewed(e,t){this.learning.markMistakeReviewed(e,t)&&this.syncLearning()}learningResetProgress(){this.learning.reset(),this.syncLearning(),this.hud.toast(`Learning progress reset.`,`info`)}pickTopic(e){let t=nt(e)?e:`mixed`;this.state={...this.state,topic:t},ht(this.state,this.storage),this.startRound(t)}startRound(e=this.state.topic){if(this.round)return;let t=nt(e)?e:`mixed`;this.state={...this.state,topic:t};let n=rt(5,Math.random,t,this.state.learning);n.length===0?(this.hud.toast(`No questions found for this subject.`,`warn`),this.quizPanel.hide()):(this.round={topic:t,questions:n,index:0,answered:!1,correct:0,newCorrect:0,practiceCount:0,rewards:{coins:0,wood:0,stone:0,gems:0,xp:0},mistakes:[]},this.buildPanel.hide(),this.buildingPanel.hide(),this.showCurrentQuestion())}answer(e){let t=this.round;if(!t||t.answered)return;let n=t.questions[t.index];if(!Number.isInteger(e)||e<0||e>=n.choices.length)return;t.answered=!0;let r=``,i=!1;if(e===n.answer){t.correct+=1;let e=this.state.level,a=function(e,t,n){let r=e.learning[t]??{correct:0,wrong:0},i=r.correct>0,a=e.streak+1,o=function(e,t,n){let r=15+Math.min(3,Math.max(0,Math.floor(t)-1))*5;return{coins:Math.round(r*(1+o2(e)/100)),wood:1,stone:+(n>0&&n%2==0),xp:10}}(e,a,n),s=i?{coins:Math.round(o.coins*se),wood:0,stone:0,xp:Math.round(o.xp*ce)}:o,{state:c}=c2({...e,streak:a,bestStreak:Math.max(e.bestStreak,a),totalAnswered:e.totalAnswered+1,totalCorrect:e.totalCorrect+1,coins:e.coins+s.coins,wood:e.wood+s.wood,stone:e.stone+s.stone,learning:{...e.learning,[t]:{correct:r.correct+1,wrong:r.wrong}}},s.xp);return{state:c,score:s,practice:i,newCorrect:!i}}(this.state,n.id,t.correct),{state:o,score:s}=a;if((i=a.practice)?t.practiceCount+=1:t.newCorrect+=1,this.state=o,t.rewards.coins+=s.coins,t.rewards.wood+=s.wood,t.rewards.stone+=s.stone,t.rewards.xp+=s.xp,ht(this.state,this.storage),this.refreshHud(),this.handleLevelWorld(e),i)r=`Practice: +${s.coins} coins   +${s.xp} XP`;else{let e=[`+${s.coins} coins`,`+${s.wood} wood`];s.stone>0&&e.push(`+${s.stone} stone`),e.push(`+${s.xp} XP`),r=e.join(`   `)}}else t.mistakes.push({question:n,chosen:e}),this.state=function(e,t){let n=t?e.learning[t]??{correct:0,wrong:0}:{correct:0,wrong:0};return{...e,streak:0,totalAnswered:e.totalAnswered+1,learning:t?{...e.learning,[t]:{correct:n.correct,wrong:n.wrong+1}}:e.learning}}(this.state,n.id),ht(this.state,this.storage),this.refreshHud();this.quizPanel.showFeedback({question:n,index:t.index,total:t.questions.length,chosen:e,rewardText:r,isLast:t.index===t.questions.length-1,practice:i})}nextQuestion(){let e=this.round;if(!e||!e.answered)return;let t=e.questions.length;if(e.index<t-1){e.index+=1,e.answered=!1,this.showCurrentQuestion();return}let n=l2(e.correct,t,e.newCorrect);e.rewards.gems+=n,n>0&&(this.state={...this.state,gems:this.state.gems+n},ht(this.state,this.storage),this.refreshHud()),this.quizPanel.showSummary({total:t,correct:e.correct,newCorrect:e.newCorrect,practiceCount:e.practiceCount,gems:n,rewards:e.rewards,mistakes:e.mistakes})}finishRound(){this.round=null,this.quizPanel.hide(),this.refreshHud()}pickAgain(){this.round=null,this.quizPanel.showPicker(this.pickerTopics(),this.state.topic)}onKeyDown=e=>{e.key===`Escape`&&(this.placement?(e.preventDefault(),this.cancelPlacement()):this.buildingPanel.isOpen()?this.closeInfo():this.buildPanel.isOpen()?this.closeBuildPanel():this.learningPanel.isOpen()||this.questPanel.isOpen()||this.featurePanel.isOpen()?this.closeFeature():this.settingsPanel.isOpen()?this.closeSettings():this.tutorialPanel.isOpen()&&this.tutorialSkip())};requestPlacement(e){if(this.round||this.placement)return;let t=l4[e];if(!t||t.fixed)return;if(s2(this.state,t)>0){this.purchaseUpgrade(e);return}let n=f2(this.state,t);n?this.failToast(t,n):this.beginPlacement(`building`,t)}requestDecorPlacement(e){if(this.round||this.placement)return;let t=d4[e];t&&(this.state.level<t.unlockLevel?this.hud.toast(`${t.name} unlocks at level ${t.unlockLevel}.`,`warn`):u2(this.state,t.cost)?this.beginPlacement(`decor`,t):this.hud.toast(`Not enough resources for ${t.name}. Study to earn more!`,`warn`))}beginPlacement(e,t){let n=this.world.getBlockers(),r=_3(t,this.state,n);if(!r){this.hud.toast(`There is no free spot for ${t.name} now.`,`warn`);return}this.buildPanel.hide(),this.buildingPanel.hide();let i=g3(r.x,r.z,t,this.state,n,e===`building`?t.id:void 0);this.placement={kind:e,def:t,x:r.x,z:r.z,valid:i===null,issue:i},this.world.startPlacement(t),this.hud.setPlacement(!0,t.name),this.world.updatePlacement(r,i===null),this.hud.setPlacementState(i===null,i?f3[i]:``)}updatePlacement(e,t){let n=this.placement;if(!n)return;let r=g3(e,t,n.def,this.state,this.world.getBlockers(),n.kind===`building`?n.def.id:void 0);n.x=e,n.z=t,n.issue=r,n.valid=r===null,this.world.updatePlacement({x:e,z:t,rotY:n.def.plot.rotY},n.valid),this.hud.setPlacementState(n.valid,r?f3[r]:``)}placementClick(e,t){let n=this.placement;if(!n)return;this.updatePlacement(e,t);let r=n.issue;if(r){this.issueToast(f3[r]);return}let i={x:e,z:t,rotY:n.def.plot.rotY};if(n.kind===`decor`){let e=n.def,t=m2(this.state,e,i);if(!t.ok){this.hud.toast(t.reason===`spot`?`Choose a free spot on the island for ${e.name}.`:`Not enough resources for ${e.name}. Study to earn more!`,`warn`),this.cancelPlacement();return}this.placement=null,this.world.endPlacement(),this.hud.setPlacement(!1),this.applyDecorPurchase(e,t.state,i);return}let a=n.def,o=p2(this.state,a,i);o.ok?(this.placement=null,this.world.endPlacement(),this.hud.setPlacement(!1),this.applyPurchase(a,o,i)):(this.failToast(a,o.reason??`cost`),this.cancelPlacement())}cancelPlacement(){this.placement&&(this.placement=null,this.world.endPlacement(),this.hud.setPlacement(!1),this.refreshMarkers())}purchaseUpgrade(e){let t=l4[e];if(!t)return!1;let n=s2(this.state,t)===0&&!t.fixed,r=p2(this.state,t,n?h3(this.state,t):void 0);return r.ok?(this.applyPurchase(t,r,n?h3(this.state,t):void 0),!0):(this.failToast(t,r.reason??`cost`),!1)}getState(){return this.state}debugGrant(e){let t={...this.state};for(let n of[`coins`,`wood`,`stone`,`gems`]){let r=e[n];typeof r==`number`&&Number.isFinite(r)&&r>0&&(t[n]+=r)}this.state=t,ht(this.state,this.storage),this.refreshHud(),this.buildPanel.render(this.state),this.buildingPanel.render(this.state)}debugSetLevel(e){let t=Math.max(1,Math.floor(e));this.state={...this.state,level:t},ht(this.state,this.storage),this.world.restoreZones(t),this.refreshMarkers(),this.refreshHud(),this.buildPanel.render(this.state),this.buildingPanel.render(this.state)}debugBuildAt(e,t,n){let r=l4[e];if(!r||r.fixed)return`unknown`;if(s2(this.state,r)>0)return`built`;let i=g3(t,n,r,this.state,this.world.getBlockers(),r.id);if(i)return i;let a={x:t,z:n,rotY:r.plot.rotY},o=p2(this.state,r,a);return o.ok?(this.applyPurchase(r,o,a),`ok`):o.reason??`cost`}debugPlaceDecor(e,t,n){let r=d4[e];if(!r)return`unknown`;if(this.state.level<r.unlockLevel)return`locked`;if(!u2(this.state,r.cost))return`cost`;let i=g3(t,n,r,this.state,this.world.getBlockers());if(i)return i;let a={x:t,z:n,rotY:r.plot.rotY},o=m2(this.state,r,a);return o.ok?(this.applyDecorPurchase(r,o.state,a),`ok`):o.reason??`cost`}currentQuizAnswer(){let e=this.round;return e?e.questions[e.index]?.answer??null:null}roundInfo(){let e=this.round;return e?{topic:e.topic,index:e.index,total:e.questions.length,correct:e.correct,newCorrect:e.newCorrect,practiceCount:e.practiceCount}:null}placementInfo(){if(!this.placement)return null;let e=this.placement;return{kind:e.kind,id:e.def.id,x:e.x,z:e.z,valid:e.valid,issue:e.issue}}freeSpotFor(e){let t=l4[e];return!t||t.fixed?null:_3(t,this.state,this.world.getBlockers())}freeDecorSpot(e){let t=d4[e];return t?_3(t,this.state,this.world.getBlockers()):null}bank(){return _t()}applyDecorPurchase(e,t,n){this.state=t,ht(this.state,this.storage),this.world.addDecor(e.id,n,!0),this.refreshHud(),this.refreshMarkers(),this.buildPanel.render(this.state),this.hud.toast(`${e.name} placed!`,`good`)}applyPurchase(e,t,n){let r=this.state.level;this.state=t.state,ht(this.state,this.storage);let i=s2(this.state,e),a=!e.fixed&&i===1&&n!==void 0;e.fixed?this.world.setCastleLevel(i,!0):this.world.setBuilding(e.id,i,h3(this.state,e),!0),this.handleLevelWorld(r),this.refreshHud(),this.refreshMarkers(),this.buildPanel.render(this.state),this.buildingPanel.render(this.state),this.hud.toast(a?`${e.name} built! +25 XP`:`${e.name} upgraded to level ${i}! +25 XP`,`good`),t.levelsGained>0&&this.announceLevelUp()}handleLevelWorld(e){let t=this.world.setStudentLevel(this.state.level);for(let e of t)this.hud.toast(`New area unlocked: ${e}!`,`good`);this.state.level!==e&&this.world.celebrate(new V(0,4.6,-3.8),`confetti`)}reconcilePositions(){let e=!1,t=this.world.getBlockers();for(let n of c4){if((this.state.buildings[n.id]??0)<=0||this.state.positions[n.id])continue;let r=g3(n.plot.x,n.plot.z,n,this.state,t,n.id)===null?{...n.plot}:null;r||=_3(n,this.state,t),r||={...n.plot},this.state={...this.state,positions:{...this.state.positions,[n.id]:r}},e=!0}return e}refreshHud(){this.hud.setState(this.state),this.hud.setNextUnlock(this.nextUnlockText())}refreshMarkers(){let e=this.world.getBlockers();for(let t of c4){let n=(this.state.buildings[t.id]??0)>0,r=g3(t.plot.x,t.plot.z,t,this.state,e,t.id)===null;this.world.setMarkerEnabled(t.id,!n&&r)}}nextUnlockText(){let e=1/0,t=``,n=(n,r)=>{n>this.state.level&&n<e&&(e=n,t=r)};for(let e of c4)(this.state.buildings[e.id]??0)===0&&n(e.unlockLevel,`${e.name} at level ${e.unlockLevel}`);for(let e of m6)n(e.unlockLevel,`${e.name} at level ${e.unlockLevel}`);for(let e of u4)(this.state.decorations[e.id]??[]).length===0&&n(e.unlockLevel,`${e.name} at level ${e.unlockLevel}`);return t===``?`All buildings and areas unlocked!`:`Next: ${t}`}pickerTopics(){return Te.map(e=>({id:e.id,name:e.name,count:function(e){return e===`mixed`?et.length:et.filter(t=>t.topic===e).length}(e.id)}))}showCurrentQuestion(){let e=this.round;if(!e)return;let t=e.questions[e.index];this.quizPanel.showQuestion(t,e.index,e.questions.length)}announceLevelUp(){this.hud.toast(`Level up! You reached level ${this.state.level}. +40 coins and +1 gem.`,`good`)}failToast(e,t){t===`locked`?this.hud.toast(`${e.name} unlocks at level ${e.unlockLevel}.`,`warn`):t===`max-level`?this.hud.toast(`${e.name} is already at the top level (3).`,`info`):t===`spot`?this.hud.toast(`Choose a free spot on the island for ${e.name}.`,`warn`):this.hud.toast(`Not enough resources for ${e.name}. Study to earn more!`,`warn`)}issueToast(e){let t=performance.now();e===this.lastIssueText&&t-this.lastIssueAt<1400||(this.lastIssueText=e,this.lastIssueAt=t,this.hud.toast(e,`warn`))}hoverBuilding(e){if(!e||this.placement){this.hud.setTip(null);return}let t=l4[e],n=s2(this.state,t);n>0?this.hud.setTip(`${t.name} · Level ${n} · click for info`):this.state.level<t.unlockLevel?this.hud.setTip(`${t.name} · unlocks at level ${t.unlockLevel}`):this.hud.setTip(`${t.name} · click to build`)}},x6=.52,S6=.92,C6=.42,w6=1.2,T6=19,E6=62,eb=45,tb=5,nb=.28,rb=.2,ib=class{element;camera;target=new V(0,1.45,.1);user={azimuth:x6,polar:S6,radius:eb};desired={azimuth:x6,polar:S6,radius:eb};current={azimuth:x6,polar:S6,radius:eb};pointers=new Map;lastPointer={x:0,y:0};lastMoveTime=0;spinAzimuth=0;spinPolar=0;pinchDistance=0;idleTime=0;idleSway=!0;placementMode=!1;fitScale=1;dragging=!1;downOrigin=null;lastTap=null;constructor(e){this.element=e,this.camera=new dh(36.5,16/9,.5,800),this.element.addEventListener(`pointerdown`,this.onPointerDown),this.element.addEventListener(`pointermove`,this.onPointerMove),this.element.addEventListener(`pointerup`,this.onPointerUp),this.element.addEventListener(`pointercancel`,this.onPointerUp),this.element.addEventListener(`wheel`,this.onWheel,{passive:!1}),this.element.addEventListener(`dblclick`,this.onDoubleClick),this.apply()}get isDragging(){return this.dragging}view(){return{azimuth:this.current.azimuth,polar:this.current.polar,radius:this.current.radius,targetAzimuth:this.desired.azimuth,targetRadius:this.desired.radius,idleTime:this.idleTime,idleSway:this.idleSway}}reset(){this.user={azimuth:x6,polar:S6,radius:eb},this.desired={azimuth:x6,polar:S6,radius:eb},this.spinAzimuth=0,this.spinPolar=0,this.idleTime=0}setIdleSway(e){this.idleSway=e}setPlacementMode(e){this.placementMode=e,this.idleTime=0}noteActivity(){this.idleTime=0}update(e){if(this.idleTime+=e,this.pointers.size===0&&(Math.abs(this.spinAzimuth)>.001||Math.abs(this.spinPolar)>.001)){this.user.azimuth+=this.spinAzimuth*e,this.user.polar=this.clamp(this.user.polar+this.spinPolar*e,C6,w6);let t=Math.exp(-e*3.4);this.spinAzimuth*=t,this.spinPolar*=t}let t=this.idleSway&&!this.placementMode&&this.idleTime>tb&&this.pointers.size===0?Math.sin((this.idleTime-tb)*rb)*nb:0;this.desired.azimuth=this.user.azimuth+t,this.desired.polar=this.user.polar,this.desired.radius=this.user.radius;let n=1-Math.exp(-e*6.5);this.current.azimuth+=(this.desired.azimuth-this.current.azimuth)*n,this.current.polar+=(this.desired.polar-this.current.polar)*n,this.current.radius+=(this.desired.radius-this.current.radius)*n,this.apply()}resize(e,t){if(t<=0)return;let n=e/t;this.camera.aspect=n,this.fitScale=n>=1?1:Math.min(1.8,1.35/n),this.camera.updateProjectionMatrix(),this.apply()}dispose(){this.element.removeEventListener(`pointerdown`,this.onPointerDown),this.element.removeEventListener(`pointermove`,this.onPointerMove),this.element.removeEventListener(`pointerup`,this.onPointerUp),this.element.removeEventListener(`pointercancel`,this.onPointerUp),this.element.removeEventListener(`wheel`,this.onWheel),this.element.removeEventListener(`dblclick`,this.onDoubleClick)}apply(){let{azimuth:e,polar:t,radius:n}=this.current,r=n*this.fitScale,i=Math.sin(t);this.camera.position.set(this.target.x+r*i*Math.sin(e),this.target.y+r*Math.cos(t),this.target.z+r*i*Math.cos(e)),this.camera.lookAt(this.target)}onPointerDown=e=>{if(e.pointerType!==`mouse`||e.button===0){this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});try{this.element.setPointerCapture(e.pointerId)}catch(e){console.warn(`Pointer capture is not available.`,e)}this.lastPointer={x:e.clientX,y:e.clientY},this.lastMoveTime=performance.now(),this.dragging=!0,this.idleTime=0,this.spinAzimuth=0,this.spinPolar=0,this.downOrigin=this.pointers.size===1?{x:e.clientX,y:e.clientY}:null,this.pointers.size===2&&(this.pinchDistance=this.currentPinchDistance())}};onPointerMove=e=>{if(!this.pointers.has(e.pointerId))return;if(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size>=2){let e=this.currentPinchDistance();this.pinchDistance>0&&(this.user.radius=this.clamp(this.user.radius+(this.pinchDistance-e)*.08,T6,E6)),this.pinchDistance=e,this.idleTime=0;return}let t=e.clientX-this.lastPointer.x,n=e.clientY-this.lastPointer.y;this.lastPointer={x:e.clientX,y:e.clientY};let r=performance.now(),i=Math.min(.08,Math.max(.008,(r-this.lastMoveTime)/1e3));this.lastMoveTime=r;let a=-t*.0052,o=-n*.0038;this.user.azimuth+=a,this.user.polar=this.clamp(this.user.polar+o,C6,w6),this.idleTime=0,this.spinAzimuth=this.clamp(this.spinAzimuth*.55+a/i*.45,-2.6,2.6),this.spinPolar=this.clamp(this.spinPolar*.55+o/i*.45,-1.2,1.2)};onPointerUp=e=>{if(!this.pointers.has(e.pointerId))return;this.pointers.delete(e.pointerId),this.dragging=this.pointers.size>0;let t=this.pointers.values().next().value;if(t&&(this.lastPointer={...t},this.pinchDistance=0,this.spinAzimuth=0,this.spinPolar=0),this.idleTime=0,this.pointers.size===0&&this.downOrigin){let t=Math.hypot(e.clientX-this.downOrigin.x,e.clientY-this.downOrigin.y);if(this.downOrigin=null,t<6){let t=performance.now(),n=this.lastTap;n&&t-n.time<420&&Math.hypot(e.clientX-n.x,e.clientY-n.y)<14?(this.lastTap=null,this.reset()):this.lastTap={time:t,x:e.clientX,y:e.clientY}}else this.lastTap=null}};onWheel=e=>{e.preventDefault(),this.idleTime=0,this.user.radius=this.clamp(this.user.radius+e.deltaY*.022,T6,E6)};onDoubleClick=e=>{e.preventDefault(),this.reset()};currentPinchDistance(){let e=[...this.pointers.values()];if(e.length<2)return 0;let t=e[0],n=e[1];return Math.hypot(t.x-n.x,t.y-n.y)}clamp(e,t,n){return Math.min(n,Math.max(t,e))}},ab=.52;function ob(e,t,n,r,i=[],a=0){for(let o=0;o<70;o+=1){let o=e()*Math.PI*2,s=Math.min(n,_4(o)-1);if(s<=t)continue;let c=t+Math.sqrt(e())*(s-t),l=Math.cos(o)*c,u=Math.sin(o)*c;if(!d3(l,u,r)&&!i.some(e=>Math.hypot(e.x-l,e.z-u)<a))return{x:l,z:u}}return null}var sb=128;function cb(e,t,n,r){e.positions.push(t.x,t.y,t.z),e.colors.push(n.r,n.g,n.b),r&&e.uvs&&e.uvs.push(r[0],r[1])}function lb(e,t){let n=new hl;return n.setAttribute(`position`,new G(e.positions,3)),n.setAttribute(`color`,new G(e.colors,3)),e.uvs&&n.setAttribute(`uv`,new G(e.uvs,2)),n.computeVertexNormals(),new K(n,t)}function ub(e){return Math.min(1,Math.max(0,e))}var db=new W(`#3a9a3b`),fb=new W(`#5bc247`),pb=new W(`#84d956`),mb=new W(`#b2e56a`);function hb(e,t){let n=Math.min(1,Math.hypot(e,t)/14.2),r=.5+.5*Math.sin(e*.33+Math.cos(t*.27)*1.35)*Math.cos(t*.29+Math.sin(e*.23)*1.15),i=.5+.5*Math.sin(e*.78+t*.55+1.7),a=.5+.5*Math.cos(e*.17-t*.21+.6),o=ub(r*.5+i*.24+a*.18+(1-n)*.08),s=new W;return o<.35?s.copy(db).lerp(fb,o/.35):o<.7?s.copy(fb).lerp(pb,(o-.35)/.35):s.copy(pb).lerp(mb,(o-.7)/.3),s}var gb=new W(`#f2d190`),_b=new W(`#e6bc72`),vb=new W(`#d5a25c`),yb=new W(`#9c7648`),bb=new W(`#c2a172`),xb=`
uniform float uTime;
uniform float uSeaY;

varying vec3 vWorldPos;
varying float vWaveH;

float outlineR(float a) {
  return 14.2 + 0.75 * sin(a * 2.0 + 0.7) + 0.5 * sin(a * 3.0 + 1.9) + 0.28 * sin(a * 5.0 + 0.2) + 0.16 * sin(a * 7.0 + 2.8);
}
float beachW(float a) {
  return 2.1 + 0.75 * sin(a * 3.0 + 0.9) + 0.35 * sin(a * 5.0 + 2.2) + 0.2 * sin(a * 8.0 + 0.4) + 0.15 * sin(a * 11.0 + 1.7);
}
float waterlineR(float a) {
  return outlineR(a) + beachW(a) * ${b4.toFixed(6)};
}

// Low swells: also used in the fragment shader for the normal, so normal and shape agree.
float lowWaves(vec2 p, float t, out vec2 grad) {
  float h = 0.0;
  grad = vec2(0.0);
  vec2 k;
  float a, ph;

  k = vec2(0.24, 0.10); a = 0.18; ph = dot(k, p) - t * 1.05;
  h += a * sin(ph); grad += a * k * cos(ph);

  k = vec2(-0.13, 0.27); a = 0.11; ph = dot(k, p) - t * 1.35 + 1.3;
  h += a * sin(ph); grad += a * k * cos(ph);

  k = vec2(0.33, -0.26); a = 0.07; ph = dot(k, p) - t * 1.8 + 2.4;
  h += a * sin(ph); grad += a * k * cos(ph);

  return h;
}

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  float ang = atan(wp.z, wp.x);
  float shoreDist = length(wp.xz) - waterlineR(ang);
  // Waves slow down and shrink in shallow water near the beach
  float swell = mix(0.14, 1.0, smoothstep(0.0, 16.0, shoreDist));
  vec2 grad;
  float h = lowWaves(wp.xz, uTime, grad) * swell;
  wp.y = uSeaY + h;
  vWorldPos = wp.xyz;
  vWaveH = h;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Sb=`
uniform float uTime;
uniform float uSeaY;
uniform vec3 uSunDir;
uniform vec3 uShallowColor;
uniform vec3 uMidColor;
uniform vec3 uDeepColor;
uniform vec3 uSkyHorizon;
uniform vec3 uSkyZenith;
uniform vec3 uSunColor;
uniform vec3 uFogColor;
uniform float uFogNear;
uniform float uFogFar;

varying vec3 vWorldPos;
varying float vWaveH;

float outlineR(float a) {
  return 14.2 + 0.75 * sin(a * 2.0 + 0.7) + 0.5 * sin(a * 3.0 + 1.9) + 0.28 * sin(a * 5.0 + 0.2) + 0.16 * sin(a * 7.0 + 2.8);
}
float beachW(float a) {
  return 2.1 + 0.75 * sin(a * 3.0 + 0.9) + 0.35 * sin(a * 5.0 + 2.2) + 0.2 * sin(a * 8.0 + 0.4) + 0.15 * sin(a * 11.0 + 1.7);
}
float waterlineR(float a) {
  return outlineR(a) + beachW(a) * ${b4.toFixed(6)};
}

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * vnoise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return v;
}

float lowWaves(vec2 p, float t, out vec2 grad) {
  float h = 0.0;
  grad = vec2(0.0);
  vec2 k;
  float a, ph;

  k = vec2(0.24, 0.10); a = 0.18; ph = dot(k, p) - t * 1.05;
  h += a * sin(ph); grad += a * k * cos(ph);

  k = vec2(-0.13, 0.27); a = 0.11; ph = dot(k, p) - t * 1.35 + 1.3;
  h += a * sin(ph); grad += a * k * cos(ph);

  k = vec2(0.33, -0.26); a = 0.07; ph = dot(k, p) - t * 1.8 + 2.4;
  h += a * sin(ph); grad += a * k * cos(ph);

  return h;
}

// Small wind waves: change the normal only, so the surface has fine moving detail.
vec2 detailWaves(vec2 p, float t) {
  vec2 g = vec2(0.0);
  vec2 k;
  float a, ph;

  k = vec2(0.85, 0.55); a = 0.026; ph = dot(k, p) - t * 2.6 + 0.4;
  g += a * k * cos(ph);

  k = vec2(-0.72, 1.05); a = 0.017; ph = dot(k, p) - t * 3.1 + 1.8;
  g += a * k * cos(ph);

  k = vec2(1.55, -1.15); a = 0.009; ph = dot(k, p) - t * 3.9 + 3.1;
  g += a * k * cos(ph);

  return g;
}

void main() {
  vec2 p = vWorldPos.xz;
  float ang = atan(p.y, p.x);
  float r = length(p);
  float shoreDist = r - waterlineR(ang);
  float distCam = distance(cameraPosition, vWorldPos);

  // ----- Surface normal -----
  float swell = mix(0.14, 1.0, smoothstep(0.0, 16.0, shoreDist));
  vec2 gLow;
  lowWaves(p, uTime, gLow);
  gLow *= swell;

  float detailFade = 1.0 - smoothstep(35.0, 130.0, distCam);
  vec2 g = gLow * 2.2 + detailWaves(p, uTime) * (2.7 * detailFade);

  // Soft organic choppiness from noise (finite differences)
  vec2 np = p * 0.55 + vec2(uTime * 0.16, -uTime * 0.09);
  float e = 0.18;
  float n0 = fbm(np);
  float nx = fbm(np + vec2(e, 0.0));
  float nz = fbm(np + vec2(0.0, e));
  g += vec2(nx - n0, nz - n0) / e * 0.15 * (0.35 + 0.65 * detailFade);

  vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 V = normalize(cameraPosition - vWorldPos);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = 0.025 + 0.975 * pow(1.0 - ndv, 5.0);
  fresnel = clamp(fresnel, 0.0, 1.0);

  // ----- Water body colour by depth -----
  float depthIn = smoothstep(-0.3, 14.0, shoreDist);
  vec3 water = mix(uShallowColor, uMidColor, smoothstep(0.0, 7.0, shoreDist));
  water = mix(water, uDeepColor, smoothstep(7.0, 34.0, shoreDist));

  // Slow colour patches and brighter crests (subsurface light)
  float colourPatch = fbm(p * 0.055 + vec2(uTime * 0.01, -uTime * 0.006));
  water = mix(water, mix(uMidColor, uShallowColor, 0.22), smoothstep(0.42, 0.72, colourPatch) * 0.32);
  water += uShallowColor * 0.12 * smoothstep(-0.03, 0.24, vWaveH) * (0.5 + 0.5 * depthIn);
  // Light sand under very shallow water makes it a little paler
  water = mix(water, uShallowColor * 0.92 + vec3(0.10, 0.10, 0.04), (1.0 - smoothstep(0.0, 2.2, shoreDist)) * 0.28);

  // ----- Sky reflection, clouds and sun light -----
  vec3 R = reflect(-V, N);
  float ry = clamp(R.y, 0.0, 1.0);
  vec3 sky = mix(uSkyHorizon, uSkyZenith, pow(ry, 0.6));
  vec2 cloudUV = R.xz / max(R.y + 0.4, 0.22) * 0.42 + vec2(uTime * 0.006, 0.0);
  float cloud = fbm(cloudUV * 1.1);
  sky = mix(sky, vec3(1.0, 1.0, 1.0), smoothstep(0.5, 0.82, cloud) * 0.12 * (1.0 - smoothstep(0.3, 0.78, ry)));

  vec3 H = normalize(uSunDir + V);
  float nh = max(dot(N, H), 0.0);
  float sunSpec = pow(nh, 320.0) * 3.6 + pow(nh, 42.0) * 0.28;
  // Small glittering highlights near the camera
  float glitterNoise = vnoise(p * 3.1 + vec2(uTime * 0.6, -uTime * 0.4));
  float glitter = pow(nh, 90.0) * smoothstep(0.62, 0.9, glitterNoise) * 1.8 * (1.0 - smoothstep(55.0, 150.0, distCam));

  vec3 col = mix(water, sky, fresnel);
  col += uSunColor * (sunSpec + glitter);

  // ----- Foam near the shore and on wave crests -----
  float n1 = fbm(p * 0.72 + vec2(uTime * 0.14, -uTime * 0.08));
  float n2 = fbm(p * 2.35 + vec2(-uTime * 0.26, uTime * 0.11));

  // Swash band that washes over the wet sand
  float swash = sin(uTime * 0.95 + n1 * 5.0) * 0.3;
  float bandWidth = 1.35 + swash;
  float shoreBand = 1.0 - smoothstep(0.0, bandWidth, shoreDist);
  float lace = smoothstep(0.37, 0.63, n1 * 0.55 + n2 * 0.45 + shoreBand * 0.26);
  float foam = shoreBand * lace * 0.95;

  // A soft second line of foam that rolls in behind the shoreline
  float linePhase = sin(shoreDist * 1.65 - uTime * 1.2 + n1 * 3.2);
  float lineMask = smoothstep(0.8, 0.98, linePhase) * smoothstep(0.35, 1.0, shoreDist) * (1.0 - smoothstep(2.4, 4.0, shoreDist));
  foam = max(foam, lineMask * smoothstep(0.4, 0.66, n2) * 0.78);

  // Small white caps on the highest crests, far from the beach
  float crestMask = smoothstep(0.2, 0.36, vWaveH + (n2 - 0.45) * 0.1) * smoothstep(5.0, 14.0, shoreDist);
  foam = max(foam, crestMask * smoothstep(0.44, 0.7, n1) * 0.55);
  foam = clamp(foam, 0.0, 0.95);

  vec3 foamColor = vec3(0.94, 0.99, 1.0);
  col = mix(col, foamColor, foam);

  // ----- Transparency: clear near the beach, deep blue further out -----
  float alpha = mix(0.38, 0.95, smoothstep(0.0, 6.0, shoreDist));
  alpha = mix(alpha, 0.985, smoothstep(10.0, 34.0, shoreDist));
  alpha = max(alpha, foam);

  // ----- Horizon haze: far water blends into the sky colour -----
  float fogT = smoothstep(uFogNear, uFogFar, distCam);
  col = mix(col, uFogColor, fogT);
  alpha = mix(alpha, 1.0, fogT);

  gl_FragColor = vec4(col, alpha);
  #include <colorspace_fragment>
}
`;function Cb(e=1){let t=new U,n=[],r=`#fdf8ee`;t.add(Q(3.7,3.95,.2,`#c9c0ad`,0,.1,0,20)),t.add(Q(3.25,3.55,.5,`#efe8d8`,0,.42,0,20)),t.add(Q(3.25,3.25,.12,`#fbf6ea`,0,.72,0,20));for(let e=0;e<3;e+=1)t.add(Z(2.1+e*.3,.16,.5,e===0?`#fbf6ea`:`#e2dac8`,0,.82-e*.17,3.35+e*.4));for(let e of[-1.25,1.25])t.add(Z(.26,.72,.26,`#e7dfcd`,e,.86,4.05)),t.add($(.16,Y.gold,e,1.28,4.05,0));t.add(Z(3.15,2.95,2.75,r,0,2.25,-.15));for(let[e,n]of[[-1.58,-1.5],[1.58,-1.5],[-1.58,1.2],[1.58,1.2]])t.add(Z(.26,2.95,.26,`#f6edda`,e,2.25,n));t.add(Z(3.42,.24,3.02,`#eae2d2`,0,3.74,-.15));for(let e=-3;e<=3;e+=1)t.add(Z(.3,.36,.3,`#f7f0e2`,e*.45,4.02,1.28)),t.add(Z(.3,.36,.3,`#f7f0e2`,e*.45,4.02,-1.58));for(let e=-2;e<=2;e+=1)t.add(Z(.3,.36,.3,`#f7f0e2`,-1.6,4.02,-.15+e*.5)),t.add(Z(.3,.36,.3,`#f7f0e2`,1.6,4.02,-.15+e*.5));t.add(Z(1.5,1.72,.22,`#e9e1d0`,0,1.55,1.26)),t.add(Q(.75,.75,.22,`#e9e1d0`,0,2.41,1.26,14)),t.add(Z(1.02,1.5,.16,Y.woodDark,0,1.5,1.36)),t.add(Q(.51,.51,.16,Y.woodDark,0,2.25,1.36,12));for(let e=-1;e<=1;e+=1)t.add(Z(.06,1.34,.05,`#d9a13a`,e*.27,1.56,1.45));t.add(Z(.94,.07,.05,`#d9a13a`,0,1.98,1.45));for(let e of[-.36,.36])t.add($(.08,Y.gold,e,1.22,1.47,0));for(let e of[-.86,.86])t.add(Z(.42,.7,.1,Y.window,e,2.68,1.27,o6)),t.add(Z(.42,.36,.1,Y.window,e,3.36,1.27,o6)),t.add(Z(.5,.09,.16,`#e3d9c4`,e,2.28,1.32));for(let e of[-.75,.45])for(let n of[-1.6,1.6])t.add(Z(.1,.62,.38,Y.window,n,2.72,e,o6));for(let e of[-1.36,1.36])t.add(Z(.36,1.02,.07,e<0?Y.roofRed:Y.roofBlue,e,2.62,1.32)),t.add(Z(.46,.09,.12,Y.gold,e,3.16,1.32)),t.add(Z(.18,.18,.07,Y.gold,e,2.72,1.37));t.add(Q(.98,1.18,2.35,r,0,4.75,-.35,12)),t.add(Q(1.2,1.2,.22,`#eae2d2`,0,6.05,-.35,12));for(let e=0;e<8;e+=1){let n=e/8*Math.PI*2+.2;t.add(Z(.3,.34,.3,`#f7f0e2`,Math.cos(n)*1.06,6.29,-.35+Math.sin(n)*1.06))}for(let e of[-.5,.5])t.add(Z(.34,.52,.1,Y.window,e,5.02,.68,o6));t.add(l6(1.55,2.75,Y.roofRed,0,7.805,-.35,12)),t.add(Q(1.62,1.62,.14,Y.roofRedDark,0,6.5,-.35,12)),t.add($(.17,Y.gold,0,9.26,-.35,1));let i=p6(Y.gold,1.3);i.group.position.set(0,9.31,-.35),t.add(i.group),n.push(i.wave);let a=[[-2,-1.5],[2,-1.5],[-2,1.1],[2,1.1]],o=e=>.95+(e>0?3.5:4.25);if(a.forEach(([i,a],s)=>{let c=o(a),l=c-.95;t.add(Q(.68,.82,l,r,i,.95+l/2,a,12)),t.add(Q(.9,.9,.2,`#eae2d2`,i,c+.04,a,12));for(let e=0;e<7;e+=1){let n=e/7*Math.PI*2+.3;t.add(Z(.24,.3,.24,`#f7f0e2`,i+Math.cos(n)*.78,c+.26,a+Math.sin(n)*.78))}let u=e>=3&&a<0,d=u?Y.gold:(s%2,Y.roofBlue),f=c+.4;if(t.add(l6(1,1.85,d,i,f+.925,a,12,u?{emissive:Y.goldDark,emissiveIntensity:.25}:{})),t.add(Q(1.05,1.05,.12,u?Y.goldDark:Y.roofBlueDark,i,f+.06,a,12)),t.add(Z(.24,.48,.1,Y.window,i,.95+l*.62,a+.72,o6)),t.add(Z(.1,.44,.24,Y.window,i+(i>0?.7:-.7),.95+l*.4,a,o6)),a<0){let e=p6(s===0?Y.roofRed:Y.roofBlue,.72);e.group.position.set(i,f+1.86,a),t.add(e.group),n.push(e.wave)}}),e>=2){for(let[e,r]of a){let i=o(r)+.4;if(t.add($(.16,Y.gold,e,i+1.94,r,1,{emissive:Y.goldDark,emissiveIntensity:.3})),r>0){let a=p6(e<0?Y.roofBlue:Y.roofRed,.7);a.group.position.set(e,i+1.92,r),t.add(a.group),n.push(a.wave)}}for(let e of[-1.3,1.3]){t.add(Q(.09,.12,.85,Y.stone,e,1.36,1.85,6)),t.add(Q(.2,.11,.2,Y.stoneDark,e,1.82,1.85,8));let n=$(.2,`#ffd86b`,e,2.06,1.85,1,{emissive:`#ff9a3c`,emissiveIntensity:1.25});n.castShadow=!1,t.add(n)}t.add(Z(3.22,.1,2.82,Y.gold,0,3.88,-.15))}if(e>=3){let e=new K(new yp(1.02,.1,6,18),X(Y.gold,{emissive:Y.goldDark,emissiveIntensity:.35}));e.rotation.x=Math.PI/2,e.position.set(0,6.1899999999999995,-.35),e.castShadow=!0,t.add(e);for(let[e,n]of a){let r=new K(new yp(.82,.07,5,14),X(Y.gold));r.rotation.x=Math.PI/2,r.position.set(e,o(n)+.42,n),t.add(r)}let n=new K(new mp(.36,0),s6(Y.gold,.9));n.position.set(0,10.98,-.35),n.scale.set(1,1.35,1),t.add(n)}return t.userData.tick=e=>{for(let t of n)t(e)},t}var wb={castle:e=>Cb(e),fountain:function(){let e=new U;e.add(Q(1.95,2.08,.42,Y.stoneLight,0,.21,0,18)),e.add(Q(1.78,1.78,.1,Y.stone,0,.45,0,18));let t={roughness:.12,metalness:.08,emissive:`#1a86c9`,emissiveIntensity:.35};e.add(Q(1.56,1.56,.12,Y.water,0,.5,0,18,t)),e.add(Q(.26,.42,1.05,Y.stoneLight,0,1,0,10)),e.add(Q(.82,.32,.24,Y.stone,0,1.6,0,12)),e.add(Q(.68,.68,.08,Y.water,0,1.74,0,12,t)),e.add($(.22,Y.gold,0,1.94,0,1));let n=new K(new od(.06,.13,.85,6),s6(`#bff0ff`,.7));n.position.set(0,2.28,0),n.castShadow=!1,e.add(n);let r=[];for(let t=0;t<8;t+=1){let n=t/8*Math.PI*2,i=new K(new pp(.085,0),s6(`#dff7ff`,.5));i.position.set(Math.cos(n)*(.55+t%2*.28),1.2+t%3*.22,Math.sin(n)*(.55+t%2*.28)),i.castShadow=!1,e.add(i),r.push(i)}let i=new K(new gp(.5,.62,20),new eu({color:`#ffffff`,transparent:!0,opacity:.45,side:2}));i.rotation.x=-Math.PI/2,i.position.set(0,.57,0),e.add(i);let a=i.clone();return a.position.set(0,.18,0),a.scale.setScalar(3.4),e.add(a),e.userData.tick=e=>{r.forEach((t,n)=>{t.position.y=1.2+n%3*.22+Math.sin(e*3+n*1.4)*.07});let t=1+e*.6%1*1.6;i.scale.setScalar(t),i.material.opacity=.5*(1-e*.6%1)},e},old_house:function(){let e=new U;e.add(Z(2.2,.55,1.9,Y.stone,0,.27,0)),e.add(Z(2.2,1.3,1.9,Y.cream,0,1.05,0)),e.add(f6(2.65,2.25,1.05,Y.roofRed,0,1.68,0)),e.add(Z(.42,1,.42,Y.stone,.72,2.35,-.5)),e.add(Z(.3,.16,.34,Y.stoneDark,.72,2.9,-.5)),e.add(Z(.55,.9,.12,Y.woodDark,0,.66,.96));for(let t of[-.72,.72])e.add(Z(.4,.42,.1,Y.window,t,1.05,.96,o6)),e.add(Z(.52,.09,.18,Y.wood,t,.8,1));let t=[$(.2,`#ffffff`,.72,3.15,-.5,1),$(.16,`#ffffff`,.86,3.45,-.5,1),$(.12,`#ffffff`,.96,3.72,-.5,1)];return t.forEach(t=>{t.castShadow=!1,e.add(t)}),e.userData.tick=e=>{t.forEach((t,n)=>{t.position.y=[3.15,3.45,3.72][n]+Math.sin(e*1.6+n)*.06,t.position.x=.72+n*.12+Math.sin(e*1.1+n*2)*.04})},e},deck:function(){let e=new U;e.add(Z(3,.22,2.3,Y.wood,0,.06,.25));for(let t=-2;t<=2;t+=1)e.add(Z(.08,.05,2.25,Y.woodDark,t*.55,.19,.25));e.add(Z(.3,1.7,.3,Y.woodDark,-1.2,-.75,1.15)),e.add(Z(.3,1.7,.3,Y.woodDark,1.2,-.75,1.15));for(let[t,n]of[[-1.42,1.28],[1.42,1.28],[-1.42,-.78],[1.42,-.78]])e.add(Q(.07,.085,.95,Y.wood,t,.62,n,6));e.add(Z(.09,.09,2.15,Y.woodLight,-1.42,1.05,.25)),e.add(Z(.09,.09,2.15,Y.woodLight,1.42,1.05,.25)),e.add(Z(2.95,.09,.09,Y.woodLight,0,1.05,-.78));let t=new U;t.add(Q(.11,.17,1.25,Y.roofBlueDark,0,.1,0,10)),t.add(Q(.09,.09,.34,Y.gold,0,.82,0,10)),t.add(Q(.055,.075,.95,Y.woodDark,0,-.85,0,6)),t.position.set(.8,1.42,-.3),t.rotation.z=-.75,e.add(t);for(let t of[-1.42,1.42]){let n=new K(new vp(.15,8,6),s6(`#ffd86b`,1.2));n.position.set(t,1.24,1.28),e.add(n)}let n=p6(Y.orange,.72);return n.group.position.set(-1.42,1.08,-.78),e.add(n.group),e.userData.tick=e=>{n.wave(e),t.rotation.y=Math.sin(e*.5)*.35},e}},Tb={windmill:function(e){let t=new U,n=2.5+(e-1)*.55;if(t.add(Q(.95,1.45,n,Y.cream,0,n/2,0,10)),t.add(Q(1.52,1.58,.2,Y.stoneLight,0,.1,0,12)),t.add(l6(1.22,1.15,Y.roofRed,0,n+.57,0,10)),e>=2&&(t.add(Q(1.32,1.24,.14,Y.wood,0,n*.55,0,12)),t.add(l6(1.2,.28,Y.roofRedDark,0,n+1.2,0,10))),e>=3){t.add($(.16,Y.gold,0,n+1.46,0,0));let e=p6(Y.gold,.55);e.group.position.set(0,n+1.5,0),t.add(e.group),t.userData.tick=(t,n)=>{r.rotation.z-=n*1.35,e.wave(t)}}t.add(Z(.52,.88,.16,Y.woodDark,0,.48,1.22)),t.add(Z(.36,.42,.1,Y.window,0,n*.6,.99,o6));let r=new U,i=Q(.14,.18,.42,Y.woodDark,0,0,0,8);i.rotation.x=Math.PI/2,r.add(i);for(let t=0;t<4;t+=1){let n=new U;n.rotation.z=t*Math.PI/2,n.add(Z(.13,1.95,.08,Y.woodDark,0,.98,.04)),n.add(Z(.52,1.36,.05,e>=2?Y.roofRed:Y.cream,.31,1.08,.06)),e>=3&&n.add(Z(.62,.13,.07,Y.gold,.31,1.8,.09)),r.add(n)}return r.position.set(0,n*.78,1.3),t.add(r),e<3&&(t.userData.tick=(t,n)=>{r.rotation.z-=n*(e>=2?1.1:.9)}),t},garden:function(e){let t=new U,n=e===1?3:4,r=n*.48+.16;t.add(Z(2.66,.1,r+.22,Y.woodLight,0,.05,.35)),t.add(Z(2.46,.16,r,Y.soil,0,.11,.35));let i=[Y.pink,Y.gold,`#ffffff`,Y.purple,Y.orange],a=e===1?12:e===2?20:28,o=0;for(let e=0;e<n&&o<a;e+=1){for(let n=0;n<5&&o<a;n+=1){let a=-1+n*.5,o=.35-r/2+.36+e*.48,s=.28+(e+n)%3*.07;t.add(Q(.025,.03,s,Y.leafDark,a,.18+s/2,o,5)),t.add($(.11,i[(e+n)%i.length],a,.2+s,o,0))}o+=5}let s=.35-r/2-.22,c=e>=3?Y.white:Y.woodLight;t.add(Q(.07,.08,1.55,c,-.92,.78,s,6)),t.add(Q(.07,.08,1.55,c,.92,.78,s,6)),t.add(Z(2,.11,.11,c,0,1.57,s));for(let e=-2;e<=2;e+=1)t.add($(.13,e%2==0?Y.pink:Y.leaf,e*.36,1.45+(e%2==0?.1:0),s,0));for(let e=0;e<3;e+=1)t.add($(.11,Y.pink,-.92,.5+e*.35,s,0)),t.add($(.11,Y.pink,.92,.6+e*.35,s,0));if(e>=2&&(t.add(Q(.06,.1,.72,Y.stoneLight,1.42,.36,1.15,6)),t.add(Q(.34,.12,.14,Y.stoneLight,1.42,.78,1.15,10)),t.add(Q(.27,.27,.06,Y.water,1.42,.86,1.15,10,{roughness:.15,emissive:`#1a86c9`,emissiveIntensity:.35}))),e>=3){t.add(l6(.55,.5,Y.roofTeal,0,1.95,s,4)),t.add($(.1,Y.gold,0,2.24,s,0));let e=[];for(let n=0;n<2;n+=1){let r=new U,i=n===0?Y.gold:Y.pink;r.add(Z(.16,.05,.1,i,.09,0,0)),r.add(Z(.16,.05,.1,i,-.09,0,0)),r.add(Z(.04,.04,.14,`#4a3a55`,0,0,0)),r.position.set(0,1.05,.4),t.add(r),e.push(r)}let n=t.userData.tick;t.userData.tick=(t,r)=>{n?.(t,r),e.forEach((e,n)=>{let r=t*1.3+n*2.4;e.position.set(Math.cos(r)*.85,1.05+Math.sin(t*2.6+n)*.22,.45+Math.sin(r)*.7),e.rotation.y=-r})}}return t},cottage:function(e){let t=new U,n=[];t.add(Z(2.4,1.7,2,Y.cream,0,.85,0)),t.add(f6(2.85,2.3,1.1,Y.roofRed,0,1.7,0)),t.add(Z(.4,1.05,.4,Y.stone,.72,2.5,-.45)),t.add(Z(.46,.1,.46,Y.stoneDark,.72,3.04,-.45)),t.add(Z(.58,.95,.12,Y.woodDark,0,.5,1.02)),t.add($(.06,Y.gold,.2,.52,1.1));for(let e of[-.78,.78])t.add(Z(.44,.46,.1,Y.window,e,.98,1.02,o6)),t.add(Z(.56,.1,.18,Y.wood,e,.72,1.06)),t.add($(.09,Y.pink,e-.14,.84,1.1,0)),t.add($(.09,Y.gold,e+.14,.84,1.1,0));let r=[$(.19,`#ffffff`,.74,3.3,-.45,1),$(.15,`#ffffff`,.88,3.6,-.45,1)];if(r.forEach(e=>{e.castShadow=!1,t.add(e)}),e>=2&&(t.add(Z(1,1.25,1.5,Y.cream,1.68,.62,-.1)),t.add(f6(1.2,1.7,.62,Y.roofRedDark,1.68,1.24,-.1)),t.add(Z(.36,.4,.1,Y.window,1.68,.76,.68,o6))),e>=3){t.add(Z(.62,.5,.5,Y.cream,0,2.55,.15)),t.add(f6(.84,.62,.4,Y.roofRedDark,0,2.8,.15)),t.add(Z(.3,.28,.1,Y.window,0,2.6,.42,o6)),t.add(Q(.025,.03,.6,Y.woodDark,0,3.05,.15,6)),t.add(Z(.36,.07,.06,Y.gold,.08,3.3,.15));let e=p6(Y.gold,.5);e.group.position.set(-.28,2.9,-.45),t.add(e.group),n.push(e.wave),t.add(Z(.36,.8,.36,Y.stone,-.75,2.35,-.45))}return t.userData.tick=e=>{r.forEach((t,n)=>{t.position.y=[3.3,3.6][n]+Math.sin(e*1.7+n)*.06});for(let t of n)t(e)},t},school:function(e){let t=new U,n=[];t.add(Z(2.3,.22,1.7,Y.stoneLight,0,.42,0)),t.add(Z(2.24,1.12,1.64,Y.cream,0,1.07,0)),t.add(f6(2.62,2,1,Y.roofTeal,0,1.63,0)),t.add(f6(2.7,.12,1.04,Y.roofTealDark,0,1.62,1)),t.add(Z(.62,.95,.12,Y.woodDark,0,.98,.86)),t.add($(.05,Y.gold,.18,.98,.94)),t.add(Z(.95,.12,.5,Y.stone,0,.44,1.08)),t.add(Z(1.15,.1,.36,Y.stone,0,.34,1.3));for(let e of[-.78,.78])t.add(Z(.42,.46,.1,Y.window,e,1.18,.83,o6)),t.add(Z(.52,.07,.16,Y.wood,e,.9,.86));t.add(Z(.62,.8,.62,Y.cream,0,2.42,-.32)),t.add(Z(.35,.38,.66,Y.woodDark,0,2.48,-.32)),t.add(l6(.5,.66,Y.roofBlue,0,3.12,-.32,8));let r=$(.14,Y.gold,0,2.42,-.32,1,{emissive:Y.gold,emissiveIntensity:.25});t.add(r);let i=p6(e>=3?Y.gold:Y.red,.52);if(i.group.position.set(0,3.4,-.32),t.add(i.group),n.push(i.wave),e>=2){t.add(Z(1.02,1,1.3,Y.cream,-1.58,1.01,.18)),t.add(Z(1.06,.18,1.34,Y.stoneLight,-1.58,.46,.18)),t.add(f6(1.34,1.6,.72,Y.roofTeal,-1.58,1.5,.18)),t.add(Z(.36,.42,.1,Y.window,-1.58,1.12,.86,o6)),t.add(Z(.5,.12,.5,Y.roofTealDark,-1.58,2.08,.18)),t.add(Q(.26,.26,.08,Y.white,0,2.02,.87,14,{roughness:.5})),t.add(Z(.05,.18,.05,Y.dark,0,2.09,.92)),t.add(Z(.14,.05,.05,Y.dark,.05,2.02,.92)),t.add(Z(1.9,.12,.22,Y.wood,0,.75,1));for(let e of[-.78,-.5,.5,.78])t.add($(.09,Y.pink,e,.86,1,0))}if(e>=3){for(let e of[-1.05,-.4,.4,1.05])t.add(Q(.065,.075,.9,Y.white,e,.98,1.32,8));t.add(Z(2.5,.12,.66,Y.white,0,1.48,1.3)),t.add(f6(2.56,.7,.34,Y.gold,0,1.54,1.3)),r.material=s6(Y.gold,.5);for(let e of[-1.2,1.2])t.add(Z(.3,.85,.06,e<0?Y.roofRed:Y.roofBlue,e,1.72,.88)),t.add(Z(.38,.07,.1,Y.gold,e,2.16,.88));let e=p6(Y.roofBlue,.42);e.group.position.set(-1.58,2.06,.18),t.add(e.group),n.push(e.wave)}return t.userData.tick=e=>{for(let t of n)t(e)},t},farm:function(e){let t=new U;t.add(Z(1.7,1.35,1.5,Y.red,-.55,.68,-.35)),t.add(f6(2.05,1.78,.8,Y.roofRedDark,-.55,1.36,-.35)),t.add(Z(.62,.86,.1,Y.white,-.55,.44,.42)),t.add(Z(.62,.1,.12,Y.red,-.55,.44,.44)),t.add(Z(.08,.9,.12,Y.red,-.55,.44,.44)),t.add(Z(.34,.34,.1,Y.window,-.55,1.06,.42,o6)),t.add(Q(.42,.46,1.9,Y.cream,.85,.95,-.85,10)),t.add(Q(.45,.45,.14,Y.stoneLight,.85,1.22,-.85,10)),t.add(l6(.52,.62,Y.roofBlue,.85,2.22,-.85,10)),t.add($(.1,Y.gold,.85,2.58,-.85,0));let n=e===1?2:3;for(let r=0;r<n;r+=1){let i=.62+r*.48;t.add(Z(2.4,.1,.3,Y.soil,0,.08,i));let a=e>=3&&r===n-1;for(let e=0;e<5;e+=1){let n=-.92+e*.46;t.add(Q(.02,.025,.14,Y.leafDark,n,.16,i,5)),t.add(a?$(.17,Y.orange,n,.28,i,0):$(.13,Y.leafLight,n,.25,i,0))}}if(e>=2&&(t.add(Q(.05,.06,1.12,Y.woodDark,1.12,.56,.35,6)),t.add(Z(.82,.07,.07,Y.woodDark,1.12,.86,.35)),t.add(Z(.34,.4,.2,Y.roofBlue,1.12,.8,.35)),t.add($(.16,`#ffe0b0`,1.12,1.22,.35,0)),t.add(l6(.23,.26,Y.wood,1.12,1.44,.35,8))),e>=3){for(let e=0;e<6;e+=1)t.add(Z(.07,.44,.07,Y.white,-1.2+e*.48,.22,1.62));t.add(Z(2.5,.07,.06,Y.white,0,.34,1.62))}return t.add(Q(.2,.2,.32,`#f0c756`,-1.24,.16,.12,8)),t},lumberyard:function(e){let t=new U;for(let[e,n]of[[-.9,-.95],[.9,-.95],[-.9,.05],[.9,.05]])t.add(Z(.14,1.55,.14,Y.wood,e,.78,n));let n=Z(2.3,.14,1.5,Y.woodDark,0,1.66,-.45);n.rotation.x=.13,t.add(n),t.add(Z(2,1.12,.12,Y.woodLight,0,.74,-.98)),t.add(Z(.6,1.2,.1,Y.wood,1.35,.62,-.98));let r=()=>{let e=new U,t=Q(.16,.16,1.25,Y.wood,0,0,0,8);t.rotation.z=Math.PI/2,e.add(t);for(let t of[-.63,.63]){let n=Q(.115,.115,.03,`#f0d9a8`,t,0,0,8);n.rotation.z=Math.PI/2,n.castShadow=!1,e.add(n)}return e},i=new U,a=[[.55,.17,.18,Y.wood],[.55,.17,.58,Y.woodLight],[.55,.17,.98,Y.wood],[.55,.45,.38,Y.woodLight],[.55,.45,.78,Y.wood],[.55,.73,.58,Y.woodLight]];for(let[e,t,n,o]of a){let a=r();a.position.set(e,t,n),a.children[0].material.color.set(o),i.add(a)}if(t.add(i),e>=2)for(let[e,n,i]of[[.15,.16,1.15],[.45,.16,1.15]]){let a=r();a.position.set(e-.45,n,i-.25),t.add(a)}if(e>=3)for(let[e,n,i]of[[-.9,.16,.55],[-.6,.16,.55],[-.75,.44,.55]]){let a=r();a.position.set(e,n,i),a.scale.setScalar(.9),t.add(a)}t.add(Q(.32,.42,.36,Y.wood,-.92,.18,1.05,9)),t.add(Q(.27,.27,.04,`#f0d9a8`,-.92,.38,1.05,9)),t.add(Z(.72,.5,.55,Y.woodDark,-.2,.25,.55));let o=new U,s=Q(.36,.36,.06,e>=3?Y.gold:Y.silver,0,0,0,12,{metalness:.5,roughness:.3});if(s.rotation.x=Math.PI/2,o.add(s),o.position.set(-.2,.86,.55),t.add(o),e>=2){t.add(Q(.09,.11,2.5,Y.wood,-1.2,1.25,-.2,6)),t.add(Z(1.7,.12,.12,Y.woodDark,-.45,2.42,-.2)),t.add(Q(.025,.025,1.05,Y.dark,.35,1.86,-.2,5));let e=r();e.position.set(.35,1.22,-.2),e.scale.setScalar(.8),t.add(e)}if(e>=3){let e=p6(Y.gold,.55);e.group.position.set(.9,1.65,-.95),t.add(e.group),t.userData.tick=(t,n)=>{o.rotation.z-=n*5,e.wave(t)}}else t.userData.tick=(e,t)=>{o.rotation.z-=t*4};return t},library:function(e){let t=new U;t.add(Z(2.3,1.5,1.9,Y.cream,0,.85,0)),t.add(Z(2.4,.32,2,Y.stoneLight,0,.26,0)),t.add(f6(2.8,2.2,.95,Y.roofBlue,0,1.6,0));for(let e of[-.85,-.3,.3,.85])t.add(Q(.11,.13,1.3,Y.stoneLight,e,.82,1.02,8));t.add(Z(2.35,.16,.3,Y.stoneLight,0,1.5,1.02)),t.add(Z(1.15,.16,1.5,Y.stone,0,.08,1.25)),t.add(Z(.62,.95,.1,Y.woodDark,0,.56,.97)),t.add(Z(.56,.3,.1,Y.window,0,1.26,.96,o6));for(let e of[-1.17,1.17])t.add(Z(.08,.5,.62,Y.window,e,.92,0,o6));let n=Q(.7,.78,.42,Y.stoneLight,0,2.3,0,12),r=new K(new vp(.68,12,8,0,Math.PI*2,0,Math.PI/2),X(e>=3?Y.roofBlue:Y.roofBlueDark,{metalness:.15,roughness:.5}));if(r.position.set(0,2.46,0),r.castShadow=!0,r.receiveShadow=!0,t.add(n,r),t.add($(.12,Y.gold,0,3.16,0,0)),e>=2&&(t.add(Z(.9,1.1,1.55,Y.cream,1.55,.55,-.1)),t.add(f6(1.1,1.75,.55,Y.roofBlueDark,1.55,1.1,-.1)),t.add(Z(.34,.42,.1,Y.window,1.55,.72,.69,o6)),t.add(Z(.34,.42,.1,Y.window,2.02,.72,-.1,o6))),e>=3){t.add(l6(.11,.62,Y.gold,0,3.5,0,6)),t.add($(.09,Y.gold,0,3.85,0,0));for(let e of[-1.02,1.02])t.add(Z(.3,.82,.06,Y.roofRed,e,2.05,1.13)),t.add(Z(.38,.08,.1,Y.gold,e,2.5,1.13));let e=Q(.24,.24,.06,`#fff8e6`,0,2.02,1.14,12);e.rotation.x=Math.PI/2,t.add(e),t.add(Z(.05,.16,.04,Y.dark,0,2.08,1.19)),t.add(Z(.12,.05,.04,Y.dark,.04,2.02,1.19))}return t},mine:function(e){let t=new U;t.add(u6(1.15,`#8b7d70`,-.6,.72,-.55)),t.add(u6(.95,`#a39584`,.6,.58,-.72)),t.add(u6(.78,`#7d7064`,.9,.38,-.05)),t.add(u6(.66,`#94877a`,-1.08,.32,.02)),t.add(Z(.2,1.35,.26,Y.woodDark,-.5,.68,.55)),t.add(Z(.2,1.35,.26,Y.woodDark,.5,.68,.55)),t.add(Z(1.5,.22,.32,Y.woodDark,0,1.4,.55)),t.add(Z(.95,1.15,.2,`#201b26`,0,.58,.36));let n=Z(.13,.2,.13,Y.window,0,1.64,.58,o6);t.add(n);for(let e of[-.28,.28])t.add(Z(.06,.07,1.45,Y.metal,e,.1,1.25));for(let e=0;e<4;e+=1)t.add(Z(.78,.06,.14,Y.woodDark,0,.07,.72+e*.37));t.add(Z(.64,.34,.72,`#6c7787`,0,.44,1.24)),t.add(Z(.5,.12,.56,Y.gold,0,.64,1.24)),t.add($(.12,Y.gold,-.12,.72,1.18,0)),t.add($(.1,Y.gold,.14,.7,1.3,0));for(let[e,n]of[[-.36,1],[.36,1],[-.36,1.48],[.36,1.48]]){let r=Q(.13,.13,.08,`#3b3f49`,e,.22,n,8);r.rotation.z=Math.PI/2,t.add(r)}let r=[],i=(e,n,i,a,o)=>{let s=d6(a,o,e,n,i);t.add(s),r.push(s)};return i(-.88,.42,-.05,.3,Y.gold),i(.82,.48,.3,.26,Y.gold),i(-.4,.2,.95,.2,Y.gold),e>=2&&(i(1,.34,-.36,.25,`#6fe3ff`),i(-1.18,.3,.42,.23,Y.gold),t.add(Z(.07,.6,.07,Y.woodDark,1.25,.3,.72)),t.add(Z(.44,.28,.07,Y.woodLight,1.25,.62,.72))),e>=3&&(i(.12,.44,1,.28,Y.gold),i(.98,.68,-.5,.24,`#6fe3ff`),i(-.72,.66,-.95,.26,Y.gold),t.add(Z(.1,1.7,.1,Y.wood,-.62,.85,-.1)),t.add(Z(.1,1.7,.1,Y.wood,.62,.85,-.1)),t.add(Z(1.5,.12,.12,Y.wood,0,1.72,-.1)),t.add(Z(.5,.22,.5,Y.gold,0,1.95,-.1))),t.userData.tick=e=>{r.forEach((t,n)=>{t.rotation.y=e*.6+n;let r=1+Math.sin(e*2.2+n*1.3)*.08;t.scale.set(.8*r,1.4*r,.8*r)})},t},lab:function(e){let t=new U,n=[];t.add(Q(1.05,1.18,.22,Y.stoneDark,0,.36,0,14)),t.add(Q(.98,1.04,1.05,Y.stoneLight,0,.95,0,14)),t.add(Q(1.04,1.04,.12,Y.stone,0,1.5,0,14)),t.add(Z(.56,.88,.14,Y.roofBlueDark,0,.86,1)),t.add($(.05,Y.gold,.16,.86,1.08));for(let e of[.85,-.85,2.2]){let n=+Math.sin(e),r=+Math.cos(e);t.add(Z(.34,.34,.1,Y.window,n,1.12,r,o6).rotateY(e))}let r=X(`#bfeeff`,{transparent:!0,opacity:.62,roughness:.12,metalness:.1,emissive:`#4fc3ff`,emissiveIntensity:.25}),i=new K(new vp(.92,16,10,0,Math.PI*2,0,Math.PI/2),r);i.position.y=1.56,i.castShadow=!0,t.add(i);for(let e=0;e<4;e+=1){let n=new K(new yp(.93,.035,5,12,Math.PI),X(Y.silver));n.rotation.y=e/4*Math.PI,n.position.y=1.56,t.add(n)}let a=new K(new pp(.28,1),s6(`#8be9ff`,1.1));a.position.y=1.86,t.add(a);let o=[];for(let e=0;e<5;e+=1){let n=new K(new pp(.07+e%2*.03,0),s6(e%2==0?`#d9f7ff`:`#ffd0f0`,.7)),r=e/5*Math.PI*2,i=.42+e%3*.1;n.position.set(Math.cos(r)*i,1.66,Math.sin(r)*i),t.add(n),o.push({mesh:n,baseY:1.66,phase:e*1.2,spread:i})}let s=-1.05;if(t.add(Q(.26,.3,.72,Y.purple,s,.86,.3,10,{emissive:`#6d3fd6`,emissiveIntensity:.25})),t.add(Q(.3,.32,.1,Y.metal,s,.46,.3,10)),t.add(Q(.12,.26,.22,Y.metal,s,1.32,.3,10)),t.add(Q(.05,.05,.35,Y.metal,s,1.6,.3,6)),e>=2){t.add(Q(.28,.32,.82,`#49d68a`,1.05,.9,-.1,10,{emissive:`#1f9e5c`,emissiveIntensity:.35})),t.add(Q(.32,.34,.1,Y.metal,1.05,.46,-.1,10)),t.add(Z(.9,.1,.14,Y.metal,1.05,.62,.1)),t.add(Z(.95,.12,.2,Y.stone,0,.42,.96)),t.add(Q(.035,.045,1.55,Y.silver,.62,2.2,-.45,6));let e=s6(`#ff5a4a`,1.4),n=new K(new pp(.11,0),e);n.position.set(.62,3.02,-.45),t.add(n),t.userData.blink=n}if(e>=3){let e=-.72,i=-.78;t.add(Q(.52,.6,1.7,Y.stoneLight,e,1.05,i,12));let a=new K(new od(.42,.46,1.5,12),r);a.position.set(e,2.55,i),a.castShadow=!0,t.add(a);let o=new K(new pp(.22,1),s6(`#8be9ff`,1.3));o.position.set(e,2.45,i),t.add(o),t.add(Q(.5,.5,.12,Y.gold,e,3.34,i,12)),t.add(l6(.46,.55,Y.gold,e,3.66,i,10));let s=p6(Y.roofBlue,.42);s.group.position.set(e,3.9,i),t.add(s.group),n.push(s.wave);for(let e of[-.5,.5])t.add(Q(.07,.08,1.1,Y.white,e,1.02,1.14,8));t.add(Z(1.34,.14,.26,Y.gold,0,1.62,1.14));let c=new U;for(let e=0;e<3;e+=1){let t=new K(new yp(.6,.035,5,18),s6([`#8be9ff`,`#ffb04a`,`#b78cff`][e],.8));t.rotation.set(e===0?Math.PI/2:0,e===1?Math.PI/2:0,e===2?Math.PI/3:e*.6),c.add(t)}c.position.y=2.48,t.add(c),t.userData.atom=c}return t.userData.tick=e=>{for(let t of n)t(e);a.scale.setScalar(1+Math.sin(e*2.4)*.12),a.material.emissiveIntensity=.95+Math.sin(e*2.4)*.3;for(let t of o){let n=(e*.45+t.phase)%1,r=t.phase+e*.6;t.mesh.position.set(Math.cos(r)*t.spread,t.baseY+n*.62,Math.sin(r)*t.spread),t.mesh.scale.setScalar(1-n*.45)}let r=t.userData.blink;r&&(r.material.emissiveIntensity=.4+(Math.sin(e*4.2)>0?1.3:.1));let s=t.userData.atom;s&&(s.rotation.y=e*1.4,s.rotation.x=Math.sin(e*.8)*.5),i.material.emissiveIntensity=.25+Math.sin(e*1.6)*.1},t},workshop:function(e){let t=new U,n=[];t.add(Z(2.3,.22,1.8,Y.stoneLight,0,.42,0)),t.add(Z(2.1,1.12,1.6,Y.cream,0,1.08,0));for(let e of[-1.02,1.02])t.add(Z(.16,1.16,1.68,Y.woodDark,e,1.08,0));for(let e of[-.82,.82])t.add(Z(2.16,.14,.14,Y.woodDark,0,1.66,e));t.add(Z(2.16,.14,.14,Y.woodDark,0,.5,.82)),t.add(f6(2.62,2.1,.98,Y.orange,0,1.64,0)),t.add(f6(2.7,.12,1.02,Y.woodDark,0,1.63,1.05)),t.add(Z(.9,1,.12,Y.wood,0,1,.84)),t.add(Z(.07,1,.14,Y.woodDark,0,1,.86)),t.add(Z(.86,.08,.14,Y.woodDark,0,1,.86)),t.add($(.05,Y.gold,.3,1,.92)),t.add(Z(.5,.46,.1,Y.window,-.68,1.18,.82,o6)),t.add(Z(.6,.07,.16,Y.wood,-.68,.9,.85)),t.add(Z(.72,.3,.08,Y.woodDark,.62,1.5,.86));let r=new K(new yp(.11,.04,5,10),s6(Y.gold,.5));r.position.set(.62,1.5,.92),r.castShadow=!0,t.add(r),t.add(Z(.34,.9,.34,Y.stone,.66,2.2,-.42)),t.add(Z(.42,.1,.42,Y.stoneDark,.66,2.67,-.42));let i=X(Y.white,{transparent:!0,opacity:.75,flatShading:!0}),a=[];for(let e=0;e<3;e+=1){let n=new K(new pp(.13-e*.02,0),i.clone());n.position.set(.66,2.85,-.42),t.add(n),a.push({mesh:n,phase:e/3})}t.add(Z(.7,.08,.26,Y.woodDark,-.95,.68,1.05));for(let e of[-.26,.26])t.add(Z(.07,.5,.22,Y.woodDark,-.95+e,.44,1.05));let o=Q(.09,.09,.62,Y.trunk,-.95,.8,1.05,6);if(o.rotation.z=Math.PI/2,t.add(o),t.add(Z(.34,.2,.22,Y.red,.95,.56,1)),t.add(Z(.2,.05,.06,Y.dark,.95,.69,1)),e>=2){t.add(Z(1,.96,1.3,Y.cream,-1.6,1,.1)),t.add(Z(1.04,.18,1.34,Y.stoneLight,-1.6,.46,.1)),t.add(f6(1.32,1.62,.62,Y.orange,-1.6,1.46,.1)),t.add(Z(.36,.4,.1,Y.window,-1.6,1.1,.77,o6));for(let e=0;e<3;e+=1)t.add(Z(.42,.1,.95,e%2==0?Y.woodLight:Y.wood,1.2,.46+e*.11,.55));t.add(Q(.22,.25,.5,Y.wood,1.1,.62,-.75,10)),t.add(Q(.24,.24,.07,Y.metal,1.1,.74,-.75,10)),t.add(Q(.24,.24,.07,Y.metal,1.1,.5,-.75,10))}if(e>=3){t.add(Z(.5,1.4,.5,Y.stoneLight,.7,2.95,-.42)),t.add(Z(.62,.12,.62,Y.gold,.7,3.68,-.42)),t.add(l6(.3,.34,Y.gold,.7,3.9,-.42,8)),t.add(Q(.07,.09,1.9,Y.woodDark,1.25,1.25,.95,7)),t.add(Z(1.15,.1,.1,Y.woodDark,1.05,2.2,.95)),t.add(Q(.02,.02,.6,Y.woodDark,.55,1.88,.95,5)),t.add(Z(.22,.2,.22,Y.gold,.55,1.5,.95)),r.material=s6(Y.gold,.9),t.add(Z(.34,.42,.1,Y.window,.62,1.15,.82,o6));let e=p6(Y.red,.5);e.group.position.set(-.55,3.55,-.42),t.add(e.group),n.push(e.wave)}return t.userData.tick=e=>{for(let t of n)t(e);r.rotation.z=e*.9;for(let t of a){let n=(e*.35+t.phase)%1;t.mesh.position.set(.66+Math.sin(n*6+t.phase*4)*.08,2.85+n*.9,-.42),t.mesh.scale.setScalar(.7+n*.8),t.mesh.material.opacity=.75*(1-n)}},t},watchtower:function(e){let t=new U,n=2.9+(e-1)*.65,r=.65+n;t.add(Q(.98,1.16,.65,Y.stone,0,.33,0,12)),t.add(Q(.55,.84,n,Y.stoneLight,0,.65+n/2,0,12));for(let e of[1.4,2.3,3.1]){if(e>r-.5)continue;let i=.84-(e-.65)/n*.29;t.add(Z(.15,.36,.08,`#4a4657`,0,e,i))}t.add(Q(.95,.75,.22,Y.wood,0,r+.1,0,12));for(let e=0;e<8;e+=1){let n=e/8*Math.PI*2;t.add(Z(.2,.32,.2,Y.stoneLight,Math.cos(n)*.82,r+.36,Math.sin(n)*.82))}t.add(l6(.94,1.15,e>=3?Y.roofGold:Y.roofBlue,0,r+1.02,0,10)),t.add(Z(.52,.82,.14,Y.woodDark,0,1.06,.79)),t.add($(.08,Y.gold,.15,1.04,.88,0));let i=p6(Y.roofRed,.85);if(i.group.position.set(0,r+1.56,0),t.add(i.group),e>=2){for(let e of[-.58,.58])t.add(Z(.28,.8,.06,e<0?Y.roofBlue:Y.roofRed,e,r-.15,.86)),t.add(Z(.36,.08,.1,Y.gold,e,.22+r-.15,.86));t.add(Z(.16,.24,.16,Y.window,0,r+.32,0,o6))}let a=new K(new pp(.15,0),s6(`#ffe27a`,1.5));return e>=3&&(a.position.set(0,r+1.04,.92),t.add(a),t.add($(.14,Y.gold,0,r+1.72,0,0))),t.userData.tick=t=>{if(i.wave(t),e>=3){let e=a.material;e.emissiveIntensity=1.1+Math.sin(t*3)*.4}},t},academy:function(e){let t=new U;t.add(Z(2.4,1.55,1.9,Y.cream,0,.95,0)),t.add(Z(2.52,.36,2.02,Y.stoneLight,0,.3,0)),t.add(f6(2.85,2.25,.95,Y.roofTeal,0,1.72,0));for(let e of[-.82,-.3,.3,.82])t.add(Q(.1,.12,1.2,Y.white,e,.92,1,8));t.add(Z(2.15,.14,.28,Y.white,0,1.56,1)),t.add(Z(1.05,.15,1.35,Y.stone,0,.2,1.2)),t.add(Z(.6,.95,.1,Y.woodDark,0,.72,.96)),t.add(Z(.5,.32,.1,Y.window,0,1.32,.96,o6));for(let e of[-1.18,1.18])t.add(Z(.08,.5,.62,Y.window,e,1,0,o6));t.add(Z(.62,1.15,.62,Y.cream,0,2.28,-.35)),t.add(Z(.7,.14,.7,Y.stoneLight,0,2.88,-.35));let n=$(.16,Y.gold,0,2.72,-.02,0);if(t.add(n),t.add(l6(.56,1,Y.roofTeal,0,3.42,-.35,4)),e>=2&&(t.add(Z(.95,1.15,1.5,Y.cream,-1.56,.72,-.05)),t.add(f6(1.15,1.72,.56,Y.roofTealDark,-1.56,1.3,-.05)),t.add(Z(.34,.42,.1,Y.window,-1.56,.85,.71,o6)),t.add(Z(.34,.42,.1,Y.window,-2.04,.85,-.05,o6))),e>=3){t.add(l6(.3,.6,Y.gold,0,4.2,-.35,6));let e=d6(.18,Y.gold,0,4.65,-.35);t.add(e);for(let e of[-1,1]){t.add(Q(.04,.05,1.5,Y.woodDark,e,1.3,1.12,6));let n=p6(e<0?Y.roofBlue:Y.gold,.6);n.group.position.set(e,1.55,1.12),t.add(n.group)}let n=Q(.26,.26,.06,`#fff8e6`,0,2.28,.02,12);n.rotation.x=Math.PI/2,t.add(n),t.add(Z(.05,.17,.04,Y.dark,0,2.34,.07)),t.add(Z(.12,.05,.04,Y.dark,.04,2.28,.07)),t.userData.tick=t=>{e.rotation.y=t*1.2}}return t},observatory:function(e){let t=new U;t.add(Q(1.25,1.45,.85,Y.stoneLight,0,.42,0,14)),t.add(Q(1.16,1.26,.16,Y.stone,0,.9,0,14)),e>=2&&t.add(Q(1.46,1.46,.12,Y.stone,0,.99,0,16));let n=X(e>=3?Y.roofGold:Y.roofBlue,{metalness:e>=3?.4:.1,roughness:.45}),r=new K(new vp(1.05,14,9,0,Math.PI*2,0,Math.PI/2),n);if(r.position.set(0,.96,0),r.castShadow=!0,r.receiveShadow=!0,t.add(r),e>=3){let e=new K(new yp(1.06,.06,6,20),X(Y.roofBlueDark));e.rotation.x=Math.PI/2,e.position.set(0,1.07,0),e.castShadow=!0,t.add(e)}t.add(Z(.26,.52,.1,`#273449`,0,1.62,.86)),t.add(Z(.52,.78,.12,Y.woodDark,0,.47,1.34)),t.add($(.06,Y.gold,.16,.47,1.41,0));for(let e of[-.88,.88])t.add(Z(.32,.3,.12,Y.window,e,.58,1.08,o6));let i=new U;i.add(Q(.13,.19,1.45,e>=3?Y.gold:Y.roofBlueDark,0,.72,0,10)),i.add(Q(.22,.22,.12,Y.gold,0,1.42,0,10));let a=new K(new pp(.14,0),s6(`#fff0a8`,.9));if(a.position.set(0,1.55,0),a.castShadow=!1,i.add(a),i.position.set(.1,1.3,.6),i.rotation.x=.8,t.add(i),e>=3){let e=d6(.2,`#ffe27a`,0,2.24,0);t.add(e),t.userData.tick=t=>{i.rotation.y=Math.sin(t*.4)*.6,e.rotation.y=t*1.1}}else t.userData.tick=e=>{i.rotation.y=Math.sin(e*.4)*.45};return t},castle:()=>{throw Error(`The castle is a fixed building. Use createFixedModel("castle", level).`)}};function Eb(e,t){let n=new U,r=Q(1.52,1.66,.16,Y.stoneLight,0,.08,0,14);r.castShadow=!1;let i=Q(1.72,1.76,.09,Y.stone,0,.045,0,14);i.castShadow=!1,n.add(i,r);let a=Math.min(3,Math.max(1,Math.round(t))),o=Tb[e](a);n.add(o);let s=o.userData.tick;return s&&(n.userData.tick=s),n}function e8(e,t=1){return wb[e](t)}function t8(e){let t=new U;if(e===`tree`){let e=Q(.14,.22,1,Y.trunk,0,.5,0,7),n=[[.82,1.42,0,0,`#4fc043`],[.58,1.96,.3,.15,`#83dd58`],[.52,1.12,-.38,.2,`#2f9a3a`],[.46,1.6,.4,-.3,`#83dd58`],[.38,1.85,-.2,-.32,`#a9eb6a`],[.32,1.3,.12,.48,`#4fc043`]];t.add(e);for(let[e,r,i,a,o]of n)t.add($(e,o,i,r,a,0));return t.userData.tick=e=>{t.rotation.z=Math.sin(e*1.1)*.02},t}if(e===`lamp`){t.add(Q(.1,.14,.16,Y.stone,0,.08,0,7)),t.add(Q(.05,.07,1.35,Y.woodDark,0,.75,0,6)),t.add(Z(.34,.07,.34,Y.woodDark,0,1.42,0));let e=s6(`#ffe38a`,1.1),n=new K(new pp(.17,1),e);return n.position.y=1.6,t.add(n),t.add(l6(.24,.18,Y.woodDark,0,1.82,0,6)),t.add($(.05,Y.gold,0,1.94,0,0)),t.userData.tick=e=>{n.material.emissiveIntensity=1+Math.sin(e*2.2)*.18},t}if(e===`bench`){t.add(Z(1.1,.1,.42,Y.woodLight,0,.42,0)),t.add(Z(1.1,.32,.08,Y.wood,0,.72,-.2)),t.add(Z(1.1,.09,.09,Y.woodDark,0,.9,-.2));for(let e of[-.46,.46])t.add(Z(.1,.4,.38,Y.woodDark,e,.2,.02)),t.add(Z(.08,.42,.08,Y.woodDark,e,.66,-.2));return t}t.add(Q(.86,.92,.14,Y.stoneLight,0,.07,0,12));let n=new K(new ad(.74,12),X(`#7a5236`));n.rotation.x=-Math.PI/2,n.position.y=.15,n.receiveShadow=!0,t.add(n);let r=[Y.pink,Y.gold,Y.purple,Y.orange,`#ffffff`],i=[];for(let e=0;e<9;e+=1){let n=e/9*Math.PI*2+.3,a=e===0?0:.28+e%3*.16,o=Math.cos(n)*a,s=Math.sin(n)*a,c=.28+e%3*.07;t.add(Q(.022,.028,c,Y.leafDark,o,.15+c/2,s,5));let l=$(.1+e%2*.03,r[e%r.length],o,.16+c+.04,s,0);t.add(l),i.push(l)}return t.userData.tick=e=>{i.forEach((t,n)=>{t.rotation.y=e*.4+n})},t}var n8={dust:{count:14,colors:[`#f3e7cf`,`#e2d0ac`,`#fff6e2`],speed:1.9,up:1.5,gravity:-2.2,life:.75,scale:1.1},sparkle:{count:24,colors:[`#ffd23f`,`#fff2a8`,`#ffb62e`,`#ffffff`],speed:3.2,up:2.9,gravity:-4.5,life:.95,scale:.85},confetti:{count:44,colors:[`#ef5a45`,`#4b8df5`,`#2ec4b6`,`#ffd23f`,`#ff93b6`,`#ffffff`],speed:4.4,up:4.2,gravity:-5,life:1.5,scale:1}},r8=class{group=new U;particles=[];cursor=0;maxParticles=170;puffGeo=new pp(.11,0);shardGeo=new id(.17,.17,.04);constructor(){for(let e=0;e<this.maxParticles;e+=1){let e=new K(this.puffGeo,new eu({transparent:!0,opacity:0}));e.visible=!1,this.group.add(e),this.particles.push({mesh:e,velocity:new V,life:0,maxLife:1,gravity:0,spin:0,active:!1})}}burst(e,t){let n=n8[t];for(let r=0;r<n.count;r+=1){let i=this.nextFree(),a=i.mesh;a.geometry=t===`confetti`?this.shardGeo:this.puffGeo;let o=a.material;o.color.set(n.colors[r%n.colors.length]),o.opacity=1,a.visible=!0,a.position.copy(e);let s=Math.random()*Math.PI*2,c=n.speed*(.45+Math.random()*.75);i.velocity.set(Math.cos(s)*c,n.up*(.5+Math.random()*.8),Math.sin(s)*c),i.maxLife=n.life*(.7+Math.random()*.5),i.life=i.maxLife,i.gravity=n.gravity,i.spin=(Math.random()-.5)*10,a.scale.setScalar(n.scale*(.7+Math.random()*.7)),a.rotation.set(Math.random()*3,Math.random()*3,0),i.active=!0}}update(e){for(let t of this.particles){if(!t.active)continue;if(t.life-=e,t.life<=0){t.active=!1,t.mesh.visible=!1;continue}t.velocity.y+=t.gravity*e,t.mesh.position.addScaledVector(t.velocity,e),t.mesh.rotation.x+=t.spin*e,t.mesh.rotation.y+=t.spin*e;let n=t.life/t.maxLife;t.mesh.material.opacity=Math.min(1,n*1.6)}}nextFree(){for(let e=0;e<this.maxParticles;e+=1){let t=(this.cursor+e)%this.maxParticles,n=this.particles[t];if(!n.active)return this.cursor=(t+1)%this.maxParticles,n}let e=this.particles[this.cursor];return this.cursor=(this.cursor+1)%this.maxParticles,e}},i8=class{group=new U;base=new U;ring;disc;beam;ghost=null;materials=[];def=null;valid=!0;visible=!1;constructor(){this.ring=new K(new gp(.88,1,48),new eu({color:`#56e37a`,transparent:!0,opacity:.95,side:2,depthWrite:!1})),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.13,this.disc=new K(new ad(.88,48),new eu({color:`#56e37a`,transparent:!0,opacity:.22,side:2,depthWrite:!1})),this.disc.rotation.x=-Math.PI/2,this.disc.position.y=.12,this.beam=new K(new od(.06,.06,2.4,8),new eu({color:`#ffffff`,transparent:!0,opacity:.35,depthWrite:!1})),this.beam.position.y=1.3,this.beam.visible=!1,this.base.add(this.disc,this.ring,this.beam),this.group.add(this.base),this.group.visible=!1}get isActive(){return this.def!==null}begin(e){this.end(),this.def=e,this.visible=!0,this.group.visible=!0,this.ring.scale.setScalar(e.radius),this.disc.scale.setScalar(e.radius);let t=e.id in l4?Eb(e.id,1):t8(e.id);t.userData.tick=void 0,this.materials=[],t.traverse(e=>{if(!e.isMesh)return;e.castShadow=!1,e.receiveShadow=!1;let t=e.material.clone();t.transparent=!0,t.opacity=.8,t.depthWrite=!1,e.material=t,this.materials.push({material:t,color:t.color.clone()})}),this.ghost=t,this.group.add(t),this.setValid(!0)}update(e,t){this.def&&(this.setValid(t),e?(this.visible=!0,this.group.visible=!0,this.group.position.set(e.x,C4(e.x,e.z),e.z),this.ghost&&(this.ghost.rotation.y=e.rotY)):(this.visible=!1,this.group.visible=!1))}end(){this.def=null,this.visible=!1,this.group.visible=!1,this.ghost&&=(this.group.remove(this.ghost),this.ghost.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())}),null),this.materials=[]}tick(e){if(!this.def||!this.visible)return;let t=1+Math.sin(e*4.2)*.04;this.ring.scale.setScalar(this.def.radius*t);let n=this.ring.material;n.opacity=.8+Math.sin(e*4.2)*.15,this.ghost&&(this.ghost.position.y=.06+Math.sin(e*2.6)*.04)}setValid(e){this.valid=e;let t=new W(e?`#3ddc6a`:`#ff5546`);this.ring.material.color.copy(t),this.disc.material.color.copy(t);for(let n of this.materials)n.material.color.copy(n.color).lerp(t,e?.16:.42),n.material.emissive.copy(t),n.material.emissiveIntensity=e?.18:.42,n.material.opacity=e?.82:.62}get isValid(){return this.valid}},a8=class{def;root=new U;hitMesh;worldPos=new V;marker=new U;icon=new U;ring;building=null;level=0;hovered=!1;markerEnabled=!0;anim=null;onEffect;constructor(e,t){this.def=e,this.onEffect=t,this.root.userData.buildingId=e.id,this.applySpot(e.plot);let n=e.radius+.3;this.hitMesh=new K(new od(n,n,4.2,12),new eu({transparent:!0,opacity:0,depthWrite:!1})),this.hitMesh.position.y=1.9,this.root.add(this.hitMesh),this.ring=new K(new gp(e.radius-.24,e.radius-.02,36),new eu({color:`#ffe27a`,transparent:!0,opacity:.85,side:2,depthWrite:!1})),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.14,this.marker.add(this.ring),this.icon.add(Z(.11,.62,.11,Y.woodLight,0,0,0)),this.icon.add(Z(.44,.22,.22,Y.gold,0,.3,0)),this.icon.position.y=1.7,this.marker.add(this.icon),this.root.add(this.marker),this.refreshMarker()}get buildingLevel(){return this.level}get hasMarker(){return this.markerEnabled}setHover(e){this.hovered!==e&&(this.hovered=e,this.refreshMarker())}setMarkerEnabled(e){this.markerEnabled!==e&&(this.markerEnabled=e,this.refreshMarker())}setBuilding(e,t,n){let r=Math.max(0,Math.min(3,Math.round(e))),i=this.level,a=this.applySpot(t);if(r===i&&this.building!==null&&r>0&&!a)this.refreshMarker();else if(r===0)this.removeModel(),this.level=0,this.anim=null,this.refreshMarker();else{if(this.building===null||r!==i){this.removeModel();let e=Eb(this.def.id,r);this.building=e,this.root.add(e),this.level=r,this.anim=null,n&&(i===0?(e.scale.setScalar(.01),this.anim={mode:`build`,time:0,duration:.85},this.onEffect(this.worldPos.clone().add(new V(0,.35,0)),`dust`)):(this.anim={mode:`upgrade`,time:0,duration:.7},this.onEffect(this.worldPos.clone().add(new V(0,1.4,0)),`sparkle`),r>=3&&this.onEffect(this.worldPos.clone().add(new V(0,2.3,0)),`confetti`)))}this.refreshMarker()}}update(e,t){if((0,this.building?.userData.tick)?.(t,e),this.building&&this.anim){this.anim.time+=e;let t=Math.min(1,this.anim.time/this.anim.duration);if(this.anim.mode===`build`){let e=1+2.70158*(t-1)**3+1.70158*(t-1)**2;this.building.scale.setScalar(Math.max(.01,e)),this.building.rotation.y=(1-t)*-.55}else{let e=1+Math.sin(t*Math.PI)*.2;this.building.scale.setScalar(e),this.building.rotation.y=Math.sin(t*Math.PI*2)*.1}if(t>=1){let e=this.anim.mode;this.building.scale.setScalar(1),this.building.rotation.y=0,this.anim=null,e===`build`&&this.onEffect(this.worldPos.clone().add(new V(0,1.2,0)),`sparkle`)}}if(this.marker.visible&&this.level===0){this.icon.position.y=1.7+Math.sin(t*2.2)*.13,this.icon.rotation.y=t*1.3;let e=1+Math.sin(t*2.6)*.045;this.marker.scale.setScalar(e),this.ring.rotation.z=t*.25}}applySpot(e){let t=C4(e.x,e.z),n=this.worldPos.distanceToSquared(new V(e.x,t,e.z))>1e-4;return this.worldPos.set(e.x,t,e.z),this.root.position.copy(this.worldPos),this.root.rotation.y=e.rotY,n}removeModel(){this.building&&=(this.root.remove(this.building),this.disposeGroup(this.building),null)}refreshMarker(){let e=this.level===0,t=e&&this.markerEnabled||this.hovered;this.marker.visible=t,this.icon.visible=e&&this.markerEnabled;let n=this.ring.material;n.color.set(this.hovered?`#ffffff`:`#ffe27a`),n.opacity=this.hovered?1:.8,this.ring.scale.setScalar(this.hovered?1.08:1)}disposeGroup(e){e.traverse(e=>{if(!e.isMesh)return;e.geometry.dispose();let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t){let t=e.map;t&&t.dispose(),e.dispose()}})}},o8={x:1.2,z:5.8};function s8(e){e.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)})}function c8(e,t){let n=new U,r=new K(new gp(t*.62,t*.74,32),new eu({color:`#ffe27a`,transparent:!0,opacity:.72,side:2,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.08;let i=new K(new mp(.16,0),s6(`#ffe27a`,1.1));return i.scale.set(.85,1.35,.85),i.position.y=1.45,i.castShadow=!1,n.add(r,i),n.visible=!1,n.userData.locationId=e,{marker:n,ring:r}}var l8=6.5,u8=class{scene=new ys;islandCamera;views;renderer;canvas;particles=new r8;callbacks;island;questActors;avatarPos={x:o8.x,z:o8.z};avatarTarget=null;clouds;decorations;zones;wildlife;placement=new i8;fixedModels=[];decorGroup=new U;decorViews=[];viewsById=new Map;pickRoots=[];raycaster=new rg;pointer=new B;castleModel=null;castleLevel=0;castleAnim=null;hoveredId=null;placementDef=null;downPoint=null;decorLevel=0;constructor(e,t){this.canvas=e,this.callbacks=t,this.renderer=new n2({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.04,this.renderer.outputColorSpace=_i,this.scene.fog=new vs(`#b8efff`,105,320),this.islandCamera=new ib(e),this.scene.add(new Em(`#e4f6ff`,`#5e9a5a`,.9));let n=new mh(`#fff0cc`,3.05);n.position.set(18,32,15),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.camera.near=4,n.shadow.camera.far=100,n.shadow.camera.left=-21,n.shadow.camera.right=21,n.shadow.camera.top=21,n.shadow.camera.bottom=-21,n.shadow.bias=-35e-5,n.shadow.normalBias=.02,n.shadow.radius=2.5,this.scene.add(n);let r=new mh(`#a5d6ff`,.55);r.position.set(-18,12,-14),this.scene.add(r),this.scene.add(function(){let e=new vp(360,40,28),t=new W(`#0c7adb`),n=new W(`#47bdf3`),r=new W(`#b8efff`),i=new W(`#8fd6ee`),a=[],o=e.attributes.position;for(let e=0;e<o.count;e+=1){let s=o.getY(e)/360,c=new W;if(s>=0){let e=Math.min(1,s*2.4);e<.3?c.copy(r).lerp(n,e/.3):c.copy(n).lerp(t,(e-.3)/.7)}else c.copy(r),s<-.2&&c.lerp(i,Math.min(1,(-s-.2)*2.2));a.push(c.r,c.g,c.b)}e.setAttribute(`color`,new G(a,3));let s=new K(e,new eu({vertexColors:!0,side:1,depthWrite:!1,fog:!1,toneMapped:!1}));return s.renderOrder=-10,s}()),this.island=function(){let e=new U,t=function(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);if(!t)throw Error(`2D canvas is not available for the sand texture.`);let n=we(901);t.fillStyle=`#fbf2df`,t.fillRect(0,0,256,256);for(let e=0;e<5200;e+=1){let e=n()*256,r=n()*256;t.fillStyle=n()>.52?`rgba(255,255,255,${.18+n()*.22})`:`rgba(120,86,48,${.05+n()*.13})`;let i=.6+n()*1.3;t.fillRect(e,r,i,i)}for(let e=0;e<26;e+=1){let r=e/26*256+n()*6;t.beginPath();for(let n=0;n<=256;n+=4){let i=r+Math.sin(n*.055+e*1.7)*3.4+Math.sin(n*.12+e)*1.2;n===0?t.moveTo(n,i):t.lineTo(n,i)}t.strokeStyle=e%2==0?`rgba(110,80,45,0.10)`:`rgba(255,255,255,0.22)`,t.lineWidth=1+n()*1.2,t.stroke()}let r=new ed(e);return r.wrapS=xt,r.wrapT=xt,r.colorSpace=_i,r.anisotropy=4,r}(),n=function(){let e={positions:[],colors:[]},t=(e,t)=>{let n=t/128*Math.PI*2,r=e/22*_4(n),i=Math.cos(n)*r,a=Math.sin(n)*r;return new V(i,C4(i,a),a)},n=e=>{let t=hb(e.x,e.z),n=e.y;return n>1.2?t.lerp(mb,Math.min(.26,(n-1.2)*.11)):n<.35&&t.lerp(fb,(.35-n)*.4),t.lerp(new W(`#a8d266`),Math.max(0,1-n*2)*.15),t},r=new V(0,C4(0,0),0),i=hb(0,0);for(let a=0;a<128;a+=1){let o=t(1,a),s=t(1,(a+1)%128),c=n(o);cb(e,r,i),cb(e,s,c.clone().lerp(i,.25)),cb(e,o,c)}for(let r=1;r<22;r+=1)for(let i=0;i<128;i+=1){let a=(i+1)%128,o=t(r,i),s=t(r,a),c=t(r+1,i),l=t(r+1,a),u=n(o),d=n(s),f=n(c),p=n(l);cb(e,o,u),cb(e,s,d),cb(e,c,f),cb(e,s,d),cb(e,l,p),cb(e,c,f)}let a=lb(e,new nm({vertexColors:!0,roughness:.94,metalness:0,flatShading:!0}));return a.receiveShadow=!0,a}();e.add(n),e.add(function(e){let t=we(23),n={positions:[],colors:[],uvs:[]},r=sb,i=(e,t)=>{let n=t/r*Math.PI*2,i=e/7,a=_4(n),o=v4(n),s=a-.03+i*(o+.03)+Math.sin(n*9+i*2.4)*.06*i,c=Math.sin(n*15+i*26)*.012*Math.sin(i*Math.PI),l=y4(i)+c;return new V(Math.cos(n)*s,l,Math.sin(n)*s)},a=(e,n)=>{let i=n/r*Math.PI*2,a=e/7,o=y4(a),s=new W;a<.3?s.copy(gb).lerp(_b,a/.3):s.copy(_b).lerp(vb,(a-.3)/.7);let c=1-function(e,t,n){let r=ub((n-e)/(t-e));return r*r*(3-2*r)}(p4+.02,p4+.24,o);o<-.38?s.copy(bb).lerp(yb,.35):s.lerp(yb,c*.86);let l=.035*Math.sin(i*12+a*16),u={h:0,s:0,l:0};return s.getHSL(u),s.setHSL(u.h,u.s,ub(u.l+l+(t()-.5)*.025))};for(let e=0;e<7;e+=1)for(let t=0;t<r;t+=1){let o=(t+1)%r,s=i(e,t),c=i(e,o),l=i(e+1,t),u=i(e+1,o),d=a(e,t),f=a(e,o),p=a(e+1,t),m=a(e+1,o),h=t/r*34,g=o/r*34,_=e/7*2.4,v=(e+1)/7*2.4;cb(n,s,d,[h,_]),cb(n,c,f,[g,_]),cb(n,l,p,[h,v]),cb(n,c,f,[g,_]),cb(n,u,m,[g,v]),cb(n,l,p,[h,v])}let o=lb(n,new nm({vertexColors:!0,map:e,bumpMap:e,bumpScale:.6,roughness:.97,metalness:0,flatShading:!0}));return o.receiveShadow=!0,o}(t)),e.add(function(){let e={positions:[],colors:[]},t=sb,n=-(p4+.2)/-m4,r=-(p4-.02)/-m4,i=(e,i)=>{let a=i/t*Math.PI*2,o=n+e/3*(r-n),s=_4(a)-.03+o*(v4(a)+.03);return new V(Math.cos(a)*s,y4(o)+.022,Math.sin(a)*s)},a=new W(`#ffffff`);for(let n=0;n<3;n+=1)for(let r=0;r<t;r+=1){let o=(r+1)%t,s=i(n,r),c=i(n,o),l=i(n+1,r),u=i(n+1,o);cb(e,s,a),cb(e,c,a),cb(e,l,a),cb(e,c,a),cb(e,u,a),cb(e,l,a)}let o=lb(e,new nm({color:`#8a6c4c`,vertexColors:!0,roughness:.24,metalness:.05,transparent:!0,opacity:.34,depthWrite:!1,flatShading:!0}));return o.receiveShadow=!0,o.renderOrder=1,o}()),e.add(function(e){let t={positions:[],colors:[],uvs:[]},n=sb,r=new W(`#d8bd8c`),i=new W(`#8fb9a0`),a=new W(`#4d8f95`),o=(e,t)=>{let r=t/n*Math.PI*2,i=e/7,a=_4(r)+v4(r)+i*g4+Math.sin(r*11+i*3)*.12*i,o=y4(1)-h4*i**1.15;return new V(Math.cos(r)*a,o,Math.sin(r)*a)},s=e=>{let t=e/7,n=new W;return t<.35?n.copy(r).lerp(i,t/.35):n.copy(i).lerp(a,(t-.35)/.65),n};for(let e=0;e<7;e+=1)for(let r=0;r<n;r+=1){let i=(r+1)%n,a=o(e,r),c=o(e,i),l=o(e+1,r),u=o(e+1,i),d=s(e),f=s(e+1),p=r/n*40,m=i/n*40,h=e/7*4,g=(e+1)/7*4;cb(t,a,d,[p,h]),cb(t,c,d,[m,h]),cb(t,l,f,[p,g]),cb(t,c,d,[m,h]),cb(t,u,f,[m,g]),cb(t,l,f,[p,g])}let c=lb(t,new nm({vertexColors:!0,map:e,roughness:.96,metalness:0,flatShading:!0}));return c.receiveShadow=!0,c}(t)),e.add(function(){let e=new U,t=we(53),n=[new nm({color:`#c2bcae`,roughness:.95,flatShading:!0}),new nm({color:`#a8a79d`,roughness:.95,flatShading:!0}),new nm({color:`#8e9590`,roughness:.95,flatShading:!0}),new nm({color:`#b49a78`,roughness:.95,flatShading:!0}),new nm({color:`#77695f`,roughness:.95,flatShading:!0})];for(let r=0;r<34;r+=1){let i=r/34*Math.PI*2+t()*.2,a=x4(i)+t()*1.5-.35,o=.32+t()*.55,s=new K(new ld(o,0),n[Math.floor(t()*4)]);s.position.set(Math.cos(i)*a,p4+o*.12,Math.sin(i)*a),s.rotation.set(t()*2,t()*2,t()*2),s.scale.set(1.2+t()*.35,.72+t()*.4,1.1),s.castShadow=!0,e.add(s)}for(let r of[-.62,2.86])for(let i=0;i<11;i+=1){let a=r+(i/10-.5)*.42,o=i%3/2,s=_4(a)+v4(a)*(.45+o*.34)+t()*.25,c=y4(.45+o*.3),l=.65+t()*.75-o*.25,u=.65+t()*.55,d=new K(new ld(u,0),n[i%3+(o>.6?2:0)]);d.position.set(Math.cos(a)*s,c+l*.32,Math.sin(a)*s),d.scale.set(1.25,l/u,1.05),d.rotation.set((t()-.5)*.3,t()*Math.PI,(t()-.5)*.3),d.castShadow=!0,d.receiveShadow=!0,e.add(d)}let r=[n[1],n[3],n[2],n[4]];return[[-5.6,-3.1,1.25,.42,-.6],[-5.15,-3.45,1,.36,.4],[-4.75,-3.75,.72,.34,-.2],[-5.9,-4.4,.85,.3,.9],[-6.25,-2.5,.66,.3,.1],[-4.55,-2.65,.52,.24,1.4]].forEach(([t,n,i,a,o],s)=>{let c=new K(new ld(i,0),r[s%r.length]);c.position.set(t,C4(t,n)+a*.32,n),c.scale.set(1.25,a/i,1),c.rotation.set(.12*Math.sin(s),o,.1*Math.cos(s*2)),c.castShadow=!0,c.receiveShadow=!0,e.add(c)}),e}());let r=function(){let e=[];for(let t=1.5;t<24;t+=1.5)e.push(t);for(let t=24;t<80;t+=3.5)e.push(t);for(let t=80;t<200;t+=8)e.push(t);for(let t=200;t<=360;t+=20)e.push(t);let t=[],n=[],r=e.length;for(let n=0;n<r;n+=1){let r=e[n];for(let e=0;e<180;e+=1){let n=e/180*Math.PI*2;t.push(Math.cos(n)*r,0,Math.sin(n)*r)}}for(let e=0;e<r-1;e+=1)for(let t=0;t<180;t+=1){let r=(t+1)%180,i=e*180+t,a=e*180+r,o=(e+1)*180+t,s=(e+1)*180+r;n.push(i,a,o,a,s,o)}let i=new hl;i.setAttribute(`position`,new G(t,3)),i.setIndex(n),i.computeVertexNormals(),i.boundingSphere=new al(new V(0,p4,0),370);let a={uTime:{value:0},uSeaY:{value:p4},uSunDir:{value:new V(18,32,15).normalize()},uShallowColor:{value:new W(`#39d8d2`)},uMidColor:{value:new W(`#0e88c6`)},uDeepColor:{value:new W(`#0a4a8e`)},uSkyHorizon:{value:new W(`#b8efff`)},uSkyZenith:{value:new W(`#3aa9f0`)},uSunColor:{value:new W(`#fff2cf`).multiplyScalar(1.35)},uFogColor:{value:new W(`#b8efff`)},uFogNear:{value:105},uFogFar:{value:320}},o=new K(i,new em({uniforms:a,vertexShader:xb,fragmentShader:Sb,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));return o.frustumCulled=!1,o.renderOrder=-1,{mesh:o,update(e){a.uTime.value=e}}}();e.add(r.mesh);let i=function(){let e=new U,t=s3.map(([e,t])=>new V(e,C4(e,t)+.12,t)),n=o3,r=_4(n),i=v4(n),a=Math.min(1,-(p4+.12)/m4);t.push(new V(Math.cos(n)*(r+i*.28),y4(.28)+.08,Math.sin(n)*(r+i*.28)),new V(Math.cos(n)*(r+i*.5),y4(.5)+.06,Math.sin(n)*(r+i*.5)),new V(Math.cos(n)*(r+i*a+.05),p4+.02,Math.sin(n)*(r+i*a+.05)));let o=new yd(t),s=[],c=[];for(let e=0;e<=30;e+=1){let t=e/30,n=o.getPointAt(t),r=o.getTangentAt(t),i=new V(-r.z,0,r.x).normalize(),a=.72-t*.26;s.push(n.clone().addScaledVector(i,a)),c.push(n.clone().addScaledVector(i,-a))}let l={positions:[],colors:[]},u=new W(`#7fe6ff`),d=new W(`#3fc6f7`);for(let e=0;e<30;e+=1){let t=s[e],n=c[e],r=s[e+1],i=c[e+1];cb(l,t,u),cb(l,n,u),cb(l,r,d),cb(l,n,u),cb(l,i,u),cb(l,r,d)}let f=new nm({vertexColors:!0,color:`#ffffff`,emissive:`#1b7fd0`,emissiveIntensity:.4,roughness:.15,metalness:.08,transparent:!0,opacity:.94,side:2}),p=lb(l,f);p.receiveShadow=!0,e.add(p);let m=f.clone();m.vertexColors=!1,m.color.set(`#45cffb`);let h=C4(a3[0],a3[1])+.15,g=new K(new ad(1.78,22),new nm({color:`#e9d3a0`,roughness:.95,flatShading:!0}));g.rotation.x=-Math.PI/2,g.position.set(a3[0],h-.035,a3[1]),g.receiveShadow=!0,e.add(g);let _=new K(new ad(1.46,22),m);_.rotation.x=-Math.PI/2,_.position.set(a3[0],h,a3[1]),_.receiveShadow=!0,e.add(_);let v=new eu({color:`#ffffff`,transparent:!0,opacity:.85}),y=[];for(let t=0;t<10;t+=1){let t=new K(new pp(.12,0),v);t.scale.set(1.4,.3,.8),e.add(t),y.push(t)}return{group:e,curve:o,foam:y,material:f,pondMaterial:m,pondY:h}}();e.add(i.group);let a=_4(o3),o=new V(Math.cos(o3)*(a-.15),C4(Math.cos(o3)*(a-.15),Math.sin(o3)*(a-.15))+.1,Math.sin(o3)*(a-.15)),s=function(e,t){let n=new U,r=Math.max(.9,e.y-p4+.55),i=new hp(1.3,r,2,10);i.translate(0,-r/2,0);let a=i.attributes.position;for(let e=0;e<a.count;e+=1){let t=a.getY(e),n=Math.max(0,Math.min(1,-t/r));a.setZ(e,n**1.25*(.55+n*.35)),a.setX(e,a.getX(e)*(.82+n*.34))}i.computeVertexNormals();let o=function(){let e=document.createElement(`canvas`);e.width=64,e.height=128;let t=e.getContext(`2d`);if(!t)throw Error(`2D canvas is not available for the waterfall texture.`);let n=t.createLinearGradient(0,0,0,128);n.addColorStop(0,`#b9f2ff`),n.addColorStop(.45,`#5fd0ff`),n.addColorStop(1,`#e6fbff`),t.fillStyle=n,t.fillRect(0,0,64,128),t.fillStyle=`rgba(255,255,255,0.75)`;for(let e=0;e<10;e+=1){let n=e*29%60,r=2+e%3,i=30+e*37%60;t.fillRect(n,e*23%128,r,i)}let r=new ed(e);return r.wrapS=xt,r.wrapT=xt,r.repeat.set(1,1.6),r.colorSpace=_i,r}(),s=new K(i,new eu({map:o,transparent:!0,opacity:.95,side:2,toneMapped:!1}));s.rotation.y=Math.atan2(Math.cos(t),Math.sin(t)),s.position.set(e.x,e.y+.18,e.z),n.add(s);let c=new eu({color:`#ffffff`,transparent:!0,opacity:.85,toneMapped:!1}),l=[],u=Math.cos(t),d=Math.sin(t),f=x4(t);for(let e=0;e<7;e+=1){let t=new K(new pp(.34+e%3*.15,1),c),r=f+.35+e%3*.34,i=new V(u*r+Math.sin(e*2.3)*.5,p4+.22+e%2*.2,d*r+Math.cos(e*1.7)*.5);t.position.copy(i),n.add(t),l.push({mesh:t,base:i,phase:e*1.3})}return{group:n,mist:l,texture:o}}(o,o3);e.add(s.group);let c=function(){let e=new U,t=[],n=[[-24.5,5.6,7.5,1.15],[23.5,4.8,-10.5,.95],[10.5,6.2,21.5,.75],[-12.5,5.2,-22,.85]],r=new nm({color:`#9a7a58`,roughness:.95,flatShading:!0}),i=new nm({color:`#7f6350`,roughness:.95,flatShading:!0}),a=new nm({color:`#6ad24c`,roughness:.95,flatShading:!0});for(let[o,s,c,l]of n){let n=new U,u=new K(new ld(.95,0),r);u.scale.set(l,l*1.35,l),u.position.y=-.55*l,u.castShadow=!0;let d=new K(new sd(.62*l,1.1*l,7),i);d.rotation.x=Math.PI,d.position.y=-1.5*l;let f=new K(new od(.78*l,.66*l,.22*l,9),a);if(f.position.y=.74*l,f.receiveShadow=!0,n.add(u,d,f),l>.8){let e=new K(new od(.07,.1,.4,6),new nm({color:`#8a5a33`,roughness:.9,flatShading:!0}));e.position.set(.1,+l,0);let t=new K(new sd(.38*l,.7*l,7),new nm({color:`#3fa33c`,roughness:.9,flatShading:!0}));t.position.set(.1,1.5*l,0);let r=new K(new sd(.27*l,.55*l,7),new nm({color:`#69d14e`,roughness:.9,flatShading:!0}));r.position.set(.1,1.95*l,0),t.castShadow=!0,n.add(e,t,r)}n.position.set(o,s,c),e.add(n),t.push({group:n,baseY:s,phase:o*.3})}return{group:e,rocks:t}}();e.add(c.group);let l=function(){let e=new U,t=new K(new od(.55,.34,2,6,1,!1,0,Math.PI),new nm({color:`#c9483c`,roughness:.7,flatShading:!0}));t.rotation.z=Math.PI/2,t.rotation.y=Math.PI/2,t.scale.set(1,1,.62),t.position.y=.2,t.castShadow=!0;let n=new K(new id(1.7,.1,.62),new nm({color:`#f4e3c0`,roughness:.8,flatShading:!0}));n.position.y=.28;let r=new K(new od(.045,.055,1.75,6),new nm({color:`#8a5a33`,roughness:.8,flatShading:!0}));r.position.set(.1,1.15,0);let i=new sf;i.moveTo(0,0),i.lineTo(0,1.45),i.lineTo(.95,.08),i.closePath();let a=new K(new _p(i),new nm({color:`#ffffff`,roughness:.85,side:2,flatShading:!0}));a.position.set(.16,.45,.02);let o=new K(new _p(i),new nm({color:`#ffd23f`,roughness:.85,side:2,flatShading:!0}));return o.scale.set(.55,.7,.55),o.position.set(.04,.5,-.02),o.rotation.y=Math.PI,e.add(t,n,r,a,o),e.scale.setScalar(1.15),e.position.set(8.6,p4+.02,20.4),e.rotation.y=.55,{group:e,baseY:p4+.02}}();e.add(l.group),e.add(function(){let e=new U,t=we(71),n=new nm({color:`#b5793f`,roughness:.85,flatShading:!0}),r=new nm({color:`#8a5a31`,roughness:.9,flatShading:!0}),i=(e,t)=>{let n=Math.atan2(t,e),r=Math.hypot(e,t),i=_4(n),a;return a=r<=i?C4(e,t):y4(Math.min(1,(r-i)/v4(n))),Math.max(a,p4+.34)+.08};for(let a=0;a<12;a+=1){let o=13.2+a*.62,s=i(0,o),c=new K(new id(1.75+(t()-.5)*.12,.11,.5),a%3==0?r:n);c.position.set((t()-.5)*.08,s-a*.008,o),c.rotation.y=(t()-.5)*.05,c.castShadow=!0,c.receiveShadow=!0,e.add(c)}for(let t of[14.2,16.6,19]){let n=i(0,t);for(let i of[-.86,.86]){let a=new K(new od(.09,.11,2.9,6),r);a.position.set(i,n-1.35,t),a.castShadow=!0,e.add(a)}}return e}());let u=new nm({color:`#a9a196`,roughness:.95,flatShading:!0});for(let[t,n,r]of[[-1.65,.6,.3],[1.55,-.65,.24],[1,1.35,.19],[-1,-1.3,.17]]){let i=new K(new ld(r,0),u);i.position.set(a3[0]+t,C4(a3[0]+t,a3[1]+n)+r*.4,a3[1]+n),i.castShadow=!0,e.add(i)}let d=[];for(let t=0;t<3;t+=1){let t=new K(new gp(.8,.92,26),new eu({color:`#ffffff`,transparent:!0,opacity:.4,side:2,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.set(a3[0],i.pondY+.02,a3[1]),e.add(t),d.push(t)}let f=new nm({color:`#3fb65a`,roughness:.7,flatShading:!0}),p=new nm({color:`#ff9ec4`,roughness:.6,flatShading:!0});for(let[t,n,r]of[[.86,.34,.26],[-.72,.72,.2]]){let a=new K(new ad(r,8),f);a.rotation.x=-Math.PI/2,a.position.set(a3[0]+t,i.pondY+.025,a3[1]+n),e.add(a);let o=new K(new pp(r*.32,0),p);o.position.set(a3[0]+t+r*.3,i.pondY+.07,a3[1]+n+r*.2),e.add(o)}return{group:e,pickGround:n,waterfallPoint:new V(o.x,o.y-1,o.z),update(e,t){s.texture.offset.y-=e*1.15,r.update(t);for(let e=0;e<i.foam.length;e+=1){let n=i.foam[e],r=(t*.07+e/i.foam.length)%1,a=i.curve.getPointAt(r);n.position.set(a.x+Math.sin(e*2.1+t*.6)*.2,a.y+.06,a.z+Math.cos(e*1.7+t*.5)*.2)}for(let e of s.mist){let n=1+Math.sin(t*1.6+e.phase)*.16;e.mesh.scale.set(n*1.2,n*.8,n),e.mesh.position.set(e.base.x+Math.sin(t*.9+e.phase)*.18,e.base.y+Math.sin(t*1.3+e.phase)*.2,e.base.z+Math.cos(t*.8+e.phase)*.18)}for(let e of c.rocks)e.group.position.y=e.baseY+Math.sin(t*.7+e.phase)*.35,e.group.rotation.y=t*.08+e.phase;l.group.position.y=l.baseY+Math.sin(t*1.1)*.11,l.group.rotation.z=Math.sin(t*.9)*.06,l.group.rotation.x=Math.cos(t*.8)*.045;let n=.36+Math.sin(t*1.3)*.1;i.material.emissiveIntensity=n,i.pondMaterial.emissiveIntensity=n+.05;for(let e=0;e<d.length;e+=1){let n=(t*.28+e/d.length)%1,r=d[e];r.scale.setScalar(.3+n*1.25),r.material.opacity=.5*(1-n)}}}}(),this.scene.add(this.island.group),this.clouds=function(){let e=new U,t=we(42),n=new nm({color:`#ffffff`,roughness:1,metalness:0,emissive:`#f2faff`,emissiveIntensity:.5,flatShading:!1}),r=new nm({color:`#e6f3fd`,roughness:1,metalness:0,emissive:`#cfe9fc`,emissiveIntensity:.42,flatShading:!1}),i=new pp(1,2),a=e=>{let a=new U,o=6+Math.floor(t()*4);for(let s=0;s<o;s+=1){let c=new K(i,s%3==0?r:n),l=1-Math.abs(s-(o-1)/2)/Math.max(1,(o-1)/2),u=(.5+t()*.35+l*.25)*e;c.scale.set(u*1.55,u*.62,+u),c.position.set((s-(o-1)/2)*.95*e+(t()-.5)*.35*e,(t()-.5)*.16*e+l*.14*e,(t()-.5)*.45*e),c.rotation.y=t()*Math.PI,a.add(c)}let s=new K(i,r);return s.scale.set((o-1)*.52*e+e*.55,e*.2,e*.52),s.position.y=-.26*e,a.add(s),a},o=[],s=(n,r,i,s,c)=>{let l=a(s);l.position.set(Math.cos(n)*r,i,Math.sin(n)*r),l.rotation.y=t()*Math.PI*2,e.add(l),o.push({cloud:l,angle:n,radius:r,baseY:i,phase:t()*Math.PI*2,bob:.22+t()*.3,drift:c})},c=ab+Math.PI;for(let e of[-2.2,-1.78,-1.36,-.94,-.5,-.05,.4,.85,1.28,1.7,2.12])s(c+e+(t()-.5)*.08,25+t()*11,4.8+t()*4.4,1.45+t()*.95,.004+t()*.004);for(let e=0;e<10;e+=1)s(e/10*Math.PI*2+t()*.22,78+t()*42,8+t()*4.5,2.9+t()*1.5,.002+t()*.002);return{group:e,update(e,t){for(let n of o)n.angle+=e*n.drift,n.cloud.position.set(Math.cos(n.angle)*n.radius,n.baseY+Math.sin(t*.35+n.phase)*n.bob,Math.sin(n.angle)*n.radius)}}}(),this.scene.add(this.clouds.group),this.decorations=function(){let e=new U,t=we(2024),n={trunk:X(`#8a5a33`),trunkLight:X(`#a66c3e`),leaf:X(`#4fc043`),leafDark:X(`#2f9a3a`),leafDeep:X(`#257f38`),leafLight:X(`#83dd58`),leafSun:X(`#a9eb6a`),blossom:X(`#ff9ec4`),blossomLight:X(`#ffc2dc`),blossomDark:X(`#f27eac`),rockA:X(`#bcb5a8`),rockB:X(`#9fa49b`),rockC:X(`#8c918c`),rockWarm:X(`#b39a7c`),pathA:X(`#f7e7c0`),pathB:X(`#edd8a7`),post:X(Y.woodDark)},r=[],i=[],a=(e,r)=>{let i=new U,a=new K(new od(.13,.21,.95,7),n.trunk);a.position.y=.48,a.castShadow=!0,i.add(a);let o=[[n.leafDark,n.leaf,n.leafLight],[n.leafDeep,n.leafDark,n.leaf],[n.leaf,n.leafLight,n.leafSun]][r%3];return[[.98,1.15,1],[.8,1.05,1.52],[.62,.95,2.02],[.44,.82,2.48],[.26,.68,2.9]].forEach(([e,t,n],r)=>{let a=new K(new sd(e,t,8),o[r%3]);a.position.y=n,a.rotation.y=r*.4,a.castShadow=!0,a.receiveShadow=!0,i.add(a)}),i.scale.setScalar(e),i.rotation.y=t()*Math.PI,i},o=(e,r)=>{let i=new U,a=new K(new od(.14,.24,1.05,7),r%2==0?n.trunk:n.trunkLight);a.position.y=.52,a.castShadow=!0,i.add(a);let o=[[.86,1.42,0,0,n.leaf],[.62,1.98,.32,.18,n.leafLight],[.55,1.15,-.48,.24,n.leafDark],[.5,1.62,.46,-.34,n.leafLight],[.4,1.86,-.22,-.35,n.leafSun],[.34,1.32,.1,.52,n.leaf]];for(let[e,t,n,r,a]of o){let o=new K(new pp(e,0),a);o.position.set(n,t,r),o.castShadow=!0,o.receiveShadow=!0,i.add(o)}return i.scale.setScalar(e),i.rotation.y=t()*Math.PI,i},s=e=>{let r=new U,i=new K(new od(.12,.2,1,7),n.trunk);i.position.y=.5,i.rotation.z=.06,i.castShadow=!0,r.add(i);let a=[[.78,1.42,0,0,n.blossom],[.55,1.95,.3,.12,n.blossomLight],[.5,1.2,-.42,.2,n.blossomDark],[.44,1.62,.4,-.3,n.blossomLight],[.32,1.8,-.15,-.3,n.blossom]];for(let[e,t,n,i,o]of a){let a=new K(new pp(e,0),o);a.position.set(n,t,i),a.castShadow=!0,a.receiveShadow=!0,r.add(a)}return r.scale.setScalar(e),r.rotation.y=t()*Math.PI,r},c=e=>{let r=new U,i=new K(new od(.07,.1,.6,6),n.trunk);i.position.y=.3,i.castShadow=!0;let a=new K(new pp(.42,0),n.leafLight);a.position.y=.86,a.castShadow=!0;let o=new K(new pp(.3,0),n.leaf);return o.position.set(.26,.68,.12),o.castShadow=!0,r.add(i,a,o),r.scale.setScalar(e),r.rotation.y=t()*Math.PI,r},l=(t,n,l,u)=>{r.push(t);let d=n===`pine`?a(l,u):n===`round`?o(l,u):n===`blossom`?s(l):c(l);d.position.set(t.x,C4(t.x,t.z)-.04,t.z),e.add(d);let f=n===`pine`?.72:n===`sapling`?.34:.68;i.push({x:t.x,z:t.z,r:f*l,label:`tree`})};for(let e=0;e<11;e+=1){let n=e/11*Math.PI*2+.35+(t()-.5)*.22,i=3+Math.floor(t()*2),a=e%4==1?[`pine`,`blossom`,`pine`,`sapling`]:[`pine`,`pine`,`round`,`round`,`sapling`];for(let o=0;o<i;o+=1){let s=n+(o-(i-1)/2)*.075+(t()-.5)*.05,c=9+t()*3+o%2*.6,u=Math.cos(s)*c,d=Math.sin(s)*c;if(Math.hypot(u,d)>_4(Math.atan2(d,u))-1.15||d3(u,d,1.4)||r.some(e=>Math.hypot(e.x-u,e.z-d)<1.55))continue;let f=a[o%a.length],p=f===`sapling`?.8+t()*.5:.8+t()*.55;l({x:u,z:d},f,p,e+o)}}for(let e=0;e<44&&r.length<58;e+=1){let n=ob(t,5.4,12.4,1.35,r,1.55);if(!n)continue;let i=t(),a=i<.45?`pine`:i<.78?`round`:i<.93?`blossom`:`sapling`;l(n,a,a===`sapling`?.85+t()*.5:.72+t()*.5,e)}for(let r=0;r<18;r+=1){let r=ob(t,2.6,13.3,.55);if(!r)continue;let a=1+Math.floor(t()*3),o=[n.rockA,n.rockB,n.rockC,n.rockWarm];for(let n=0;n<a;n+=1){let a=(.22+t()*.32)*(n===0?1:.62),s=r.x+(n===0?0:(t()-.5)*.85),c=r.z+(n===0?0:(t()-.5)*.85),l=new K(new ld(a,0),o[Math.floor(t()*o.length)]);l.position.set(s,C4(s,c)+a*.35,c),l.rotation.set(t()*3,t()*3,t()*3),l.scale.y=.72+t()*.3,l.castShadow=!0,l.receiveShadow=!0,e.add(l),n===0&&i.push({x:s,z:c,r:a+.12,label:`rock`})}}for(let r=0;r<24;r+=1){let a=ob(t,2.2,12.8,.7);if(!a)continue;let o=new U,s=.3+t()*.24,c=[n.leaf,n.leafDark,n.leafLight,n.leafDeep];for(let e=0;e<4;e+=1){let t=new K(new pp(s*(e===0?1.1:.8),0),c[(e+r)%c.length]);t.position.set((e-1.5)*s*.62,s*(e===0?.62:.46),e%2*.16),t.scale.y=.8,t.castShadow=!0,t.receiveShadow=!0,o.add(t)}o.position.set(a.x,C4(a.x,a.z),a.z),o.rotation.y=t()*Math.PI,e.add(o),i.push({x:a.x,z:a.z,r:.4,label:`bush`})}{let n=[],r=[],i=[new W(`#3e9f37`),new W(`#58c446`),new W(`#7dd855`),new W(`#a2e465`)],a=(e,t,i,a,o,s)=>{let c=C4(e,t)+.01,l=Math.cos(i),u=Math.sin(i),d=e+l*o,f=t+u*o,p=e+Math.cos(i+.5)*.12,m=t+Math.sin(i+.5)*.12,h=e-Math.cos(i-.4)*.1,g=t-Math.sin(i-.4)*.1,_=e-u*0,v=t+l*0,y=[d,c,f],b=[e-l*o,c,t-u*o],x=[_+(p-h)*.5,c+a,v+(m-g)*.5];n.push(...y,...b,...x);for(let e=0;e<3;e+=1)r.push(s.r,s.g,s.b)};for(let e=0;e<110;e+=1){let e=t()*Math.PI*2,n=_4(e)-.6,r=1.2+Math.sqrt(t())*(n-1.2),o=Math.cos(e)*r,s=Math.sin(e)*r,c=3+Math.floor(t()*3);for(let e=0;e<c;e+=1)a(o+(t()-.5)*.45,s+(t()-.5)*.45,t()*Math.PI,.16+t()*.16,.04+t()*.03,i[Math.floor(t()*i.length)])}let o=new hl;o.setAttribute(`position`,new G(n,3)),o.setAttribute(`color`,new G(r,3)),o.computeVertexNormals();let s=new K(o,new nm({vertexColors:!0,roughness:1,side:2,flatShading:!0}));s.receiveShadow=!0,e.add(s)}let u=[Y.pink,Y.gold,`#ffffff`,Y.purple,Y.orange,`#ff7ab8`,`#7bd8ff`],d=(e,r)=>{for(let i=0;i<r;i+=1){let r=ob(t,1.8,13.2,.45);if(!r)continue;let i=1+Math.floor(t()*3);for(let a=0;a<i;a+=1){let i=r.x+(a===0?0:(t()-.5)*.5),o=r.z+(a===0?0:(t()-.5)*.5),s=.18+t()*.16,c=new K(new od(.02,.025,s,5),n.leafDark);c.position.set(i,C4(i,o)+s/2,o);let l=new K(new pp(.1+t()*.045,0),X(u[Math.floor(t()*u.length)]));l.position.set(i,C4(i,o)+s+.05,o),l.castShadow=!0,e.add(c,l)}}},f=new U;d(f,26),e.add(f);let p=new U;d(p,20);for(let e=0;e<7;e+=1){let n=ob(t,2.4,12.4,.5);if(!n)continue;let r=new K(new od(.05,.06,.16,6),X(`#fff4e3`));r.position.set(n.x,C4(n.x,n.z)+.08,n.z);let i=new K(new sd(.16,.13,8),X(e%2==0?Y.red:Y.orange));i.position.set(n.x,C4(n.x,n.z)+.21,n.z),p.add(r,i)}e.add(p);let m=new U;d(m,22),e.add(m);let h=new U,g=(e,n,r,i)=>{let a=new K(new od(r,r*.94,.09,8),i);a.position.set(e,C4(e,n)+.035,n),a.rotation.y=t()*Math.PI,a.receiveShadow=!0,h.add(a)},_=[];for(let e=0;e<c3.length-1;e+=1){let t=c3[e],n=c3[e+1],r=Math.hypot(n[0]-t[0],n[1]-t[1]),i=Math.max(1,Math.round(r/.58));for(let e=0;e<i;e+=1){let r=e/i;_.push({x:t[0]+(n[0]-t[0])*r,z:t[1]+(n[1]-t[1])*r})}}let v=c3[c3.length-1];_.push({x:v[0],z:v[1]}),_.forEach((e,r)=>{let i=r%2==0?.27:-.27;g(e.x+i+(t()-.5)*.1,e.z,.32+t()*.14,r%2==0?n.pathA:n.pathB)});for(let e=0;e<12;e+=1){let r=e/12*Math.PI*2+.26;g(Math.cos(r)*2.45,1.4+Math.sin(r)*2.45,.28+t()*.1,e%2==0?n.pathA:n.pathB)}e.add(h);let y=new U,b=s6(`#ffdf8a`,1.35);for(let e of[3.4,5.8,8.2])for(let t of[-1.18,1.18]){let r=C4(t,e),i=new K(new od(.055,.075,1.15,6),n.post);i.position.set(t,r+.57,e),i.castShadow=!0;let a=new K(new vp(.15,8,6),b);a.position.set(t,r+1.24,e);let o=new K(new sd(.17,.14,6),n.post);o.position.set(t,r+1.42,e),y.add(i,a,o)}e.add(y);let x=new U,S=[Y.roofBlue,Y.roofRed,Y.roofTeal,Y.gold];[[-2.1,6.6],[2.1,6.6],[-2.4,.2],[2.4,.2]].forEach(([e,t],r)=>{let i=C4(e,t),a=new K(new od(.05,.07,2.2,6),n.trunk);a.position.set(e,i+1.1,t),a.castShadow=!0;let o=Z(.72,.07,.07,Y.woodDark,e+.3,i+2.12,t),s=Z(.46,.9,.05,S[r%S.length],e+.45,i+1.65,t);x.add(a,o,s)}),e.add(x);let C=new U,w=[],T=s6(`#ffe38a`,1.5);for(let e=0;e<9;e+=1){let t=e/9*Math.PI*2+.3,n=17+e%3*.8,r=new K(new pp(.24,1),T),i=3.2+e%4*1.05;r.position.set(Math.cos(t)*n,i,Math.sin(t)*n),C.add(r),w.push({mesh:r,baseY:i,phase:e*1.1})}e.add(C);let E=e=>{p.visible=e>=2,y.visible=e>=3,m.visible=e>=3,x.visible=e>=5,C.visible=e>=7};return E(1),{group:e,blockers:i,setLevel:E,update(e,t){if(C.visible)for(let e of w)e.mesh.position.y=e.baseY+Math.sin(t*.9+e.phase)*.3,e.mesh.rotation.y=t*.4+e.phase}}}(),this.scene.add(this.decorations.group),this.questActors=function(){let e=new U,t=[],n=[],r=new Set,i=C4(E4.x,E4.z),a=function(){let e=new U;e.add(Q(.25,.34,.72,Y.roofTeal,0,.72,0,8)),e.add(Q(.3,.3,.1,Y.woodDark,0,.42,0,8)),e.add(Q(.09,.1,.42,`#4b6b8f`,-.14,.21,0,6)),e.add(Q(.09,.1,.42,`#4b6b8f`,.14,.21,0,6));for(let t of[-.34,.34]){let n=Q(.07,.08,.46,Y.roofTeal,t,.86,.02,6);n.rotation.z=t<0?-.55:.55,e.add(n),e.add($(.08,`#ffd9b0`,t*1.28,1.04,.02,0))}e.add($(.24,`#ffd9b0`,0,1.33,0,1)),e.add($(.045,`#22314f`,-.09,1.37,.2,0)),e.add($(.045,`#22314f`,.09,1.37,.2,0)),e.add(Z(.16,.04,.04,Y.roofRedDark,0,1.24,.23)),e.add(Q(.36,.36,.06,Y.gold,0,1.55,0,10)),e.add(l6(.22,.26,Y.gold,0,1.7,0,8)),e.add(Q(.24,.24,.07,Y.roofTeal,0,1.6,0,8)),s8(e);let t=new U,n=new K(new mp(.2,0),s6(Y.gold,1.15));n.scale.set(.85,1.35,.85),n.castShadow=!1;let r=new K(new gp(.5,.6,20),new eu({color:`#ffe27a`,transparent:!0,opacity:.6,side:2,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=-1.5,t.add(n,r),t.position.set(0,2.35,0),t.visible=!1,e.add(t),{group:e,marker:t}}();a.group.position.set(E4.x,i,E4.z),a.group.rotation.y=Math.atan2(-E4.x,6-E4.z)*.35,a.group.userData.questTarget={type:`interact`,targetId:w4},e.add(a.group),t.push(a.group),n.push({object:a.marker,targetId:w4,float:a.marker,baseY:2.35,phase:0});let o=[`#6fe3ff`,`#b78cff`,`#ffd86b`],s=[],c=[];e3.forEach(r=>{let i=function(e,t){let n=new U,r=new K(new ld(.34,0),X(`#9b9184`));r.position.y=.14,r.scale.y=.6,n.add(r);let i=d6(.24,t,0,.62,0);i.scale.set(.8,1.55,.8),n.add(i);let a=d6(.13,t,.24,.36,.12);a.rotation.z=-.3,n.add(a),s8(n);let o=new K(new gp(.5,.64,20),new eu({color:`#a8f4ff`,transparent:!0,opacity:.75,side:2,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=.07,o.visible=!1,n.add(o),n.userData.questTarget={type:`collect`,targetId:T4,crystalIndex:e},{group:n,shard:i,ring:o}}(r.index,o[r.index%o.length]),a=C4(r.x,r.z);i.group.position.set(r.x,a,r.z),e.add(i.group),t.push(i.group),s[r.index]=i.group,c[r.index]=!1,n.push({object:i.ring,targetId:T4,crystalIndex:r.index}),i.group.userData.crystalBaseY=a,i.group.userData.crystalShard=i.shard,i.group.userData.crystalPhase=r.index*1.7});for(let t of t3){let r=c8(t.id,t.radius),i=C4(t.x,t.z);r.marker.position.set(t.x,i,t.z),e.add(r.marker),n.push({object:r.marker,targetId:t.id,float:r.marker.children[1],baseY:1.45,phase:t.x})}let l=function(){let e=new U;e.add(Q(.22,.3,.62,Y.roofBlue,0,.64,0,8)),e.add(Q(.27,.27,.09,Y.gold,0,.38,0,8)),e.add(Q(.085,.095,.38,`#3f4c66`,-.12,.19,0,6)),e.add(Q(.085,.095,.38,`#3f4c66`,.12,.19,0,6));for(let t of[-.3,.3]){let n=Q(.06,.07,.4,Y.roofBlue,t,.76,0,6);n.rotation.z=t<0?-.45:.45,e.add(n)}return e.add($(.21,`#ffd9b0`,0,1.17,0,1)),e.add($(.04,`#22314f`,-.08,1.2,.18,0)),e.add($(.04,`#22314f`,.08,1.2,.18,0)),e.add(Q(.26,.26,.05,Y.roofRed,0,1.35,0,8)),e.add(l6(.18,.2,Y.roofRed,0,1.47,0,8)),e.add(Z(.3,.34,.16,Y.wood,0,.78,-.26)),s8(e),e}();l.position.set(o8.x,C4(o8.x,o8.z),o8.z),e.add(l);let u=()=>{for(let e of n){let t=r.has(e.targetId);e.crystalIndex===void 0?e.object.visible=t:e.object.visible=t&&!c[e.crystalIndex]}},d=e=>{let t=s[e];t&&!c[e]&&(c[e]=!0,t.visible=!1,u())};return{group:e,pickRoots:t,avatar:l,setMarkers(e){r.clear();for(let t of e)r.add(t);u()},setCollectedCrystals(e){let t=Math.max(0,Math.min(s.length,Math.floor(e))),n=c.filter(Boolean).length;if(n===t)return;if(n>t)for(let e=0;e<s.length;e+=1)c[e]=!1,s[e].visible=!0;let r=t-c.filter(Boolean).length;for(let e=0;e<s.length&&r>0;e+=1)c[e]||(c[e]=!0,s[e].visible=!1,--r);u()},collectCrystal(e){d(e)},isCrystalCollected(e){return c[e]===!0},collectedCount(){return c.filter(Boolean).length},projectTarget(e){if(e===`island-guide`)return{x:E4.x,z:E4.z,y:1.3};let t=/^crystal-(\d+)$/.exec(e);if(t){let e=Number(t[1]),n=e3.find(t=>t.index===e);return!n||c[e]?null:{x:n.x,z:n.z,y:.75}}let n=t3.find(t=>t.id===e);return n?{x:n.x,z:n.z,y:.2}:null},update(e){for(let t of n)if(t.object.visible){if(t.float&&t.baseY!==void 0){let n=t.float===t.object?0:t.baseY;t.float.position.y=n+Math.sin(e*1.9+(t.phase??0))*.12,t.float!==t.object&&(t.float.rotation.y=e*.9)}if(t.targetId===`island-guide`&&t.float===t.object){let n=t.object.children[0];n&&(n.rotation.y=e*1.2)}}for(let t=0;t<s.length;t+=1){let n=s[t];if(!n||!n.visible)continue;let r=n.userData.crystalShard,i=n.userData.crystalBaseY,a=n.userData.crystalPhase;i!==void 0&&a!==void 0&&(n.position.y=i+Math.sin(e*1.4+a)*.04),r&&(r.rotation.y=e*.8+(a??0))}}}}(),this.scene.add(this.questActors.group),this.placeAvatar(!1,0),this.zones=function(){let e=new U,t={orchard:g6,crystal:_6,islets:v6,festival:y6},n=m6.map(n=>{let r=t[n.id]();return r.group.visible=!1,r.group.scale.setScalar(.01),e.add(r.group),{def:n,group:r.group,revealed:!1,anim:0,tick:r.tick}}),r=(e,t)=>{let r=[];for(let i of n)i.revealed||e<i.def.unlockLevel||(i.revealed=!0,i.group.visible=!0,t?(i.group.scale.setScalar(1),i.anim=1):(i.group.scale.setScalar(.01),i.anim=0,r.push(i.def.name)));return r};return r(1,!0),{group:e,setLevel:r,update(e,t){for(let r of n)if(r.revealed){if(r.anim<1){r.anim=Math.min(1,r.anim+e/.9);let t=r.anim,n=1+2.70158*(t-1)**3+1.70158*(t-1)**2;r.group.scale.setScalar(Math.max(.01,n))}r.tick?.(t,e)}}}}(),this.scene.add(this.zones.group),this.wildlife=function(){let e=new U,t=[],n=[],r=new id(.75,.05,.34);r.translate(.36,0,0);let i=X(`#ffffff`,{roughness:.6}),a=X(`#ffb02e`,{roughness:.5});for(let n=0;n<7;n+=1){let o=new U,s=new K(new sd(.12,.62,5),i);s.rotation.x=Math.PI/2,s.castShadow=!1;let c=new K(new sd(.05,.16,4),a);c.rotation.x=Math.PI/2,c.position.z=.36;let l=new K(r,i);l.position.set(.02,.02,.02);let u=new K(r,i);u.position.set(-.02,.02,.02),u.rotation.y=Math.PI,o.add(s,c,l,u),o.scale.setScalar(.72),e.add(o),t.push({group:o,leftWing:l,rightWing:u,angle:n/7*Math.PI*2,radius:16.5+n%3*1.8,height:8.6+n%4*.9,speed:.16+n%2*.05,phase:n*1.3})}let o=[[-4,4.6],[-9.9,-7.2],[4.8,9],[-7.4,6.2],[4.6,-.6],[-10.2,-.6]],s=new id(.2,.02,.26);s.translate(.1,0,0);let c=[`#ffd23f`,`#ff93b6`,`#8bd3ff`,`#c7a1ff`,`#ffb04a`,`#7bf0b0`];return o.forEach(([t,r],i)=>{let a=new U,o=X(c[i%c.length],{emissive:c[i%c.length],emissiveIntensity:.25,side:2}),l=new K(s,o),u=new K(s,o);u.rotation.y=Math.PI;let d=new K(new od(.025,.025,.22,5),X(`#3b3148`));d.rotation.x=Math.PI/2,a.add(l,u,d),e.add(a),n.push({group:a,leftWing:l,rightWing:u,center:new V(t,1.45+i%2*.35,r),radius:.9+i%3*.35,phase:i*1.9,speed:.75+i%3*.22})}),{group:e,update(e,r){for(let e of t){let t=e.angle+r*e.speed;e.group.position.set(Math.cos(t)*e.radius,e.height+Math.sin(r*.9+e.phase)*.5,Math.sin(t)*e.radius),e.group.rotation.y=-t;let n=Math.sin(r*7+e.phase)*.55;e.leftWing.rotation.z=n,e.rightWing.rotation.z=n}for(let e of n){let t=e.phase+r*e.speed;e.group.position.set(e.center.x+Math.cos(t)*e.radius,e.center.y+Math.sin(r*1.9+e.phase)*.22,e.center.z+Math.sin(t*1.3)*e.radius*.8),e.group.rotation.y=-t+Math.PI/2;let n=.35+Math.sin(r*16+e.phase)*.55;e.leftWing.rotation.z=n,e.rightWing.rotation.z=-n}}}}(),this.scene.add(this.wildlife.group);for(let e of Object.keys(r3)){let t=r3[e],n=e8(e,1);n.position.set(t.x,C4(t.x,t.z),t.z),n.rotation.y=t.rotY,this.scene.add(n),this.fixedModels.push(n),e===`castle`&&(n.userData.buildingId=`castle`,this.castleModel=n,this.castleLevel=1,this.pickRoots.push(n))}this.views=c4.map(e=>new a8(e,(e,t)=>this.particles.burst(e,t)));for(let e of this.views)this.scene.add(e.root),this.viewsById.set(e.def.id,e),this.pickRoots.push(e.root);this.scene.add(this.decorGroup),this.scene.add(this.placement.group),this.scene.add(this.particles.group),e.addEventListener(`pointermove`,this.onPointerMove),e.addEventListener(`pointerleave`,this.onPointerLeave),e.addEventListener(`pointerdown`,this.onPointerDown),e.addEventListener(`pointerup`,this.onPointerUp),e.addEventListener(`contextmenu`,this.onContextMenu),this.resize()}resize(){let e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(e,t,!1),this.islandCamera.resize(e,t)}get isPlacing(){return this.placementDef!==null}getBlockers(){return this.decorations.blockers}setBuilding(e,t,n,r){let i=this.viewsById.get(e);i?i.setBuilding(t,n,r):console.warn(`No building view found for "${e}".`)}setMarkerEnabled(e,t){this.viewsById.get(e)?.setMarkerEnabled(t)}setCastleLevel(e,t){let n=Math.min(3,Math.max(1,Math.round(e)));if(n===this.castleLevel&&this.castleModel)return;this.castleLevel=n;let r=r3.castle,i=e8(`castle`,n);if(i.position.set(r.x,C4(r.x,r.z),r.z),i.rotation.y=r.rotY,i.userData.buildingId=`castle`,this.castleModel){this.scene.remove(this.castleModel),this.disposeGroup(this.castleModel);let e=this.pickRoots.indexOf(this.castleModel);e>=0&&(this.pickRoots[e]=i);let t=this.fixedModels.indexOf(this.castleModel);t>=0&&(this.fixedModels[t]=i)}else this.fixedModels.push(i),this.pickRoots.push(i);this.scene.add(i),this.castleModel=i,this.castleAnim=null,t&&(i.scale.setScalar(.01),this.castleAnim={time:0,duration:.8},this.particles.burst(new V(r.x,4.2,r.z-.4),`sparkle`),n>=3&&this.particles.burst(new V(r.x,5.6,r.z-.4),`confetti`))}setStudentLevel(e,t=!1){return(e!==this.decorLevel||t)&&(this.decorLevel=e,this.decorations.setLevel(e)),t?[]:this.zones.setLevel(e,!1)}restoreZones(e){this.decorLevel=e,this.decorations.setLevel(e),this.zones.setLevel(e,!0)}addDecor(e,t,n){let r=t8(e),i=C4(t.x,t.z);r.position.set(t.x,i,t.z),r.rotation.y=t.rotY,this.decorGroup.add(r),this.decorViews.push({id:e,group:r}),n&&this.particles.burst(new V(t.x,i+.8,t.z),`sparkle`)}clearDecor(){for(let e of this.decorViews)this.decorGroup.remove(e.group),this.disposeGroup(e.group);this.decorViews.length=0}decorCount(){return this.decorViews.length}setReducedMotion(e){this.islandCamera.setIdleSway(!e)}startPlacement(e){this.placementDef=e,this.placement.begin(e),this.setHoveredBuilding(null),this.islandCamera.setPlacementMode(!0),this.canvas.style.cursor=`crosshair`}updatePlacement(e,t){this.placementDef&&(this.placement.update(e,t),this.canvas.style.cursor=t?`pointer`:`not-allowed`)}endPlacement(){this.placementDef=null,this.placement.end(),this.islandCamera.setPlacementMode(!1),this.canvas.style.cursor=this.hoveredId?`pointer`:`grab`}projectPoint(e,t,n=0){let r=new V(e,C4(e,t)+n,t).project(this.islandCamera.camera),i=this.canvas.getBoundingClientRect();return i.width===0||i.height===0||r.z>1?null:{x:i.left+(r.x+1)/2*i.width,y:i.top+(1-r.y)/2*i.height}}projectBuilding(e){if(e===`castle`){let e=r3.castle;return this.projectPoint(e.x,e.z,2.2)}let t=this.viewsById.get(e);return t?this.projectPoint(t.worldPos.x,t.worldPos.z,1.3):null}setQuestMarkers(e){this.questActors.setMarkers(e)}setCollectedCrystals(e){this.questActors.setCollectedCrystals(e)}collectCrystal(e){this.questActors.collectCrystal(e)}collectedCrystals(){return this.questActors.collectedCount()}isCrystalCollected(e){return this.questActors.isCrystalCollected(e)}projectQuestTarget(e){let t=this.questActors.projectTarget(e);return t?this.projectPoint(t.x,t.z,t.y):null}moveAvatarTo(e,t){if(!Number.isFinite(e)||!Number.isFinite(t))return!1;let n=Math.max(1.5,_4(Math.atan2(t,e))-.7),r=Math.hypot(e,t),i=r>n?n/r:1;return this.avatarTarget={x:e*i,z:t*i},!0}avatarSpot(){return{x:this.avatarPos.x,z:this.avatarPos.z,moving:this.avatarTarget!==null}}resetAvatar(){this.avatarTarget=null,this.avatarPos.x=o8.x,this.avatarPos.z=o8.z,this.questActors.avatar.rotation.y=0,this.placeAvatar(!1,0)}projectSite(e){let t=l4[e];return this.projectPoint(t.plot.x,t.plot.z,.4)}buildingSpot(e){let t=this.viewsById.get(e);return t?{x:t.worldPos.x,z:t.worldPos.z,rotY:t.root.rotation.y}:null}celebrate(e,t){this.particles.burst(e,t)}update(e,t){this.islandCamera.update(e),this.island.update(e,t),this.clouds.update(e,t),this.decorations.update(e,t),this.updateAvatar(e,t),this.questActors.update(t),this.zones.update(e,t),this.wildlife.update(e,t),this.particles.update(e);for(let n of this.fixedModels)(0,n.userData.tick)?.(t,e);if(this.castleModel&&this.castleAnim){this.castleAnim.time+=e;let t=Math.min(1,this.castleAnim.time/this.castleAnim.duration),n=1+2.70158*(t-1)**3+1.70158*(t-1)**2;this.castleModel.scale.setScalar(Math.max(.01,n)),t>=1&&(this.castleModel.scale.setScalar(1),this.castleAnim=null)}for(let n of this.views)n.update(e,t);for(let n of this.decorViews)(0,n.group.userData.tick)?.(t,e);this.placement.tick(t),this.renderer.render(this.scene,this.islandCamera.camera)}setPointer(e,t){let n=this.canvas.getBoundingClientRect();return n.width===0||n.height===0?!1:(this.pointer.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.raycaster.setFromCamera(this.pointer,this.islandCamera.camera),!0)}pickBuildingHit(e,t){if(!this.setPointer(e,t))return null;let n=this.raycaster.intersectObjects(this.pickRoots,!0);for(let e of n){let t=e.object;for(;t;){let n=t.userData.buildingId;if(n)return{id:n,distance:e.distance};t=t.parent}}return null}pickGround(e,t){if(!this.setPointer(e,t))return null;let n=this.raycaster.intersectObject(this.island.pickGround,!1)[0];return n?{x:n.point.x,z:n.point.z}:null}setHoveredBuilding(e){e!==this.hoveredId&&(this.hoveredId&&this.viewsById.get(this.hoveredId)?.setHover(!1),this.hoveredId=e,e&&this.viewsById.get(e)?.setHover(!0),this.placementDef||(this.canvas.style.cursor=e?`pointer`:`grab`),this.callbacks.onBuildingHover(e))}pickQuestTarget(e,t){if(!this.setPointer(e,t))return null;let n=this.raycaster.intersectObjects(this.questActors.pickRoots,!0);for(let e of n){let t=e.object,n=!1;for(;t;){if(!t.visible){n=!0;break}t=t.parent}if(n)continue;let r=e.object;for(;r;){let t=r.userData.questTarget;if(t)return{target:t,label:t.type===`collect`?`Knowledge Crystal · click to collect`:`${E4.name} · ${E4.hint}`,distance:e.distance};r=r.parent}}return null}onPointerMove=e=>{if(this.islandCamera.noteActivity(),this.placementDef){let t=this.pickGround(e.clientX,e.clientY);t&&this.callbacks.onGroundMove(t.x,t.z);return}if(this.islandCamera.isDragging||e.pointerType===`touch`)return;let t=this.pickBuildingHit(e.clientX,e.clientY),n=this.pickQuestTarget(e.clientX,e.clientY);n&&(!t||n.distance<=t.distance)?(this.callbacks.onQuestHover(null),this.setHoveredBuilding(null),this.canvas.style.cursor=`pointer`,this.callbacks.onQuestHover(n.label)):t?(this.callbacks.onQuestHover(null),this.setHoveredBuilding(t.id)):(this.setHoveredBuilding(null),this.callbacks.onQuestHover(null))};onPointerLeave=()=>{this.setHoveredBuilding(null),this.callbacks.onQuestHover(null)};onPointerDown=e=>{this.downPoint={x:e.clientX,y:e.clientY},!this.placementDef&&e.pointerType!==`touch`&&this.setHoveredBuilding(null)};onPointerUp=e=>{let t=this.downPoint;if(this.downPoint=null,!t||Math.hypot(e.clientX-t.x,e.clientY-t.y)>6)return;if(this.placementDef){let t=this.pickGround(e.clientX,e.clientY);t&&this.callbacks.onGroundClick(t.x,t.z);return}let n=this.pickBuildingHit(e.clientX,e.clientY),r=this.pickQuestTarget(e.clientX,e.clientY);if(r&&(!n||r.distance<=n.distance)){this.callbacks.onQuestTarget(r.target.type,r.target.targetId,r.target.crystalIndex);return}if(n){this.callbacks.onBuildingClick(n.id),e.pointerType!==`touch`&&this.setHoveredBuilding(n.id);return}let i=this.pickGround(e.clientX,e.clientY);i&&this.callbacks.onGroundClick(i.x,i.z)};placeAvatar(e,t){let n=e?Math.abs(Math.sin(t*11))*.06:0;this.questActors.avatar.position.set(this.avatarPos.x,C4(this.avatarPos.x,this.avatarPos.z)+n,this.avatarPos.z)}updateAvatar(e,t){let n=this.avatarTarget;if(!n)return;let r=n.x-this.avatarPos.x,i=n.z-this.avatarPos.z,a=Math.hypot(r,i),o=l8*e;a<=o||a<.02?(this.avatarPos.x=n.x,this.avatarPos.z=n.z,this.avatarTarget=null,this.placeAvatar(!1,t),this.callbacks.onAvatarArrive(this.avatarPos.x,this.avatarPos.z)):(this.avatarPos.x+=r/a*o,this.avatarPos.z+=i/a*o,this.questActors.avatar.rotation.y=Math.atan2(r,i),this.placeAvatar(!0,t))}onContextMenu=e=>{e.preventDefault(),this.placementDef&&this.callbacks.onPlacementCancel()};disposeGroup(e){e.traverse(e=>{if(!e.isMesh)return;e.geometry.dispose();let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e.dispose()})}},d8=[`coins`,`wood`,`stone`,`gems`],f8=class{handlers;overlay;panel;def=null;open=!1;constructor(e,t){this.handlers=t,this.overlay=f(`div`,`overlay`),this.overlay.hidden=!0,this.panel=f(`div`,`panel info-panel`),this.overlay.append(this.panel),this.overlay.addEventListener(`pointerdown`,e=>{e.target===this.overlay&&this.handlers.onClose()}),e.append(this.overlay)}isOpen(){return this.open}show(e,t){this.def=t,this.open=!0,this.render(e),this.overlay.hidden=!1}hide(){this.open=!1,this.overlay.hidden=!0}render(e){let t=this.def;if(!this.open||!t)return;let n=s2(e,t),r=n>=3,i=Math.min(3,n+1),o=f2(e,t),c=r?null:d2(t.cost,i),l=c?u2(e,c):!1;this.panel.replaceChildren();let u=f(`div`,`panel-header`),d=f(`div`,`info-title-row`),p=f(`span`,`info-icon`);p.innerHTML=s(t.id);let m=f(`div`);m.append(f(`h2`,`panel-title`,t.name),f(`p`,`panel-sub`,t.fixed?`Landmark of the island`:`Level ${n} of 3`)),d.append(p,m);let h=f(`button`,`close-btn`,`✕`);h.type=`button`,h.setAttribute(`aria-label`,`Close`),h.dataset.testid=`info-close`,h.addEventListener(`click`,()=>this.handlers.onClose()),u.append(d,h);let g=f(`div`,`panel-body`),_=f(`div`,`info-levels`);_.append(f(`span`,`info-level-label`,`Level ${n}`));let v=f(`span`,`build-levels`);for(let e=1;e<=3;e+=1)v.append(f(`span`,`level-pip${e<=n?` on`:``}`));_.append(v),g.append(_),g.append(f(`p`,`info-desc`,t.desc)),g.append(f(`p`,`info-note`,t.levelNotes[Math.min(3,n)-1]??``));let y=f(`div`,`info-upgrade`);if(e.level<t.unlockLevel)y.append(f(`p`,`info-status warn`,`Unlocks at level ${t.unlockLevel}.`));else if(r)y.append(f(`p`,`info-status good`,`Top level reached. This building is complete!`));else{y.append(f(`div`,`info-next-title`,`Next: Level ${i}`)),y.append(f(`p`,`info-note`,t.levelNotes[i-1]??``));let n=f(`div`,`build-cost info-cost`);for(let t of d8){let r=c?.[t];if(!r)continue;let i=f(`span`,`cost-chip${e[t]<r?` short`:``}`),o=f(`span`,`res-icon`);o.innerHTML=a(t),i.append(o,f(`span`,``,String(r))),n.append(i)}y.append(n),o===`cost`&&y.append(f(`p`,`info-status warn`,`Not enough resources yet. Study to earn more.`));let r=f(`button`,`btn ${l?`btn-green`:`btn-blue`}`,`Upgrade to ${i}`);r.type=`button`,r.dataset.testid=`info-upgrade`,r.disabled=!l,r.addEventListener(`click`,()=>this.handlers.onUpgrade(t.id)),y.append(r)}g.append(y);let b=f(`div`,`panel-footer`),x=f(`button`,`btn btn-blue`,`Back to the island`);x.type=`button`,x.dataset.testid=`info-done`,x.addEventListener(`click`,()=>this.handlers.onClose()),b.append(x),g.append(b),this.panel.append(u,g)}},p8=[`coins`,`wood`,`stone`,`gems`],m8=class{handlers;overlay;list;focusId=null;open=!1;constructor(e,t){this.handlers=t,this.overlay=f(`div`,`overlay`),this.overlay.hidden=!0;let n=f(`div`,`panel build-panel`),r=f(`div`,`panel-header`),i=f(`div`);i.append(f(`h2`,`panel-title`,`Build & Upgrade`),f(`p`,`panel-sub`,`Pick a building, then place it on a free spot of the island.`));let a=f(`button`,`close-btn`,`✕`);a.type=`button`,a.setAttribute(`aria-label`,`Close`),a.dataset.testid=`build-close`,a.addEventListener(`click`,()=>this.handlers.onClose()),r.append(i,a);let o=f(`div`,`panel-body`);this.list=f(`div`,`build-list`),o.append(this.list),n.append(r,o),this.overlay.append(n),this.overlay.addEventListener(`pointerdown`,e=>{e.target===this.overlay&&this.handlers.onClose()}),e.append(this.overlay)}isOpen(){return this.open}show(e,t){this.open=!0,this.focusId=t??null,this.render(e),this.overlay.hidden=!1,this.focusId&&this.list.querySelector(`.build-row[data-row="${this.focusId}"]`)?.scrollIntoView({block:`nearest`})}hide(){this.open=!1,this.overlay.hidden=!0}render(e){if(this.open){this.list.replaceChildren();for(let t of s4){if(t.fixed)continue;let n=s2(e,t),r=e.level<t.unlockLevel,i=n>=3,o=Math.min(3,n+1),c=d2(t.cost,o),l=u2(e,c),u=f(`div`,`build-row${r?` locked`:``}${this.focusId===t.id?` focus`:``}`);u.dataset.row=t.id;let d=f(`span`,`build-icon`);d.innerHTML=s(t.id),u.append(d);let p=f(`div`,`build-info`),m=f(`div`,`build-name`);m.append(f(`span`,``,t.name));let h=f(`span`,`build-levels`);for(let e=1;e<=3;e+=1)h.append(f(`span`,`level-pip${e<=n?` on`:``}`));m.append(h),p.append(m,f(`div`,`build-desc`,t.desc));let g=f(`div`,`build-cost`);if(!r&&!i)for(let t of p8){let n=c[t];if(!n)continue;let r=f(`span`,`cost-chip${e[t]<n?` short`:``}`),i=f(`span`,`res-icon`);i.innerHTML=a(t),r.append(i,f(`span`,``,String(n))),g.append(r)}p.append(g),u.append(p);let _=f(`div`,`build-action`);if(r)_.append(f(`span`,`build-lock`,`Unlocks at level ${t.unlockLevel}`));else if(i){_.append(f(`span`,`build-lock`,`Top level reached`));let e=f(`button`,`btn btn-small btn-blue`,`Info`);e.type=`button`,e.dataset.info=t.id,e.addEventListener(`click`,()=>this.handlers.onInfo(t.id)),_.append(e)}else if(n===0){let e=f(`button`,`btn ${l?`btn-green`:`btn-blue`}`,`Place`);e.type=`button`,e.dataset.place=t.id,e.disabled=!l,e.title=l?`Place ${t.name} on the island`:`Study to earn more resources first`,e.addEventListener(`click`,()=>this.handlers.onPlace(t.id)),_.append(e)}else{let e=f(`button`,`btn ${l?`btn-green`:`btn-blue`}`,`Upgrade to ${o}`);e.type=`button`,e.dataset.upgrade=t.id,e.disabled=!l,e.title=l?`Upgrade ${t.name}`:`Study to earn more resources first`,e.addEventListener(`click`,()=>this.handlers.onUpgrade(t.id));let n=f(`button`,`btn btn-small btn-blue`,`Info`);n.type=`button`,n.dataset.info=t.id,n.addEventListener(`click`,()=>this.handlers.onInfo(t.id)),_.append(e,n)}u.append(_),this.list.append(u)}this.list.append(f(`h3`,`build-section-title`,`Decorations`)),this.list.append(f(`p`,`build-section-sub`,`Small items for the island. They add beauty and give no town bonus.`));for(let t of u4){let n=e.level<t.unlockLevel,r=u2(e,t.cost),o=(e.decorations[t.id]??[]).length,s=f(`div`,`build-row decor-row${n?` locked`:``}`);s.dataset.row=`decor-${t.id}`;let c=f(`span`,`build-icon`);c.innerHTML=i(t.id),s.append(c);let l=f(`div`,`build-info`),u=f(`div`,`build-name`);u.append(f(`span`,``,t.name)),o>0&&u.append(f(`span`,`build-count`,o===1?`1 placed`:`${o} placed`)),l.append(u,f(`div`,`build-desc`,t.desc));let d=f(`div`,`build-cost`);if(!n)for(let n of p8){let r=t.cost[n];if(!r)continue;let i=f(`span`,`cost-chip${e[n]<r?` short`:``}`),o=f(`span`,`res-icon`);o.innerHTML=a(n),i.append(o,f(`span`,``,String(r))),d.append(i)}l.append(d),s.append(l);let p=f(`div`,`build-action`);if(n)p.append(f(`span`,`build-lock`,`Unlocks at level ${t.unlockLevel}`));else{let e=f(`button`,`btn ${r?`btn-green`:`btn-blue`}`,`Place`);e.type=`button`,e.dataset.placeDecor=t.id,e.disabled=!r,e.title=r?`Place ${t.name} on the island`:`Study to earn more resources first`,e.addEventListener(`click`,()=>this.handlers.onPlaceDecor(t.id)),p.append(e)}s.append(p),this.list.append(s)}}}};function h8(e,t,n,r,i,a){let o=f(`button`,`action-btn ${e}`);o.type=`button`,o.dataset.testid=t,o.setAttribute(`aria-label`,a);let s=f(`span`,`btn-icon`);s.innerHTML=l(n),s.setAttribute(`aria-hidden`,`true`);let c=f(`span`,`btn-text`);return c.append(f(`span`,`btn-label`,r)),i&&c.append(f(`span`,`btn-sub`,i)),o.append(s,c),o}var g8=class{element;constructor(e){let t=f(`div`,`action-layer`),n=f(`div`,`action-left`),r=h8(`action-study`,`study-btn`,`study`,`Study`,`Start a round`,`Study: start a round of questions`);r.addEventListener(`click`,()=>e.onStudy());let i=h8(`action-quest`,`quest-btn`,`quest`,`Quest`,null,`Quests: open the quest panel`);i.addEventListener(`click`,()=>e.onQuest()),n.append(r,i);let a=h8(`action-build`,`build-btn`,`build`,`Build`,`Grow your island`,`Build: open the build panel`);a.addEventListener(`click`,()=>e.onBuild()),t.append(n,a),this.element=t}},_8=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17l-5.9 3 1.2-6.5L2.5 8.9 9.1 8z" fill="#ffe15a" stroke="#a56b00" stroke-width="1.6" stroke-linejoin="round"/></svg>`,v8=class{element;levelNumber;levelTitle;xpBar;xpFill;xpLabel;bonusLabel;nextLabel;lastLevel=null;levelUpTimer=null;constructor(){let e=f(`div`,`level-hud`);e.dataset.testid=`level-panel`;let t=f(`div`,`level-emblem`);t.dataset.testid=`level-badge`,this.levelNumber=f(`span`,`level-number`,`1`);let n=f(`span`,`level-star`);n.innerHTML=_8,t.append(this.levelNumber,n);let r=f(`div`,`level-info`),i=f(`div`,`level-top`);this.levelTitle=f(`div`,`level-title`,`Level 1`),this.xpLabel=f(`div`,`xp-count`,`0 / 60 XP`),i.append(this.levelTitle,this.xpLabel),this.xpBar=f(`div`,`xp-track`),this.xpBar.setAttribute(`role`,`progressbar`),this.xpBar.setAttribute(`aria-label`,`Experience to the next level`),this.xpBar.setAttribute(`aria-valuemin`,`0`),this.xpFill=f(`div`,`xp-progress`),this.xpBar.append(this.xpFill);let a=f(`div`,`level-meta`);this.bonusLabel=f(`div`,`level-bonus`,`Town bonus +20%`),this.nextLabel=f(`div`,`level-next`,``),a.append(this.bonusLabel,this.nextLabel),r.append(i,this.xpBar,a),e.append(t,r),this.element=e}setState(e){let t=this.lastLevel!==null&&e.level>this.lastLevel;this.lastLevel=e.level,this.levelNumber.textContent=String(e.level),this.levelTitle.textContent=`Level ${e.level}`;let n=a2(e.level),r=Math.max(0,Math.min(1,e.xp/n));this.xpFill.style.width=`${Math.round(r*100)}%`,this.xpLabel.textContent=`${e.xp} / ${n} XP`,this.xpBar.setAttribute(`aria-valuemax`,String(n)),this.xpBar.setAttribute(`aria-valuenow`,String(Math.max(0,Math.min(n,e.xp)))),this.xpBar.setAttribute(`aria-valuetext`,`${e.xp} of ${n} XP`),this.bonusLabel.textContent=`Town bonus +${o2(e)}%`,t&&this.playLevelUp()}playLevelUp(){let e=this.element;e.classList.remove(`level-up`),e.offsetWidth,e.classList.add(`level-up`),this.levelUpTimer!==null&&window.clearTimeout(this.levelUpTimer),this.levelUpTimer=window.setTimeout(()=>{e.classList.remove(`level-up`),this.levelUpTimer=null},950)}setNextUnlock(e){this.nextLabel.textContent=e}},y8=[`game`,`learning`,`league`,`friends`,`club`,`daily`],b8={game:{id:`game`,label:`Game`,title:`Game`,tagline:`Your home base on Study Island.`,tone:`green`,icon:`game`,status:`Under Development`,purpose:`The Game hub will be the home view of Study Island. It will show your island, current class activities and a quick path to Study, Build, Quests and Daily tasks.`,planned:[`One home view for the island and current activities`,`Shortcuts to Study, Build, Quests and Daily tasks`,`Class events and news from your teacher`],preview:`game`,previewNote:`Example layout only. For now, the island behind this panel is the live game view.`},league:{id:`league`,label:`League`,title:`League`,tagline:`Friendly weekly progress for your class.`,tone:`purple`,icon:`league`,status:`Under Development`,purpose:`The League will show friendly weekly progress for your class or school. It will use verified learning points only, not time spent in the game.`,planned:[`Weekly class and school groups`,`Points from correct online learning only`,`A personal opt-out and no pressure to compete`,`Offline work still earns island rewards after sync, with no league points`],preview:`league`,previewNote:`Example layout only. No leaderboard is running yet and no student names are shown.`},friends:{id:`friends`,label:`Friends`,title:`Friends`,tagline:`Visit classmates and share safe challenges.`,tone:`blue`,icon:`friends`,status:`Under Development`,purpose:`Friends will let you find classmates in your own class, visit their islands and send safe, teacher-approved challenges.`,planned:[`Classmate list from your class only`,`Island visits and friendly learning challenges`,`No private chat and no free-text messages`,`Turn visibility on or off at any time`],preview:`friends`,previewNote:`Example layout only. Teachers must turn on social features first, and they are off by default.`},club:{id:`club`,label:`Club`,title:`Club`,tagline:`Small groups with shared learning goals.`,tone:`red`,icon:`club`,status:`Under Development`,purpose:`Clubs will be small groups in your class or school. Members will work on shared goals and take part in club events together.`,planned:[`Join a class or school club`,`Shared learning goals and club events`,`Moderated club names and messages chosen by the teacher`],preview:`club`,previewNote:`Example layout only. No clubs exist yet.`},daily:{id:`daily`,label:`Daily`,title:`Daily`,tagline:`Three short learning goals each day.`,tone:`gold`,icon:`daily`,status:`Under Development`,purpose:`Daily tasks will give you three short learning goals each day, such as finishing one round or answering new questions correctly.`,planned:[`Three daily tasks with small rewards`,`One daily bonus when all three tasks are done`,`Tasks reset each day`,`No penalty for a missed day`],preview:`daily`,previewNote:`Example layout only. Daily tasks are not active yet and nothing is being counted today.`}};function x8(e){return{id:e.id,label:e.label,title:e.title,tagline:e.tagline,icon:e.icon}}var S8={game:x8(b8.game),learning:{id:`learning`,label:`Learning`,title:`Learning`,tagline:`Lessons, quizzes, progress and mistake review.`,icon:`lessons`},league:x8(b8.league),friends:x8(b8.friends),club:x8(b8.club),daily:x8(b8.daily),quest:{id:`quest`,label:`Quest`,title:`Quests`,tagline:`Short adventures with a clear goal.`,icon:`quest`}},C8=class{element;buttons=new Map;constructor(e){let t=f(`nav`,`nav-rail`);t.setAttribute(`aria-label`,`Study Island menu`);for(let n of y8){let r=S8[n],i=f(`button`,`nav-btn nav-${n}`);i.type=`button`,i.dataset.feature=n,i.dataset.testid=`nav-${n}`,i.title=`${r.title}: ${r.tagline}`,i.setAttribute(`aria-haspopup`,`dialog`),i.setAttribute(`aria-expanded`,`false`);let a=f(`span`,`nav-icon`);a.innerHTML=l(r.icon),a.setAttribute(`aria-hidden`,`true`),i.append(a,f(`span`,`nav-label`,r.label)),i.addEventListener(`click`,()=>e.onOpen(n)),t.append(i),this.buttons.set(n,i)}this.element=t}setActive(e){for(let[t,n]of this.buttons){let r=t===e;n.classList.toggle(`active`,r),n.setAttribute(`aria-expanded`,r?`true`:`false`)}}},w8=[{key:`coins`,name:`Coins`},{key:`wood`,name:`Wood`},{key:`stone`,name:`Stone`},{key:`gems`,name:`Gems`}],T8=class{element;items=new Map;last=new Map;constructor(){let e=f(`div`,`resource-tray`);e.setAttribute(`role`,`group`),e.setAttribute(`aria-label`,`Resources`);for(let{key:t,name:n}of w8){let r=f(`div`,`resource-item ${t}`);r.dataset.key=t,r.dataset.testid=`resource-${t}`;let i=f(`span`,`res-holder`);i.setAttribute(`aria-hidden`,`true`),i.innerHTML=d(t);let a=f(`span`,`res-meter`),o=f(`span`,`res-name`,n),s=f(`span`,`res-value`,`0`);a.append(o,s),r.append(i,a),r.setAttribute(`aria-label`,`${n}: 0`),e.append(r),this.items.set(t,{root:r,value:s,name:n})}this.element=e}setResources(e){for(let[t,n]of this.items){let r=e[t],i=this.last.get(t);n.value.textContent!==String(r)&&(n.value.textContent=String(r)),n.root.setAttribute(`aria-label`,`${n.name}: ${r}`),i!==void 0&&(r>i?this.playGain(n.root,r-i):r<i&&this.playSpend(n.root)),this.last.set(t,r)}}playGain(e,t){e.classList.remove(`bump`,`spend`),e.offsetWidth,e.classList.add(`bump`),window.setTimeout(()=>e.classList.remove(`bump`),460),e.querySelector(`.res-pop`)?.remove();let n=f(`span`,`res-pop`,`+${t}`);e.append(n),window.setTimeout(()=>n.remove(),920)}playSpend(e){e.classList.remove(`bump`,`spend`),e.offsetWidth,e.classList.add(`spend`),window.setTimeout(()=>e.classList.remove(`spend`),280)}},E8=12e3,ex=class{level=new v8;resources=new T8;nav;tip;hint;placementBar;placementText;placementState;toastLayer;hintTimer=null;constructor(e,t){let n=f(`div`,`hud`),r=f(`button`,`hud-gear`);r.type=`button`,r.title=`Settings`,r.setAttribute(`aria-label`,`Settings`),r.dataset.testid=`settings-btn`,r.innerHTML=l(`gear`),r.addEventListener(`click`,()=>t.onSettings()),this.nav=new C8({onOpen:e=>t.onNavigate(e)});let i=new g8({onStudy:t.onStudy,onQuest:t.onQuest,onBuild:t.onBuild});n.append(r,this.level.element,this.resources.element,this.nav.element,i.element),this.tip=f(`div`,`hud-tip`),n.append(this.tip),this.hint=f(`div`,`hud-hint`,`Drag to rotate · Scroll to zoom · Click a glowing spot to build · Double-click to reset the view`),n.append(this.hint),this.placementBar=f(`div`,`placement-bar`),this.placementBar.hidden=!0,this.placementText=f(`span`,`placement-text`,``),this.placementState=f(`span`,`placement-state`,``),this.placementState.dataset.testid=`placement-state`,this.placementState.setAttribute(`role`,`status`);let a=f(`button`,`placement-cancel`,`Cancel`);a.type=`button`,a.dataset.testid=`placement-cancel`,a.addEventListener(`click`,()=>t.onCancelPlacement()),this.placementBar.append(this.placementText,this.placementState,a),n.append(this.placementBar),this.toastLayer=f(`div`,`toast-layer`),this.toastLayer.setAttribute(`aria-live`,`polite`),n.append(this.toastLayer),e.append(n)}setState(e){this.level.setState(e),this.resources.setResources(e)}toastHost(){return this.toastLayer}setNextUnlock(e){this.level.setNextUnlock(e)}setActiveFeature(e){this.nav.setActive(e)}toast(e,t=`info`){let n=f(`div`,`toast ${t}`,e);for(this.toastLayer.append(n);this.toastLayer.children.length>4;)this.toastLayer.firstElementChild?.remove();window.setTimeout(()=>{n.classList.add(`out`),window.setTimeout(()=>n.remove(),340)},3200)}setTip(e){e?(this.tip.textContent=e,this.tip.classList.add(`show`)):this.tip.classList.remove(`show`)}setPlacement(e,t=``){this.placementBar.hidden=!e,this.hint.style.display=e?`none`:``,e&&(this.placementText.textContent=`Placing ${t}:`,this.setPlacementState(!0,``),this.setTip(null))}setPlacementState(e,t){this.placementBar.classList.toggle(`invalid`,!e),this.placementBar.classList.toggle(`valid`,e),this.placementState.textContent=e?`Spot is free. Click to place.`:`Cannot place here: ${t} Click another spot or Cancel.`}fadeHint(){this.hintTimer===null&&(this.hintTimer=window.setTimeout(()=>{this.hint.classList.add(`fade`),this.hintTimer=null},E8))}};function tx(e,t=`pv-ico`){let n=f(`span`,t);return n.innerHTML=l(e),n.setAttribute(`aria-hidden`,`true`),n}function nx(e){return f(`span`,`pv-bar ${e}`)}function rx(e,t=``){return f(`span`,`pv-chip ${t}`.trim(),e)}function ix(){let e=f(`div`,`pv-stack`),t=f(`div`,`pv-board`);for(let e of[{icon:`game`,label:`Island view`,sub:`Your live island`,live:!0},{icon:`quest`,label:`Activities`,sub:`Coming soon`},{icon:`daily`,label:`Class news`,sub:`Coming soon`}]){let n=f(`div`,`pv-card`);n.append(tx(e.icon),f(`span`,`pv-label`,e.label),f(`span`,`pv-sub`,e.sub)),n.append(rx(e.live?`Live`:`Soon`,e.live?`live`:``)),t.append(n)}return e.append(t),e}function ax(){let e=f(`div`,`pv-stack`),t=f(`div`,`pv-podium`);for(let e of[{place:`2nd`,rank:`2`,height:`mid`},{place:`1st`,rank:`1`,height:`top`},{place:`3rd`,rank:`3`,height:`low`}]){let n=f(`div`,`pv-podium-col ${e.height}`),r=f(`span`,`pv-medal`,e.rank),i=f(`span`,`pv-podium-block`);i.append(f(`span`,`pv-sub`,`Open slot`)),n.append(r,i,f(`span`,`pv-label`,e.place)),t.append(n)}e.append(t);let n=f(`div`,`pv-foot`);return n.append(f(`span`,``,`Weekly class league`),rx(`Soon`)),e.append(n),e}function ox(){let e=f(`div`,`pv-stack`);for(let t of[`Classmate slot`,`Classmate slot`,`Classmate slot`]){let n=f(`div`,`pv-row`);n.append(f(`span`,`pv-avatar`),f(`span`,`pv-lines`)),n.querySelector(`.pv-lines`)?.append(f(`span`,`pv-sub`,t),nx(`w-60`)),n.append(rx(`Soon`)),e.append(n)}let t=f(`div`,`pv-foot`);return t.append(f(`span`,``,`No private chat`),f(`span`,`pv-lock`,`Safe by design`)),e.append(t),e}function sx(){let e=f(`div`,`pv-stack`),t=f(`div`,`pv-club`);t.append(tx(`club`,`pv-ico big`));let n=f(`div`,`pv-lines`);n.append(f(`span`,`pv-label`,`Club slot`),nx(`w-60`));let r=f(`div`,`pv-dots`);for(let e=0;e<5;e+=1)r.append(f(`span`,`pv-dot`));n.append(r),t.append(n,rx(`Soon`)),e.append(t);for(let t of[`Shared goal`,`Club event`]){let n=f(`div`,`pv-row`);n.append(tx(`quest`),f(`span`,`pv-lines`),rx(`Soon`)),n.querySelector(`.pv-lines`)?.append(f(`span`,`pv-sub`,t),nx(`w-70`)),e.append(n)}return e}function cx(){let e=f(`div`,`pv-stack`);for(let t of[`Finish one Study round`,`Answer new questions correctly`,`Complete a lesson or quest`]){let n=f(`div`,`pv-row pv-task`);n.append(f(`span`,`pv-check`));let r=f(`span`,`pv-lines`);r.append(f(`span`,`pv-sub`,t),nx(`w-50`)),n.append(r,rx(`Reward`)),e.append(n)}let t=f(`div`,`pv-foot`);return t.append(f(`span`,``,`Resets each day`),f(`span`,`pv-lock`,`No missed-day penalty`)),e.append(t),e}var lx=class{handlers;overlay;open=!1;currentId=null;constructor(e,t){this.handlers=t,this.overlay=f(`div`,`overlay feature-overlay`),this.overlay.hidden=!0,this.overlay.dataset.testid=`feature-layer`,this.overlay.addEventListener(`pointerdown`,e=>{e.target===this.overlay&&this.handlers.onClose()}),e.append(this.overlay)}isOpen(){return this.open}current(){return this.currentId}show(e){let t=b8[e];this.open=!0,this.currentId=e,this.render(t.id),this.overlay.hidden=!1,this.overlay.querySelector(`.feature-panel`)?.focus({preventScroll:!0})}hide(){this.open=!1,this.currentId=null,this.overlay.hidden=!0}render(e){let t=b8[e],n=f(`div`,`panel feature-panel tone-${t.tone}`);n.dataset.featurePanel=e,n.tabIndex=-1,n.setAttribute(`role`,`dialog`),n.setAttribute(`aria-modal`,`true`),n.setAttribute(`aria-labelledby`,`feature-panel-title`);let r=f(`div`,`panel-header feature-header`),i=f(`div`,`feature-head-icon`);i.innerHTML=l(t.icon),i.setAttribute(`aria-hidden`,`true`);let a=f(`div`,`feature-head-text`),o=f(`h2`,`panel-title feature-title`,t.title);o.id=`feature-panel-title`,a.append(o,f(`p`,`panel-sub`,t.tagline));let s=f(`button`,`close-btn feature-close`,`✕`);s.type=`button`,s.setAttribute(`aria-label`,`Close and go back to the island`),s.dataset.testid=`feature-close`,s.addEventListener(`click`,()=>this.handlers.onClose()),r.append(i,a,s);let c=f(`div`,`panel-body feature-body`),u=f(`div`,`feature-status-row`),d=f(`span`,`feature-badge`);d.dataset.testid=`feature-status`,d.append(f(`span`,`feature-badge-dot`),document.createTextNode(t.status)),u.append(d,f(`span`,`feature-preview-tag`,`Layout preview`)),c.append(u);let p=f(`section`,`feature-section`);p.append(f(`h3`,``,`What it is for`),f(`p`,`feature-purpose`,t.purpose)),c.append(p);let m=f(`section`,`feature-section feature-preview-section`);m.append(f(`h3`,``,`Layout preview`)),m.append(function(e){let t=f(`div`,`feature-preview pv-${e}`),n={game:ix,league:ax,friends:ox,club:sx,daily:cx};return t.append(n[e]()),t.setAttribute(`aria-label`,`Layout preview, not active yet`),t}(t.preview)),m.append(f(`p`,`feature-preview-note`,t.previewNote)),c.append(m);let h=f(`section`,`feature-section`);h.append(f(`h3`,``,`Planned`));let g=f(`ul`,`feature-planned`);for(let e of t.planned)g.append(f(`li`,``,e));h.append(g),c.append(h);let _=f(`div`,`panel-footer feature-footer`);_.append(f(`span`,`feature-footer-note`,`This screen is a preview. Study, Build and your island work as before.`));let v=f(`button`,`btn btn-blue feature-back-btn`,`Back to the island`);v.type=`button`,v.dataset.testid=`feature-back`,v.addEventListener(`click`,()=>this.handlers.onClose()),_.append(v),n.append(r,c,_),this.overlay.replaceChildren(n)}},ux={easy:`Easy`,medium:`Medium`,hard:`Hard`},dx=class{handlers;overlay;panel;phase=`closed`;choiceCount=0;constructor(e,t){this.handlers=t,this.overlay=f(`div`,`overlay`),this.overlay.hidden=!0,this.panel=f(`div`,`panel quiz-panel`),this.overlay.append(this.panel),e.append(this.overlay),window.addEventListener(`keydown`,this.onKeyDown)}isOpen(){return this.phase!==`closed`}showPicker(e,t){this.phase=`pick`,this.panel.replaceChildren();let n=f(`div`,`panel-header`),r=f(`div`);r.append(f(`h2`,`panel-title`,`Study Round`),f(`p`,`panel-sub`,`Choose a subject. Each round has 5 questions.`));let i=f(`button`,`close-btn`,`✕`);i.type=`button`,i.setAttribute(`aria-label`,`Close`),i.dataset.testid=`quiz-close`,i.addEventListener(`click`,()=>this.handlers.onClose()),n.append(r,i);let a=f(`div`,`panel-body`);a.append(f(`p`,`quiz-intro`,`A new question gives the full reward: coins, wood, stone and XP. A question you answered correctly before gives a practice reward: half coins and XP, no materials. Get 4 or 5 first-time correct answers to earn gems.`));let o=f(`div`,`topic-grid`);for(let n of e){let e=f(`button`,`topic-btn${n.id===t?` active`:``}`);e.type=`button`,e.dataset.topic=n.id,e.append(f(`span`,`topic-name`,n.name),f(`span`,`topic-count`,`${n.count} questions`)),e.addEventListener(`click`,()=>this.handlers.onPickTopic(n.id)),o.append(e)}a.append(o),a.append(f(`p`,`quiz-keys`,`Tip: you can choose a different subject before every round.`)),this.panel.append(n,a),this.overlay.hidden=!1}metaRow(e,t){let n=f(`div`,`quiz-meta`);return n.append(f(`span`,`topic-tag`,function(e){return Te.find(t=>t.id===e)?.name??e}(e.topic)),f(`span`,`difficulty-tag ${e.difficulty}`,ux[e.difficulty]),f(`span`,`quiz-progress`,t)),n}showQuestion(e,t,n){this.phase=`question`,this.choiceCount=e.choices.length,this.panel.replaceChildren();let r=f(`div`,`panel-header`),i=f(`div`);i.append(f(`h2`,`panel-title`,`Study Round`),f(`p`,`panel-sub`,`Question ${t+1} of ${n} · Answer to earn coins, wood and XP.`)),r.append(i);let a=f(`div`,`panel-body`),o=this.metaRow(e,`Question ${t+1} of ${n}`),s=f(`h3`,`quiz-question`,e.text),c=f(`div`,`quiz-choices`);e.choices.forEach((e,t)=>{let n=f(`button`,`choice`);n.type=`button`,n.dataset.choice=String(t),n.append(f(`span`,`choice-key`,String(t+1)),f(`span`,``,e)),n.addEventListener(`click`,()=>{this.phase===`question`&&this.handlers.onAnswer(t)}),c.append(n)}),a.append(o,s,c,f(`p`,`quiz-keys`,`Tip: press 1-4 or A-D on the keyboard to answer.`)),this.panel.append(r,a),this.overlay.hidden=!1}showFeedback(e){this.phase=`feedback`;let t=e.chosen===e.question.answer;this.panel.replaceChildren();let n=f(`div`,`panel-header`);n.append(f(`h2`,`panel-title`,t?`Correct!`:`Not quite`));let r=f(`div`,`panel-body`),i=this.metaRow(e.question,`Question ${e.index+1} of ${e.total}`),a=f(`h3`,`quiz-question`,e.question.text),o=f(`div`,`quiz-choices`);e.question.choices.forEach((t,n)=>{let r=`choice`;n===e.question.answer?r+=` correct`:n===e.chosen&&(r+=` wrong`);let i=f(`button`,r);i.type=`button`,i.disabled=!0,i.append(f(`span`,`choice-key`,String(n+1)),f(`span`,``,t)),o.append(i)}),r.append(i,a,o);let s=f(`div`,`feedback ${t?`good`:`bad`}`);if(s.append(f(`p`,`feedback-title`,t?`Great work!`:`The correct answer is: ${e.question.choices[e.question.answer]}`),f(`p`,`feedback-why`,e.question.why)),t&&e.practice){let e=f(`p`,`feedback-practice`,`Practice question: you answered this one correctly before. Practice gives half coins and XP, and no materials.`);e.dataset.testid=`practice-note`,s.append(e)}t&&e.rewardText&&s.append(f(`div`,`feedback-reward`,e.rewardText)),s.dataset.testid=`quiz-feedback`,r.append(s);let c=f(`div`,`panel-footer`),l=f(`button`,`btn btn-green`,e.isLast?`See results`:`Next question`);l.type=`button`,l.dataset.testid=`quiz-next`,l.addEventListener(`click`,()=>this.handlers.onNext()),c.append(l),r.append(c),this.panel.append(n,r),this.overlay.hidden=!1}showSummary(e){this.phase=`summary`,this.panel.replaceChildren();let t=f(`div`,`panel-header`);t.append(f(`h2`,`panel-title`,`Round Complete!`));let n=f(`div`,`panel-body`),r=f(`div`,`summary-score`),i=f(`div`,`summary-circle`,`${e.correct}/${e.total}`),a=f(`div`),s=e.correct===e.total?`Perfect round!`:e.correct>=4?`Great round!`:`Good practice!`,c=`Answer 4 or 5 first-time questions correctly to earn gems. `;e.gems>0&&(c=`You earned ${e.gems} gem${e.gems>1?`s`:``} for this round. `),e.practiceCount>0&&(c+=`New correct answers: ${e.newCorrect} of ${e.total}. Repeated questions give practice rewards and no round gems.`),a.append(f(`h3`,`quiz-question`,s),f(`p`,`feedback-why`,c)),r.append(i,a),n.append(r);let l=f(`div`,`summary-rewards`),u=(e,t,n)=>{if(t<=0)return;let r=f(`span`,`summary-reward`);r.append(o(e),f(`span`,``,`+${t} ${n}`)),l.append(r)};if(u(`coins`,e.rewards.coins,`coins`),u(`wood`,e.rewards.wood,`wood`),u(`stone`,e.rewards.stone,`stone`),u(`gems`,e.rewards.gems,`gems`),u(`xp`,e.rewards.xp,`XP`),n.append(l),e.mistakes.length>0){let t=f(`div`,`mistakes`);t.append(f(`h3`,``,`Review your mistakes`));for(let n of e.mistakes){let e=f(`div`,`mistake`);e.append(f(`div`,``,n.question.text),f(`div`,`mistake-answer`,`Correct answer: ${n.question.choices[n.question.answer]}`),f(`div`,``,n.question.why)),t.append(e)}n.append(t)}let d=f(`div`,`panel-footer`),p=f(`button`,`btn btn-blue`,`Play again`);p.type=`button`,p.dataset.testid=`quiz-again`,p.addEventListener(`click`,()=>this.handlers.onPickAgain());let m=f(`button`,`btn btn-green`,`Back to the island`);m.type=`button`,m.dataset.testid=`quiz-finish`,m.addEventListener(`click`,()=>this.handlers.onFinish()),d.append(p,m),n.append(d),this.panel.append(t,n),this.overlay.hidden=!1}hide(){this.phase=`closed`,this.overlay.hidden=!0,this.panel.replaceChildren(),this.choiceCount=0}onKeyDown=e=>{if(this.phase!==`closed`){if(this.phase===`pick`)e.key===`Escape`&&this.handlers.onClose();else if(this.phase===`question`){let t=-1;e.key>=`1`&&e.key<=`4`&&(t=Number(e.key)-1);let n=[`a`,`b`,`c`,`d`].indexOf(e.key.toLowerCase());n>=0&&(t=n),t>=0&&t<this.choiceCount&&(e.preventDefault(),this.handlers.onAnswer(t))}else if(e.key===`Enter`||e.key===` `){let t=e.target;if(t&&t.tagName===`BUTTON`)return;e.preventDefault(),this.phase===`feedback`?this.handlers.onNext():this.phase===`summary`&&this.handlers.onFinish()}}}},fx=3400,px=300,mx=5e3,hx=3,gx=class{host;lastShown=new Map;constructor(e){this.host=e}show(e){var t;let n=performance.now();for(let[e,t]of this.lastShown)n-t>mx*4&&this.lastShown.delete(e);let r=this.lastShown.get(e.key);if(r!==void 0&&n-r<mx||this.host.querySelector(`[data-notice-key="${t=e.key,typeof CSS<`u`&&typeof CSS.escape==`function`?CSS.escape(t):t.replace(/["\\]/g,`\\$&`)}"]`))return!1;this.lastShown.set(e.key,n);let i=f(`div`,`toast quest-notification kind-${e.kind}`);i.dataset.testid=`quest-notification`,i.dataset.kind=e.kind,i.dataset.noticeKey=e.key,i.setAttribute(`role`,`status`);let a=f(`span`,`qn-icon`);a.innerHTML=l(`quest`),a.setAttribute(`aria-hidden`,`true`);let o=f(`span`,`qn-text`);o.append(f(`strong`,`qn-title`,e.title),f(`span`,`qn-detail`,e.detail)),i.append(a,o),this.host.append(i);let s=[...this.host.querySelectorAll(`.quest-notification`)];for(;s.length>hx;)s.shift()?.remove();return window.setTimeout(()=>{i.classList.add(`out`),window.setTimeout(()=>i.remove(),px)},fx),!0}clear(){this.lastShown.clear();for(let e of this.host.querySelectorAll(`.quest-notification`))e.remove()}},_x={locked:v3.locked,available:`Available to accept`,active:`Active`,completed:`Completed`};function vx(e,t){let n=f(`li`,`quest-objective${e.completed?` done`:``}`);n.dataset.objectiveId=e.id,n.dataset.completed=e.completed?`true`:`false`;let r=f(`span`,`quest-obj-mark`,e.completed?`✓`:`○`);r.setAttribute(`aria-hidden`,`true`);let i=f(`span`,`quest-obj-text`,e.description),a=f(`span`,`quest-obj-count`,`${e.currentAmount}/${e.requiredAmount}`);return a.dataset.testid=`quest-progress-${t}-${e.id}`,a.setAttribute(`aria-label`,`${e.currentAmount} of ${e.requiredAmount}`),n.append(r,i,a),n}function yx(e,t){let n=f(`article`,`quest-card status-${e.status}`);n.dataset.questId=e.id,n.dataset.status=e.status,n.dataset.testid=`quest-card-${e.id}`;let r=f(`div`,`quest-card-head`),i=f(`span`,`quest-card-icon`);i.innerHTML=l(`quest`),i.setAttribute(`aria-hidden`,`true`);let a=f(`div`,`quest-card-titles`),o=f(`h3`,`quest-card-title`,e.title);a.append(o);let s=f(`span`,`quest-status-badge status-${e.status}`,_x[e.status]);s.dataset.testid=`quest-status-${e.id}`,r.append(i,a,s);let c=f(`p`,`quest-desc`,e.description);if(n.append(r,c),e.status===`locked`&&e.prerequisites.length>0){let r=f(`p`,`quest-locked-note`,`Locked. Complete ${e.prerequisites.map(e=>`"${t.titleOf(e)}"`).join(`, `)} first.`);r.dataset.testid=`quest-locked-${e.id}`,n.append(r)}let u=f(`ul`,`quest-objectives`);u.setAttribute(`aria-label`,`Objectives for ${e.title}`);for(let t of e.objectives)u.append(vx(t,e.id));n.append(u);let d=f(`div`,`quest-card-footer`);if(e.status===`available`){let n=f(`span`,`quest-footer-hint`,`Ready when you are.`),r=f(`button`,`btn btn-green btn-small quest-accept`,`Accept Quest`);r.type=`button`,r.dataset.testid=`quest-accept-${e.id}`,r.setAttribute(`aria-label`,`Accept quest: ${e.title}`),r.addEventListener(`click`,()=>t.onAccept(e.id)),d.append(n,r)}else e.status===`active`?d.append(f(`span`,`quest-state-tag active`,`Active — follow the HUD tracker`)):e.status===`completed`?d.append(f(`span`,`quest-state-tag completed`,`Completed ✓`)):d.append(f(`span`,`quest-state-tag locked`,`Locked`));return n.append(d),n}var bx={active:0,available:1,locked:2,completed:3},xx=class{handlers;overlay;panel;open=!1;quests=[];constructor(e,t){this.handlers=t,this.overlay=f(`div`,`overlay quest-overlay`),this.overlay.hidden=!0,this.overlay.dataset.testid=`quest-layer`,this.overlay.addEventListener(`pointerdown`,e=>{e.target===this.overlay&&this.handlers.onClose()}),this.panel=f(`div`,`panel quest-panel`),this.panel.dataset.featurePanel=`quest`,this.panel.dataset.testid=`quest-panel`,this.panel.tabIndex=-1,this.panel.setAttribute(`role`,`dialog`),this.panel.setAttribute(`aria-modal`,`true`),this.panel.setAttribute(`aria-labelledby`,`quest-panel-title`),this.overlay.append(this.panel),e.append(this.overlay)}isOpen(){return this.open}show(e){this.open=!0,this.quests=e,this.renderPanel(),this.overlay.hidden=!1,this.overlay.querySelector(`.quest-panel`)?.focus({preventScroll:!0})}render(e){this.quests=e,this.open&&this.renderPanel()}hide(){this.open=!1,this.overlay.hidden=!0}renderPanel(){this.panel.replaceChildren();let e=[...this.quests].sort((e,t)=>bx[e.status]-bx[t.status]),t=this.quests.filter(e=>e.status===`active`).length,n=this.quests.filter(e=>e.status===`completed`).length,r=this.quests.filter(e=>e.status===`available`).length,i=f(`div`,`panel-header`),a=f(`div`,`quest-head-icon`);a.innerHTML=l(`quest`),a.setAttribute(`aria-hidden`,`true`);let o=f(`div`,`quest-head-text`),s=f(`h2`,`panel-title`,`Quests`);s.id=`quest-panel-title`,o.append(s,f(`p`,`panel-sub`,`Short adventures on Study Island.`));let c=f(`button`,`close-btn quest-close`,`✕`);c.type=`button`,c.setAttribute(`aria-label`,`Close quests and go back to the island`),c.dataset.testid=`quest-close`,c.addEventListener(`click`,()=>this.handlers.onClose()),i.append(a,o,c);let u=f(`div`,`panel-body quest-body`),d=f(`div`,`quest-summary`,`Active: ${t} · Available: ${r} · Completed: ${n}`);if(d.dataset.testid=`quest-summary`,u.append(d),e.length===0){let e=f(`div`,`quest-empty`);e.dataset.testid=`quest-empty`,e.append(f(`strong`,``,`No quests yet`),f(`p`,``,`New adventures will appear here when they are ready.`)),u.append(e)}else{let t=f(`div`,`quest-list`);for(let n of e)t.append(yx(n,{onAccept:e=>this.handlers.onAccept(e),titleOf:e=>this.quests.find(t=>t.id===e)?.title??`another quest`}));u.append(t)}let p=f(`div`,`panel-footer quest-panel-footer`);p.append(f(`span`,`quest-footer-note`,`Quest progress is saved in this browser only. It is not cloud sync.`));let m=f(`button`,`btn btn-blue quest-back`,`Back to the island`);m.type=`button`,m.dataset.testid=`quest-back`,m.addEventListener(`click`,()=>this.handlers.onClose()),p.append(m),this.panel.append(i,u,p)}},Sx=class{element;constructor(e){this.element=f(`aside`,`quest-tracker`),this.element.hidden=!0,this.element.dataset.testid=`quest-tracker`,this.element.setAttribute(`aria-label`,`Active quest tracker`),e.append(this.element)}render(e){let t=e.filter(e=>e.status===`active`);if(this.element.replaceChildren(),t.length===0)this.element.hidden=!0;else{this.element.hidden=!1;for(let e of t){let t=f(`div`,`tracker-quest`);t.dataset.questId=e.id,t.dataset.testid=`tracker-quest-${e.id}`;let n=f(`div`,`tracker-quest-title`);n.append(f(`span`,`tracker-quest-tag`,`Quest`),f(`span`,`tracker-quest-name`,e.title)),t.append(n);let r=f(`ul`,`tracker-objectives`);for(let t of e.objectives){let n=f(`li`,`tracker-objective${t.completed?` done`:``}`);n.dataset.objectiveId=t.id,n.dataset.completed=t.completed?`true`:`false`,n.dataset.testid=`tracker-objective-${e.id}-${t.id}`;let i=f(`span`,`tracker-mark`,t.completed?`✓`:`○`);i.setAttribute(`aria-hidden`,`true`);let a=f(`span`,`tracker-text`,t.description),o=f(`span`,`tracker-count`,`${t.currentAmount}/${t.requiredAmount}`);n.append(i,a,o),r.append(n)}t.append(r),this.element.append(t)}}}},Cx=class{handlers;overlay;panel;open=!1;confirming=!1;state=null;bank=null;message=null;constructor(e,t){this.handlers=t,this.overlay=f(`div`,`overlay`),this.overlay.hidden=!0,this.panel=f(`div`,`panel settings-panel`),this.overlay.append(this.panel),this.overlay.addEventListener(`pointerdown`,e=>{e.target===this.overlay&&this.handlers.onClose()}),e.append(this.overlay)}isOpen(){return this.open}show(e,t){this.open=!0,this.confirming=!1,this.message=null,this.state=e,this.bank=t,this.renderPanel(),this.overlay.hidden=!1}hide(){this.open=!1,this.overlay.hidden=!0}render(e,t){this.state=e,this.bank=t,this.open&&this.renderPanel()}showMessage(e,t){this.message={text:e,tone:t},this.open&&this.renderPanel()}renderPanel(){let e=this.state,t=this.bank;if(!e||!t)return;this.panel.replaceChildren();let n=f(`div`,`panel-header`),r=f(`div`);r.append(f(`h2`,`panel-title`,`Settings`),f(`p`,`panel-sub`,`Changes save on this computer.`));let i=f(`button`,`close-btn`,`✕`);i.type=`button`,i.setAttribute(`aria-label`,`Close`),i.dataset.testid=`settings-close`,i.addEventListener(`click`,()=>this.handlers.onClose()),n.append(r,i);let a=f(`div`,`panel-body settings-body`),o=f(`div`,`settings-row`),s=f(`div`,`settings-text`),c=f(`label`,`settings-label`,`Reduced motion`);c.setAttribute(`for`,`setting-reduced-motion`),s.append(c,f(`p`,`settings-desc`,`Turns off the slow camera sway that waits for input and shortens UI motion.`));let l=f(`label`,`switch`),u=f(`input`);u.type=`checkbox`,u.id=`setting-reduced-motion`,u.checked=e.settings.reducedMotion,u.dataset.testid=`settings-reduced-motion`,u.addEventListener(`change`,()=>this.handlers.onToggleReducedMotion(u.checked)),l.append(u,f(`span`,`switch-track`)),o.append(s,l),a.append(o);let d=f(`div`,`settings-row`),p=f(`div`,`settings-text`);p.append(f(`div`,`settings-label`,`Welcome guide`),f(`p`,`settings-desc`,`Show the 4-step guide again.`));let m=f(`button`,`btn btn-blue btn-small`,`Show guide`);m.type=`button`,m.dataset.testid=`settings-tutorial`,m.addEventListener(`click`,()=>this.handlers.onReplayTutorial()),d.append(p,m),a.append(d);let h=f(`div`,`settings-section`);h.append(f(`h3`,`settings-heading`,`Question bank`));let g=f(`p`,`settings-bank-info`,t.custom?`Current bank: imported file · ${t.count} questions`:`Current bank: built-in · ${t.count} questions`);g.dataset.testid=`bank-source`,h.append(g,f(`p`,`settings-desc`,`Export a question file from Study Island Teacher, then import it here. The file is checked before it is used. Your progress is not changed.`));let _=f(`div`,`settings-actions`),v=f(`input`);v.type=`file`,v.accept=`.json,application/json`,v.className=`visually-hidden`,v.dataset.testid=`settings-import-questions`,v.addEventListener(`change`,()=>{let e=v.files?.[0];e&&e.text().then(e=>{let t=this.handlers.onImportQuestions(e);this.showMessage(t.message,t.ok?`good`:`bad`)}).catch(()=>this.showMessage(`The file could not be read.`,`bad`)).finally(()=>{v.value=``})});let y=f(`label`,`btn btn-blue btn-small`);if(y.setAttribute(`for`,`setting-import-file`),y.append(f(`span`,``,`Import question file`)),v.id=`setting-import-file`,_.append(y,v),t.custom){let e=f(`button`,`btn btn-blue btn-small`,`Use built-in questions`);e.type=`button`,e.dataset.testid=`bank-reset`,e.addEventListener(`click`,()=>{let e=this.handlers.onUseBuiltInQuestions();this.showMessage(e.message,e.ok?`good`:`bad`)}),_.append(e)}if(h.append(_),this.message){let e=f(`p`,`settings-message ${this.message.tone}`,this.message.text);e.dataset.testid=`import-message`,e.setAttribute(`role`,`status`),h.append(e)}a.append(h);let b=f(`div`,`settings-section settings-danger`);if(b.append(f(`h3`,`settings-heading`,`Reset progress`)),b.append(f(`p`,`settings-desc`,`Deletes the island, resources, buildings, decorations, learning progress (lessons, quizzes and mistake review) and quest progress on this computer. The imported question file is kept.`)),this.confirming){let e=f(`div`,`confirm-box`);e.dataset.testid=`reset-confirm-box`,e.append(f(`p`,`confirm-text`,`Delete all progress? You cannot undo this.`));let t=f(`div`,`settings-actions`),n=f(`button`,`btn btn-danger btn-small`,`Yes, delete everything`);n.type=`button`,n.dataset.testid=`reset-confirm`,n.addEventListener(`click`,()=>this.handlers.onResetProgress());let r=f(`button`,`btn btn-blue btn-small`,`Keep my island`);r.type=`button`,r.dataset.testid=`reset-cancel`,r.addEventListener(`click`,()=>{this.confirming=!1,this.renderPanel()}),t.append(r,n),e.append(t),b.append(e)}else{let e=f(`button`,`btn btn-danger btn-small`,`Reset progress`);e.type=`button`,e.dataset.testid=`reset-start`,e.addEventListener(`click`,()=>{this.confirming=!0,this.message=null,this.renderPanel()}),b.append(e)}a.append(b);let x=f(`div`,`panel-footer`),S=f(`button`,`btn btn-green`,`Back to the island`);S.type=`button`,S.dataset.testid=`settings-done`,S.addEventListener(`click`,()=>this.handlers.onClose()),x.append(S),a.append(x),this.panel.append(n,a)}},wx=`viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`,Tx=[{title:`Welcome to Study Island!`,text:`This is your floating island. Learn new things, earn resources and build a town you like. This short guide shows you the buttons.`,icon:`<svg ${wx}><path d="M6 30c4-3 8-4 12-2l6 3 6-3c4-2 8-1 12 2"/><path d="M10 34c4 3 9 4 14 2 5 2 10 1 14-2"/><path d="M24 10l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/></svg>`,nextLabel:`Next`},{title:`Study and earn`,text:`Press Study and pick a subject. Each round has 5 questions. A new question gives the full reward: coins, wood, stone and XP. A question you answered before gives a smaller practice reward. Press 1-4 or A-D to answer.`,icon:`<svg ${wx}><path d="M8 12c5-2 11-2 16 1 5-3 11-3 16-1v24c-5-2-11-2-16 1-5-3-11-3-16-1z"/><path d="M24 13v24"/><path d="M13 19h6M13 25h6M29 19h6M29 25h6"/></svg>`,nextLabel:`Next`},{title:`Build on the island`,text:`Press Build, choose a building and press Place. A green ring means the spot is free. A red ring means you cannot build there, and the bar at the bottom tells you why. Click a green spot to build.`,icon:`<svg ${wx}><path d="M8 24l16-12 16 12"/><path d="M12 22v16h24V22"/><path d="M20 38V28h8v10"/><path d="M36 10l4 4-3 3-4-4z"/></svg>`,nextLabel:`Next`},{title:`Upgrade and grow`,text:`Click a building to see its level and upgrade it up to level 3. Higher student levels open new buildings, areas and decorations. Press the gear button to open Settings at any time.`,icon:`<svg ${wx}><path d="M24 8l12 7v16l-12 7-12-7V15z"/><path d="M24 30V18"/><path d="M19 23l5-5 5 5"/></svg>`,nextLabel:`Start playing`}],Ex=class{handlers;overlay;panel;open=!1;step=0;constructor(e,t){this.handlers=t,this.overlay=f(`div`,`overlay tutorial-overlay`),this.overlay.hidden=!0,this.overlay.dataset.testid=`tutorial-layer`,this.panel=f(`div`,`panel tutorial-panel`),this.overlay.append(this.panel),e.append(this.overlay)}isOpen(){return this.open}currentStep(){return this.step}show(e){this.open=!0,this.step=Math.max(0,Math.min(Tx.length-1,Math.floor(e))),this.render(),this.overlay.hidden=!1}hide(){this.open=!1,this.overlay.hidden=!0}render(){let e=Tx[this.step],t=Tx.length;this.panel.replaceChildren();let n=f(`div`,`panel-header`),r=f(`div`);r.append(f(`h2`,`panel-title`,e.title),f(`p`,`panel-sub`,`Step ${this.step+1} of ${t}`)),n.append(r);let i=f(`div`,`panel-body tutorial-body`),a=f(`div`,`tutorial-icon`);a.innerHTML=e.icon,i.append(a,f(`p`,`tutorial-text`,e.text));let o=f(`div`,`tutorial-dots`);o.setAttribute(`aria-hidden`,`true`);for(let e=0;e<t;e+=1)o.append(f(`span`,`tutorial-dot${e===this.step?` on`:``}`));i.append(o);let s=f(`div`,`panel-footer tutorial-footer`),c=f(`button`,`btn btn-blue tutorial-skip`,this.step===t-1?`Close`:`Skip guide`);c.type=`button`,c.dataset.testid=`tutorial-skip`,c.addEventListener(`click`,()=>this.handlers.onSkip());let l=f(`button`,`btn btn-green`,e.nextLabel);l.type=`button`,l.dataset.testid=`tutorial-next`,l.addEventListener(`click`,()=>this.handlers.onNext()),s.append(c,l),i.append(s),this.panel.append(n,i)}};function e5(e){let t=document.getElementById(`ui`)??document.body;t.replaceChildren();let n=document.createElement(`div`);n.className=`fatal`,n.textContent=e,t.append(n)}function t5(){let e=document.getElementById(`scene`),t=document.getElementById(`ui`);if(!(e instanceof HTMLCanvasElement)||!t)throw Error(`The page needs a #scene canvas and a #ui element.`);vt();let n,r=new ex(t,{onStudy:()=>n?.openQuizPicker(),onBuild:()=>n?.openBuildPanel(),onQuest:()=>n?.openFeature(`quest`),onNavigate:e=>n?.openFeature(e),onCancelPlacement:()=>n?.cancelPlacement(),onSettings:()=>n?.openSettings()}),i=new lx(t,{onClose:()=>n?.closeFeature()}),a=new gx(r.toastHost()),o=new xx(t,{onAccept:e=>n?.acceptQuest(e),onClose:()=>n?.closeFeature()}),s=new Sx(t),c=new oe(t,{onClose:()=>n?.closeFeature(),onOpenTopic:e=>n?.learningOpenTopic(e),onStartQuiz:e=>n?.learningStartQuiz(e),onAnswer:e=>n?.learningAnswer(e),onNext:()=>n?.learningNext(),onRetry:()=>n?.learningRetry(),onBackToTopics:()=>n?.learningBackToTopics(),onMarkReviewed:(e,t)=>n?.learningMarkReviewed(e,t),onResetProgress:()=>n?.learningResetProgress()}),l=new m8(t,{onPlace:e=>n?.requestPlacement(e),onPlaceDecor:e=>n?.requestDecorPlacement(e),onUpgrade:e=>n?.purchaseUpgrade(e),onInfo:e=>n?.openInfo(e),onClose:()=>n?.closeBuildPanel()}),u=new f8(t,{onUpgrade:e=>n?.purchaseUpgrade(e),onClose:()=>n?.closeInfo()}),d=new dx(t,{onPickTopic:e=>n?.pickTopic(e),onAnswer:e=>n?.answer(e),onNext:()=>n?.nextQuestion(),onPickAgain:()=>n?.pickAgain(),onFinish:()=>n?.finishRound(),onClose:()=>n?.finishRound()}),f=new Ex(t,{onNext:()=>n?.tutorialNext(),onSkip:()=>n?.tutorialSkip()}),p=new Cx(t,{onClose:()=>n?.closeSettings(),onToggleReducedMotion:e=>n?.toggleReducedMotion(e),onReplayTutorial:()=>n?.replayTutorial(),onImportQuestions:e=>n?.importQuestions(e)??{ok:!1,message:`The game is not ready.`},onUseBuiltInQuestions:()=>n?.useBuiltInQuestions()??{ok:!1,message:`The game is not ready.`},onResetProgress:()=>n?.resetProgress()}),m=new u8(e,{onBuildingClick:e=>n?.openInfo(e),onBuildingHover:e=>n?.hoverBuilding(e),onGroundMove:(e,t)=>n?.updatePlacement(e,t),onGroundClick:(e,t)=>n?.handleGroundClick(e,t),onPlacementCancel:()=>n?.cancelPlacement(),onQuestTarget:(e,t,r)=>n?.handleQuestTarget(e,t,r),onQuestHover:e=>n?.handleQuestHover(e),onAvatarArrive:(e,t)=>n?.handleAvatarArrive(e,t)});(n=new b6(m,r,l,u,d,f,p,i,o,s,a,c)).start();let h=performance.now(),g=0,_=e=>{let t=Math.min(.05,Math.max(0,(e-h)/1e3));h=e,g+=t,m.update(t,g),requestAnimationFrame(_)};requestAnimationFrame(_),window.addEventListener(`resize`,()=>m.resize())}try{t5()}catch(e){console.error(e),e5(`The 3D island could not start: ${e instanceof Error?e.message:String(e)}`)}