/* Amy Sullivan · director's notebook interactions. No libraries. */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- toast ---------- */
  var toastEl = $("#toast"), toastT;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("on"); }, 2200);
  }

  /* ---------- copy link to a section ---------- */
  $$(".copy-link").forEach(function (b) {
    b.addEventListener("click", function () {
      var url = location.href.split("#")[0] + "#" + b.getAttribute("data-anchor");
      var done = function () { toast("Link copied"); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () { fallback(url); });
      } else { fallback(url); }
      function fallback(u) {
        var t = document.createElement("textarea");
        t.value = u; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
        document.body.appendChild(t); t.select();
        try { document.execCommand("copy"); done(); } catch (e) { toast(u); }
        document.body.removeChild(t);
      }
    });
  });

  /* ---------- 01 mock quiz: before / after ---------- */
  var ver = "before";
  var verdict = $("#verdict");
  var segs = $$(".seg-b");
  var opts = $$(".opt");
  function resetQuiz(msg) {
    opts.forEach(function (o) { o.classList.remove("bad", "good"); });
    if (verdict) { verdict.className = "verdict"; verdict.textContent = msg || "Tap the right answer."; }
  }
  segs.forEach(function (b) {
    b.addEventListener("click", function () {
      ver = b.getAttribute("data-ver");
      segs.forEach(function (x) {
        var on = x === b;
        x.classList.toggle("is-on", on);
        x.setAttribute("aria-pressed", on ? "true" : "false");
      });
      resetQuiz(ver === "after" ? "Fixed version. Tap the right answer." : "Sep 2 version. Tap the right answer.");
    });
  });
  opts.forEach(function (o) {
    o.addEventListener("click", function () {
      opts.forEach(function (x) { x.classList.remove("bad", "good"); });
      var right = o.getAttribute("data-a") === "64";
      if (ver === "before") {
        o.classList.add("bad");
        verdict.className = "verdict v-bad";
        verdict.textContent = right
          ? "Oops! Try again. (64 is right. This is the bug a 7-year-old would hit.)"
          : "Oops! Try again.";
      } else {
        o.classList.add(right ? "good" : "bad");
        verdict.className = "verdict " + (right ? "v-good" : "v-bad");
        verdict.textContent = right ? "Correct! 8 × 8 = 64." : "Not quite. Try again.";
      }
    });
  });

  /* ---------- 01 stepper (ARIA tabs) ---------- */
  var tabs = $$('.step-tabs [role="tab"]');
  function selectTab(t, focus) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute("aria-selected", on ? "true" : "false");
      x.tabIndex = on ? 0 : -1;
      var p = document.getElementById(x.getAttribute("aria-controls"));
      if (p) p.hidden = !on;
    });
    if (focus) t.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t, false); });
    t.addEventListener("keydown", function (e) {
      var k = e.key, n = null;
      if (k === "ArrowRight" || k === "ArrowDown") n = tabs[(i + 1) % tabs.length];
      else if (k === "ArrowLeft" || k === "ArrowUp") n = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (k === "Home") n = tabs[0];
      else if (k === "End") n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });

  /* ---------- 01 your call ---------- */
  var reveal = $("#reveal");
  $$("[data-call]").forEach(function (b) {
    b.addEventListener("click", function () {
      $$("[data-call]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      var you = reveal.querySelector(".reveal-you");
      you.textContent = b.getAttribute("data-call") === "live"
        ? "Same call I made. Good instinct."
        : "That's the shortcut I didn't take.";
      reveal.hidden = false;
    });
  });

  /* ---------- 02 Stackadoo: clip + real game ---------- */
  var stage = $("#doo-stage"), vid = $("#doo-video"), clipBtn = $("#doo-clip"), playBtn = $("#doo-play");
  function setClip(on) {
    if (!vid) return;
    if (on) {
      var p = vid.play();
      if (p && p.catch) p.catch(function () {});
      clipBtn.textContent = "Pause the clip";
    } else {
      vid.pause();
      clipBtn.textContent = "Watch the 30-second clip";
    }
    clipBtn.setAttribute("aria-pressed", on ? "true" : "false");
  }
  if (clipBtn) clipBtn.addEventListener("click", function () { setClip(vid.paused); });
  var userPaused = false;
  if (clipBtn) clipBtn.addEventListener("click", function () { userPaused = vid.paused; });
  // Autoplay the silent loop when it scrolls into view, unless the visitor prefers less motion.
  if (vid && !reduce && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (stage.classList.contains("is-game")) return;
        if (e.isIntersecting && !userPaused) setClip(true);
        else if (!e.isIntersecting) vid.pause();
      });
    }, { threshold: 0.4 }).observe(vid);
  }
  if (playBtn) playBtn.addEventListener("click", function () {
    if (vid) vid.pause();
    var f = document.createElement("iframe");
    f.src = "https://stackadoo.com/game/?start=1";
    f.title = "Stackadoo, the real game";
    f.allow = "autoplay; fullscreen; gamepad";
    f.setAttribute("allowfullscreen", "");
    var back = document.createElement("button");
    back.type = "button";
    back.className = "btn btn-glass stage-back";
    back.textContent = "✕ Close game";
    back.addEventListener("click", function () {
      f.remove(); back.remove();
      stage.classList.remove("is-game");
      playBtn.focus();
    });
    var live = document.createElement("p");
    live.className = "stage-live";
    live.textContent = "Stackadoo, live from stackadoo.com";
    back.addEventListener("click", function () { live.remove(); });
    stage.classList.add("is-game");
    stage.appendChild(live);
    stage.appendChild(f);
    stage.appendChild(back);
    f.focus();
  });

  /* ---------- 03 shows: flipbook previews + inline players ---------- */
  var screens = $$(".screen[data-yt]");
  screens.forEach(function (sc) {
    var id = sc.getAttribute("data-yt");
    var flip = sc.querySelector(".flip");
    var names = ["hqdefault", "hq1", "hq2", "hq3"];
    var imgs = [];
    names.forEach(function (n, i) {
      var im = new Image();
      im.alt = "";
      im.decoding = "async";
      if (i > 0) im.loading = "lazy";
      im.src = "https://img.youtube.com/vi/" + id + "/" + n + ".jpg";
      im.onload = function () {
        if (im.naturalWidth > 200) { flip.appendChild(im); imgs.push(im); if (imgs.length === 1) im.classList.add("on"); }
      };
    });
    if (!reduce) {
      var k = 0;
      setInterval(function () {
        if (imgs.length < 2 || sc.classList.contains("is-on")) return;
        imgs[k % imgs.length].classList.remove("on");
        k++;
        imgs[k % imgs.length].classList.add("on");
      }, 1800);
    }
    sc.querySelector(".screen-play").addEventListener("click", function () { playScreen(sc, false); });
  });
  function playScreen(sc, muted) {
    if (sc.classList.contains("is-on")) return;
    var id = sc.getAttribute("data-yt");
    var f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + id +
      "?autoplay=1&playsinline=1&rel=0&cc_load_policy=1" + (muted ? "&mute=1" : "");
    f.title = sc.getAttribute("data-title") || "Video";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.setAttribute("allowfullscreen", "");
    f.referrerPolicy = "strict-origin-when-cross-origin";
    sc.appendChild(f);
    sc.classList.add("is-on");
  }
  var both = $("#play-both");
  if (both) both.addEventListener("click", function () {
    screens.forEach(function (sc) { playScreen(sc, true); });
    both.textContent = "Both are playing, sound off";
    both.disabled = true;
  });

  /* ---------- 04 mission picker ---------- */
  var ms = $$(".m"), mt = $(".m-t"), md = $(".m-d");
  ms.forEach(function (b) {
    b.addEventListener("click", function () {
      ms.forEach(function (x) {
        var on = x === b;
        x.classList.toggle("is-on", on);
        x.setAttribute("aria-pressed", on ? "true" : "false");
      });
      mt.textContent = "Mission " + b.textContent + " · " + b.getAttribute("data-t");
      md.textContent = b.getAttribute("data-d");
    });
  });
})();
