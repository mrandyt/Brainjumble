// Temporary Christmas theme for Brain Jumble.
// Switches itself on from 1 Dec 2026 and off after 30 Dec 2026 (end of the day).
// Preview any time with ?xmas=1 on the address, or force it off with ?xmas=0.
// To remove for good: delete xmas.js, xmas.css and the <script src="xmas.js"> line in index.html.
(function () {
  var now = new Date();
  var inSeason = now >= new Date(2026, 11, 1) && now < new Date(2026, 11, 31);
  var q = /[?&]xmas=([01])/.exec(location.search);
  var on = q ? q[1] === "1" : inSeason;
  if (!on) return;

  var root = document.documentElement;
  root.classList.add("xmas");
  var css = document.createElement("link");
  css.rel = "stylesheet"; css.href = "xmas.css";
  document.head.appendChild(css);

  function build() {
    // pine garland along the top with fairy lights hanging from it
    var garland = document.createElement("div");
    garland.className = "xm-garland"; garland.setAttribute("aria-hidden", "true");
    document.body.appendChild(garland);
    var lights = document.createElement("div");
    lights.className = "xm-lights"; lights.setAttribute("aria-hidden", "true");
    var cols = ["#FF5252", "#FFD36B", "#6FE3A0", "#6CC4FF"];
    var n = Math.max(10, Math.round(window.innerWidth / 38));
    for (var i = 0; i < n; i++) {
      var b = document.createElement("i");
      b.style.setProperty("--c", cols[i % cols.length]);
      b.style.setProperty("--d", (i % 5) * -0.5 + "s");
      lights.appendChild(b);
    }
    document.body.appendChild(lights);
    var drift = document.createElement("div");
    drift.className = "xm-drift"; drift.setAttribute("aria-hidden", "true");
    document.body.appendChild(drift);

    // snow
    var snow = document.createElement("div");
    snow.className = "xm-snow"; snow.setAttribute("aria-hidden", "true");
    for (var j = 0; j < 40; j++) {
      var f = document.createElement("i");
      var glyph = j % 4 === 0;
      var s = glyph ? (10 + Math.random() * 10).toFixed(0) + "px" : (2 + Math.random() * 4).toFixed(1) + "px";
      if (glyph) { f.className = "fl"; f.textContent = "\u2744"; }
      f.style.setProperty("--x", (Math.random() * 100).toFixed(1) + "%");
      f.style.setProperty("--s", s);
      f.style.setProperty("--o", (0.35 + Math.random() * 0.5).toFixed(2));
      f.style.setProperty("--t", (9 + Math.random() * 10).toFixed(1) + "s");
      f.style.setProperty("--w", (2 + Math.random() * 3).toFixed(1) + "s");
      f.style.setProperty("--d", (-Math.random() * 18).toFixed(1) + "s");
      snow.appendChild(f);
    }
    document.body.appendChild(snow);

    // ribbon under the tagline
    var tag = document.querySelector(".hero .tag");
    if (tag && !document.querySelector(".xm-ribbon")) {
      var r = document.createElement("p");
      r.className = "xm-ribbon";
      r.textContent = "🎄 Merry Christmas! Festive theme on until 30 Dec";
      tag.insertAdjacentElement("afterend", r);
    }

    // Santa hat on the logo icon (the logo is drawn by the game, so watch for it)
    var logo = document.getElementById("logo");
    function hat() {
      var m = logo && logo.querySelector("img.mark");
      if (!m || (m.parentElement && m.parentElement.classList.contains("hatwrap"))) return;
      var w = document.createElement("span");
      w.className = "hatwrap";
      m.parentNode.insertBefore(w, m);
      w.appendChild(m);
    }
    if (logo) { hat(); new MutationObserver(hat).observe(logo, { childList: true }); }
  }

  if (document.body) build(); else document.addEventListener("DOMContentLoaded", build);
})();
