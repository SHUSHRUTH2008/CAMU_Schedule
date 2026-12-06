(function () {
  const tabs  = document.getElementById("dayTabs");
  const body  = document.getElementById("scheduleBody");
  const title = document.getElementById("dayTitle");
  const dateLine = document.getElementById("dateLine");
  const nowBadge = document.getElementById("nowBadge");

  const now = new Date();
  // JS: Sunday = 0 → convert so Monday = 0
  const todayName = WEEK_DAYS[(now.getDay() + 6) % 7];

  dateLine.textContent = now.toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });

  const toMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const fmt = t => {
    let [h, m] = t.split(":").map(Number);
    const ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h + ":" + String(m).padStart(2, "0") + " " + ap;
  };

  function currentPeriodNo() {
    const mins = now.getHours() * 60 + now.getMinutes();
    const p = PERIODS.find(p => mins >= toMin(p.start) && mins < toMin(p.end));
    return p ? p.no : null;
  }

  function render(day) {
    title.textContent = day + (day === todayName ? " (Today)" : "");
    body.innerHTML = "";

    if (!TIMETABLE[day]) {
      body.innerHTML =
        '<tr><td colspan="5" class="holiday"><strong>Holiday</strong>No classes on ' + day + '.</td></tr>';
      return;
    }

    const live = day === todayName ? currentPeriodNo() : null;
    let idx = 0;

    PERIODS.forEach(p => {
      const tr = document.createElement("tr");
      const time = fmt(p.start) + " – " + fmt(p.end);

      if (p.isBreak) {
        tr.className = "break-row";
        tr.innerHTML = '<td colspan="2">' + time + '</td><td colspan="3">' + p.label + '</td>';
      } else {
        const slot = TIMETABLE[day][idx++];
        const sub = slot ? SUBJECTS[slot[0]] : null;
        if (live === p.no) tr.className = "now-row";
        tr.innerHTML =
          '<td class="period">' + p.no + '</td>' +
          '<td>' + time + '</td>' +
          '<td>' + (sub ? sub.name : '<span class="text-secondary">Free period</span>') + '</td>' +
          '<td>' + (sub ? sub.type : '–') + '</td>' +
          '<td>' + (slot ? slot[1] : '–') + '</td>';
      }
      body.appendChild(tr);
    });
  }

  function select(day) {
    tabs.querySelectorAll(".nav-link").forEach(b =>
      b.classList.toggle("active", b.dataset.day === day));
    render(day);
  }

  WEEK_DAYS.forEach(day => {
    const li = document.createElement("li");
    li.className = "nav-item";
    li.innerHTML = '<button class="nav-link' + (day === todayName ? ' today' : '') +
      '" data-day="' + day + '" type="button">' + day.slice(0, 3) + '</button>';
    li.firstChild.addEventListener("click", () => select(day));
    tabs.appendChild(li);
  });

  const live = currentPeriodNo();
  if (todayName !== "Sunday" && live) {
    nowBadge.textContent = typeof live === "number" ? "Now: Period " + live : "Now: " + live;
  } else {
    nowBadge.remove();
  }

  select(todayName);
})();
