/* Amy Sullivan · clean edition interactions. No libraries. */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* quiz: before / after the fix */
  var ver = "before", verdict = $("#verdict"), segs = $$(".seg-b"), opts = $$(".opt");
  function resetQuiz(msg) {
    opts.forEach(function (o) { o.classList.remove("bad", "good"); });
    verdict.className = "verdict";
    verdict.textContent = msg;
  }
  segs.forEach(function (b) {
    b.addEventListener("click", function () {
      ver = b.getAttribute("data-ver");
      segs.forEach(function (x) {
        var on = x === b;
        x.classList.toggle("is-on", on);
        x.setAttribute("aria-pressed", on ? "true" : "false");
      });
      resetQuiz(ver === "after" ? "Fixed version. Tap the right answer." : "Old version. Tap the right answer.");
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

  /* Stackadoo: silent clip and the real game */
  var stage = $("#doo-stage"), vid = $("#doo-video"), clipBtn = $("#doo-clip"), playBtn = $("#doo-play");
  var userPaused = false;
  function setClip(on) {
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
    vid.pause();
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
  var screens = $$(".screen[data-yt]");
  screens.forEach(function (sc) {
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
    sc.querySelector(".screen-play").addEventListener("click", function () { playScreen(sc, false); });
  });
  function playScreen(sc, muted) {
    if (sc.classList.contains("is-on")) return;
    var f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + sc.getAttribute("data-yt") +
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
    both.textContent = "Both playing, sound off";
    both.disabled = true;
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
})();
