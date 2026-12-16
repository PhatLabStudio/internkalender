/* Hurtiglenker helt øverst på studiosidene. Vises bare når studio-PIN er brukt (plk-token finnes). */
(() => {
  const me = document.currentScript;
  const base = new URL("../", me.src); // nettstedets rot
  const LINKS = [
    ["", "Start", "M3 11.5 12 4l9 7.5M5.5 10v10h13V10"],
    ["phatlab-admin/", "Admin", "M4 10.5h16v10H4zM8 10.5V7a4 4 0 0 1 8 0v3.5"],
    ["produksjon.html", "Produksjon og artister", "M3 5h18v15H3zM3 10h18M8 3v4M16 3v4"],
    ["review.html", "Review", "M4 12h1M8 8v8M12 5v14M16 9v6M20 11v2"],
    ["booking.html", "Bookingkalender", "M3 5h18v15H3zM3 10h18M8 14h3"],
    ["phatlab-admin/okonomi.html", "Økonomi", "M12 3v18M17 7.5c0-1.9-2.2-3-5-3s-5 1.1-5 3 2.2 2.7 5 3.5 5 1.6 5 3.5-2.2 3-5 3-5-1.1-5-3"],
    ["phatlab-admin/avtaler.html", "Avtaler", "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"],
  ];
  const CSS = `
#qnav{position:relative;z-index:60;display:flex;align-items:center;gap:6px;padding:7px 14px;background:#0F0C18;border-bottom:1px solid #2D2640;overflow-x:auto;scrollbar-width:none;font:500 13px/1 Inter,system-ui,sans-serif}
#qnav::-webkit-scrollbar{display:none}
#qnav a,#qnav button{flex:none;display:inline-flex;align-items:center;gap:6px;padding:7px 11px;border-radius:9px;border:1px solid transparent;background:none;color:#C9C2E8;text-decoration:none;font:inherit;cursor:pointer;white-space:nowrap}
#qnav a:hover,#qnav button:hover{background:#1A1625;border-color:#2D2640;color:#F5F3FF}
#qnav a.on{background:linear-gradient(135deg,#D946EF,#7C3AED);color:#fff;font-weight:600}
#qnav svg{width:15px;height:15px;flex:none}
#qnav .qb{font-weight:700;letter-spacing:.06em;color:#F5F3FF;margin-right:6px;padding-left:4px}
#qnav .qb span{color:#FF6B6B}
#qnav .qs{flex:1;min-width:6px}
#qnav .qback{border-color:#2D2640;color:#F5F3FF}
@media (max-width:640px){#qnav{padding:6px 8px}#qnav .qb{display:none}#qnav a,#qnav button{padding:7px 9px}}
@media print{#qnav{display:none}}`;
  const tok = () => { try { return localStorage.getItem("plk-token"); } catch { return null; } };
  const here = (() => { const p = location.pathname.replace(/index\.html$/, ""); return p.replace(/artist\.html$/, "produksjon.html"); })();
  function build() {
    if (document.getElementById("qnav")) return;
    const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    const n = document.createElement("nav"); n.id = "qnav"; n.setAttribute("aria-label", "Hurtiglenker");
    const brand = document.createElement("a"); brand.className = "qb"; brand.href = base.href; brand.innerHTML = "PHAT <span>LAB</span>"; n.appendChild(brand);
    for (const [path, label, d] of LINKS) {
      const href = new URL(path, base); const a = document.createElement("a"); a.href = href.href;
      const hp = href.pathname.replace(/index\.html$/, "");
      if (hp === here && path !== "") a.className = "on";
      if (path === "" && (here === base.pathname)) a.className = "on";
      if (a.className === "on") a.setAttribute("aria-current", "page");
      a.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg><span class="ql">${label}</span>`;
      a.title = label; n.appendChild(a);
    }
    const sp = document.createElement("span"); sp.className = "qs"; n.appendChild(sp);
    let ref = null; try { ref = document.referrer ? new URL(document.referrer) : null; } catch {}
    if (ref && ref.origin === location.origin && history.length > 1 && ref.href !== location.href) {
      const b = document.createElement("button"); b.type = "button"; b.className = "qback"; b.innerHTML = "&#8592; Tilbake"; b.title = "Tilbake til forrige side"; b.onclick = () => history.back(); n.appendChild(b);
    }
    document.body.insertBefore(n, document.body.firstChild);
    const on = n.querySelector(".on"); if (on && n.scrollWidth > n.clientWidth) n.scrollLeft = on.offsetLeft - 60;
  }
  function check() { if (window.top !== window) return; if (tok()) build(); }
  if (document.body) check(); else document.addEventListener("DOMContentLoaded", check);
  // Vis raden med en gang etter innlogging med PIN
  let tries = 0; const iv = setInterval(() => { if (document.getElementById("qnav") || ++tries > 240) return clearInterval(iv); check(); }, 1000);
  window.addEventListener("storage", check);
})();
