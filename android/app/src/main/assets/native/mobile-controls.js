(() => {
  if (window.__DYSTOPIA_ANDROID_LAYER__) return;
  window.__DYSTOPIA_ANDROID_LAYER__ = true;

  const postNative = (type, payload = {}) => {
    try {
      window.DystopiaNative?.postMessage(JSON.stringify({ version: 1, type, payload }));
    } catch (_) {
      // The game remains playable if the optional native bridge is unavailable.
    }
  };

  window.DystopiaAndroid = Object.freeze({
    version: 1,
    send: postNative,
    haptic: () => postNative("haptic")
  });
  window.dispatchEvent(new CustomEvent("dystopia:android-ready", { detail: { version: 1 } }));

  // Restore the last selected room and graphics preset on the next launch.
  const initialParams = new URLSearchParams(location.search);
  postNative("checkpoint", { value: initialParams.get("start") || "pool" });
  postNative("quality", { value: initialParams.get("quality") || "low" });
  document.getElementById("arrival")?.addEventListener("change", event => {
    postNative("checkpoint", { value: event.currentTarget.value || "pool" });
  });
  document.getElementById("quality")?.addEventListener("change", event => {
    postNative("quality", { value: event.currentTarget.value });
  });

  const style = document.createElement("style");
  style.textContent = `
    #dystopia-mobile-hud {
      position: fixed; inset: 0; z-index: 99999; display: none;
      pointer-events: none; user-select: none; -webkit-user-select: none;
      -webkit-tap-highlight-color: transparent; font-family: system-ui, sans-serif;
      color: #f5eee3;
    }
    #dystopia-mobile-hud .dystopia-stick-hint {
      position: absolute; left: max(22px, env(safe-area-inset-left));
      bottom: max(22px, env(safe-area-inset-bottom)); width: 104px; height: 104px;
      border: 1px solid rgba(245,238,227,.26); border-radius: 50%;
      background: rgba(18,17,15,.10); box-shadow: inset 0 0 0 18px rgba(245,238,227,.035);
      display: grid; place-items: center; opacity: .72;
    }
    #dystopia-mobile-hud .dystopia-stick-hint::after {
      content: "MOVE"; font-size: 9px; letter-spacing: 2px; color: rgba(245,238,227,.72);
    }
    #dystopia-mobile-hud .dystopia-top {
      position: absolute; top: max(16px, env(safe-area-inset-top));
      right: max(18px, env(safe-area-inset-right)); pointer-events: auto;
    }
    #dystopia-mobile-hud .dystopia-actions {
      position: absolute; right: max(22px, env(safe-area-inset-right));
      bottom: max(22px, env(safe-area-inset-bottom)); display: grid;
      grid-template-columns: repeat(2, 58px); gap: 10px; pointer-events: auto;
    }
    #dystopia-mobile-hud button {
      width: 58px; height: 58px; border-radius: 50%;
      border: 1px solid rgba(245,238,227,.36); color: #f5eee3;
      background: rgba(18,17,15,.62); backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px); font-size: 9px; letter-spacing: 1px;
      font-weight: 650; touch-action: none; padding: 0; outline: none;
    }
    #dystopia-mobile-hud button:active,
    #dystopia-mobile-hud button[aria-pressed="true"] {
      background: rgba(174,125,67,.82); border-color: rgba(255,226,183,.9);
    }
    #dystopia-mobile-hud .dystopia-pause {
      width: 44px; height: 44px; font-size: 12px;
    }
    @media (max-width: 620px) {
      #dystopia-mobile-hud .dystopia-stick-hint { width: 84px; height: 84px; }
      #dystopia-mobile-hud .dystopia-actions { grid-template-columns: repeat(2, 52px); gap: 8px; }
      #dystopia-mobile-hud button { width: 52px; height: 52px; }
      #dystopia-mobile-hud .dystopia-pause { width: 42px; height: 42px; }
    }
  `;
  document.head.appendChild(style);

  const hud = document.createElement("div");
  hud.id = "dystopia-mobile-hud";
  hud.innerHTML = `
    <div class="dystopia-stick-hint" aria-hidden="true"></div>
    <div class="dystopia-top"><button class="dystopia-pause" data-action="pause" aria-label="Pause game">Ⅱ</button></div>
    <div class="dystopia-actions">
      <button data-action="torch" aria-label="Toggle flashlight" aria-pressed="false">LIGHT</button>
      <button data-action="crouch" aria-label="Hold to crouch" aria-pressed="false">CROUCH</button>
      <button data-action="bounce" aria-label="Toggle bounced light" aria-pressed="false">BOUNCE</button>
      <button data-action="photo" aria-label="Take photograph">PHOTO</button>
    </div>
  `;
  document.body.appendChild(hud);

  const dispatchKey = (code, type) => {
    const key = code === "KeyC" ? "c" : code === "KeyG" ? "g" : "Escape";
    document.dispatchEvent(new KeyboardEvent(type, {
      key, code, bubbles: true, cancelable: true
    }));
  };

  const button = action => hud.querySelector(`[data-action="${action}"]`);
  const requireButton = action => {
    const element = button(action);
    if (!element) throw new Error(`Android HUD is missing its [data-action="${action}"] button`);
    return element;
  };
  const pauseButton = requireButton("pause");
  const torchButton = requireButton("torch");
  const crouchButton = requireButton("crouch");
  const bounceButton = requireButton("bounce");

  pauseButton.addEventListener("click", event => {
    event.preventDefault(); event.stopPropagation();
    document.getElementById("pause")?.click();
  });

  torchButton.addEventListener("click", event => {
    event.preventDefault(); event.stopPropagation();
    document.getElementById("torch-toggle")?.click();
    const pressed = document.getElementById("torch-toggle")?.getAttribute("aria-pressed") === "true";
    torchButton.setAttribute("aria-pressed", String(pressed));
    postNative("haptic");
  });

  let crouching = false;
  const setCrouch = pressed => {
    if (crouching === pressed) return;
    crouching = pressed;
    crouchButton.setAttribute("aria-pressed", String(pressed));
    dispatchKey("KeyC", pressed ? "keydown" : "keyup");
  };
  crouchButton.addEventListener("pointerdown", event => {
    event.preventDefault(); event.stopPropagation();
    crouchButton.setPointerCapture?.(event.pointerId);
    setCrouch(true);
  });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach(name =>
    crouchButton.addEventListener(name, event => {
      event.preventDefault(); event.stopPropagation(); setCrouch(false);
    })
  );
  window.addEventListener("blur", () => setCrouch(false));

  bounceButton.addEventListener("click", event => {
    event.preventDefault(); event.stopPropagation();
    dispatchKey("KeyG", "keydown");
    dispatchKey("KeyG", "keyup");
    const active = bounceButton.getAttribute("aria-pressed") !== "true";
    bounceButton.setAttribute("aria-pressed", String(active));
    postNative("haptic");
  });

  const photoButton = requireButton("photo");
  if (!window.DystopiaNative) {
    photoButton.disabled = true;
    photoButton.textContent = "PHOTO OFF";
    photoButton.title = "Native photo export is unavailable in this WebView";
    const originalPhotoButton = document.getElementById("still");
    if (originalPhotoButton) {
      originalPhotoButton.disabled = true;
      originalPhotoButton.title = photoButton.title;
    }
  }
  photoButton.addEventListener("click", event => {
    event.preventDefault(); event.stopPropagation();
    document.getElementById("controls")?.click();
    window.setTimeout(() => document.getElementById("still")?.click(), 220);
  });

  // Intercept only the original HUD-free JPEG blob download and stream it in chunks.
  const originalAnchorClick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    if (!this.download || !/\.jpe?$/i.test(this.download) ||
        !this.href.startsWith("blob:") || !window.DystopiaNative) {
      return originalAnchorClick.call(this);
    }

    const blobUrl = this.href;
    const filename = this.download || `DYSTOPIA-${Date.now()}.jpg`;
    let transferId = "";
    fetch(blobUrl)
      .then(response => response.blob())
      .then(async blob => {
        if (blob.size < 1 || blob.size > 16 * 1024 * 1024) {
          throw new Error("Photo is outside the 16 MiB export limit");
        }
        transferId = (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`)
          .replace(/[^A-Za-z0-9_-]/g, "_");
        postNative("photo-start", { id: transferId, filename, mime: "image/jpeg", size: blob.size });
        const bytes = new Uint8Array(await blob.arrayBuffer());
        const chunkSize = 48 * 1024;
        for (let offset = 0, index = 0; offset < bytes.length; offset += chunkSize, index += 1) {
          const part = bytes.subarray(offset, Math.min(offset + chunkSize, bytes.length));
          let binary = "";
          for (let i = 0; i < part.length; i += 0x8000) {
            binary += String.fromCharCode(...part.subarray(i, Math.min(i + 0x8000, part.length)));
          }
          postNative("photo-chunk", { id: transferId, index, data: btoa(binary) });
        }
        postNative("photo-complete", { id: transferId });
      })
      .catch(error => postNative("photo-error", { id: transferId, message: String(error) }))
      .finally(() => URL.revokeObjectURL(blobUrl));
  };

  window.addEventListener("dystopia:photo-saved", () => {
    postNative("haptic");
    document.getElementById("close")?.click();
  });

  const updateVisibility = () => {
    const loader = document.getElementById("loader");
    const intro = document.getElementById("intro");
    const panel = document.getElementById("panel");
    const active = !!loader?.hidden && !!intro?.hidden && !!panel?.hidden && !document.hidden;
    const nextDisplay = active ? "block" : "none";
    if (hud.style.display !== nextDisplay) hud.style.display = nextDisplay;
  };
  new MutationObserver(updateVisibility).observe(document.body, {
    subtree: true, attributes: true, attributeFilter: ["hidden", "style", "class"]
  });
  document.addEventListener("visibilitychange", updateVisibility);
  updateVisibility();
})();
