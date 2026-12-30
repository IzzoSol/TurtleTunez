// Cinematic intro overlay — "Turtle Tunes by Shaddai AI".
// Additive only: self-contained DOM/CSS, dismisses on click/key or after
// 2.8s, once per session, never blocks the instrument underneath.
export function showIntro() {
  try {
    if (sessionStorage.getItem('tt-intro-seen')) return;
    sessionStorage.setItem('tt-intro-seen', '1');
  } catch (e) { /* private mode: still show, still dismissible */ }
  const el = document.createElement('div');
  el.setAttribute('role', 'presentation');
  el.style.cssText = 'position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:radial-gradient(900px 560px at 50% 38%,rgba(0,229,160,.22),transparent 60%),#04100b;color:#e7fff6;cursor:pointer;transition:opacity .6s ease;font-family:system-ui,sans-serif;text-align:center';
  el.innerHTML =
    '<div style="font-size:52px;animation:ttFloat 2.4s ease-in-out infinite">🐢</div>' +
    '<div style="font-weight:900;font-size:clamp(34px,7vw,64px);letter-spacing:.16em;background:linear-gradient(120deg,#9dffe3,#fff 45%,#00e5a0 80%);-webkit-background-clip:text;background-clip:text;color:transparent">TURTLE TUNES</div>' +
    '<div style="letter-spacing:.42em;font-size:12px;opacity:.85">BY SHADDAI AI</div>' +
    '<div style="opacity:.6;font-size:12px;margin-top:14px">tap anywhere to play</div>' +
    '<style>@keyframes ttFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}</style>';
  const dismiss = () => { el.style.opacity = '0'; setTimeout(() => el.remove(), 650); removeEventListener('keydown', dismiss); };
  el.addEventListener('click', dismiss);
  addEventListener('keydown', dismiss);
  setTimeout(dismiss, 2800);
  document.body.appendChild(el);
}
