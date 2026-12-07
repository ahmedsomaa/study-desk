/* Progress ticks for one curriculum path.
   State is saved in this browser's localStorage.
   The record that survives a session is PROGRESS.md, updated by hand. */
(function () {
  var root = document.querySelector("[data-progress]");
  if (!root) return;

  var boxes = Array.prototype.slice.call(
    document.querySelectorAll(".lesson__check")
  );
  if (!boxes.length) return;

  var fill = root.querySelector("[data-progress-fill]");
  var text = root.querySelector("[data-progress-text]");
  var track = root.querySelector(".progress__track");
  var total = boxes.length;
  // serve strips .html from URLs; keep the key the same as on file://
  var key = "aistudy:progress:" + (location.pathname.split("/").pop() || "path").replace(/(\.html)?$/, ".html");

  var store = null;
  var saved = {};
  try {
    store = window.localStorage;
    saved = JSON.parse(store.getItem(key) || "{}") || {};
  } catch (e) {
    store = null;
    saved = {};
  }

  function itemId(box) {
    var li = box.closest(".lesson");
    return li ? li.dataset.id : null;
  }

  boxes.forEach(function (box) {
    var id = itemId(box);
    if (!id) return;
    if (Object.prototype.hasOwnProperty.call(saved, id)) {
      box.checked = !!saved[id];
    }
    box.addEventListener("change", function () {
      stamp(id, box.checked);
      persist();
      render();
    });
  });

  /* The day each lesson was ticked, for the pace on the home page. */
  function stamp(id, on) {
    if (!store || !id) return;
    try {
      var days = JSON.parse(store.getItem("aistudy:ticked") || "{}") || {};
      var d = new Date();
      if (on) days[id] = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      else delete days[id];
      store.setItem("aistudy:ticked", JSON.stringify(days));
    } catch (e) {}
  }

  function persist() {
    if (!store) return;
    var state = {};
    boxes.forEach(function (box) {
      var id = itemId(box);
      if (id) state[id] = box.checked;
    });
    try {
      store.setItem(key, JSON.stringify(state));
    } catch (e) {
      /* private mode, file:// restrictions: the page still works, it just forgets */
    }
  }

  function render() {
    var done = boxes.filter(function (box) {
      return box.checked;
    }).length;
    var pct = total ? (done / total) * 100 : 0;

    if (fill) fill.style.width = pct.toFixed(2) + "%";
    if (text) text.textContent = done + " of " + total + " done";
    if (track) {
      track.setAttribute("aria-valuenow", String(done));
      track.setAttribute(
        "aria-valuetext",
        done + " of " + total + " lessons done"
      );
    }
    root.dataset.done = String(done);
    showNext();
  }

  /* Continue line: the first written lesson not ticked yet, tinted in the list. */
  var slot = document.querySelector("[data-continue]");
  function showNext() {
    var rows = Array.prototype.slice.call(document.querySelectorAll(".lesson.is-written"));
    var next = null;
    var last = null;
    rows.forEach(function (li) {
      li.classList.remove("is-next");
      var box = li.querySelector(".lesson__check");
      if (box && box.checked) last = li;
      else if (!next) next = li;
    });
    if (!slot) return;
    if (!next) {
      var gone = document.querySelector(".lesson__here");
      if (gone) gone.remove();
      slot.hidden = true;
      return;
    }
    next.classList.add("is-next");
    var old = document.querySelector(".lesson__here");
    if (old) old.remove();
    var here = document.createElement("span");
    here.className = "lesson__here";
    here.textContent = "you are here";
    next.querySelector(".lesson__head").appendChild(here);
    var link = next.querySelector("a.lesson__title");
    slot.textContent = "Continue ";
    var a = document.createElement("a");
    a.href = link.getAttribute("href");
    a.textContent = next.dataset.id + " " + link.textContent;
    slot.appendChild(a);
    if (last) {
      var small = document.createElement("small");
      small.textContent = "last done " + last.dataset.id;
      slot.appendChild(document.createTextNode(" "));
      slot.appendChild(small);
    }
    slot.hidden = false;
  }

  render();
})();
