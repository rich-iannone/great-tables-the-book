// The book's home page: the stepper that builds a table one layer at a time, the copy button for
// the install command, and Tabblen in the hero
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Copy text, and show that it's copied on the button (its icon, for a moment)
  function copyText(button, text) {
    const done = () => {
      const icon = button.querySelector(".bi");
      button.classList.add("gtb-copied");
      if (icon) icon.className = "bi bi-check2";
      setTimeout(() => {
        button.classList.remove("gtb-copied");
        if (icon) icon.className = "bi bi-clipboard";
      }, 1400);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, () => {});
    } else {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
        done();
      } catch (_) {}
      area.remove();
    }
  }

  function setUpCopyButtons() {
    for (const button of document.querySelectorAll("[data-copy]")) {
      button.addEventListener("click", () => copyText(button, button.dataset.copy));
    }
  }

  // The lines of a code cell's code, as elements, each with the line break after it (so that a line
  // can be folded away; the code's text, which the copy button copies, is as it was)
  function codeLines(cell) {
    const lines = Array.from(cell.querySelectorAll("pre code > span"));
    for (const line of lines) {
      const after = line.nextSibling;
      if (after && after.nodeType === Node.TEXT_NODE && after.data === "\n") line.appendChild(after);
    }
    return lines;
  }

  // Fold the runs of lines that aren't new (but the line before and after each new one) into a
  // line that says how many there are, which unfolds them when clicked
  function foldUnchanged(lines, added) {
    const keep = lines.map((_, k) => added[k] || added[k - 1] || added[k + 1]);
    let k = 0;
    while (k < lines.length) {
      if (keep[k]) {
        k++;
        continue;
      }
      let end = k;
      while (end < lines.length && !keep[end]) end++;
      const run = lines.slice(k, end);
      if (run.length >= 3) {
        const [mark, ...rest] = run;
        mark.classList.add("gtb-fold-mark");
        mark.dataset.fold = `${run.length} unchanged lines`;
        mark.tabIndex = 0;
        mark.setAttribute("role", "button");
        mark.setAttribute("aria-label", `Show ${run.length} unchanged lines`);
        for (const line of rest) line.classList.add("gtb-folded");
        const unfold = () => {
          mark.classList.remove("gtb-fold-mark");
          mark.removeAttribute("role");
          mark.removeAttribute("tabindex");
          mark.removeAttribute("aria-label");
          for (const line of rest) line.classList.remove("gtb-folded");
        };
        mark.addEventListener("click", unfold);
        mark.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            unfold();
          }
        });
      }
      k = end;
    }
  }

  // Which lines of `next` aren't in `prev` (by the longest common subsequence of the two)
  function newLines(prev, next) {
    const m = prev.length;
    const n = next.length;
    const lcs = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        lcs[i][j] = prev[i] === next[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
      }
    }
    const added = new Array(n).fill(true);
    let i = 0;
    let j = 0;
    while (i < m && j < n) {
      if (prev[i] === next[j]) {
        added[j] = false;
        i++;
        j++;
      } else if (lcs[i + 1][j] >= lcs[i][j + 1]) {
        i++;
      } else {
        j++;
      }
    }
    return added;
  }

  function setUpStepper(stepper) {
    const steps = Array.from(stepper.querySelectorAll(":scope > .gtb-step"));
    if (steps.length === 0) return;

    const tabs = document.createElement("div");
    tabs.className = "gtb-tabs";
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", "The layers of the table");

    const viewport = document.createElement("div");
    viewport.className = "gtb-panels";
    const stack = document.createElement("div");
    stack.className = "gtb-stack";
    viewport.appendChild(stack);

    const id = stepper.id || "gtb-stepper";
    let previous = [];

    const buttons = steps.map((step, index) => {
      // The step's name (its first paragraph) goes on its tab
      const nameEl = step.querySelector(".gtb-step-name");
      const name = nameEl ? nameEl.textContent.trim() : `Step ${index + 1}`;
      if (nameEl) {
        const para = nameEl.closest("p");
        (para && para.parentElement === step ? para : nameEl).remove();
      }

      const button = document.createElement("button");
      button.type = "button";
      button.className = "gtb-tab";
      button.id = `${id}-tab-${index}`;
      button.setAttribute("role", "tab");
      button.setAttribute("aria-controls", `${id}-panel-${index}`);
      button.innerHTML = `<span class="gtb-tab-num">${index + 1}</span><span class="gtb-tab-name"></span><span class="gtb-tab-progress" aria-hidden="true"></span>`;
      button.querySelector(".gtb-tab-name").textContent = name;
      tabs.appendChild(button);

      step.id = `${id}-panel-${index}`;
      step.setAttribute("role", "tabpanel");
      step.setAttribute("aria-labelledby", button.id);
      step.classList.add("gtb-panel");

      // The code's lines, with those new to this step marked
      const cell = step.querySelector(".cell");
      if (cell) {
        const lines = codeLines(cell);
        const text = lines.map((line) => line.textContent.replace(/\s+$/, ""));
        const added = newLines(previous, text);
        let count = 0;
        lines.forEach((line, k) => {
          if (added[k] && text[k] !== "" && previous.length > 0) {
            line.classList.add("gtb-new");
            count++;
          }
        });
        if (previous.length > 0) foldUnchanged(lines, added);
        previous = text;
        const code = cell.querySelector(".cell-code");
        if (code && count > 0) {
          const badge = document.createElement("span");
          badge.className = "gtb-new-count";
          badge.textContent = `${count} new line${count === 1 ? "" : "s"}`;
          code.appendChild(badge);
        }
        // The table first, then the code that made it (or the window that the code is in)
        const output = cell.querySelector(".cell-output-display");
        const codeBox = code ? code.closest(".cell > *") : null;
        if (codeBox && output) cell.insertBefore(output, codeBox);
      }

      stack.appendChild(step);
      return button;
    });

    stepper.prepend(tabs);
    stepper.appendChild(viewport);

    let active = -1;
    let observer = null;

    function fitHeight() {
      if (active < 0) return;
      viewport.style.height = `${steps[active].offsetHeight}px`;
    }

    function scrollToNew(step) {
      const pre = step.querySelector(".cell-code pre");
      const first = step.querySelector(".gtb-new");
      if (!pre || !first) return;
      const top = first.offsetTop - pre.offsetTop - 12;
      pre.scrollTo({ top: Math.max(0, top), behavior: reduceMotion.matches ? "auto" : "smooth" });
    }

    function show(index, focus = false) {
      if (index === active) return;
      active = index;
      steps.forEach((step, k) => {
        const on = k === index;
        step.classList.toggle("gtb-active", on);
        step.inert = !on;
        step.setAttribute("aria-hidden", on ? "false" : "true");
        buttons[k].setAttribute("aria-selected", on ? "true" : "false");
        buttons[k].tabIndex = on ? 0 : -1;
        buttons[k].classList.toggle("gtb-done", k < index);
      });
      if (focus) buttons[index].focus();
      if (observer) {
        observer.disconnect();
        observer.observe(steps[index]);
      }
      fitHeight();
      scrollToNew(steps[index]);
    }

    // Autoplay: through the steps while the stepper is in view, until the reader takes over
    const DWELL = 5200;
    let timer = null;
    let playing = !reduceMotion.matches;
    let visible = false;

    function stopPlaying() {
      playing = false;
      stepper.classList.remove("gtb-playing");
      clearTimeout(timer);
      timer = null;
    }

    function schedule() {
      clearTimeout(timer);
      timer = null;
      if (!playing || !visible) {
        stepper.classList.remove("gtb-playing");
        return;
      }
      if (active >= steps.length - 1) {
        stopPlaying();
        return;
      }
      // (Restarting the tab's progress bar)
      stepper.classList.remove("gtb-playing");
      void stepper.offsetWidth;
      stepper.style.setProperty("--gtb-dwell", `${DWELL}ms`);
      stepper.classList.add("gtb-playing");
      timer = setTimeout(() => {
        show(active + 1);
        schedule();
      }, DWELL);
    }

    buttons.forEach((button, index) => {
      button.addEventListener("click", () => {
        stopPlaying();
        show(index);
      });
    });

    tabs.addEventListener("keydown", (event) => {
      const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      let next = null;
      if (event.key in keys) next = (active + keys[event.key] + steps.length) % steps.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = steps.length - 1;
      if (next === null) return;
      event.preventDefault();
      stopPlaying();
      show(next, true);
    });

    // Working with the table (or its code) stops the autoplay too
    viewport.addEventListener("pointerdown", stopPlaying);
    viewport.addEventListener("focusin", stopPlaying);

    if ("ResizeObserver" in window) {
      observer = new ResizeObserver(fitHeight);
    }
    window.addEventListener("resize", fitHeight);

    stepper.classList.add("gtb-ready");
    show(0);

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            visible = entry.isIntersecting;
            schedule();
          }
        },
        // (In view: across the middle of the window, however tall the stepper is)
        { rootMargin: "-35% 0px -35% 0px" },
      ).observe(stepper);
    }
  }

  // Tabblen (assets/tabblen.js), in the hero: when he's first seen, he waves, says hello and spells
  // out his library's name in his cells, and he hops when the install command is copied
  function setUpTabblen(tabblen) {
    if (!window.customElements) return;
    customElements.whenDefined("gt-tabblen").then(async () => {
      document.addEventListener("click", (event) => {
        if (!event.target.closest(".gtb-install")) return;
        tabblen.say("Copied! Off you go.", 1800);
        tabblen.play([["mood", "grin"], ["hop", 2], ["mood", "happy"]]);
      });
      await tabblen.seen();
      tabblen.say("Hi! I'm Tabblen.", 2200);
      await tabblen.play([
        ["wave", 2],
        ["arms", "open"],
        ["write", "GREAT TABLES"],
        ["mood", "grin"],
        ["hop", 1],
        ["wait", 400],
        ["mood", "happy"],
        ["arms", "rest"],
      ]);
    });
  }

  function init() {
    setUpCopyButtons();
    document.querySelectorAll(".gtb-stepper").forEach(setUpStepper);
    document.querySelectorAll(".gtb-hero gt-tabblen").forEach(setUpTabblen);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
