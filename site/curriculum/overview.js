/* Progress for every road, the next lesson, and the AI journey bar.
   Reads this browser's localStorage (one key per road page) and written.js.
   Nothing leaves the machine. PROGRESS.md is the durable record. */
(function () {
  var store = null;
  try {
    store = window.localStorage;
  } catch (e) {
    store = null;
  }

  function ticks(road) {
    if (!store) return {};
    try {
      return JSON.parse(store.getItem("aistudy:progress:" + road + ".html") || "{}") || {};
    } catch (e) {
      return {};
    }
  }

  var allDone = 0;
  var allTotal = 0;

  /* One row per road: [data-key] holds the storage key, [data-done] the text, .progress__fill the bar. */
  Array.prototype.forEach.call(document.querySelectorAll("[data-key][data-total]"), function (row) {
    var road = row.getAttribute("data-key").replace("aistudy:progress:", "").replace(/\.html$/, "");
    var total = Number(row.getAttribute("data-total")) || 0;
    var saved = ticks(road);
    var done = Object.keys(saved).filter(function (id) { return saved[id]; }).length;
    if (done > total) done = total;
    allDone += done;
    allTotal += total;
    var cell = row.querySelector("[data-done]");
    if (cell) cell.textContent = store ? done + " of " + total : "not readable";
    var fill = row.querySelector(".progress__fill");
    if (fill) fill.style.width = (total ? (done / total) * 100 : 0).toFixed(2) + "%";
  });

  /* One bar for every road together. */
  var overall = document.querySelector("[data-overall]");
  if (overall && allTotal) {
    var pct = (allDone / allTotal) * 100;
    overall.querySelector("[data-overall-text]").textContent = store ? allDone + " of " + allTotal + " lessons done" : "not readable";
    overall.querySelector("[data-overall-pct]").textContent = (pct < 1 && allDone ? pct.toFixed(1) : Math.round(pct)) + "%";
    overall.querySelector(".progress__fill").style.width = pct.toFixed(2) + "%";
    overall.querySelector("[role=progressbar]").setAttribute("aria-valuenow", allDone);
  }

  var written = window.STUDY_WRITTEN || [];

  /* Next lesson: the first written lesson not ticked yet, in road order. */
  var slot = document.querySelector("[data-next]");
  if (slot) {
    var base = slot.getAttribute("data-base") || "";
    var next = null;
    var last = null;
    written.forEach(function (l) {
      if (ticks(l.road)[l.id]) last = l;
      else if (!next) next = l;
    });
    slot.textContent = "";
    if (!next) {
      slot.textContent = "Every written lesson is ticked. The next one is in docs/PROGRESS.md.";
    } else {
      var p = document.createElement("p");
      var id = document.createElement("code");
      id.className = "lesson__id";
      id.textContent = next.id;
      var a = document.createElement("a");
      a.href = base + next.url;
      a.textContent = next.title;
      p.appendChild(id);
      p.appendChild(document.createTextNode(" "));
      p.appendChild(a);
      slot.appendChild(p);
      var q = document.createElement("p");
      q.className = "road__desc";
      q.textContent = last ? "Last done: " + last.id + " " + last.title : "Nothing ticked yet. Start here.";
      slot.appendChild(q);
      var card = document.querySelector('[data-key="aistudy:progress:' + next.road + '.html"]');
      if (card) {
        var total = Number(card.getAttribute("data-total")) || 0;
        var saved = ticks(next.road);
        var done = Object.keys(saved).filter(function (id) { return saved[id]; }).length;
        var road = document.createElement("div");
        road.className = "progress";
        road.innerHTML = '<div class="progress__label"><span></span><span class="progress__hint"></span></div><span class="progress__track"><span class="progress__fill"></span></span>';
        road.querySelector("span").textContent = next.id.split(".")[0] + " road";
        road.querySelector(".progress__hint").textContent = done + " of " + total;
        road.querySelector(".progress__fill").style.width = (total ? (Math.min(done, total) / total) * 100 : 0).toFixed(2) + "%";
        slot.appendChild(road);
      }
    }
  }

  /* The AI journey: how far, from 1950 to today, your ticked lessons reach on the timeline. */
  var journey = document.querySelector("[data-journey]");
  if (journey) {
    var start = 1950;
    var now = new Date().getFullYear();
    var reach = start;
    written.forEach(function (l) {
      if (l.year && ticks(l.road)[l.id] && l.year > reach) reach = l.year;
    });
    var bar = journey.querySelector(".progress__fill");
    if (bar) bar.style.width = (((reach - start) / (now - start)) * 100).toFixed(2) + "%";
    var text = journey.querySelector("[data-journey-text]");
    if (text) text.textContent = reach > start ? "your ticked lessons reach " + reach : "no history lesson ticked yet";
  }

  /* Pace: lessons ticked in the last 7 and 28 days, from the day stored with each tick. */
  var pace = document.querySelector("[data-pace]");
  if (pace && store) {
    var days = {};
    try {
      days = JSON.parse(store.getItem("aistudy:ticked") || "{}") || {};
    } catch (e) {}
    var now = new Date();
    now.setHours(0, 0, 0, 0);
    var week = 0;
    var month = 0;
    Object.keys(days).forEach(function (id) {
      var p = String(days[id]).split("-");
      var age = Math.round((now - new Date(+p[0], +p[1] - 1, +p[2])) / 86400000);
      if (age >= 0 && age < 7) week++;
      if (age >= 0 && age < 28) month++;
    });
    var perWeek = month / 4;
    var left = allTotal - allDone;
    var lines = [];
    if (!Object.keys(days).length) {
      lines.push("No dated ticks yet. The pace counts from your next tick.");
    } else {
      lines.push("This week: " + week + (week === 1 ? " lesson" : " lessons"));
      lines.push("Last 4 weeks: " + month + " (" + (Math.round(perWeek * 10) / 10) + " a week)");
      if (perWeek > 0 && left > 0) {
        var weeks = Math.ceil(left / perWeek);
        var end = new Date(now.getTime() + weeks * 7 * 86400000);
        lines.push("At this pace, the " + left + " lessons left take about " + weeks + " weeks, to " + end.toLocaleDateString("en-GB", { month: "long", year: "numeric" }) + ".");
      } else if (left > 0) {
        lines.push("Nothing ticked in 4 weeks, so no finish date.");
      }
    }
    pace.textContent = "";
    lines.forEach(function (line, i) {
      var el = document.createElement("p");
      el.textContent = line;
      if (i === 0) el.className = "pace__lead";
      pace.appendChild(el);
    });
  }
})();
