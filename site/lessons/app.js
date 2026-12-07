/* Lesson interactions: mark done + quiz score.
   Both write to localStorage, and nothing leaves the page.
   The durable record across sessions is PROGRESS.md. */
(function () {
  "use strict";

  var body = document.body;
  var lessonId = body.getAttribute("data-lesson");
  var pathKey = body.getAttribute("data-path");

  var storage = null;
  try {
    var probe = "__aistudy_probe__";
    window.localStorage.setItem(probe, "1");
    window.localStorage.removeItem(probe);
    storage = window.localStorage;
  } catch (e) {
    storage = null;
  }

  function read(key, fallback) {
    if (!storage) return fallback;
    try {
      var raw = storage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    if (!storage) return false;
    try {
      storage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  /* ---------- mark this lesson done ---------- */

  var doneBox = document.querySelector("[data-done]");

  if (doneBox && lessonId && pathKey) {
    var check = doneBox.querySelector(".done__check");
    var state = doneBox.querySelector("[data-done-state]");

    function readPath() {
      var all = read(pathKey, {});
      return all && typeof all === "object" ? all : {};
    }

    function renderDone() {
      var isDone = check.checked;
      doneBox.classList.toggle("is-done", isDone);
      if (state) {
        if (!storage) {
          state.textContent =
            "Storage is blocked in this browser, so this tick will not be remembered.";
        } else if (isDone) {
          state.textContent =
            "Marked done. The tick appears on the path page in this browser.";
        } else {
          state.textContent = "Not marked yet.";
        }
      }
    }

    check.checked = !!readPath()[lessonId];
    renderDone();

    check.addEventListener("change", function () {
      var all = readPath();
      all[lessonId] = check.checked;
      write(pathKey, all);
      var days = read("aistudy:ticked", {}) || {};
      if (check.checked) days[lessonId] = today();
      else delete days[lessonId];
      write("aistudy:ticked", days);
      renderDone();
    });
  }

  /* ---------- quiz ---------- */

  var quiz = document.querySelector("[data-quiz]");

  if (quiz && lessonId) {
    var key = "aistudy:quiz:" + lessonId;
    var questions = Array.prototype.slice.call(
      quiz.querySelectorAll(".quiz__q")
    );
    var button = quiz.querySelector(".quiz__check");
    var output = quiz.querySelector("[data-quiz-score]");
    var saved = read(key, null);

    function savedText(record) {
      if (!record || record.best == null) return "";
      var tries = record.attempts === 1 ? "1 try" : record.attempts + " tries";
      return (
        "Best so far: " +
        record.best +
        " of " +
        record.total +
        " (" +
        tries +
        ")."
      );
    }

    if (output) {
      output.textContent = savedText(saved) || "Not checked yet.";
    }

    button.addEventListener("click", function () {
      var score = 0;
      var answered = 0;

      questions.forEach(function (question) {
        var right = question.getAttribute("data-answer");
        var chosen = question.querySelector("input:checked");
        var why = question.querySelector(".quiz__why");
        var mark = question.querySelector(".quiz__mark");

        question.classList.remove("is-right", "is-wrong");

        if (mark) mark.remove();

        if (!chosen) {
          if (why) why.hidden = true;
          return;
        }

        answered += 1;
        var correct = chosen.value === right;
        question.classList.add(correct ? "is-right" : "is-wrong");

        mark = document.createElement("span");
        mark.className = "quiz__mark";
        mark.textContent = correct ? "Correct" : "Not quite";
        if (why) question.insertBefore(mark, why);
        else question.appendChild(mark);

        if (why) why.hidden = false;
        if (correct) score += 1;
      });

      var record = read(key, { attempts: 0, best: 0, total: questions.length });
      record.attempts = (record.attempts || 0) + 1;
      record.best = Math.max(record.best || 0, score);
      record.total = questions.length;
      record.last = score;
      write(key, record);

      if (output) {
        if (answered === 0) {
          output.textContent = "Pick an answer first.";
        } else if (answered < questions.length) {
          output.textContent =
            "Score " +
            score +
            " of " +
            questions.length +
            ". " +
            (questions.length - answered) +
            " left blank. " +
            (storage ? savedText(record) : "Storage is blocked, so this will not be remembered.");
        } else {
          output.textContent =
            "Score " +
            score +
            " of " +
            questions.length +
            ". " +
            (storage ? savedText(record) : "Storage is blocked, so this will not be remembered.");
        }
      }
    });
  }

  /* ---------- typed checks, gating, next-day review ---------- */
  /* A check is <form class="check" data-check="ID" data-accept="word|other">.
     With data-accept, an answer is right if it contains one accepted phrase.
     Without it, the reader's own sentence is compared with the answer in <details>.
     Answers are kept under aistudy:checks; a check answered before today is due for review. */

  var CHECKS = "aistudy:checks";

  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function norm(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9.\s]/g, " ").replace(/\s+/g, " ").trim();
  }

  function grade(form, value) {
    var accept = form.getAttribute("data-accept");
    if (!accept) return null; // self-check
    var said = " " + norm(value) + " ";
    return accept.split("|").some(function (a) {
      return said.indexOf(" " + norm(a) + " ") !== -1;
    });
  }

  function wire(form, onAnswered) {
    var input = form.querySelector("input, textarea");
    var out = form.querySelector("output");
    var details = form.querySelector("details");
    var answer = details ? details.querySelector("p").textContent : "";
    var hint = form.getAttribute("data-hint") || "Not yet. Read the part above again, then try once more.";
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var value = input.value.trim();
      if (!value) {
        out.textContent = "Type an answer first. A guess counts.";
        return;
      }
      var right = grade(form, value);
      form.classList.remove("is-right", "is-wrong");
      if (right === false) {
        form.classList.add("is-wrong");
        out.textContent = hint;
        form.dataset.tries = String((Number(form.dataset.tries) || 0) + 1);
        if (Number(form.dataset.tries) < 2) return; // one more try before the answer opens
      } else {
        form.classList.add(right ? "is-right" : "is-self");
        out.textContent = right ? "Right. " + answer : "Now compare yours with the answer below.";
      }
      if (details && right !== true) details.open = true;
      onAnswered(right);
    });
  }

  var checks = read(CHECKS, {}) || {};
  var forms = Array.prototype.slice.call(document.querySelectorAll("article form.check[data-check]"));

  function gate() {
    var article = document.querySelector("article");
    if (!article || !forms.length || article.dataset.ungated) return;
    var old = article.querySelector(".gate");
    if (old) old.remove();
    var kids = Array.prototype.slice.call(article.children);
    kids.forEach(function (k) {
      if (k.dataset.gated) { k.hidden = false; delete k.dataset.gated; }
    });
    var first = forms.filter(function (f) { return !f.dataset.answered; })[0];
    if (!first) return;
    var holder = kids.filter(function (k) { return k.contains(first); })[0];
    var after = false;
    kids.forEach(function (k) {
      if (after && k.tagName !== "FOOTER" && !k.hidden) { k.hidden = true; k.dataset.gated = "1"; }
      if (k === holder) after = true;
    });
    var note = document.createElement("p");
    note.className = "gate lesson-meta";
    note.textContent = "The next part opens when you answer the check above. ";
    var skip = document.createElement("button");
    skip.type = "button";
    skip.textContent = "Show the rest anyway";
    skip.addEventListener("click", function () {
      article.dataset.ungated = "1";
      note.remove();
      kids.forEach(function (k) { if (k.dataset.gated) { k.hidden = false; delete k.dataset.gated; } });
    });
    note.appendChild(skip);
    holder.after(note);
  }

  forms.forEach(function (form) {
    var id = form.getAttribute("data-check");
    if (checks[id]) form.dataset.answered = "1"; // answered on an earlier visit: no gate
    wire(form, function (right) {
      var legend = form.querySelector("legend");
      var details = form.querySelector("details");
      var prev = checks[id] || {};
      checks[id] = {
        lesson: lessonId,
        url: location.pathname.split("/").slice(-2).join("/"),
        q: legend ? legend.textContent.replace(/^\s*Your turn\.\s*/, "") : id,
        accept: form.getAttribute("data-accept") || "",
        hint: form.getAttribute("data-hint") || "",
        answer: details ? details.querySelector("p").textContent : "",
        first: prev.first || today(),
        last: today(),
        right: right !== false
      };
      write(CHECKS, checks);
      form.dataset.answered = "1";
      gate();
    });
  });
  gate();

  /* Review: checks last answered before today, oldest first, lessons mixed. */
  var review = document.querySelector("[data-review]");
  if (review) {
    var max = Number(review.getAttribute("data-review-max")) || 6;
    var due = Object.keys(checks).filter(function (id) {
      return checks[id].last < today();
    }).sort(function (a, b) {
      return checks[a].last < checks[b].last ? -1 : checks[a].last > checks[b].last ? 1 : Math.random() - 0.5;
    }).slice(0, max);
    var count = document.querySelectorAll("[data-review-count]");
    Array.prototype.forEach.call(count, function (c) {
      c.textContent = due.length ? due.length + (due.length === 1 ? " check" : " checks") + " due" : "Nothing due today";
    });
    if (!due.length) {
      review.innerHTML = "<p>Nothing to review today. Checks you answer come back the next day.</p>";
    } else {
      review.innerHTML = "";
      due.forEach(function (id, i) {
        var c = checks[id];
        var form = document.createElement("form");
        form.className = "check";
        form.setAttribute("data-check", id);
        if (c.accept) form.setAttribute("data-accept", c.accept);
        if (c.hint) form.setAttribute("data-hint", c.hint);
        form.innerHTML =
          '<fieldset><legend></legend><label>Your answer <input name="answer" autocomplete="off" /></label> <button type="submit">Check</button></fieldset>' +
          '<output class="check__msg"></output><details><summary>Show the answer</summary><p></p></details>';
        form.querySelector("legend").textContent = (i + 1) + ". " + c.q + " (" + c.lesson + ")";
        form.querySelector("details p").textContent = c.answer;
        wire(form, function (right) {
          c.last = today();
          c.right = right !== false;
          write(CHECKS, checks);
        });
        review.appendChild(form);
      });
    }
  }
})();
