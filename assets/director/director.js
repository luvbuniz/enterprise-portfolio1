/* Amy Sullivan · "Directed by" edition. No libraries. */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* bar turns solid after the hero */
  var bar = $(".bar"), hero = $(".hero"), wall = $(".wall");
  var ticking = false;
  function onScroll() {
    ticking = false;
    var h = hero ? hero.offsetHeight : 600;
    var y = window.scrollY || window.pageYOffset;
    if (bar) bar.classList.toggle("solid", y > h - 70);
    if (wall && !reduce) wall.style.setProperty("--p", Math.min(1, Math.max(0, y / h)).toFixed(3));
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* the wall: copy each row once so the drift loops without a seam */
  $$(".wall-row").forEach(function (row) {
    $$("a", row).forEach(function (a) {
      var c = a.cloneNode(true);
      row.appendChild(c);
    });
  });

  /* reveal on scroll */
  var rev = $$("[data-reveal]");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    rev.forEach(function (el) { io.observe(el); });
  } else {
    rev.forEach(function (el) { el.classList.add("in"); });
  }

  /* count up the numbers */
  var nums = $$("[data-count]");
  function runCount(el) {
    var end = parseInt(el.getAttribute("data-count"), 10), suf = el.getAttribute("data-suffix") || "";
    if (reduce) { el.textContent = end + suf; return; }
    var t0 = null, dur = 1400;
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(end * e) + suf;
      if (k < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { runCount(e.target); co.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { co.observe(n); });
  } else {
    nums.forEach(runCount);
  }

  /* Stackadoo: silent clip and the real game */
  var stage = $("#doo-stage"), vid = $("#doo-video"), clipBtn = $("#doo-clip"), playBtn = $("#doo-play");
  var userPaused = false;
  function setClip(on) {
    if (!vid) return;
    if (on) { var p = vid.play(); if (p && p.catch) p.catch(function () {}); }
    else vid.pause();
    clipBtn.textContent = on ? "Pause the clip" : "Play the 30-second clip";
    clipBtn.setAttribute("aria-pressed", on ? "true" : "false");
  }
  if (clipBtn) clipBtn.addEventListener("click", function () {
    var on = vid.paused;
    userPaused = !on;
    setClip(on);
  });
  if (vid && !reduce && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (stage.classList.contains("is-game")) return;
        if (e.isIntersecting && !userPaused) setClip(true);
        else if (!e.isIntersecting && !vid.paused) setClip(false);
      });
    }, { threshold: 0.5 }).observe(vid);
  }
  var gameTop = null, gameFrame = null;
  function closeGame() {
    if (gameFrame) stage.removeChild(gameFrame);
    if (gameTop) stage.removeChild(gameTop);
    gameFrame = gameTop = null;
    stage.classList.remove("is-game");
    playBtn.focus();
  }
  if (playBtn) playBtn.addEventListener("click", function () {
    if (gameFrame) { stage.scrollIntoView({ block: "center" }); return; }
    if (vid) vid.pause();
    gameTop = document.createElement("div");
    gameTop.className = "stage-top";
    var label = document.createElement("span");
    label.textContent = "Stackadoo, live from stackadoo.com";
    var close = document.createElement("button");
    close.type = "button";
    close.textContent = "Close game";
    close.addEventListener("click", closeGame);
    gameTop.appendChild(label);
    gameTop.appendChild(close);
    gameFrame = document.createElement("iframe");
    gameFrame.src = "https://stackadoo.com/game/?start=1";
    gameFrame.title = "Stackadoo, the real game";
    gameFrame.allow = "autoplay; fullscreen; gamepad";
    gameFrame.setAttribute("allowfullscreen", "");
    stage.classList.add("is-game");
    stage.appendChild(gameTop);
    stage.appendChild(gameFrame);
    stage.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    gameFrame.focus();
  });

  /* shows: moving previews and inline players */
  $$(".screen[data-yt]").forEach(function (sc) {
    var id = sc.getAttribute("data-yt"), flip = sc.querySelector(".flip"), imgs = [];
    ["hqdefault", "hq1", "hq2", "hq3"].forEach(function (n, i) {
      var im = new Image();
      im.alt = "";
      im.decoding = "async";
      if (i > 0) im.loading = "lazy";
      im.onload = function () {
        if (im.naturalWidth > 200) { flip.appendChild(im); imgs.push(im); if (imgs.length === 1) im.classList.add("on"); }
      };
      im.src = "https://img.youtube.com/vi/" + id + "/" + n + ".jpg";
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
    sc.querySelector(".screen-play").addEventListener("click", function () {
      if (sc.classList.contains("is-on")) return;
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&playsinline=1&rel=0&cc_load_policy=1";
      f.title = sc.getAttribute("data-title") || "Video";
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.setAttribute("allowfullscreen", "");
      f.referrerPolicy = "strict-origin-when-cross-origin";
      sc.appendChild(f);
      sc.classList.add("is-on");
    });
  });

  /* mission picker */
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

  /* the crew board */
  var orbit = $(".orbit");
  if (orbit) {
    var svg = $("svg", orbit), amy = $(".node.amy", orbit), crew = $$(".node.agent", orbit);
    var card = { k: $("#crew-k"), h: $("#crew-h"), p: $("#crew-p"), r: $("#crew-r") };
    var lines = [];
    var NS = "http://www.w3.org/2000/svg";
    crew.forEach(function (n, i) {
      var a = -Math.PI / 2 + i * (2 * Math.PI / crew.length);
      var x = 50 + 39 * Math.cos(a), y = 50 + 39 * Math.sin(a);
      n.style.left = x + "%";
      n.style.top = y + "%";
      var l = document.createElementNS(NS, "line");
      l.setAttribute("x1", "50"); l.setAttribute("y1", "50");
      l.setAttribute("x2", x.toFixed(2)); l.setAttribute("y2", y.toFixed(2));
      l.setAttribute("vector-effect", "non-scaling-stroke");
      svg.appendChild(l);
      lines.push(l);
    });
    amy.style.left = "50%";
    amy.style.top = "50%";
    var all = [amy].concat(crew);
    function pick(n) {
      all.forEach(function (x) {
        var on = x === n;
        x.classList.toggle("is-on", on);
        x.setAttribute("aria-pressed", on ? "true" : "false");
      });
      var i = crew.indexOf(n);
      lines.forEach(function (l, j) { l.classList.toggle("hot", n === amy || j === i); });
      card.k.textContent = n.getAttribute("data-k");
      card.h.textContent = n.getAttribute("data-h");
      card.p.textContent = n.getAttribute("data-p");
      card.r.textContent = n.getAttribute("data-r");
    }
    all.forEach(function (n) { n.addEventListener("click", function () { pick(n); }); });
    pick(amy);
  }

  /* quiz: before / after the fix */
  var ver = "before", verdict = $("#verdict"), segs = $$(".seg-b"), opts = $$(".opt");
  segs.forEach(function (b) {
    b.addEventListener("click", function () {
      ver = b.getAttribute("data-ver");
      segs.forEach(function (x) {
        var on = x === b;
        x.classList.toggle("is-on", on);
        x.setAttribute("aria-pressed", on ? "true" : "false");
      });
      opts.forEach(function (o) { o.classList.remove("bad", "good"); });
      verdict.className = "verdict";
      verdict.textContent = ver === "after" ? "Fixed version. Tap the right answer." : "Old version. Tap the right answer.";
    });
  });
  opts.forEach(function (o) {
    o.addEventListener("click", function () {
      opts.forEach(function (x) { x.classList.remove("bad", "good"); });
      var right = o.getAttribute("data-a") === "64";
      if (ver === "before") {
        o.classList.add("bad");
        verdict.className = "verdict v-bad";
        verdict.textContent = right ? "Oops! Try again. (64 is right. That's the bug.)" : "Oops! Try again.";
      } else {
        o.classList.add(right ? "good" : "bad");
        verdict.className = "verdict " + (right ? "v-good" : "v-bad");
        verdict.textContent = right ? "Correct! 8 × 8 = 64." : "Not quite. Try again.";
      }
    });
  });

  /* filmography filters */
  var chips = $$(".chip"), films = $$(".film");
  chips.forEach(function (c) {
    var f = c.getAttribute("data-f");
    var n = f === "all" ? films.length : films.filter(function (x) { return x.getAttribute("data-cat") === f; }).length;
    var s = document.createElement("span");
    s.textContent = n;
    s.setAttribute("aria-hidden", "true");
    c.appendChild(s);
    c.addEventListener("click", function () {
      chips.forEach(function (x) {
        var on = x === c;
        x.classList.toggle("is-on", on);
        x.setAttribute("aria-pressed", on ? "true" : "false");
      });
      films.forEach(function (x) {
        x.hidden = !(f === "all" || x.getAttribute("data-cat") === f);
      });
    });
  });
})();
