/*
  Script Digger video player
  --------------------------
  Handles two things:
    1. Modal player      -> any element with [data-player] (needs data-youtube OR data-video-file)
    2. Inline YouTube    -> .video-embed[data-youtube] (thumbnail "facade", loads the iframe on click)

  YouTube "Error 153 - Video player configuration error" happens when the embedded
  player cannot see where it is embedded (no Referer / no origin, or opened from file://).
  Fixes applied here:
    - iframe uses referrerpolicy="strict-origin-when-cross-origin" (and the page sets the same <meta name="referrer">)
    - the embed URL carries ?origin=<this site> and enablejsapi=1
    - we listen for the player's onError message and show a "Watch on YouTube" fallback instead of a dead player
    - a plain "Watch on YouTube" link is always available
*/
(function () {
  "use strict";

  var YT = "https://www.youtube.com";
  var ICON_PLAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 10 6-10 6z"></path></svg>';
  var ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function isWeb() { return location.protocol === "http:" || location.protocol === "https:"; }

  function watchUrl(id, isShort) {
    return isShort ? YT + "/shorts/" + id : YT + "/watch?v=" + id;
  }

  function embedUrl(id, autoplay) {
    var q = ["rel=0", "playsinline=1", "enablejsapi=1"];
    if (autoplay) q.push("autoplay=1");
    if (isWeb()) q.push("origin=" + encodeURIComponent(location.origin));
    return YT + "/embed/" + encodeURIComponent(id) + "?" + q.join("&");
  }

  function fallback(id, isShort, message) {
    var box = el("div", "player-fallback");
    box.appendChild(el("p", "", message || "This video could not be played here."));
    var a = el("a", "card-btn btn-red");
    a.href = watchUrl(id, isShort);
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = "Watch on YouTube";
    box.appendChild(a);
    return box;
  }

  /* Returns { node, destroy } */
  function createPlayer(opts, autoplay) {
    var stage = el("div", "player-stage");
    var cleanup = function () {};

    if (opts.youtube) {
      if (!isWeb()) {
        // YouTube refuses to embed from file:// (Error 153). Explain instead of failing silently.
        stage.appendChild(fallback(opts.youtube, opts.short, "YouTube embeds only work when the site is served over http(s), not opened as a local file."));
        return { node: stage, destroy: cleanup };
      }
      var iframe = document.createElement("iframe");
      iframe.src = embedUrl(opts.youtube, autoplay);
      iframe.title = opts.title || "Video player";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.loading = "lazy";
      stage.appendChild(iframe);

      var onMessage = function (e) {
        if (e.source !== iframe.contentWindow) return;
        var d = e.data;
        if (typeof d === "string") { try { d = JSON.parse(d); } catch (_) { return; } }
        if (d && d.event === "onError") {
          stage.appendChild(fallback(opts.youtube, opts.short, "YouTube could not load this video inside the page (error " + d.info + ")."));
        }
      };
      window.addEventListener("message", onMessage);
      iframe.addEventListener("load", function () {
        try { iframe.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), YT); } catch (_) {}
      });
      cleanup = function () { window.removeEventListener("message", onMessage); };
    } else if (opts.file) {
      var v = document.createElement("video");
      v.src = opts.file;
      v.controls = true;
      v.playsInline = true;
      v.preload = "metadata";
      if (autoplay) v.autoplay = true;
      if (opts.poster) v.poster = opts.poster;
      stage.appendChild(v);
    }
    return { node: stage, destroy: cleanup };
  }

  /* ---------------- Modal ---------------- */
  var modal, stageHolder, titleEl, descEl, linkEl, lastFocus, current;

  function ensureModal() {
    if (modal) return;
    modal = el("div", "player-modal");
    modal.hidden = true;
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "player-modal-title");
    var backdrop = el("div", "player-modal-backdrop");
    var dialog = el("div", "player-modal-dialog");
    var close = el("button", "player-modal-close");
    close.type = "button";
    close.setAttribute("aria-label", "Close video");
    close.innerHTML = ICON_CLOSE;
    stageHolder = el("div", "player-modal-stage");
    var info = el("div", "player-modal-info");
    titleEl = el("h2", "player-modal-title");
    titleEl.id = "player-modal-title";
    descEl = el("p", "player-modal-description");
    linkEl = el("a", "yt-link", "Watch on YouTube ↗");
    linkEl.target = "_blank";
    linkEl.rel = "noopener";
    info.append(titleEl, descEl, linkEl);
    dialog.append(close, stageHolder, info);
    modal.append(backdrop, dialog);
    document.body.appendChild(modal);
    backdrop.addEventListener("click", closeModal);
    close.addEventListener("click", closeModal);
    document.addEventListener("keydown", function (e) { if (!modal.hidden && e.key === "Escape") closeModal(); });
  }

  function openModal(trigger) {
    ensureModal();
    var d = trigger.dataset;
    var opts = { youtube: d.youtube || "", short: d.short === "true", file: d.videoFile || "", poster: d.poster || "", title: d.title || "" };
    stageHolder.replaceChildren();
    if (current) current.destroy();
    current = createPlayer(opts, true);
    // The modal stage is always 16:9; shorts get a narrower, taller stage
    stageHolder.style.aspectRatio = opts.short ? "9 / 16" : "";
    stageHolder.style.maxHeight = opts.short ? "70vh" : "";
    stageHolder.style.margin = opts.short ? "0 auto" : "";
    stageHolder.style.width = opts.short ? "min(100%, 40vh)" : "";
    stageHolder.appendChild(current.node);
    current.node.style.aspectRatio = "auto";
    current.node.style.position = "absolute";
    current.node.style.inset = "0";

    titleEl.textContent = opts.title;
    descEl.textContent = d.description || "";
    descEl.hidden = !d.description;
    if (opts.youtube) { linkEl.href = watchUrl(opts.youtube, opts.short); linkEl.hidden = false; } else { linkEl.hidden = true; }

    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".player-modal-close").focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    stageHolder.replaceChildren(); // removing the iframe/video stops playback
    if (current) { current.destroy(); current = null; }
    document.body.classList.remove("modal-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-player]");
    if (!t) return;
    e.preventDefault();
    openModal(t);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var t = e.target.closest && e.target.closest("[data-player][role='button']");
    if (!t) return;
    e.preventDefault();
    openModal(t);
  });

  /* ---------------- Inline YouTube facade ---------------- */
  document.addEventListener("click", function (e) {
    var facade = e.target.closest(".player-facade");
    if (!facade) return;
    var box = facade.closest(".video-embed");
    var stage = facade.parentNode;
    var p = createPlayer({ youtube: box.dataset.youtube, short: box.dataset.short === "true", title: box.dataset.title }, true);
    stage.replaceWith(p.node);
  });
})();
