(function () {
  "use strict";

  const config = window.BEASTY_CONFIG || {};
  const brand = config.brand || {};

  const ICONS = {
    twitch:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.3 3 2 6.8v12.7h5.2V22h3.1l2.5-2.5h4l5.2-5.2V3H4.3zm15.7 10.4-3 3h-4.6l-2.4 2.4v-2.4H5.8V5h14.2v8.4zM16.5 7.8h-2v5.3h2V7.8zm-5.2 0h-2v5.3h2V7.8z"/></svg>',
    youtube:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4L15.9 12l-6.3 3.6z"/></svg>',
    discord:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.6 1.2a18.2 18.2 0 0 0-5.6 0L8.6 3a19.8 19.8 0 0 0-4.9 1.4C.6 9-.2 13.5.2 18a20 20 0 0 0 6 3l1.3-2.1a12.8 12.8 0 0 1-2-.9l.5-.4a14 14 0 0 0 12 0l.5.4a12.8 12.8 0 0 1-2 .9L17.8 21a20 20 0 0 0 6-3c.5-5.2-.8-9.7-3.5-13.6zM8.5 15.2c-1.1 0-2-.9-2-2.1s.9-2.2 2-2.2 2 .9 2 2.2c0 1.2-.9 2.1-2 2.1zm7 0c-1.1 0-2-.9-2-2.1s.9-2.2 2-2.2 2 .9 2 2.2c0 1.2-.9 2.1-2 2.1z"/></svg>',
    tiktok:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3c.5 2.4 2 4.1 4.4 4.4v3a7.6 7.6 0 0 1-4.4-1.4v6.3a6.3 6.3 0 1 1-5.4-6.2v3.2a3.1 3.1 0 1 0 2.3 3V3h3.1z"/></svg>',
    twitter:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.5L6.3 22H3.2l7.3-8.4L.9 2h6.4l4.5 5.9L18.9 2zm-1.1 18h1.7L6.4 3.9H4.5L17.8 20z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    fortnite:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 8h11a4.5 4.5 0 0 1 4.4 5.4l-.8 3.6a2.6 2.6 0 0 1-4.5 1.1L14.5 16h-5l-2.1 2.1a2.6 2.6 0 0 1-4.5-1.1l-.8-3.6A4.5 4.5 0 0 1 6.5 8z"/><path d="M7.5 11.5v3M6 13h3M15.5 12h.01M17.5 13.8h.01"/></svg>',
    music:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    copy:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>',
    share:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
    play:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.8v14.4c0 .7.8 1.2 1.4.8l11.2-7.2c.6-.4.6-1.2 0-1.6L8.4 4C7.8 3.6 7 4.1 7 4.8z"/></svg>',
    chat:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/></svg>'
  };

  let toastTimer = null;
  let chatVisible = false;

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function hydrateIcons(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-icon]").forEach(function (el) {
      const key = el.getAttribute("data-icon");
      if (ICONS[key]) {
        el.innerHTML = ICONS[key];
      }
    });
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    const msgEl = document.getElementById("toast-message");
    if (!toast || !msgEl) return;

    msgEl.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 2600);
  }

  async function copyText(text) {
    if (!text) return false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_err) {
        // Fallback below handles file:// or restricted permissions.
      }
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (_err) {
      copied = false;
    }
    document.body.removeChild(textarea);
    return copied;
  }

  function spawnSparkBurst(button) {
    const layer = button.querySelector(".spark-layer");
    if (!layer) return;

    layer.innerHTML = "";
    const count = 10;
    for (let i = 0; i < count; i += 1) {
      const dot = document.createElement("span");
      dot.className = "spark-dot";
      const angle = (Math.PI * 2 * i) / count;
      const dist = 28 + Math.random() * 24;
      dot.style.setProperty("--tx", Math.round(Math.cos(angle) * dist) + "px");
      dot.style.setProperty("--ty", Math.round(Math.sin(angle) * dist) + "px");
      if (i % 2 === 1) {
        dot.style.background = "#9146ff";
        dot.style.boxShadow = "0 0 10px #9146ff";
      }
      layer.appendChild(dot);
    }

    setTimeout(function () {
      layer.innerHTML = "";
    }, 650);
  }

  function renderBrandAndHero() {
    const headerBrand = document.getElementById("header-brand-name");
    const footerBrand = document.getElementById("footer-brand-name");
    const footerCopyright = document.getElementById("footer-copyright");
    const heroName = document.getElementById("hero-name");
    const heroTagline = document.getElementById("hero-tagline");
    const heroBio = document.getElementById("hero-bio");
    const heroAvatar = document.getElementById("hero-avatar");
    const heroStatusText = document.getElementById("hero-status-text");
    const heroTags = document.getElementById("hero-tags");
    const heroTwitchCta = document.getElementById("hero-twitch-cta");
    const heroDiscordCta = document.getElementById("hero-discord-cta");

    if (brand.name) {
      if (headerBrand) headerBrand.textContent = brand.name;
      if (footerBrand) footerBrand.textContent = brand.name;
      if (heroName) heroName.textContent = brand.name;
    }
    if (footerCopyright && brand.copyright) {
      footerCopyright.textContent = brand.copyright;
    }
    if (heroTagline && brand.tagline) heroTagline.textContent = brand.tagline;
    if (heroBio && brand.bio) heroBio.textContent = brand.bio;
    if (heroAvatar && brand.avatar) heroAvatar.src = brand.avatar;
    if (heroStatusText && brand.status && brand.status.text) {
      heroStatusText.textContent = brand.status.text;
    }

    const code = brand.creatorCode || "TTVBEASTYSC";
    document.querySelectorAll("[data-creator-code]").forEach(function (el) {
      el.textContent = code;
    });

    if (heroTags && Array.isArray(brand.tags)) {
      heroTags.innerHTML = brand.tags
        .map(function (tag) {
          return '<span class="hero-tag">' + escapeHtml(tag) + "</span>";
        })
        .join("");
    }

    const socials = Array.isArray(config.socials) ? config.socials : [];
    const twitchSocial = socials.find(function (item) {
      return item.id === "twitch";
    });
    const discordSocial = socials.find(function (item) {
      return item.id === "discord";
    });

    if (heroTwitchCta && twitchSocial) heroTwitchCta.href = twitchSocial.url;
    if (heroDiscordCta && discordSocial) heroDiscordCta.href = discordSocial.url;
  }

  function renderSocials() {
    const grid = document.getElementById("socials-grid");
    if (!grid || !Array.isArray(config.socials)) return;

    grid.innerHTML = config.socials
      .map(function (item) {
        const featuredClass = item.featured ? " is-featured" : "";
        const badgeHtml = item.badge
          ? '<span class="social-badge">' + escapeHtml(item.badge) + "</span>"
          : "";
        const iconMarkup = ICONS[item.icon] || ICONS.external;

        return (
          '<a href="' +
          escapeHtml(item.url) +
          '" target="_blank" rel="noopener noreferrer" class="social-card glass-card reveal' +
          featuredClass +
          '" style="--card-accent: ' +
          escapeHtml(item.accent || "#00f0ff") +
          ';">' +
          '<div class="social-card-top">' +
          '<div class="social-icon-box">' +
          iconMarkup +
          "</div>" +
          badgeHtml +
          "</div>" +
          '<div class="social-card-body">' +
          "<h3>" +
          escapeHtml(item.name) +
          "</h3>" +
          '<span class="social-handle">' +
          escapeHtml(item.handle) +
          "</span>" +
          '<p class="social-desc">' +
          escapeHtml(item.description) +
          "</p>" +
          "</div>" +
          '<div class="social-card-footer">' +
          "<span>Open " +
          escapeHtml(item.name) +
          "</span>" +
          '<span class="social-arrow">' +
          ICONS.external +
          "</span>" +
          "</div>" +
          "</a>"
        );
      })
      .join("");
  }

  function renderTwitchStage() {
    const stage = document.getElementById("twitch-stage-body");
    const channelLabel = document.getElementById("broadcast-channel-label");
    const openLink = document.getElementById("broadcast-open-twitch");
    const toggleChatBtn = document.getElementById("toggle-chat-btn");
    if (!stage) return;

    const channel = brand.twitchChannel || "ttvbeastysc_";
    const twitchUrl = "https://www.twitch.tv/" + encodeURIComponent(channel);

    if (channelLabel) channelLabel.textContent = "twitch.tv/" + channel;
    if (openLink) openLink.href = twitchUrl;

    const protocol = window.location.protocol;
    const hostname = window.location.hostname;
    const isHttpHosted =
      (protocol === "http:" || protocol === "https:") && Boolean(hostname);

    if (!isHttpHosted) {
      stage.classList.remove("has-chat");
      if (toggleChatBtn) {
        toggleChatBtn.disabled = true;
        toggleChatBtn.title = "Twitch chat embed activates when hosted over HTTP/HTTPS";
      }
      stage.innerHTML =
        '<div class="stream-launch-card">' +
        '<div class="stream-launch-icon">' +
        ICONS.play +
        "</div>" +
        "<h3>Watch " +
        escapeHtml(brand.name || "TTVBeastySC") +
        " Live on Twitch</h3>" +
        "<p>Jump straight into the live stream for Fortnite customs, Box Fights, and GTA V marathons.</p>" +
        '<a href="' +
        escapeHtml(twitchUrl) +
        '" target="_blank" rel="noopener noreferrer" class="btn btn-primary">' +
        '<span class="btn-icon">' +
        ICONS.twitch +
        "</span>" +
        "<span>Watch Live on Twitch</span>" +
        "</a>" +
        '<span class="stream-launch-note">Tip: Live Twitch video &amp; chat embeds activate automatically when opened via a web server or deployed URL.</span>' +
        "</div>";
      return;
    }

    if (toggleChatBtn) {
      toggleChatBtn.disabled = false;
      toggleChatBtn.setAttribute("aria-pressed", chatVisible ? "true" : "false");
    }

    stage.classList.toggle("has-chat", chatVisible);

    const playerSrc =
      "https://player.twitch.tv/?channel=" +
      encodeURIComponent(channel) +
      "&parent=" +
      encodeURIComponent(hostname) +
      "&muted=true";

    let html =
      '<div class="twitch-player-box">' +
      '<iframe src="' +
      escapeHtml(playerSrc) +
      '" title="Twitch Live Stream for ' +
      escapeHtml(channel) +
      '" allowfullscreen loading="lazy"></iframe>' +
      "</div>";

    if (chatVisible) {
      const chatSrc =
        "https://www.twitch.tv/embed/" +
        encodeURIComponent(channel) +
        "/chat?parent=" +
        encodeURIComponent(hostname) +
        "&darkpopout";
      html +=
        '<div class="twitch-chat-box">' +
        '<iframe src="' +
        escapeHtml(chatSrc) +
        '" title="Twitch Chat for ' +
        escapeHtml(channel) +
        '" loading="lazy"></iframe>' +
        "</div>";
    }

    stage.innerHTML = html;
  }

  function renderFortnite() {
    const grid = document.getElementById("fortnite-maps-grid");
    const portalLink = document.getElementById("fortnite-portal-link");
    const fortnite = config.fortnite || {};

    if (portalLink && fortnite.portalUrl) {
      portalLink.href = fortnite.portalUrl;
    }

    if (!grid || !Array.isArray(fortnite.maps)) return;

    grid.innerHTML = fortnite.maps
      .map(function (map) {
        const hasCode = Boolean(map.islandCode && String(map.islandCode).trim());
        const actionBtn = hasCode
          ? '<button type="button" class="btn btn-copy-code btn-sm" data-copy-island="' +
            escapeHtml(map.islandCode) +
            '">' +
            '<span class="btn-icon">' +
            ICONS.copy +
            "</span>" +
            "<span>" +
            escapeHtml(map.islandCode) +
            "</span>" +
            '<span class="spark-layer" aria-hidden="true"></span>' +
            "</button>"
          : '<a href="' +
            escapeHtml(map.url || fortnite.portalUrl || "https://www.fortnite.com/@ttvbeastysc") +
            '" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">' +
            "<span>Play on Fortnite.com</span>" +
            '<span class="btn-icon">' +
            ICONS.external +
            "</span>" +
            "</a>";

        return (
          '<article class="map-card glass-card reveal">' +
          "<div>" +
          '<span class="map-mode">' +
          escapeHtml(map.mode) +
          "</span>" +
          "<h3>" +
          escapeHtml(map.title) +
          "</h3>" +
          "<p>" +
          escapeHtml(map.description) +
          "</p>" +
          "</div>" +
          '<div class="map-actions">' +
          '<span class="creator-code-prefix">Creator: ' +
          escapeHtml(brand.creatorCode || "TTVBEASTYSC") +
          "</span>" +
          actionBtn +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderMusic() {
    const music = config.music || {};
    const artistEl = document.getElementById("music-artist-name");
    const handleEl = document.getElementById("music-channel-handle");
    const descEl = document.getElementById("music-description");
    const ctaEl = document.getElementById("music-cta-link");

    if (artistEl && music.artistName) artistEl.textContent = music.artistName;
    if (handleEl && music.channelHandle) handleEl.textContent = music.channelHandle;
    if (descEl && music.description) descEl.textContent = music.description;
    if (ctaEl && music.url) ctaEl.href = music.url;
  }

  function renderScheduleAndCommunity() {
    const list = document.getElementById("schedule-list");
    const discordBtn = document.getElementById("community-discord-link");

    const discordSocial = (config.socials || []).find(function (item) {
      return item.id === "discord";
    });
    if (discordBtn && discordSocial) discordBtn.href = discordSocial.url;

    if (!list || !Array.isArray(config.schedule)) return;

    list.innerHTML = config.schedule
      .map(function (slot) {
        return (
          '<div class="schedule-item">' +
          "<div>" +
          '<span class="schedule-day">' +
          escapeHtml(slot.day) +
          "</span>" +
          '<span class="schedule-time">' +
          escapeHtml(slot.time) +
          "</span>" +
          "</div>" +
          '<div class="schedule-activity-wrap">' +
          '<span class="schedule-activity">' +
          escapeHtml(slot.activity) +
          "</span>" +
          '<span class="schedule-tag">' +
          escapeHtml(slot.tag) +
          "</span>" +
          "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  function setupInteractions() {
    // Copy Creator Code buttons
    document.querySelectorAll("[data-copy-code]").forEach(function (btn) {
      btn.addEventListener("click", async function () {
        const code = brand.creatorCode || "TTVBEASTYSC";
        const ok = await copyText(code);
        spawnSparkBurst(btn);

        const labelEl = btn.querySelector(".copy-btn-label");
        if (labelEl) {
          const original = labelEl.textContent;
          labelEl.textContent = "Copied!";
          setTimeout(function () {
            labelEl.textContent = original;
          }, 1600);
        }

        showToast(
          ok
            ? "Creator Code " + code + " copied!"
            : "Use code " + code + " in the Fortnite Item Shop!"
        );
      });
    });

    // Copy Island Code buttons (when islandCode is populated)
    document.addEventListener("click", async function (event) {
      const btn = event.target.closest("[data-copy-island]");
      if (!btn) return;
      const islandCode = btn.getAttribute("data-copy-island");
      const ok = await copyText(islandCode);
      spawnSparkBurst(btn);
      showToast(ok ? "Island Code " + islandCode + " copied!" : "Island Code: " + islandCode);
    });

    // Toggle Twitch Chat
    const toggleChatBtn = document.getElementById("toggle-chat-btn");
    if (toggleChatBtn) {
      toggleChatBtn.addEventListener("click", function () {
        if (toggleChatBtn.disabled) return;
        chatVisible = !chatVisible;
        renderTwitchStage();
      });
    }

    // Copy Business Email
    const copyEmailBtn = document.getElementById("copy-email-btn");
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener("click", async function () {
        const email = brand.businessEmail || "contact@ttvbeastysc.com";
        const ok = await copyText(email);
        showToast(ok ? "Business email copied: " + email : "Contact: " + email);
      });
    }

    // Mobile Navigation Drawer
    const mobileToggle = document.getElementById("mobile-menu-toggle");
    const mobileDrawer = document.getElementById("mobile-drawer");
    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener("click", function () {
        const isOpen = !mobileDrawer.hidden;
        mobileDrawer.hidden = isOpen;
        mobileToggle.setAttribute("aria-expanded", String(!isOpen));
      });

      mobileDrawer.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          mobileDrawer.hidden = true;
          mobileToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Share Modal
    const shareModal = document.getElementById("share-modal");
    const openShareBtn = document.getElementById("open-share-btn");
    const closeShareBtn = document.getElementById("close-share-btn");
    const shareInput = document.getElementById("share-url-input");
    const copyShareUrlBtn = document.getElementById("copy-share-url-btn");
    const nativeShareBtn = document.getElementById("native-share-btn");

    function openModal() {
      if (!shareModal) return;
      if (shareInput) {
        shareInput.value = window.location.href;
      }
      shareModal.hidden = false;
      if (closeShareBtn) closeShareBtn.focus();
    }

    function closeModal() {
      if (!shareModal) return;
      shareModal.hidden = true;
    }

    if (openShareBtn) openShareBtn.addEventListener("click", openModal);
    if (closeShareBtn) closeShareBtn.addEventListener("click", closeModal);
    if (shareModal) {
      shareModal.addEventListener("click", function (event) {
        if (event.target === shareModal) closeModal();
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && shareModal && !shareModal.hidden) {
        closeModal();
      }
    });

    if (copyShareUrlBtn && shareInput) {
      copyShareUrlBtn.addEventListener("click", async function () {
        const ok = await copyText(shareInput.value);
        showToast(ok ? "Hub link copied to clipboard!" : "Select and copy the URL above.");
      });
    }

    if (nativeShareBtn) {
      if (typeof navigator.share !== "function") {
        nativeShareBtn.hidden = true;
      } else {
        nativeShareBtn.addEventListener("click", async function () {
          try {
            await navigator.share({
              title: (brand.name || "TTVBeastySC") + " | Official Social Hub",
              text: "Check out all official TTVBeastySC socials, live streams, and creator code TTVBEASTYSC!",
              url: window.location.href
            });
          } catch (_err) {
            // User cancelled share sheet.
          }
        });
      }
    }

    // Pointer Spotlight on Glass Cards
    document.addEventListener("pointermove", function (event) {
      const card = event.target.closest(".glass-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", event.clientX - rect.left + "px");
      card.style.setProperty("--my", event.clientY - rect.top + "px");
    });
  }

  function setupScrollReveal() {
    const items = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!items.length) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  function init() {
    renderBrandAndHero();
    renderSocials();
    renderTwitchStage();
    renderFortnite();
    renderMusic();
    renderScheduleAndCommunity();
    hydrateIcons(document);
    setupInteractions();
    setupScrollReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
