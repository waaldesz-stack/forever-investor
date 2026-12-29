/* Project Forever — Investor Landing
   Инициализация статического снимка, графиков и доступных взаимодействий. */

(() => {
  "use strict";

  const DATA = window.INVESTOR_DATA;
  const COLORS = { cache: "#4ce5c0", miss: "#7da8ff", output: "#ffbc6a" };
  const TOKEN_ORDER = ["cache", "miss", "output"];
  const SCALE_MAX = 100;
  const TIMELINE_LATEST = 5;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const nfCache = new Map();

  function numberFormat(min, max) {
    const key = `${min}:${max}`;
    if (!nfCache.has(key)) {
      nfCache.set(key, new Intl.NumberFormat("ru-RU", {
        minimumFractionDigits: min,
        maximumFractionDigits: max,
      }));
    }
    return nfCache.get(key);
  }

  function fmtNumber(value, min = 0, max = min) {
    return numberFormat(min, max).format(value).replace(/[\u00A0\u202F]/g, " ");
  }

  function fmtInt(value) {
    return fmtNumber(value, 0, 0);
  }

  function fmtPct(value, digits = 1) {
    return `${fmtNumber(value, digits, digits)}%`;
  }

  function fmtUsd(value, digits = 2) {
    return `$${fmtNumber(value, digits, digits)}`;
  }

  function fmtCny(value, digits = 2) {
    return `¥${fmtNumber(value, digits, digits)}`;
  }

  function fmtCompact(value) {
    if (value >= 1e9) {
      return `${fmtNumber(value / 1e9, 0, 3)} млрд`;
    }
    if (value >= 1e6) {
      return `${fmtNumber(value / 1e6, 0, 1)} млн`;
    }
    return fmtInt(value);
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function parseDate(iso) {
    const date = new Date(iso);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function dateParts(iso) {
    const date = parseDate(iso);
    if (!date) return { datePart: "—", time: "—", short: "—" };
    const parts = new Intl.DateTimeFormat("ru-RU", {
      timeZone: "Asia/Vladivostok",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).formatToParts(date).reduce((acc, part) => {
      acc[part.type] = part.value;
      return acc;
    }, {});
    const time = new Intl.DateTimeFormat("ru-RU", {
      timeZone: "Asia/Vladivostok",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).format(date);
    const clock = new Intl.DateTimeFormat("ru-RU", {
      timeZone: "Asia/Vladivostok",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    }).format(date);
    const short = new Intl.DateTimeFormat("ru-RU", {
      timeZone: "Asia/Vladivostok",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(date);
    return {
      datePart: `${parts.day} ${parts.month} ${parts.year}`,
      time,
      clock,
      short,
    };
  }

  function dayLabelFromKey(key) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(key || ""));
    if (!match) return "—";
    const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12));
    return new Intl.DateTimeFormat("ru-RU", {
      timeZone: "UTC",
      day: "numeric",
      month: "long",
    }).format(date);
  }

  function buildTimeLabels(data) {
    const tokens = dateParts(data.tokensAsOf || data.generatedAt);
    const progress = dateParts(data.progressAsOf);
    return {
      dayLabel: dayLabelFromKey((data.usage && data.usage.day && data.usage.day.date) || ""),
      shortDate: tokens.short,
      tokensTime: `${tokens.time} VLAT`,
      tokensLabel: `${tokens.datePart}, ${tokens.time} VLAT`,
      tokensClock: `${tokens.clock} VLAT`,
      progressTime: `${progress.time} VLAT`,
      progressLabel: `${progress.datePart}, ${progress.time} VLAT`,
    };
  }

  function applyTimeLabels(data) {
    const labels = buildTimeLabels(data);
    const tokensDate = parseDate(data.tokensAsOf || data.generatedAt);
    const progressDate = parseDate(data.progressAsOf);
    $$("[data-time]").forEach((el) => {
      const key = el.dataset.time;
      if (!Object.prototype.hasOwnProperty.call(labels, key)) return;
      el.textContent = labels[key];
      if (el.tagName === "TIME") {
        if (key.startsWith("progress") && progressDate) {
          el.dateTime = progressDate.toISOString();
        } else if (tokensDate) {
          el.dateTime = tokensDate.toISOString();
        }
      }
    });
    $$("[data-day-label]").forEach((el) => {
      el.textContent = labels.dayLabel;
    });
    const sessionShort = $('[data-meta="sessionShort"]');
    if (sessionShort && data.sessionId) {
      sessionShort.textContent = `${data.sessionId.slice(0, 16)}…`;
    }
    const evidenceFile = $('[data-meta="evidenceFile"]');
    if (evidenceFile) {
      const source = data.progress.evidenceFile || "";
      evidenceFile.textContent = source ? `evidence/${source.split("/").pop()}` : "evidence последнего шага";
    }
  }

  function metricValues(data) {
    const p = data.progress;
    const s = data.usage.session;
    const d = data.usage.day;
    const b = data.usage.budget;
    const v = data.verification;
    const types = data.usage.tokensByType;
    const batch = data.batch || {};
    const dailyIsRound = Math.abs(b.dailyUsd - Math.round(b.dailyUsd)) < 0.000001;
    return {
      progressFull: fmtInt(p.full),
      progressScope: fmtInt(p.scopeTotal),
      progressPercent: fmtPct(p.percent, 2),
      partial: fmtInt(p.partial),
      zrBind: fmtInt(p.zrBind),
      inheritedAtStart: fmtInt(p.inheritedAtStart),
      addedInSession: fmtInt(p.addedInSession),
      targetFunctions: fmtInt(p.targetFunctions),
      remainingToTarget: fmtInt(p.remainingToTarget),
      iterationsDone: fmtInt(p.iterationsDone),
      iterationRange: p.iterationRange || `N001–N${String(p.iterationsDone).padStart(3, "0")}`,
      lastStepTag: p.lastStepTag || `N${String(p.iterationsDone).padStart(3, "0")}`,
      currentStep: String((p.current && (p.current.step || p.current.phase)) || "—"),
      sessionCount: fmtInt(data.usage.sessionCount || 1),
      sessionTokensCompact: fmtCompact(s.tokens),
      sessionCalls: fmtInt(s.calls),
      sessionTools: fmtInt(s.tools),
      sessionUsd: fmtUsd(s.usd, 2),
      sessionCny: fmtCny(s.cny, 2),
      dayUsd: fmtUsd(d.usd, 2),
      dayCalls: fmtInt(d.calls),
      budgetPct: fmtPct(b.usedPct, 1),
      budgetRemaining: fmtUsd(b.remainingUsd, 2),
      dailyUsd: fmtUsd(b.dailyUsd, 2),
      dailyUsdChip: `${fmtUsd(b.dailyUsd, dailyIsRound ? 0 : 2)} / день`,
      costPerFunction: `≈ ${fmtUsd(data.usage.costPerAddedFunctionUsd, 3)}`,
      leafChecks: fmtInt(v.leafChecks),
      gateValue: `${fmtInt(v.releaseSuites)} / ${fmtInt(v.releaseSuites)}`,
      releaseGate: `${fmtInt(v.releaseSuites)} / ${fmtInt(v.releaseSuites)}`,
      debugGate: `${fmtInt(v.debugSuites)} / ${fmtInt(v.debugSuites)}`,
      shellRemainder: fmtInt(batch.shellRemainder ?? 0),
      consolidatedLeaves: fmtInt(batch.consolidatedLeaves ?? 0),
      batchRemaining: fmtInt(batch.remaining ?? 0),
      cacheTokenPct: fmtPct(types.cache.tokenSharePct, 1),
      outputTokenPct: fmtPct(types.output.tokenSharePct, 1),
      cacheCostPct: fmtPct(types.cache.costSharePct, 1),
      outputCostPct: fmtPct(types.output.costSharePct, 1),
    };
  }

  function applyMetrics(data) {
    const values = metricValues(data);
    $$("[data-metric]").forEach((el) => {
      const key = el.dataset.metric;
      if (Object.prototype.hasOwnProperty.call(values, key)) {
        el.textContent = values[key];
      }
    });
    applyTargetCopy(data);
  }

  function pluralRu(value, one, few, many) {
    const n = Math.abs(Number(value) || 0);
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }

  function targetCopy(progress) {
    const p = progress || {};
    const targetPercent = fmtPct(Number(p.targetPercent) || 0, 0);
    const targetFunctions = Number(p.targetFunctions) || 0;
    const full = Number(p.full) || 0;
    const reached = Boolean(p.targetReached) || full >= targetFunctions;
    const remaining = Math.max(0, targetFunctions - full);
    if (reached) {
      return {
        headerLabel: `Горизонт ${targetPercent}`,
        headerValue: "достигнут",
        scaleLabel: `Цель ${targetPercent}`,
        scaleValue: "достигнута",
        status: `цель достигнута (${fmtInt(full)} из ${fmtInt(targetFunctions)} функций)`,
      };
    }
    const functions = pluralRu(remaining, "функция", "функции", "функций");
    return {
      headerLabel: `До горизонта ${targetPercent}`,
      headerValue: `+${fmtInt(remaining)} ${functions}`,
      scaleLabel: "Осталось",
      scaleValue: `+${fmtInt(remaining)}`,
      status: `до неё остаётся +${fmtInt(remaining)} ${functions}`,
    };
  }

  function applyTargetCopy(data) {
    const copy = targetCopy(data.progress);
    $$("[data-target-label]").forEach((el) => {
      el.textContent = el.dataset.targetLabel === "scale" ? copy.scaleLabel : copy.headerLabel;
    });
    $$("[data-target-remaining]").forEach((el) => {
      el.textContent = el.dataset.targetRemaining === "short" ? copy.scaleValue : copy.headerValue;
    });
    $$("[data-target-status]").forEach((el) => {
      el.textContent = copy.status;
    });
  }

  function updateGateSummary(phases) {
    const current =
      phases.find((phase) => phase.state === "current") ||
      phases.find((phase) => phase.state !== "done") ||
      phases[phases.length - 1];
    if (!current) return;

    const completed = Math.max(0, Number(current.completed) || 0);
    const total = Math.max(0, Number(current.total) || 0);
    const noun = pluralRu(total, "шаг", "шага", "шагов");
    const fraction = `${completed} / ${total} ${noun}`;
    const nextStep = current.currentStep || "следующий шаг ещё не определён";
    const percent = total > 0 ? clamp((completed / total) * 100, 0, 100) : 0;

    const phaseEl = $("[data-gate-phase]");
    const titleEl = $("[data-gate-title]");
    const fractionEl = $("[data-gate-fraction]");
    const nextEl = $("[data-gate-next-step]");
    const labelEl = $("#server-state-text");
    const fill = $("#gate-bar-fill");
    const bar = $("#gate-bar");

    if (phaseEl) phaseEl.textContent = current.id;
    if (titleEl) titleEl.textContent = current.title || "";
    if (fractionEl) fractionEl.textContent = fraction;
    if (nextEl) nextEl.textContent = nextStep;
    if (fill) fill.style.width = `${percent}%`;
    if (bar) {
      bar.setAttribute(
        "aria-label",
        `Веха ${current.id}: пройдено ${completed} из ${total} шагов. Следующий шаг: ${nextStep}.`
      );
    }
    if (labelEl) {
      labelEl.textContent = `Сервер не работает · ${current.id} — ${fraction}`;
    }
  }

  function initRoadmap(data) {
    const phases = data.roadmap && Array.isArray(data.roadmap.phases) ? data.roadmap.phases : [];
    if (!phases.length) return;
    const states = { done: "готово", current: "в работе", upcoming: "впереди" };
    updateGateSummary(phases);

    phases.forEach((phase) => {
      const card = $(`.road-card[data-roadmap-id="${phase.id}"]`);
      if (!card) return;
      const completed = Math.max(0, Number(phase.completed) || 0);
      const total = Math.max(0, Number(phase.total) || 0);
      const state = states[phase.state] || phase.state;
      const title = $("[data-roadmap-title]", card);
      const summary = $("[data-roadmap-summary]", card);
      const stateEl = $("[data-roadmap-state]", card);
      const progress = $("[data-roadmap-progress]", card);

      if (title) title.textContent = phase.title;
      if (summary) summary.textContent = phase.summary;
      if (stateEl) stateEl.textContent = state;
      if (progress) {
        const noun = pluralRu(total, "шаг", "шага", "шагов");
        const hint = phase.state === "done"
          ? "Все шаги вехи закрыты"
          : phase.currentStep
            ? `Текущий шаг: ${phase.currentStep}`
            : "Веха ещё не начата";
        progress.textContent = `${completed} / ${total} ${noun}`;
        progress.title = hint;
        progress.setAttribute(
          "aria-label",
          `${phase.title}: пройдено ${completed} из ${total} шагов. ${hint}.`
        );
      }

      card.classList.toggle("is-done", phase.state === "done");
      card.classList.toggle("is-current", phase.state === "current");
      card.classList.toggle("is-upcoming", phase.state === "upcoming");
      if (phase.state === "current") {
        card.setAttribute("aria-current", "step");
      } else {
        card.removeAttribute("aria-current");
      }
    });
  }

  function initGauge(data, animate = true) {
    const p = data.progress;
    const pct = clamp(Number(p.percent) || 0, 0, 100);
    const target = clamp(Number(p.targetPercent) || 0, 0, 100);
    const arc = $("#gauge-progress");
    const ticks = $("#gauge-ticks");
    const targetMarker = $("#gauge-target-marker");
    const svg = $(".gauge");

    if (svg) {
      svg.setAttribute("aria-label", `Покрытие функций ${fmtPct(pct, 2)}: ${fmtInt(p.full)} из ${fmtInt(p.scopeTotal)}. Отметка — ориентир ${fmtPct(target, 0)}.`);
    }

    if (ticks) {
      ticks.replaceChildren();
      const ns = "http://www.w3.org/2000/svg";
      for (let i = 0; i <= 100; i += 2) {
        const major = i % 10 === 0;
        const line = document.createElementNS(ns, "line");
        line.setAttribute("x1", "180");
        line.setAttribute("x2", "180");
        line.setAttribute("y1", major ? "7" : "10");
        line.setAttribute("y2", major ? "19" : "16");
        line.setAttribute("class", major ? "gauge-tick major" : "gauge-tick");
        line.setAttribute("transform", `rotate(${(i * 3.6).toFixed(2)} 180 180)`);
        ticks.appendChild(line);
      }
    }

    if (targetMarker) {
      targetMarker.setAttribute("transform", `rotate(${(target * 3.6).toFixed(2)} 180 180)`);
    }

    if (arc) {
      const draw = () => arc.setAttribute("stroke-dasharray", `${pct} ${Math.max(0, 100 - pct)}`);
      const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!animate || reduced) {
        draw();
      } else {
        arc.setAttribute("stroke-dasharray", `0 100`);
        requestAnimationFrame(() => requestAnimationFrame(draw));
      }
    }
  }

  function initScale(data) {
    const p = data.progress;
    const pct = clamp(Number(p.percent) || 0, 0, SCALE_MAX);
    const target = clamp(Number(p.targetPercent) || 0, 0, SCALE_MAX);
    const pos = (pct / SCALE_MAX) * 100;
    const targetPos = (target / SCALE_MAX) * 100;

    const fill = $("#scale-fill");
    const dot = $("#scale-dot");
    const pin = $("#scale-pin");
    const label = $("#scale-current-label");
    const targetLabel = $("#scale-target-label");
    const targetCount = Number(p.targetFunctions) || 0;
    const targetWord = pluralRu(targetCount, "функция", "функции", "функций");
    const targetText = `цель ${fmtPct(target, 0)} · ${fmtInt(targetCount)} ${targetWord}`;

    if (fill) fill.style.width = `${pos}%`;
    if (dot) dot.style.left = `${pos}%`;
    if (label) {
      label.style.left = `${pos}%`;
      label.textContent = fmtPct(p.percent, 2);
    }
    if (pin) pin.style.left = `${targetPos}%`;
    if (targetLabel) {
      targetLabel.style.left = `${targetPos}%`;
      targetLabel.textContent = targetText;
    }
  }

  function legendRow({ color, name, value, share }) {
    const li = document.createElement("li");
    li.className = "legend-row";

    const dot = document.createElement("span");
    dot.className = "legend-dot";
    dot.style.setProperty("--dot", color);
    dot.setAttribute("aria-hidden", "true");

    const nameEl = document.createElement("span");
    nameEl.className = "legend-name";
    nameEl.textContent = name;

    const valueEl = document.createElement("span");
    valueEl.className = "legend-val";
    valueEl.textContent = value;

    const shareEl = document.createElement("span");
    shareEl.className = "legend-share";
    shareEl.textContent = share;

    li.append(dot, nameEl, valueEl, shareEl);
    return li;
  }

  function initCharts(data) {
    const types = data.usage.tokensByType;
    const stack = $("#token-stack");
    const tokenLegend = $("#token-legend");
    const costLegend = $("#cost-legend");
    const donut = $("#cost-donut");

    if (stack) {
      stack.replaceChildren();
      TOKEN_ORDER.forEach((key) => {
        const item = types[key];
        const segment = document.createElement("span");
        segment.className = "stack-seg";
        segment.dataset.key = key;
        segment.style.width = `${item.tokenSharePct}%`;
        segment.style.background = COLORS[key];
        segment.setAttribute("aria-hidden", "true");
        stack.appendChild(segment);
      });
      stack.setAttribute("aria-label", TOKEN_ORDER.map((key) => `${types[key].label}: ${fmtPct(types[key].tokenSharePct, 2)}`).join("; "));
    }

    if (tokenLegend) {
      tokenLegend.replaceChildren();
      TOKEN_ORDER.forEach((key) => {
        const item = types[key];
        tokenLegend.appendChild(legendRow({
          color: COLORS[key],
          name: item.label,
          value: fmtInt(item.tokens),
          share: fmtPct(item.tokenSharePct, 2),
        }));
      });
    }

    const costOrder = Object.keys(types).sort((a, b) => types[b].costSharePct - types[a].costSharePct);
    if (costLegend) {
      costLegend.replaceChildren();
      costOrder.forEach((key) => {
        const item = types[key];
        costLegend.appendChild(legendRow({
          color: COLORS[key],
          name: item.label,
          value: fmtUsd(item.usd, 2),
          share: fmtPct(item.costSharePct, 1),
        }));
      });
    }

    if (donut) {
      let cursor = 0;
      const stops = costOrder.map((key) => {
        const start = cursor;
        cursor += types[key].costSharePct;
        return `${COLORS[key]} ${start.toFixed(2)}% ${cursor.toFixed(2)}%`;
      });
      donut.style.background = `conic-gradient(${stops.join(", ")})`;
      donut.setAttribute("aria-label", `Локальная оценка ${fmtUsd(data.usage.session.usd, 2)}: ${costOrder.map((key) => `${types[key].label} — ${fmtPct(types[key].costSharePct, 1)}`).join("; ")}`);
    }
  }

  let timelineExpanded = false;

  function updateTimelineVisibility() {
    const list = $("#timeline-list");
    const controls = $("#timeline-controls");
    const toggle = $("#timeline-toggle");
    const note = $("#timeline-controls-note");
    if (!list || !controls || !toggle) return;
    const items = $$(".timeline-item", list);
    if (!items.length) {
      controls.hidden = true;
      return;
    }
    const collapsible = Math.max(0, items.length - TIMELINE_LATEST);
    const expanded = timelineExpanded && collapsible > 0;
    items.forEach((item, index) => {
      item.hidden = !expanded && index < collapsible;
    });
    controls.hidden = collapsible === 0;
    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.textContent = expanded
      ? `Свернуть до ${TIMELINE_LATEST} последних`
      : `Развернуть все шаги · ещё ${fmtInt(collapsible)}`;
    if (note) {
      const visible = expanded ? items.length : Math.min(TIMELINE_LATEST, items.length);
      note.textContent = expanded
        ? `Показаны все ${fmtInt(items.length)} шагов журнала.`
        : `Показаны ${visible} последних из ${fmtInt(items.length)} шагов журнала.`;
    }
  }

  function initTimeline(data) {
    const list = $("#timeline-list");
    if (!list) return;
    const milestones = Array.isArray(data.milestones) ? data.milestones : [];
    if (!milestones.length) {
      updateTimelineVisibility();
      return;
    }
    const firstVisible = timelineExpanded ? 0 : Math.max(0, milestones.length - TIMELINE_LATEST);

    const html = milestones.map((m, index) => {
      const isFinal = index === milestones.length - 1;
      const delay = Math.min(index * 45, 220);
      return [
        `<li class="timeline-item${isFinal ? " is-final" : ""}"${index < firstVisible ? " hidden" : ""}>`,
        `<time class="timeline-date" datetime="${escapeHtml(m.iso)}">${escapeHtml(m.dateLabel)}<span>${escapeHtml(m.tag)}</span></time>`,
        `<div class="timeline-axis" aria-hidden="true"><span class="timeline-dot"></span></div>`,
        `<article class="timeline-card reveal" style="--delay:${delay}ms">`,
        `<div class="timeline-card-top"><span class="timeline-metric">${escapeHtml(m.metric)}</span></div>`,
        `<h3>${escapeHtml(m.title)}</h3>`,
        `<p>${escapeHtml(m.text)}</p>`,
        `</article>`,
        `</li>`,
      ].join("");
    }).join("");
    list.innerHTML = html;
    updateTimelineVisibility();
  }

  function initTimelineToggle() {
    const toggle = $("#timeline-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", () => {
      const wasExpanded = timelineExpanded;
      timelineExpanded = !timelineExpanded;
      updateTimelineVisibility();
      if (wasExpanded) {
        const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        toggle.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
      }
    });
  }

  function initReveal() {
    const elements = $$(".reveal:not(.in)");
    if (!elements.length) return;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("in"));
      return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        obs.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.06 });
    elements.forEach((el) => observer.observe(el));
  }

  function setActiveNav(id) {
    $$(".nav a").forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function initHeader() {
    const header = $(".site-header");
    const toggle = $("#menu-toggle");
    const progressFill = $("#scroll-progress-fill");
    const navLinks = $$(".nav a");
    if (!header) return;

    const closeNav = () => {
      if (!header.classList.contains("nav-open")) return;
      header.classList.remove("nav-open");
      if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Открыть меню");
      }
    };

    if (toggle) {
      toggle.addEventListener("click", () => {
        const open = !header.classList.contains("nav-open");
        header.classList.toggle("nav-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
      });
    }

    navLinks.forEach((link) => link.addEventListener("click", closeNav));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });
    document.addEventListener("click", (event) => {
      if (!header.classList.contains("nav-open")) return;
      if (!header.contains(event.target)) closeNav();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 1000) closeNav();
    });

    let ticking = false;
    const updateScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      header.classList.toggle("is-scrolled", y > 8);
      if (progressFill) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progressFill.style.width = max > 0 ? `${clamp((y / max) * 100, 0, 100)}%` : "0%";
      }
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateScroll);
    }, { passive: true });
    updateScroll();

    const sections = $$("main section[id]");
    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
      sections.forEach((section) => observer.observe(section));
    }
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  function summaryText(data) {
    const p = data.progress;
    const s = data.usage.session;
    const d = data.usage.day;
    const b = data.usage.budget;
    const v = data.verification;
    const asOf = buildTimeLabels(data);
    const range = p.iterationRange || `N001–N${String(p.iterationsDone).padStart(3, "0")}`;
    const targetPercent = fmtPct(Number(p.targetPercent) || 0, 0);
    const targetReached = Boolean(p.targetReached) || Number(p.full) >= Number(p.targetFunctions);
    const targetRemaining = Math.max(0, Number(p.targetFunctions) - Number(p.full));
    const targetLine = targetReached
      ? `Цель ${targetPercent} достигнута: ${fmtInt(p.full)} из ${fmtInt(p.targetFunctions)} функций.`
      : `До цели ${targetPercent}: +${fmtInt(targetRemaining)} ${pluralRu(targetRemaining, "функция", "функции", "функций")}.`;
    return [
      "Project Forever — ZoneServer 2.2.3.2. Обзор разработки.",
      `Прогресс: ${fmtInt(p.full)} из ${fmtInt(p.scopeTotal)} RF-нативных функций (${fmtPct(p.percent, 2)}). ${targetLine}`,
      `Сервер ещё не запущен как продукт: ${p.current.label}${p.current.stage ? `, stage ${p.current.stage}` : ""}.`,
      `Разработка ${range} (сессий: ${fmtInt(data.usage.sessionCount || 1)}): ${fmtCompact(s.tokens)} токенов (${fmtInt(s.tokens)}), ${fmtInt(s.calls)} вызовов модели.`,
      `Локальная оценка API-расхода всех сессий восстановления: ${fmtUsd(s.usd, 2)} / ${fmtCny(s.cny, 2)} — не счёт провайдера.`,
      `Сегодня (${asOf.dayLabel}): ${fmtUsd(d.usd, 2)} из ${fmtUsd(b.dailyUsd, 2)} дневного лимита.`,
      `Тесты: ${v.releaseSuites}/${v.releaseSuites} в Release и ${v.debugSuites}/${v.debugSuites} в Debug, exit ${v.exitCode}.`,
      `Снимок: ${asOf.tokensLabel}; прогресс: ${asOf.progressLabel}.`,
      `Методика и источники: ${window.location.href.split("#")[0]}#methodology`,
    ].join("\n");
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    if (!ok) throw new Error("copy command was rejected");
  }

  function initActions(state) {
    const printButton = $('[data-action="print"]');
    const copyButton = $('[data-action="copy-summary"]');

    if (printButton) {
      printButton.addEventListener("click", () => window.print());
    }

    if (copyButton) {
      copyButton.addEventListener("click", async () => {
        try {
          await copyText(summaryText(state.data));
          showToast("Сводка скопирована");
        } catch (error) {
          showToast("Не удалось скопировать — откройте снимок JSON");
        }
      });
    }

    window.addEventListener("beforeprint", () => {
      $$("details").forEach((details) => {
        if (!details.open) {
          details.open = true;
          details.dataset.printOpened = "1";
        }
      });
      $$(".reveal").forEach((el) => el.classList.add("in"));
    });

    window.addEventListener("afterprint", () => {
      $$('details[data-print-opened="1"]').forEach((details) => {
        details.open = false;
        delete details.dataset.printOpened;
      });
    });
  }

  const LIVE_POLL_MS = 10000;

  function initLiveUpdates(state) {
    const chip = $("#data-mode-chip");
    const statusEl = $("#live-status");
    const modeLabel = $("#live-mode-label");
    const detail = $("#live-detail");
    const downloadLinks = $$('a[href="snapshot.json"]');
    const host = window.location.hostname;
    const isLocalHost = host === "" || host === "localhost" || host === "127.0.0.1" || host === "::1" || host === "[::1]";
    // /api/snapshot существует только у локального live_server.py. На внешнем
    // статическом хостинге опрашивать корень чужого домена нельзя: там API нет.
    const canUseApi = isLocalHost && (window.location.protocol === "http:" || window.location.protocol === "https:");
    let hasConnected = false;
    let inFlight = false;

    function setMode(mode) {
      state.live = mode === "live";
      document.documentElement.dataset.mode = mode;
      if (chip) {
        chip.classList.toggle("chip-teal", mode === "live");
        chip.textContent = mode === "live" ? "live · 10 с" : mode === "error" ? "нет связи" : "снимок";
      }
      if (statusEl) {
        statusEl.classList.toggle("is-live", mode === "live");
        statusEl.classList.toggle("is-error", mode === "error");
      }
      if (modeLabel) {
        modeLabel.textContent = mode === "live" ? "LIVE · обновлено" : mode === "error" ? "LIVE · связь потеряна" : "Снимок";
      }
      if (detail) {
        if (mode === "live") {
          detail.textContent = `LIVE-режим: опрос каждые 10 с · последний ответ ${buildTimeLabels(state.data).tokensClock}`;
        } else if (mode === "error") {
          detail.textContent = "LIVE-сервер временно недоступен. Показан последний успешный снимок.";
        } else {
          detail.textContent = "Статический снимок: данные зафиксированы на момент публикации. Автообновление доступно только на локальном LIVE-сервере.";
        }
      }
    }

    function applyLive(snapshot) {
      const milestonesChanged = JSON.stringify(snapshot.milestones || []) !== JSON.stringify(state.data.milestones || []);
      state.data = snapshot;
      applyMetrics(snapshot);
      initRoadmap(snapshot);
      applyTimeLabels(snapshot);
      initGauge(snapshot, false);
      initScale(snapshot);
      initCharts(snapshot);
      if (milestonesChanged) {
        initTimeline(snapshot);
        initReveal();
      }
    }

    async function requestSnapshot() {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 8000);
      try {
        const response = await fetch("/api/snapshot", {
          method: "GET",
          cache: "no-store",
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const snapshot = await response.json();
        if (!snapshot || snapshot.schema !== "rf.investor.snapshot/1") {
          throw new Error("unsupported snapshot");
        }
        return snapshot;
      } finally {
        window.clearTimeout(timer);
      }
    }

    async function poll() {
      if (!canUseApi || inFlight) return;
      if (document.visibilityState === "hidden") return;
      inFlight = true;
      try {
        const snapshot = await requestSnapshot();
        applyLive(snapshot);
        hasConnected = true;
        setMode("live");
      } catch (error) {
        if (hasConnected) setMode("error");
      } finally {
        inFlight = false;
      }
    }

    downloadLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        if (!state.live) return;
        event.preventDefault();
        const snapshot = state.data;
        const stamp = buildTimeLabels(snapshot).shortDate.replace(/\./g, "-");
        const blob = new Blob([`${JSON.stringify(snapshot, null, 2)}\n`], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = `zone-server-investor-snapshot-${stamp}.json`;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast("Скачан последний полученный снимок");
      });
    });

    setMode("snapshot");
    if (!canUseApi) return;

    window.setInterval(poll, LIVE_POLL_MS);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") poll();
    });
    poll();
  }

  function start(data) {
    if (!data || data.schema !== "rf.investor.snapshot/1") {
      console.error("Investor snapshot is missing or has an unsupported schema.");
      return;
    }
    document.documentElement.classList.add("js");
    initHeader();
    applyMetrics(data);
    initRoadmap(data);
    applyTimeLabels(data);
    initGauge(data);
    initScale(data);
    initCharts(data);
    initTimeline(data);
    initTimelineToggle();
    initReveal();
    const state = { data, live: false };
    initActions(state);
    initLiveUpdates(state);
    document.documentElement.dataset.ready = "true";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => start(DATA), { once: true });
  } else {
    start(DATA);
  }
})();
