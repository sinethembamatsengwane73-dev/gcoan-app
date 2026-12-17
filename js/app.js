/* GCOAN PWA – app logic (no frameworks, no build step) */
(() => {
  "use strict";
  const D = window.GCOAN;
  const $ = (s, r = document) => r.querySelector(s);
  const view = $("#view");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem("gcoan:" + k)) ?? d; } catch { return d; } },
    set(k, v) { localStorage.setItem("gcoan:" + k, JSON.stringify(v)); }
  };
  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const thumb = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  const waLink = text => `https://wa.me/${D.contact.whatsapp}?text=${encodeURIComponent(text)}`;
  const tel = n => `tel:${n}`;
  const fmtPhone = n => n.replace(/^\+268(\d{4})(\d{4})$/, "+268 $1 $2").replace(/^\+27(\d{2})(\d{3})(\d{4})$/, "+27 $1 $2 $3");

  const I = {
    play: '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>',
    tv: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.5-7-11a4 4 0 017-2.6A4 4 0 0119 10c0 6.5-7 11-7 11z"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/></svg>',
    gift: '<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="13" rx="1"/><path d="M12 8v13M3 12h18M12 8S10 3 7.5 4.5 9 8 12 8zm0 0s2-5 4.5-3.5S15 8 12 8z"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 005 5L15 12l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M3 21l1.6-4.6A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4.3-1.2z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8A5 5 0 0110.7 11l.8-1-1-2z"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 22s7-7 7-12a7 7 0 10-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    church: '<svg viewBox="0 0 24 24"><path d="M12 2v5M9.5 4.5h5M5 22V12l7-5 7 5v10M9 22v-5a3 3 0 016 0v5"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/></svg>',
    news: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/></svg>',
    bell: '<svg viewBox="0 0 24 24"><path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 004 0"/></svg>',
    share: '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',
    chev: '<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    fb: '<svg viewBox="0 0 24 24"><path d="M15 3h-3a4 4 0 00-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/></svg>',
    yt: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    fire: '<svg viewBox="0 0 24 24"><path d="M12 22a7 7 0 007-7c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-3 3-5 5-5 8a7 7 0 007 7z"/></svg>',
    download: '<svg viewBox="0 0 24 24"><path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"/></svg>'
  };

  /* ---------- state ---------- */
  let videos = D.videos.slice();
  let liveVideoId = null;           // set when the API finds a live stream
  let deferredInstall = null;

  /* ---------- helpers ---------- */
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2600);
  }
  function dailyWord() {
    const n = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 864e5);
    return D.dailyWord[n % D.dailyWord.length];
  }
  function greeting() {
    const h = new Date().getHours();
    return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  }
  const favs = () => store.get("favs", []);
  function toggleFav(id) {
    const f = favs(); const i = f.indexOf(id);
    i >= 0 ? f.splice(i, 1) : f.unshift(id);
    store.set("favs", f); toast(i >= 0 ? "Removed from My List" : "Saved to My List");
    return i < 0;
  }
  function vcard(v) {
    const on = favs().includes(v.id);
    return `<div class="vcard" data-play="${esc(v.id)}" role="button" tabindex="0" aria-label="Play ${esc(v.title)}">
      <div class="thumb"><img loading="lazy" src="${thumb(v.id)}" alt="">
        <div class="play"><span>${I.play}</span></div>
        ${v.dur ? `<span class="dur">${esc(v.dur)}</span>` : ""}
        <button class="fav-btn ${on ? "on" : ""}" data-fav="${esc(v.id)}" aria-label="Save to My List">${I.star}</button>
      </div>
      <h3>${esc(v.title)}</h3><p>${esc(v.speaker || "")}${v.cat ? " · " + esc(v.cat) : ""}</p></div>`;
  }
  function scheduleItems() {
    const today = new Date().getDay();
    const ord = x => x.day == null ? 99 : (x.day - today + 7) % 7;
    return D.schedule.slice().sort((a, b) => ord(a) - ord(b) || (a.start || "").localeCompare(b.start || ""))
      .map(s => {
        if (s.day == null) return `<li><div class="day">TBA<b></b></div><div><h3>${esc(s.title)}</h3><p>Day and time to be announced · ${esc(s.place || "")}</p></div></li>`;
        const when = s.start ? `${s.start}${s.end ? "–" + s.end : ""}` : "Time to be announced";
        return `<li class="${s.day === today ? "today" : ""}"><div class="day">${DAYS[s.day]}<b>${s.day === today ? "Today" : ""}</b></div>
          <div><h3>${esc(s.title)}</h3><p>${esc(when)} · ${esc(s.place || "")}</p></div></li>`;
      }).join("");
  }
  const fmtDate = d => d ? new Date(d + "T12:00:00").toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "long", year: "numeric" }) : "";
  const todayStr = () => new Date().toISOString().slice(0, 10);
  const upcoming = () => (D.events || []).filter(e => e.date >= todayStr()).sort((a, b) => a.date.localeCompare(b.date));
  const pastEvents = () => (D.events || []).filter(e => e.date < todayStr()).sort((a, b) => b.date.localeCompare(a.date));
  const eventCard = e => `<div class="card news-item"><span class="label">${esc(fmtDate(e.date))}${e.time ? " · " + esc(e.time) : ""}</span><h3>${esc(e.title)}</h3>${e.place || e.note ? `<p>${esc([e.place, e.note].filter(Boolean).join(" · "))}</p>` : ""}</div>`;
  function isScheduledLiveNow() {
    const now = new Date(), d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
    return D.schedule.some(s => {
      if (s.day !== d || !s.start || !s.end) return false;
      const [a, b] = [s.start, s.end].map(t => { const [h, mm] = t.split(":").map(Number); return h * 60 + mm; });
      return m >= a && m <= b;
    });
  }
  function liveEmbedSrc() {
    return liveVideoId
      ? `https://www.youtube-nocookie.com/embed/${liveVideoId}?autoplay=1&playsinline=1`
      : `https://www.youtube.com/embed/live_stream?channel=${D.youtube.channelId}&autoplay=1&playsinline=1`;
  }
  function setLive(on) {
    $("#livePill").hidden = !on;
  }

  /* ---------- views ---------- */
  const routes = {
    "/": (q) => {
      const w = dailyWord(); const c = D.church;
      const t = q.get("t") || "home";
      const featured = videos.find(v => v.featured) || videos[0];
      const recent = videos.slice(0, 10);
      const latest = videos.filter(v => v.cat === "Sermons").slice(0, 8);
      const miracles = videos.filter(v => ["Miracles", "Testimonies"].includes(v.cat)).slice(0, 8);
      const prophecy = videos.filter(v => ["Prophecy", "Fire on the Altar"].includes(v.cat)).slice(0, 8);
      const replays = videos.filter(v => ["Sermons", "Highlights", "Fire on the Altar"].includes(v.cat));
      const tabs = [["home", "Home"], ["replay", "Live Service Replay"], ["events", "Events & Updates"]];
      const header = `
      <section class="hero hero-compact">
        <img class="bg" src="${esc(c.leaderPhoto)}" onerror="this.onerror=null;this.src='${esc(c.leaderPhotoFallback)}'" alt="${esc(c.leader)}">
        <div class="hero-content">
          <span class="eyebrow">${esc(c.leaderTitle)}</span>
          <h1>${esc(c.leader)}<span>GRACE @ WORK</span></h1>
          <p>${esc(c.motto || "")}</p>
        </div>
      </section>
      <nav class="subtabs" aria-label="Home sections">${tabs.map(([k, n]) => `<a href="#/?t=${k}" class="${t === k ? "on" : ""}">${esc(n)}</a>`).join("")}</nav>`;

      if (t === "replay") return header + `
      <div class="section"><div class="section-head"><h2>Live Service Replay</h2><a href="#/watch">Library</a></div>
        <div class="vgrid">${replays.map(vcard).join("")}</div></div>`;

      if (t === "events") return header + `
      ${upcoming().length ? `<div class="section"><div class="section-head"><h2>Coming Up</h2></div>${upcoming().map(eventCard).join("")}</div>` : ""}
      <div class="section"><div class="section-head"><h2>This Week</h2></div><div class="card"><ul class="sched">${scheduleItems()}</ul></div></div>
      <div class="section"><div class="section-head"><h2>Updates</h2></div>${D.news.map(n => `<div class="card news-item"><span class="label">${n.date ? esc(fmtDate(n.date)) : "Outreach"}</span><h3>${esc(n.title)}</h3><p>${esc(n.body)}</p>${n.link ? `<p style="margin-top:10px"><a class="gold" target="_blank" rel="noopener" href="${esc(n.link)}">Read the full story →</a></p>` : ""}</div>`).join("")}</div>
      ${pastEvents().length ? `<div class="section"><div class="section-head"><h2>Past Events</h2></div>${pastEvents().map(eventCard).join("")}</div>` : ""}`;

      return header + `
      <div class="section"><div class="section-head"><h2>Live</h2></div>
        <a class="live-banner" href="#/live">
          <span class="lb-badge"><i></i>LIVE</span>
          <span class="lb-small">Click here to watch</span>
          <span class="lb-big">GCOAN LIVE</span>
          <span class="lb-sub">Agape TV · Prophet Agape Eternity</span>
        </a></div>
      <div class="section"><div class="section-head"><h2>Recent Uploads</h2><a href="#/watch">See all</a></div>
        <div class="rail">${recent.map(vcard).join("")}</div></div>
      <div class="quick">
        <a href="#/prayer"><span class="q-ic">${I.heart}</span>Prayer</a>
        <a href="#/give"><span class="q-ic">${I.gift}</span>Give</a>
        <a href="#/testimony"><span class="q-ic">${I.star}</span>Testify</a>
        <a href="#/church"><span class="q-ic">${I.church}</span>Our Church</a>
      </div>
      ${upcoming().length ? `<div class="section"><div class="section-head"><h2>Coming Up</h2><a href="#/?t=events">All events</a></div>${upcoming().slice(0, 1).map(eventCard).join("")}</div>` : ""}
      <div class="section"><div class="card word"><span class="label">Word for today</span>
        <blockquote>${esc(w.text)}</blockquote><cite>${esc(w.ref)}</cite>
        <div style="margin-top:12px"><button class="btn btn-ghost" data-share-word>${I.share} Share</button></div></div></div>
      <div class="section"><div class="theme-banner"><span class="label">2026 Theme</span><h3>${esc(c.theme2026.title)}</h3><p>${esc(c.theme2026.scripture)}</p></div></div>
      <div class="section"><div class="section-head"><h2>Sermons</h2><a href="#/watch?c=Sermons">See all</a></div>
        <div class="rail">${latest.map(vcard).join("")}</div></div>
      <div class="section"><div class="section-head"><h2>Miracles &amp; Testimonies</h2><a href="#/watch?c=Miracles">See all</a></div>
        <div class="rail">${miracles.map(vcard).join("")}</div></div>
      <div class="section"><div class="section-head"><h2>Prophecy &amp; Fire</h2><a href="#/watch?c=Prophecy">See all</a></div>
        <div class="rail">${prophecy.map(vcard).join("")}</div></div>
      <div class="section"><div class="card" style="text-align:center"><span class="label">Need prayer right now?</span>
        <h3 style="margin:8px 0 12px">Call the prayer line</h3>
        <div class="btn-row" style="justify-content:center">
          <a class="btn btn-gold" href="${tel(D.contact.prayerLines[0])}">${I.phone} Call</a>
          <a class="btn btn-ghost" target="_blank" rel="noopener" href="${waLink("Hello, I need prayer.")}">${I.wa} WhatsApp</a>
        </div></div></div>`;
    },

    "/live": () => `
      <div class="live-frame"><iframe id="liveFrame" src="${liveEmbedSrc()}" title="Agape TV live" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
      <div class="live-status">${liveVideoId || isScheduledLiveNow() ? '<span class="badge-live"><i></i>LIVE NOW</span>' : '<span class="badge-off">AGAPE TV</span>'}
        <span class="muted" style="font-size:.85rem">${liveVideoId ? "Prophet Agape Eternity is live" : "If we're not live, the player shows our next broadcast."}</span></div>
      <div class="section"><div class="btn-row">
        <a class="btn btn-red" target="_blank" rel="noopener" href="${D.social.youtube}/live">${I.yt} Open in YouTube</a>
        <a class="btn btn-ghost" target="_blank" rel="noopener" href="${D.social.facebook}/live">${I.fb} Facebook Live</a>
        <button class="btn btn-ghost" data-remind>${I.bell} Remind me</button>
      </div></div>
      <div class="section"><div class="section-head"><h2>Programme Guide</h2></div><div class="card"><ul class="sched">${scheduleItems()}</ul></div></div>
      <div class="section"><div class="section-head"><h2>Catch Up</h2><a href="#/watch">All videos</a></div>
        <div class="rail">${videos.slice(0, 8).map(vcard).join("")}</div></div>
      <div class="section"><div class="card"><span class="label">Connect by faith</span>
        <p style="margin:8px 0 12px">Watching the mass prayer? Send your prayer point and the team will stand with you.</p>
        <a class="btn btn-gold btn-block" href="#/prayer">${I.heart} Send a prayer request</a></div></div>`,

    "/watch": (q) => {
      const cat = q.get("c") || "All";
      const cats = D.categories;
      return `<div class="page-title"><h1>Sermons &amp; Videos</h1><p>Messages, miracles and prophecy from Agape TV.</p></div>
        <label class="search"><span class="sr">Search</span>${I.search}<input id="vSearch" type="search" placeholder="Search sermons…" autocomplete="off"></label>
        <div class="chips" id="chips">${["My List", ...cats].map(c => `<button class="chip ${c === cat ? "on" : ""}" data-cat="${esc(c)}">${c === "My List" ? "★ My List" : esc(c)}</button>`).join("")}</div>
        <div class="section" style="padding-top:4px"><div class="vgrid" id="vgrid"></div></div>`;
    },

    "/prayer": () => {
      const mine = store.get("prayers", []);
      return `<div class="page-title"><h1>Prayer Requests</h1><p>“Is any sick among you? let him call for the elders of the church.” James 5:14</p></div>
      <div class="section"><div class="card">
        <span class="label">Prayer lines</span>
        <ul class="list">${D.contact.prayerLines.map(n => `<li><a href="${tel(n)}"><span class="li-ic">${I.phone}</span><span class="li-txt"><b>${fmtPhone(n)}</b><small>Eswatini prayer &amp; counselling line</small></span>${I.chev}</a></li>`).join("")}
          ${D.contact.southAfricaLine ? `<li><a href="${tel(D.contact.southAfricaLine)}"><span class="li-ic">${I.phone}</span><span class="li-txt"><b>${fmtPhone(D.contact.southAfricaLine)}</b><small>South Africa line</small></span>${I.chev}</a></li>` : ""}
          <li><a target="_blank" rel="noopener" href="${waLink("Hello, I need prayer.")}"><span class="li-ic">${I.wa}</span><span class="li-txt"><b>WhatsApp +${D.contact.whatsapp.replace(/^268(\d{4})(\d{4})$/, "268 $1 $2")}</b><small>Chat with the prayer team</small></span>${I.chev}</a></li>
        </ul></div></div>
      <div class="section"><form class="card form" id="prayerForm" autocomplete="on">
        <span class="label">Send a prayer request</span>
        <div class="row"><div><label for="pName">Your name</label><input id="pName" name="name" required maxlength="60" value="${esc(store.get("profile", {}).name || "")}"></div>
        <div><label for="pTown">Town / Country</label><input id="pTown" name="town" maxlength="60" value="${esc(store.get("profile", {}).town || "")}"></div></div>
        <label for="pType">Prayer need</label>
        <select id="pType" name="type"><option>Healing</option><option>Deliverance</option><option>Family &amp; Marriage</option><option>Finances &amp; Work</option><option>Children &amp; Fruit of the womb</option><option>Studies</option><option>Salvation</option><option>Other</option></select>
        <label for="pMsg">Your request</label><textarea id="pMsg" name="message" required maxlength="1500" placeholder="Share what you would like the Prophet and the prayer team to pray about…"></textarea>
        <label class="check"><input type="checkbox" name="private" checked> Keep my request private</label>
        <div style="margin-top:16px"><button class="btn btn-gold btn-block" type="submit">${I.wa} Send via WhatsApp</button></div>
        <p class="muted" style="font-size:.75rem;margin:10px 0 0">Your request opens in WhatsApp so it reaches the prayer team directly. A copy is kept only on this phone.</p>
      </form></div>
      ${mine.length ? `<div class="section"><div class="section-head"><h2>My Requests</h2><button class="chip" data-clear-prayers>Clear</button></div>
        <div class="card"><ul class="list">${mine.map(p => `<li><div class="li" style="display:flex;gap:14px;padding:12px 4px"><span class="li-ic">${I.heart}</span><span class="li-txt"><b>${esc(p.type)}</b><small>${new Date(p.at).toLocaleDateString()} · ${esc(p.message.slice(0, 90))}${p.message.length > 90 ? "…" : ""}</small></span></div></li>`).join("")}</ul></div></div>` : ""}`;
    },

    "/testimony": () => `<div class="page-title"><h1>Share Your Testimony</h1><p>“They overcame him by the blood of the Lamb, and by the word of their testimony.” Revelation 12:11</p></div>
      <div class="section"><form class="card form" id="testiForm">
        <div class="row"><div><label for="tName">Your name</label><input id="tName" name="name" required maxlength="60" value="${esc(store.get("profile", {}).name || "")}"></div>
        <div><label for="tTown">Town / Country</label><input id="tTown" name="town" maxlength="60" value="${esc(store.get("profile", {}).town || "")}"></div></div>
        <label for="tMsg">What has God done for you?</label><textarea id="tMsg" name="message" required maxlength="2000"></textarea>
        <label class="check"><input type="checkbox" name="share" checked> I'm happy for the church to share this</label>
        <div style="margin-top:16px"><button class="btn btn-gold btn-block" type="submit">${I.wa} Send testimony</button></div>
      </form></div>
      <div class="section"><div class="section-head"><h2>Grace @ Work</h2><a href="#/watch?c=Testimonies">See all</a></div>
        <div class="vgrid">${videos.filter(v => ["Testimonies", "Miracles"].includes(v.cat)).map(vcard).join("")}</div></div>`,

    "/give": () => {
      const g = D.giving; const b = g.bank || {};
      const rows = [];
      if (g.momoNumber) rows.push(["MTN MoMo", g.momoNumber, g.momoName]);
      if (g.eMaliNumber) rows.push(["e-Mali", g.eMaliNumber, ""]);
      const bankRows = b.accountNumber ? [["Bank", b.bank], ["Account name", b.accountName], ["Account number", b.accountNumber], ["Branch code", b.branchCode]].filter(r => r[1]) : [];
      const has = rows.length || bankRows.length || g.onlineUrl;
      return `<div class="page-title"><h1>Give &amp; Partner</h1><p>“Give, and it shall be given unto you.” Luke 6:38</p></div>
      <div class="section"><div class="theme-banner"><span class="label">Partner with the vision</span><h3>Tithes, offerings &amp; seeds</h3>
        <p>Your giving supports services, Agape TV broadcasts and outreach such as the 2026 Jubilee donations.</p></div></div>
      ${rows.length ? `<div class="section"><div class="card"><span class="label">Mobile money</span>${rows.map(r => `<div class="give-row"><div><span>${esc(r[0])}${r[2] ? " · " + esc(r[2]) : ""}</span><br><b>${esc(r[1])}</b></div><button class="copy" data-copy="${esc(r[1])}">Copy</button></div>`).join("")}</div></div>` : ""}
      ${bankRows.length ? `<div class="section"><div class="card"><span class="label">Bank transfer</span>${bankRows.map(r => `<div class="give-row"><div><span>${esc(r[0])}</span><br><b>${esc(r[1])}</b></div><button class="copy" data-copy="${esc(r[1])}">Copy</button></div>`).join("")}
        <p class="muted" style="font-size:.78rem;margin:10px 0 0">Use your name and “Tithe”, “Offering” or “Seed” as the reference.</p></div></div>` : ""}
      ${g.onlineUrl ? `<div class="section"><a class="btn btn-gold btn-block" target="_blank" rel="noopener" href="${esc(g.onlineUrl)}">${I.gift} Give online</a></div>` : ""}
      <div class="section"><div class="card"><span class="label">${has ? "Need help giving?" : "How to give"}</span>
        <p style="margin:8px 0 12px">${has ? "Message the church office and they will help you." : "Message the church office on WhatsApp and they will share the giving details with you."}</p>
        <a class="btn ${has ? "btn-ghost" : "btn-gold"} btn-block" target="_blank" rel="noopener" href="${waLink("Hello, I would like to give / partner with GCOAN. Please share the details.")}">${I.wa} WhatsApp the church</a></div></div>`;
    },

    "/church": () => {
      const c = D.church;
      return `<div class="page-title"><h1>Our Church</h1></div>
      <div class="section"><div class="card"><div class="profile">
        <img src="${esc(c.leaderPhoto)}" onerror="this.onerror=null;this.src='${esc(c.leaderPhotoFallback)}'" alt="${esc(c.leader)}">
        <div><span class="label">Leader</span><h2>${esc(c.leader)}</h2><p>${esc(c.leaderTitle)}${c.motto ? "<br><i>" + esc(c.motto) + "</i>" : ""}</p></div></div>
        <p style="margin:14px 0 0">${esc(c.leaderBio)}</p>
        <div class="btn-row" style="margin-top:14px">
          <a class="btn btn-ghost" target="_blank" rel="noopener" href="${D.social.facebook}">${I.fb} Facebook</a>
          <a class="btn btn-ghost" target="_blank" rel="noopener" href="${D.social.instagram}">${I.ig} Instagram</a>
          <a class="btn btn-ghost" target="_blank" rel="noopener" href="${D.social.youtube}">${I.yt} Agape TV</a>
        </div></div></div>
      ${(c.leadership || []).length ? `<div class="section"><div class="card"><span class="label">Leadership</span><ul class="list">${c.leadership.map(l => `<li><div class="li" style="display:flex;gap:14px;padding:12px 4px"><span class="li-ic">${I.user}</span><span class="li-txt"><b>${esc(l.name)}</b><small>${esc(l.role)}</small></span></div></li>`).join("")}</ul></div></div>` : ""}
      <div class="section"><div class="card"><span class="label">About ${esc(c.short)}</span><h3 style="margin:6px 0 8px">${esc(c.name)}</h3><p style="margin:0">${esc(c.about)}</p></div></div>
      <div class="section"><div class="theme-banner"><span class="label">2026 Theme · ${esc(c.theme2026.scripture)}</span><h3>${esc(c.theme2026.title)}</h3><p>“${esc(c.theme2026.text)}”</p></div></div>
      <div class="section"><div class="card"><span class="label">Ministries</span><ul class="list">
        <li><a href="#/live"><span class="li-ic">${I.tv}</span><span class="li-txt"><b>Agape TV</b><small>Services, mass prayer and teaching, live and on demand</small></span>${I.chev}</a></li>
        <li><a href="#/watch?c=Fire%20on%20the%20Altar"><span class="li-ic">${I.fire}</span><span class="li-txt"><b>Fire on the Altar</b><small>All-night prayer and ministration</small></span>${I.chev}</a></li>
        <li><a href="#/prayer"><span class="li-ic">${I.heart}</span><span class="li-txt"><b>Prayer &amp; Counselling</b><small>Prayer lines and WhatsApp prayer team</small></span>${I.chev}</a></li>
        <li><a href="#/news"><span class="li-ic">${I.gift}</span><span class="li-txt"><b>Humanitarian Outreach</b><small>Grace @ Work in the community</small></span>${I.chev}</a></li>
      </ul></div></div>
      <div class="section"><a class="btn btn-gold btn-block" href="#/branches">${I.pin} Find a branch</a></div>`;
    },

    "/branches": () => `<div class="page-title"><h1>Branches</h1><p>Worship with us across Eswatini.</p></div>
      <div class="section"><div class="card"><ul class="list">${D.branches.map(b => `<li>${b.map ? `<a target="_blank" rel="noopener" href="${esc(b.map)}">` : `<div class="li" style="display:flex;gap:14px;padding:14px 4px">`}
        <span class="li-ic">${I.pin}</span><span class="li-txt"><b>${esc(b.name)}</b><small>${esc(b.area)}${b.note && !/^TODO/.test(b.note) ? " · " + esc(b.note) : ""}</small></span>${b.map ? I.chev + "</a>" : "</div>"}</li>`).join("")}</ul></div></div>
      <div class="section"><div class="card"><span class="label">Where the Prophet has also ministered</span><p style="margin:8px 0 0">${esc([...new Set((D.events || []).map(e => e.place).filter(p => p && !/Siphofaneni/.test(p)))].join(" · "))}</p><p class="muted" style="font-size:.78rem;margin:6px 0 0">Healing and all-night prayer services, not permanent branches.</p></div></div>
      <div class="section"><div class="card"><span class="label">Can't find a branch near you?</span><p style="margin:8px 0 12px">Join us online on Agape TV or ask the church office about a fellowship near you.</p>
        <a class="btn btn-ghost btn-block" target="_blank" rel="noopener" href="${waLink("Hello, is there a GCOAN branch near me? I'm in: ")}">${I.wa} Ask on WhatsApp</a></div></div>`,

    "/news": () => `<div class="page-title"><h1>News &amp; Events</h1></div>
      ${upcoming().length ? `<div class="section"><div class="section-head"><h2>Coming Up</h2></div>${upcoming().map(eventCard).join("")}</div>` : ""}
      <div class="section"><div class="section-head"><h2>Church News</h2></div>${D.news.map(n => `<div class="card news-item"><span class="label">${n.date ? esc(fmtDate(n.date)) : "Outreach"}</span>
        <h3>${esc(n.title)}</h3><p>${esc(n.body)}</p>${n.link ? `<p style="margin-top:10px"><a class="gold" target="_blank" rel="noopener" href="${esc(n.link)}">Read the full story →</a></p>` : ""}</div>`).join("")}</div>
      ${pastEvents().length ? `<div class="section"><div class="section-head"><h2>Past Events</h2></div>${pastEvents().map(eventCard).join("")}</div>` : ""}
      <div class="section"><div class="section-head"><h2>Outreach on video</h2></div><div class="vgrid">${videos.filter(v => v.cat === "Outreach").map(vcard).join("")}</div></div>`,

    "/more": () => `<div class="page-title"><h1>More</h1></div>
      <div class="section"><div class="card"><ul class="list">
        <li><a href="#/church"><span class="li-ic">${I.church}</span><span class="li-txt"><b>Our Church &amp; the Prophet</b><small>About GCOAN and Prophet Agape Eternity</small></span>${I.chev}</a></li>
        <li><a href="#/branches"><span class="li-ic">${I.pin}</span><span class="li-txt"><b>Branches</b><small>Find a place to worship</small></span>${I.chev}</a></li>
        <li><a href="#/give"><span class="li-ic">${I.gift}</span><span class="li-txt"><b>Give &amp; Partner</b><small>Tithes, offerings and seeds</small></span>${I.chev}</a></li>
        <li><a href="#/testimony"><span class="li-ic">${I.star}</span><span class="li-txt"><b>Share a Testimony</b><small>Tell us what God has done</small></span>${I.chev}</a></li>
        <li><a href="#/news"><span class="li-ic">${I.news}</span><span class="li-txt"><b>News &amp; Events</b><small>Upcoming services, outreach and history</small></span>${I.chev}</a></li>
        <li><a href="#/watch?c=My%20List"><span class="li-ic">${I.star}</span><span class="li-txt"><b>My List</b><small>Videos you saved</small></span>${I.chev}</a></li>
        <li><a href="#/profile"><span class="li-ic">${I.user}</span><span class="li-txt"><b>My Profile &amp; Settings</b><small>Name, notifications, install</small></span>${I.chev}</a></li>
      </ul></div></div>
      <div class="section"><div class="card"><span class="label">Contact</span><ul class="list">
        <li><a href="${tel(D.contact.prayerLines[0])}"><span class="li-ic">${I.phone}</span><span class="li-txt"><b>${fmtPhone(D.contact.prayerLines[0])}</b><small>Call the church</small></span>${I.chev}</a></li>
        <li><a target="_blank" rel="noopener" href="${waLink("Hello GCOAN")}"><span class="li-ic">${I.wa}</span><span class="li-txt"><b>WhatsApp</b><small>+${D.contact.whatsapp}</small></span>${I.chev}</a></li>
        ${D.contact.address ? `<li><a target="_blank" rel="noopener" href="${esc(D.contact.mapUrl || "#/branches")}"><span class="li-ic">${I.pin}</span><span class="li-txt"><b>Visit us</b><small>${esc(D.contact.address)}</small></span>${I.chev}</a></li>` : ""}
        ${D.contact.email ? `<li><a href="mailto:${esc(D.contact.email)}"><span class="li-ic">${I.mail}</span><span class="li-txt"><b>Email</b><small>${esc(D.contact.email)}</small></span>${I.chev}</a></li>` : ""}
        <li><a target="_blank" rel="noopener" href="${D.social.facebook}"><span class="li-ic">${I.fb}</span><span class="li-txt"><b>Facebook</b><small>Prophet Agape Eternity</small></span>${I.chev}</a></li>
        <li><a target="_blank" rel="noopener" href="${D.social.instagram}"><span class="li-ic">${I.ig}</span><span class="li-txt"><b>Instagram</b><small>@prophetagapeeternity</small></span>${I.chev}</a></li>
        <li><a target="_blank" rel="noopener" href="${D.social.youtube}"><span class="li-ic">${I.yt}</span><span class="li-txt"><b>YouTube</b><small>Agape TV</small></span>${I.chev}</a></li>
      </ul></div></div>
      <div class="section"><button class="btn btn-ghost btn-block" data-share-app>${I.share} Share this app</button></div>
      <p class="muted" style="text-align:center;font-size:.75rem;padding:10px 16px">${esc(D.church.name)} · ${esc(D.church.country)}</p>`,

    "/profile": () => {
      const p = store.get("profile", {});
      const perm = "Notification" in window ? Notification.permission : "unsupported";
      const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
      const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
      return `<div class="page-title"><h1>My Profile</h1></div>
      <div class="section"><form class="card form" id="profileForm">
        <label for="prName">Name</label><input id="prName" name="name" maxlength="60" value="${esc(p.name || "")}">
        <label for="prTown">Town / Country</label><input id="prTown" name="town" maxlength="60" value="${esc(p.town || "")}">
        <label for="prBranch">Home branch</label><select id="prBranch" name="branch"><option value="">Choose…</option>${D.branches.map(b => `<option ${p.branch === b.name ? "selected" : ""}>${esc(b.name)}</option>`).join("")}<option ${p.branch === "Online / Agape TV" ? "selected" : ""}>Online / Agape TV</option></select>
        <div style="margin-top:16px"><button class="btn btn-gold btn-block" type="submit">Save</button></div>
        <p class="muted" style="font-size:.75rem;margin:10px 0 0">Saved on this phone only and used to fill in your prayer requests.</p>
      </form></div>
      <div class="section"><div class="card"><span class="label">Notifications</span>
        <p style="margin:8px 0 12px">${perm === "granted" ? "Notifications are on. You'll be reminded before services while the app is open or installed." : perm === "denied" ? "Notifications are blocked. Turn them on in your phone's settings for this app." : perm === "unsupported" ? (ios && !standalone ? "On iPhone, add the app to your Home Screen first, then turn on notifications here." : "This browser doesn't support notifications.") : "Get a reminder before services and when we go live."}</p>
        ${perm === "default" ? `<button class="btn btn-gold btn-block" data-notify>${I.bell} Turn on notifications</button>` : ""}</div></div>
      <div class="section"><div class="card"><span class="label">Install the app</span>
        <p style="margin:8px 0 12px">${standalone ? "The GCOAN app is installed on this device." : ios ? "In Safari tap the Share button, then “Add to Home Screen”." : "Install GCOAN on your phone for one-tap access, full screen and offline use."}</p>
        ${!standalone && !ios ? `<button class="btn btn-gold btn-block" data-install>${I.download} Install GCOAN</button>` : ""}</div></div>`;
    }
  };

  /* ---------- watch page behaviour ---------- */
  function renderGrid(cat, term) {
    const g = $("#vgrid"); if (!g) return;
    let list = cat === "My List" ? favs().map(id => videos.find(v => v.id === id)).filter(Boolean)
      : videos.filter(v => cat === "All" || v.cat === cat);
    if (term) { const t = term.toLowerCase(); list = list.filter(v => (v.title + " " + v.speaker + " " + v.cat).toLowerCase().includes(t)); }
    g.innerHTML = list.length ? list.map(vcard).join("") : `<div class="empty">${cat === "My List" ? "Tap ★ on any video to save it here." : "No videos found."}</div>`;
  }
  function bindWatch(q) {
    let cat = q.get("c") || "All";
    renderGrid(cat, "");
    $("#chips").addEventListener("click", e => {
      const b = e.target.closest("[data-cat]"); if (!b) return;
      cat = b.dataset.cat; document.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c === b));
      renderGrid(cat, $("#vSearch").value);
    });
    $("#vSearch").addEventListener("input", e => renderGrid(cat, e.target.value));
  }

  /* ---------- forms ---------- */
  async function postToApi(path, body) {
    if (!D.apiBase) return;
    try { await fetch(D.apiBase.replace(/\/$/, "") + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); } catch { /* offline: WhatsApp still carries it */ }
  }
  function bindForms() {
    const pf = $("#prayerForm");
    if (pf) pf.addEventListener("submit", e => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(pf)); f.private = !!pf.private.checked;
      const text = `🙏 *PRAYER REQUEST* (GCOAN App)\n*Name:* ${f.name}\n*From:* ${f.town || "-"}\n*Need:* ${f.type}\n${f.private ? "*Private:* Yes\n" : ""}\n${f.message}`;
      const list = store.get("prayers", []); list.unshift({ ...f, at: Date.now() }); store.set("prayers", list.slice(0, 30));
      const prof = store.get("profile", {}); store.set("profile", { ...prof, name: f.name, town: f.town });
      postToApi("/api/prayers", f);
      window.open(waLink(text), "_blank", "noopener");
      toast("Opening WhatsApp… we are standing with you in prayer");
      setTimeout(render, 600);
    });
    const tf = $("#testiForm");
    if (tf) tf.addEventListener("submit", e => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(tf)); f.share = !!tf.share.checked;
      const text = `✨ *TESTIMONY* (GCOAN App)\n*Name:* ${f.name}\n*From:* ${f.town || "-"}\n*OK to share:* ${f.share ? "Yes" : "No"}\n\n${f.message}`;
      postToApi("/api/testimonies", f);
      window.open(waLink(text), "_blank", "noopener");
      toast("Thank you! To God be the glory"); tf.reset();
    });
    const prf = $("#profileForm");
    if (prf) prf.addEventListener("submit", e => {
      e.preventDefault(); store.set("profile", Object.fromEntries(new FormData(prf))); toast("Profile saved");
    });
  }

  /* ---------- player ---------- */
  function openPlayer(id) {
    const v = videos.find(x => x.id === id) || { id, title: "Agape TV", speaker: "" };
    $("#playerFrame").src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&playsinline=1&rel=0&modestbranding=1`;
    const on = favs().includes(id);
    $("#playerMeta").innerHTML = `<h3>${esc(v.title)}</h3><p>${esc(v.speaker)}${v.cat ? " · " + esc(v.cat) : ""}</p>
      <div class="btn-row"><button class="btn btn-ghost" data-fav="${esc(id)}">${I.star} ${on ? "Saved" : "Save"}</button>
      <button class="btn btn-ghost" data-share-video="${esc(id)}">${I.share} Share</button>
      <a class="btn btn-ghost" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${encodeURIComponent(id)}">${I.yt} YouTube</a></div>`;
    $("#player").hidden = false; document.body.style.overflow = "hidden";
    const h = store.get("history", []).filter(x => x !== id); h.unshift(id); store.set("history", h.slice(0, 20));
  }
  function closePlayer() {
    $("#player").hidden = true; $("#playerFrame").src = "about:blank"; document.body.style.overflow = "";
  }

  async function share(data) {
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(`${data.text ? data.text + "\n" : ""}${data.url || ""}`); toast("Link copied"); }
    } catch { /* user cancelled */ }
  }

  /* ---------- global clicks ---------- */
  document.addEventListener("click", async e => {
    const fav = e.target.closest("[data-fav]");
    if (fav) {
      e.stopPropagation(); const on = toggleFav(fav.dataset.fav);
      document.querySelectorAll(`[data-fav="${CSS.escape(fav.dataset.fav)}"]`).forEach(b => b.classList.toggle("on", on));
      if (fav.closest("#playerMeta")) fav.innerHTML = `${I.star} ${on ? "Saved" : "Save"}`;
      if (location.hash.includes("My%20List") || location.hash.includes("My List")) { const c = $(".chip.on"); if (c?.dataset.cat === "My List") renderGrid("My List", $("#vSearch")?.value); }
      return;
    }
    const p = e.target.closest("[data-play]"); if (p) { openPlayer(p.dataset.play); return; }
    if (e.target.closest("#playerClose")) { closePlayer(); return; }
    const cp = e.target.closest("[data-copy]");
    if (cp) { try { await navigator.clipboard.writeText(cp.dataset.copy); toast("Copied"); } catch { toast(cp.dataset.copy); } return; }
    if (e.target.closest("[data-share-word]")) { const w = dailyWord(); share({ title: "Word for today", text: `“${w.text}” — ${w.ref}\n\nGrace Centre Church of All Nations`, url: location.origin + location.pathname }); return; }
    if (e.target.closest("[data-share-app]")) { share({ title: "GCOAN App", text: "Watch Prophet Agape Eternity live and send prayer requests with the GCOAN app", url: location.origin + location.pathname }); return; }
    const sv = e.target.closest("[data-share-video]");
    if (sv) { const v = videos.find(x => x.id === sv.dataset.shareVideo); share({ title: v?.title, text: `${v?.title} – ${v?.speaker}`, url: `https://youtu.be/${sv.dataset.shareVideo}` }); return; }
    if (e.target.closest("[data-clear-prayers]")) { store.set("prayers", []); render(); return; }
    if (e.target.closest("[data-notify]") || e.target.closest("[data-remind]")) { enableNotifications(); return; }
    if (e.target.closest("[data-install]") || e.target.closest("#installBtn")) { install(); return; }
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !$("#player").hidden) closePlayer();
    if ((e.key === "Enter" || e.key === " ") && e.target.matches?.(".vcard")) { e.preventDefault(); openPlayer(e.target.dataset.play); }
  });
  $("#backBtn").addEventListener("click", () => history.length > 1 ? history.back() : (location.hash = "#/"));

  /* ---------- notifications (local reminders) ---------- */
  async function enableNotifications() {
    if (!("Notification" in window)) { toast("Add the app to your Home Screen to get notifications"); return; }
    const r = await Notification.requestPermission();
    if (r === "granted") {
      store.set("remind", true);
      const reg = await navigator.serviceWorker?.getRegistration();
      const opts = { body: "You'll be reminded before services. God bless you!", icon: "icons/icon-192.png", badge: "icons/icon-192.png" };
      reg ? reg.showNotification("GCOAN notifications on", opts) : new Notification("GCOAN notifications on", opts);
      toast("Notifications turned on");
    } else toast("Notifications not allowed");
    if (location.hash.startsWith("#/profile")) render();
  }
  function checkReminders() {
    if (!store.get("remind", false) || !("Notification" in window) || Notification.permission !== "granted") return;
    const now = new Date(), d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
    D.schedule.forEach(s => {
      if (s.day !== d || !s.start) return;
      const [h, mm] = s.start.split(":").map(Number); const start = h * 60 + mm;
      const key = `sent:${now.toDateString()}:${s.title}`;
      if (start - m <= 15 && start - m >= 0 && !store.get(key, false)) {
        store.set(key, true);
        navigator.serviceWorker?.getRegistration().then(reg => reg?.showNotification(`${s.title} starts soon`, { body: `Starting at ${s.start}. Tap to watch live.`, icon: "icons/icon-192.png", data: { url: "#/live" } }));
      }
    });
  }

  /* ---------- install ---------- */
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredInstall = e; $("#installBtn").hidden = false; });
  window.addEventListener("appinstalled", () => { $("#installBtn").hidden = true; toast("GCOAN installed. God bless you!"); });
  async function install() {
    if (deferredInstall) { deferredInstall.prompt(); await deferredInstall.userChoice; deferredInstall = null; $("#installBtn").hidden = true; }
    else toast(/iphone|ipad|ipod/i.test(navigator.userAgent) ? "Tap Share, then “Add to Home Screen”" : "Use your browser menu → “Install app”");
  }

  /* ---------- YouTube API (optional) ---------- */
  async function refreshFromYouTube() {
    const k = D.youtube.apiKey; if (!k || !navigator.onLine) return;
    const base = "https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&channelId=" + D.youtube.channelId + "&key=" + k;
    try {
      const live = await fetch(base + "&eventType=live&maxResults=1").then(r => r.json());
      liveVideoId = live.items?.[0]?.id?.videoId || null;
      setLive(!!liveVideoId);
      const cacheAt = store.get("ytAt", 0);
      if (Date.now() - cacheAt > 30 * 60e3) {
        const latest = await fetch(base + "&order=date&maxResults=15").then(r => r.json());
        const fresh = (latest.items || []).map(it => ({ id: it.id.videoId, title: decodeHtml(it.snippet.title), speaker: "Prophet Agape Eternity", cat: guessCat(it.snippet.title), dur: "" }));
        store.set("ytLatest", fresh); store.set("ytAt", Date.now());
      }
      mergeLatest();
      if (location.hash.startsWith("#/live") && liveVideoId) render();
    } catch { /* keep curated list */ }
  }
  function decodeHtml(s) { const t = document.createElement("textarea"); t.innerHTML = s; return t.value; }
  function guessCat(t) {
    t = t.toLowerCase();
    if (t.includes("fire on the altar")) return "Fire on the Altar";
    if (t.includes("prophecy")) return "Prophecy";
    if (t.includes("miracle")) return "Miracles";
    if (t.includes("testif") || t.includes("testimon")) return "Testimonies";
    if (t.includes("sermon") || t.includes("service") || t.includes("prayer")) return "Sermons";
    return "Highlights";
  }
  function mergeLatest() {
    const fresh = store.get("ytLatest", []);
    const known = new Set(D.videos.map(v => v.id));
    videos = [...fresh.filter(v => !known.has(v.id)), ...D.videos];
  }

  /* ---------- router ---------- */
  function render() {
    const raw = location.hash.replace(/^#/, "") || "/";
    const [path, qs] = raw.split("?");
    const q = new URLSearchParams(qs || "");
    const fn = routes[path] || routes["/"];
    view.innerHTML = fn(q);
    const tab = path === "/" ? "home" : path.slice(1);
    const tabMap = { church: "more", branches: "more", give: "more", news: "more", profile: "more", testimony: "more" };
    document.querySelectorAll(".tabbar a").forEach(a => a.classList.toggle("on", a.dataset.tab === (tabMap[tab] || tab)));
    $("#backBtn").hidden = !tabMap[tab];
    if (path === "/watch") bindWatch(q);
    bindForms();
    if (!navigator.onLine) view.insertAdjacentHTML("afterbegin", '<div class="offline-bar">You are offline. Saved pages still work; videos need internet.</div>');
    if (!(path === "/" && q.get("t") && render._lastPath === "/")) window.scrollTo(0, 0);
    render._lastPath = path;
    view.focus({ preventScroll: true });
  }
  window.addEventListener("hashchange", render);
  window.addEventListener("online", render);
  window.addEventListener("offline", render);

  /* ---------- boot ---------- */
  mergeLatest();
  render();
  setLive(isScheduledLiveNow());
  setTimeout(() => $("#splash").classList.add("hide"), 700);
  setTimeout(() => $("#splash").remove(), 1300);
  refreshFromYouTube(); setInterval(refreshFromYouTube, 5 * 60e3);
  checkReminders(); setInterval(checkReminders, 60e3);
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
