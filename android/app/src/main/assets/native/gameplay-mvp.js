(() => {
  if (window.__DYSTOPIA_FIELDLOG_V1__) return;
  window.__DYSTOPIA_FIELDLOG_V1__ = true;

  const STORAGE_KEY = "dystopia.android.fieldlog.v1";
  const STATIONS = {
    pool: {
      title: "Pool Hall",
      chapter: "01 / 03 · THE POOL HALL",
      description: "Document the main basin before entering the service wing.",
      radius: 20,
      pose: null
    },
    filters: {
      title: "Filter Gallery",
      chapter: "02 / 03 · FILTRATION & SHOWERS",
      description: "Record the filtration gallery and its equipment.",
      radius: 10,
      pose: { x: -2.85, y: 0.025, z: -28.69, yaw: 0.034, pitch: 0.037 }
    },
    showers: {
      title: "Running Showers",
      chapter: "02 / 03 · FILTRATION & SHOWERS",
      description: "Document the shower line that is still running.",
      radius: 10,
      pose: { x: -2.51, y: 0.025, z: -50.01, yaw: 0.63, pitch: -0.148 }
    },
    basin2: {
      title: "Bassin n° 2",
      chapter: "02 / 03 · FILTRATION & SHOWERS",
      description: "Record the second basin to complete the waterline survey.",
      radius: 10,
      pose: { x: -2.37, y: 0.025, z: -59.85, yaw: 0.62, pitch: -0.1 }
    },
    iris: {
      title: "Bassin des Iris",
      chapter: "03 / 03 · THE LAST LIGHT",
      description: "Capture the stained-glass iris: the final photograph.",
      radius: 13,
      pose: { x: 20.5, y: 0.025, z: -55.67, yaw: 3.08, pitch: 0.197 }
    },
    freeplay: {
      title: "Free Exploration",
      chapter: "OPTIONAL ARRIVAL POINT",
      description: "This area is outside the three-room photo survey. Return to the Pool Hall to continue the field notes.",
      radius: 0,
      pose: null
    }
  };
  const ORDER = ["pool", "filters", "showers", "basin2", "iris"];
  const NEXT = { pool: "filters", filters: "showers", showers: "basin2", basin2: "iris", iris: "pool" };

  const readProgress = () => {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        completed: value && typeof value.completed === "object" ? value.completed : {},
        photos: Number.isFinite(value?.photos) ? value.photos : 0,
        poolAnchor: value?.poolAnchor && Number.isFinite(value.poolAnchor.x) && Number.isFinite(value.poolAnchor.z)
          ? value.poolAnchor
          : null
      };
    } catch (_) {
      return { completed: {}, photos: 0, poolAnchor: null };
    }
  };

  const saveProgress = (progress) => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (_) { /* private mode: keep this session playable */ }
  };

  const normaliseStation = (value) => {
    if (!value || value === "pool") return "pool";
    return Object.prototype.hasOwnProperty.call(STATIONS, value) && value !== "freeplay" ? value : "freeplay";
  };

  function initialise() {
    const game = window.DystopiaAndroidGame;
    if (!game || !game.walker || !game.walker.position || typeof game.teleport !== "function") return false;

    const progress = readProgress();
    const params = new URLSearchParams(location.search);
    let current = normaliseStation(params.get("start") || "pool");
    let collapsed = false;
    let hintTimer = 0;

    const style = document.createElement("style");
    style.textContent = `
      #dystopia-fieldlog{position:fixed;z-index:9998;top:max(14px,env(safe-area-inset-top));left:max(14px,env(safe-area-inset-left));width:min(278px,calc(100vw - 28px));box-sizing:border-box;padding:13px 14px 12px;color:#f0e7d7;background:rgba(17,16,14,.86);border:1px solid rgba(226,190,130,.28);border-radius:3px;box-shadow:0 12px 36px rgba(0,0,0,.24);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);font:11px/1.45 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:.02em;pointer-events:auto;user-select:none}
      #dystopia-fieldlog[hidden]{display:none!important}
      #dystopia-fieldlog .df-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:9px}
      #dystopia-fieldlog .df-kicker{font-size:9px;letter-spacing:.19em;color:#c9a77b;text-transform:uppercase}
      #dystopia-fieldlog .df-collapse{border:0;background:transparent;color:#d9c5a5;font:18px/1 system-ui;padding:0 2px;min-width:26px;min-height:24px}
      #dystopia-fieldlog .df-title{font:500 18px/1.15 Georgia,"Times New Roman",serif;letter-spacing:.01em;margin:0 0 7px;color:#fff4e2}
      #dystopia-fieldlog .df-copy{margin:0 0 12px;color:rgba(240,231,215,.78);font-size:11px;line-height:1.5;min-height:32px}
      #dystopia-fieldlog .df-progress{height:2px;background:rgba(255,255,255,.14);overflow:hidden;margin:0 0 7px}
      #dystopia-fieldlog .df-progress>span{display:block;height:100%;width:0;background:#d8ad72;transition:width .25s ease}
      #dystopia-fieldlog .df-meta{display:flex;justify-content:space-between;gap:8px;color:rgba(240,231,215,.56);font-size:9px;letter-spacing:.1em;text-transform:uppercase;margin-bottom:10px}
      #dystopia-fieldlog .df-action{display:block;width:100%;min-height:36px;padding:8px 10px;border:1px solid rgba(222,184,124,.7);border-radius:2px;background:rgba(190,139,78,.16);color:#f8e9d1;font:600 10px/1.2 system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase}
      #dystopia-fieldlog .df-action:active{background:rgba(190,139,78,.34)}
      #dystopia-fieldlog .df-hint{min-height:14px;margin-top:8px;color:#d6b58a;font-size:10px;line-height:1.35}
      #dystopia-fieldlog.df-collapsed{width:auto;padding:0;border:0;background:transparent;box-shadow:none;backdrop-filter:none}
      #dystopia-fieldlog .df-expand{display:none;border:1px solid rgba(226,190,130,.34);background:rgba(17,16,14,.86);color:#e8d5b7;padding:9px 11px;font:600 9px system-ui;letter-spacing:.16em}
      #dystopia-fieldlog.df-collapsed .df-body{display:none}
      #dystopia-fieldlog.df-collapsed .df-expand{display:block}
      @media(max-width:620px){#dystopia-fieldlog{width:min(238px,calc(100vw - 28px));padding:11px 12px 10px}#dystopia-fieldlog .df-title{font-size:16px}#dystopia-fieldlog .df-copy{font-size:10px;min-height:28px}}
    `;
    document.head.appendChild(style);

    const panel = document.createElement("section");
    panel.id = "dystopia-fieldlog";
    panel.setAttribute("aria-label", "DYSTOPIA field notes");
    panel.setAttribute("aria-live", "polite");
    panel.innerHTML = `
      <button class="df-expand" id="df-expand" type="button">FIELD NOTES</button>
      <div class="df-body">
        <div class="df-head"><span class="df-kicker">Field notes · Piscine des Ormes</span><button class="df-collapse" id="df-collapse" type="button" aria-label="Collapse field notes">−</button></div>
        <div class="df-kicker" id="df-chapter"></div>
        <h2 class="df-title" id="df-title"></h2>
        <p class="df-copy" id="df-copy"></p>
        <div class="df-progress"><span id="df-progress"></span></div>
        <div class="df-meta"><span id="df-count">0 / 5 records</span><span id="df-state">Awaiting evidence</span></div>
        <button class="df-action" id="df-action" type="button">Capture evidence</button>
        <div class="df-hint" id="df-hint" role="status"></div>
      </div>`;
    document.body.appendChild(panel);

    const el = (id) => panel.querySelector(`#${id}`);
    const missingControls = ["df-action", "df-collapse", "df-expand"].filter((id) => !el(id));
    if (missingControls.length) {
      throw new Error("DYSTOPIA field log is missing required controls: " + missingControls.join(", "));
    }
    const position = () => game.walker.position;
    if (!progress.poolAnchor && current === "pool") {
      const p = position();
      progress.poolAnchor = { x: p.x, z: p.z };
      saveProgress(progress);
    }

    const completedCount = () => ORDER.filter((key) => progress.completed[key]).length;
    const isNearStation = () => {
      if (current === "freeplay") return false;
      const target = current === "pool" ? progress.poolAnchor : STATIONS[current].pose;
      if (!target) return true;
      const p = position();
      return Math.hypot(p.x - target.x, p.z - target.z) <= STATIONS[current].radius;
    };

    const postNative = (type, payload = {}) => {
      try { window.DystopiaNative?.postMessage(JSON.stringify({ version: 1, type, payload })); } catch (_) { /* optional native bridge */ }
    };

    const setHint = (message) => {
      el("df-hint").textContent = message;
      if (hintTimer) window.clearTimeout(hintTimer);
      if (message) hintTimer = window.setTimeout(() => { el("df-hint").textContent = ""; }, 4200);
    };

    const render = () => {
      const station = STATIONS[current];
      const done = current !== "freeplay" && !!progress.completed[current];
      const count = completedCount();
      el("df-chapter").textContent = station.chapter;
      el("df-title").textContent = station.title;
      el("df-copy").textContent = done
        ? "Evidence secured. Continue to the next checkpoint when ready."
        : station.description;
      el("df-progress").style.width = `${Math.round((count / ORDER.length) * 100)}%`;
      el("df-count").textContent = `${count} / ${ORDER.length} records`;
      el("df-state").textContent = done ? "Evidence secured" : "Awaiting evidence";
      el("df-action").textContent = current === "freeplay"
        ? "Return to Pool Hall"
        : done
          ? (current === "iris" ? "Return to Pool Hall" : "Next checkpoint")
          : "Capture evidence";
      const arrival = document.getElementById("arrival");
      if (arrival && current !== "pool" && current !== "freeplay" && ![...arrival.options].some((option) => option.value === current)) {
        const option = document.createElement("option");
        option.value = current;
        option.textContent = current === "showers" ? "Douches" : STATIONS[current].title;
        arrival.add(option);
      }
    };

    const setStation = (next) => {
      current = normaliseStation(next);
      if (current === "pool") {
        game.reset();
        if (!progress.poolAnchor) {
          const p = position();
          progress.poolAnchor = { x: p.x, z: p.z };
          saveProgress(progress);
        }
      } else {
        game.teleport(STATIONS[current].pose);
      }
      const arrival = document.getElementById("arrival");
      if (arrival && current !== "pool" && current !== "freeplay" && ![...arrival.options].some((option) => option.value === current)) {
        const option = document.createElement("option");
        option.value = current;
        option.textContent = current === "showers" ? "Douches" : STATIONS[current].title;
        arrival.add(option);
      }
      if (arrival) arrival.value = current === "pool" ? "" : current;
      const place = document.getElementById("place");
      if (place) place.textContent = current === "pool" ? "Piscine des Ormes" : STATIONS[current].title;
      postNative("checkpoint", { value: current === "pool" ? "pool" : current });
      render();
      setHint(`Checkpoint reached · ${STATIONS[current].title}`);
    };

    const captureEvidence = () => {
      const settingsPanel = document.getElementById("panel");
      const shutter = document.getElementById("still");
      if (!shutter) {
        setHint("The original camera shutter is unavailable.");
        return;
      }
      if (settingsPanel && !settingsPanel.hidden) {
        shutter.click();
      } else {
        document.getElementById("controls")?.click();
        window.setTimeout(() => document.getElementById("still")?.click(), 260);
      }
    };

    const continueSurvey = () => {
      if (!progress.completed[current]) return;
      setStation(NEXT[current] || "pool");
    };

    el("df-action").addEventListener("click", () => {
      if (current === "freeplay") setStation("pool");
      else if (progress.completed[current]) continueSurvey();
      else captureEvidence();
    });
    el("df-action").addEventListener("pointerdown", (event) => event.stopPropagation());
    el("df-action").addEventListener("pointerup", (event) => event.stopPropagation());
    el("df-action").addEventListener("click", (event) => event.stopPropagation());
    el("df-action").addEventListener("touchstart", (event) => event.stopPropagation(), { passive: true });
    el("df-collapse").addEventListener("click", () => { collapsed = true; panel.classList.add("df-collapsed"); });
    el("df-expand").addEventListener("click", () => { collapsed = false; panel.classList.remove("df-collapsed"); });

    window.addEventListener("dystopia:photo-saved", () => {
      if (current === "freeplay" || progress.completed[current]) return;
      if (!isNearStation()) {
        setHint("Move closer to this checkpoint before recording its evidence.");
        return;
      }
      progress.completed[current] = true;
      progress.photos += 1;
      saveProgress(progress);
      render();
      setHint(`Evidence secured · ${completedCount()} of ${ORDER.length} checkpoints complete.`);
    });

    document.getElementById("arrival")?.addEventListener("change", (event) => {
      const next = normaliseStation(event.currentTarget.value || "pool");
      current = next;
      if (current === "pool" && !progress.poolAnchor) {
        const p = position();
        progress.poolAnchor = { x: p.x, z: p.z };
        saveProgress(progress);
      }
      render();
    });

    const updateVisibility = () => {
      panel.hidden = !document.body.classList.contains("active");
    };
    new MutationObserver(updateVisibility).observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["class"]
    });
    document.addEventListener("visibilitychange", updateVisibility);
    updateVisibility();
    render();
    console.info("[DYSTOPIA_FIELDLOG_READY]");
    return true;
  }

  if (!initialise()) {
    let attempts = 0;
    const poll = window.setInterval(() => {
      attempts += 1;
      if (initialise() || attempts >= 200) window.clearInterval(poll);
    }, 50);
    window.addEventListener("dystopia:engine-ready", initialise, { once: true });
  }
})();
