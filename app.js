const departure = new Date("2026-07-21T06:00:00-06:00");

const routes = {
  kimpton: {
    label: "Kimpton / Nashville",
    miles: 1719,
    recommendationTitle: "Recommended: Kansas City → Nashville",
    recommendationCopy: "The most predictable three-dog hotel plan and three remarkably even driving legs.",
    heroMap: "https://www.google.com/maps/dir/Broomfield,+CO/Kansas+City,+MO/Nashville,+TN/Mount+Pleasant,+SC",
    stops: [
      { name: "Broomfield", detail: "Tue · Jul 21" },
      { name: "Kansas City", detail: "Night 1" },
      { name: "Nashville", detail: "Night 2 · Kimpton" },
      { name: "Mount Pleasant", detail: "Thu · Jul 23" }
    ],
    days: [
      {
        day: "DAY 1",
        date: "Tuesday, July 21",
        title: "Broomfield → Kansas City",
        miles: "611 mi",
        drive: "8h 15m–9h",
        elapsed: "~10h with dogs",
        route: "US-36 / I-70 east",
        stops: ["Goodland, KS · fuel + grass", "Hays, KS · meal + longer dog walk", "Topeka, KS · final fuel / relief"],
        overnight: "Overnight: The Fontaine",
        timezone: "Clock moves forward 1 hour: Mountain → Central",
        map: "https://www.google.com/maps/dir/Broomfield,+CO/Kansas+City,+MO"
      },
      {
        day: "DAY 2",
        date: "Wednesday, July 22",
        title: "Kansas City → Nashville",
        miles: "554 mi",
        drive: "8h 10m–9h",
        elapsed: "~9½–10h with dogs",
        route: "I-70 → I-64 → I-57 → I-24",
        stops: ["Columbia, MO · morning break", "Mount Vernon, IL · fuel + lunch", "Paducah, KY / Clarksville, TN · final break"],
        overnight: "Overnight: Kimpton Aertson",
        timezone: "Central Time all day",
        map: "https://www.google.com/maps/dir/Kansas+City,+MO/Nashville,+TN"
      },
      {
        day: "DAY 3",
        date: "Thursday, July 23",
        title: "Nashville → Mount Pleasant",
        miles: "554 mi",
        drive: "8h 30m–9h 30m",
        elapsed: "~10h with dogs",
        route: "I-40 → I-26 → US-17",
        stops: ["Cookeville / Knoxville · early breaks", "Asheville, NC · fuel + dog walk", "Spartanburg / Columbia · final break"],
        overnight: "Arrive: 2017 Ashburton Way",
        timezone: "Clock moves forward 1 hour: Central → Eastern",
        map: "https://www.google.com/maps/dir/Nashville,+TN/Mount+Pleasant,+SC"
      }
    ]
  },
  bluegrass: {
    label: "Bluegrass / Georgetown",
    miles: 1744,
    recommendationTitle: "Alternate: Kansas City → Georgetown / Lexington",
    recommendationCopy: "A slightly more northerly line with a country B&B option, but more hotel-policy uncertainty.",
    heroMap: "https://www.google.com/maps/dir/Broomfield,+CO/Kansas+City,+MO/Georgetown,+KY/Mount+Pleasant,+SC",
    stops: [
      { name: "Broomfield", detail: "Tue · Jul 21" },
      { name: "Kansas City", detail: "Night 1" },
      { name: "Georgetown", detail: "Night 2 · Bluegrass" },
      { name: "Mount Pleasant", detail: "Thu · Jul 23" }
    ],
    days: [
      {
        day: "DAY 1",
        date: "Tuesday, July 21",
        title: "Broomfield → Kansas City",
        miles: "611 mi",
        drive: "8h 15m–9h",
        elapsed: "~10h with dogs",
        route: "US-36 / I-70 east",
        stops: ["Goodland, KS · fuel + grass", "Hays, KS · meal + longer dog walk", "Topeka, KS · final fuel / relief"],
        overnight: "Overnight: The Fontaine",
        timezone: "Clock moves forward 1 hour: Mountain → Central",
        map: "https://www.google.com/maps/dir/Broomfield,+CO/Kansas+City,+MO"
      },
      {
        day: "DAY 2",
        date: "Wednesday, July 22",
        title: "Kansas City → Georgetown",
        miles: "577 mi",
        drive: "8h 45m–9h 30m",
        elapsed: "~10h with dogs",
        route: "I-70 → I-64",
        stops: ["Columbia, MO · morning break", "St. Louis east side · fuel + lunch", "Louisville area · final break"],
        overnight: "Overnight: Queenslake B&B",
        timezone: "Clock moves forward 1 hour: Central → Eastern",
        map: "https://www.google.com/maps/dir/Kansas+City,+MO/Georgetown,+KY"
      },
      {
        day: "DAY 3",
        date: "Thursday, July 23",
        title: "Georgetown → Mount Pleasant",
        miles: "556 mi",
        drive: "8h 30m–9h 45m",
        elapsed: "~10h with dogs",
        route: "I-75 → I-40 → I-26",
        stops: ["Knoxville, TN · fuel + relief", "Asheville, NC · lunch + dog walk", "Spartanburg / Columbia · final break"],
        overnight: "Arrive: 2017 Ashburton Way",
        timezone: "Eastern Time all day",
        map: "https://www.google.com/maps/dir/Georgetown,+KY/Mount+Pleasant,+SC"
      }
    ]
  }
};

const weatherPoints = [
  { city: "Broomfield", state: "CO", lat: 39.9205, lon: -105.0867, date: "2026-07-21" },
  { city: "Kansas City", state: "MO", lat: 39.0997, lon: -94.5786, date: "2026-07-21" },
  { city: "Nashville", state: "TN", lat: 36.1627, lon: -86.7816, date: "2026-07-22" },
  { city: "Mount Pleasant", state: "SC", lat: 32.8323, lon: -79.8284, date: "2026-07-23" }
];

const checklistData = [
  {
    title: "Book & confirm",
    items: [
      "Book Night 1 and list all three dogs",
      "Book Kimpton Aertson pet-friendly room",
      "Get total pet fees in writing",
      "Ask for lower-floor / easy-exit room",
      "Save hotel phone numbers offline"
    ]
  },
  {
    title: "Dogs & vehicles",
    items: [
      "Paper + phone copies of rabies records",
      "Food, medication, bowls, water, cooling mat",
      "Update tags and microchip contact details",
      "Check A/C, tires, spares, brakes, fluids",
      "Pack leashes where doors cannot block them"
    ]
  },
  {
    title: "48 hours before",
    items: [
      "Reconfirm both hotel reservations and dogs",
      "Check severe weather across Kansas / Missouri",
      "Check I-40 Gorge on DriveNC and SmartWay",
      "Download Google Maps offline areas",
      "Put closing documents in a passenger vehicle"
    ]
  }
];

function formatMoney(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value || 0);
}

function updateCountdown() {
  const now = new Date();
  const diff = departure - now;
  const days = Math.ceil(diff / 86400000);
  const dayEl = document.getElementById("countdown-days");
  const copyEl = document.getElementById("countdown-copy");
  if (days > 0) {
    dayEl.textContent = days;
    copyEl.textContent = days === 1 ? "day to roll" : "days to roll";
  } else if (diff > -86400000) {
    dayEl.textContent = "GO";
    copyEl.textContent = "departure day";
  } else {
    dayEl.textContent = "✓";
    copyEl.textContent = "trip date passed";
  }
}

function renderRoute(routeKey) {
  const route = routes[routeKey];
  document.querySelectorAll(".route-button").forEach(btn => btn.classList.toggle("active", btn.dataset.route === routeKey));
  document.getElementById("recommendation-title").textContent = route.recommendationTitle;
  document.getElementById("recommendation-copy").textContent = route.recommendationCopy;
  document.getElementById("stat-miles").textContent = route.miles.toLocaleString();
  document.getElementById("trip-miles").value = route.miles;
  document.getElementById("hero-map-link").href = route.heroMap;
  localStorage.setItem("reileySelectedRoute", routeKey);

  document.getElementById("route-line").innerHTML = route.stops.map(stop => `
    <div class="route-stop">
      <div class="route-dot"></div>
      <b>${stop.name}</b>
      <span>${stop.detail}</span>
    </div>
  `).join("");

  document.getElementById("day-grid").innerHTML = route.days.map(day => `
    <article class="day-card">
      <span class="day-number">${day.day}</span>
      <h3>${day.title}</h3>
      <span class="day-date">${day.date}</span>
      <div class="day-metrics">
        <div><b>${day.miles}</b><span>distance</span></div>
        <div><b>${day.drive}</b><span>nonstop estimate</span></div>
        <div><b>${day.elapsed}</b><span>realistic elapsed</span></div>
        <div><b>${day.route}</b><span>highways</span></div>
      </div>
      <ul>${day.stops.map(stop => `<li>${stop}</li>`).join("")}</ul>
      <div class="overnight">${day.overnight}</div>
      <span class="timezone">${day.timezone}</span>
      <a class="day-map-link" href="${day.map}" target="_blank" rel="noopener">Open this leg in Google Maps →</a>
    </article>
  `).join("");
  recalcBudget();
}

function weatherIcon(code) {
  if ([0].includes(code)) return "☀️";
  if ([1,2].includes(code)) return "🌤️";
  if ([3].includes(code)) return "☁️";
  if ([45,48].includes(code)) return "🌫️";
  if ([51,53,55,56,57].includes(code)) return "🌦️";
  if ([61,63,65,66,67,80,81,82].includes(code)) return "🌧️";
  if ([71,73,75,77,85,86].includes(code)) return "🌨️";
  if ([95,96,99].includes(code)) return "⛈️";
  return "🌡️";
}
function weatherLabel(code) {
  const labels = {
    0:"Clear",1:"Mostly clear",2:"Partly cloudy",3:"Overcast",45:"Fog",48:"Rime fog",
    51:"Light drizzle",53:"Drizzle",55:"Heavy drizzle",61:"Light rain",63:"Rain",65:"Heavy rain",
    71:"Light snow",73:"Snow",75:"Heavy snow",80:"Rain showers",81:"Rain showers",82:"Heavy showers",
    95:"Thunderstorms",96:"Thunderstorms",99:"Severe thunderstorms"
  };
  return labels[code] || "Forecast";
}

async function fetchWeather() {
  const status = document.getElementById("weather-status");
  const grid = document.getElementById("weather-grid");
  status.textContent = "Refreshing forecast…";
  grid.innerHTML = weatherPoints.map(point => `
    <article class="weather-card">
      <div class="weather-city">${point.city}, ${point.state}</div>
      <div class="weather-date">${new Date(point.date + "T12:00:00").toLocaleDateString("en-US", { weekday:"long", month:"short", day:"numeric" })}</div>
      <div class="weather-icon">…</div>
      <div class="weather-meta">Loading</div>
    </article>
  `).join("");

  const cards = [];
  for (const point of weatherPoints) {
    try {
      const url = new URL("https://api.open-meteo.com/v1/forecast");
      url.searchParams.set("latitude", point.lat);
      url.searchParams.set("longitude", point.lon);
      url.searchParams.set("daily", "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max");
      url.searchParams.set("temperature_unit", "fahrenheit");
      url.searchParams.set("wind_speed_unit", "mph");
      url.searchParams.set("timezone", "auto");
      url.searchParams.set("forecast_days", "16");
      const response = await fetch(url);
      if (!response.ok) throw new Error("forecast unavailable");
      const data = await response.json();
      const idx = data.daily.time.indexOf(point.date);
      if (idx === -1) throw new Error("outside forecast window");
      const code = data.daily.weather_code[idx];
      cards.push(`
        <article class="weather-card">
          <div class="weather-city">${point.city}, ${point.state}</div>
          <div class="weather-date">${new Date(point.date + "T12:00:00").toLocaleDateString("en-US", { weekday:"long", month:"short", day:"numeric" })}</div>
          <div class="weather-icon">${weatherIcon(code)}</div>
          <div class="weather-temp">${Math.round(data.daily.temperature_2m_max[idx])}° / ${Math.round(data.daily.temperature_2m_min[idx])}°</div>
          <div class="weather-meta">${weatherLabel(code)} · ${data.daily.precipitation_probability_max[idx]}% rain · wind to ${Math.round(data.daily.wind_speed_10m_max[idx])} mph</div>
        </article>
      `);
    } catch (error) {
      cards.push(`
        <article class="weather-card">
          <div class="weather-city">${point.city}, ${point.state}</div>
          <div class="weather-date">${new Date(point.date + "T12:00:00").toLocaleDateString("en-US", { weekday:"long", month:"short", day:"numeric" })}</div>
          <div class="weather-icon">🗓️</div>
          <div class="weather-meta">Forecast not available yet—or the trip date has passed. Refresh closer to departure.</div>
        </article>
      `);
    }
  }
  grid.innerHTML = cards.join("");
  status.textContent = `Forecast refreshed ${new Date().toLocaleString()}.`;
}

async function fetchAlerts() {
  const states = ["CO","KS","MO","TN","NC","SC"];
  const alerts = [];
  for (const state of states) {
    try {
      const response = await fetch(`https://api.weather.gov/alerts/active?area=${state}`);
      if (!response.ok) continue;
      const data = await response.json();
      for (const feature of data.features || []) {
        const p = feature.properties;
        if (["Severe Thunderstorm Warning","Tornado Warning","Tornado Watch","Severe Thunderstorm Watch","Flash Flood Warning","Extreme Heat Warning","Heat Advisory"].includes(p.event)) {
          alerts.push({ state, event: p.event, area: p.areaDesc, ends: p.ends || p.expires });
        }
      }
    } catch (_) {}
  }
  const list = document.getElementById("alerts-list");
  if (!alerts.length) {
    list.innerHTML = `<p class="no-alerts">No major corridor alerts returned right now. Always verify immediately before departure.</p>`;
  } else {
    list.innerHTML = alerts.slice(0, 10).map(a => `
      <div class="alert-item"><b>${a.event} · ${a.state}</b><span>${a.area}${a.ends ? ` · until ${new Date(a.ends).toLocaleString()}` : ""}</span></div>
    `).join("");
  }
  document.getElementById("alerts-updated").textContent = `Updated ${new Date().toLocaleTimeString([], {hour:"numeric", minute:"2-digit"})}`;
}

function renderChecklist() {
  const stored = JSON.parse(localStorage.getItem("reileyChecklist") || "{}");
  const grid = document.getElementById("checklist-grid");
  grid.innerHTML = checklistData.map((column, ci) => `
    <div class="checklist-column">
      <h3>${column.title}</h3>
      ${column.items.map((item, ii) => {
        const key = `${ci}-${ii}`;
        const checked = !!stored[key];
        return `<label class="check-item ${checked ? "done" : ""}">
          <input type="checkbox" data-check-key="${key}" ${checked ? "checked" : ""} />
          <span>${item}</span>
        </label>`;
      }).join("")}
    </div>
  `).join("");

  grid.querySelectorAll("input[type=checkbox]").forEach(input => {
    input.addEventListener("change", () => {
      const state = JSON.parse(localStorage.getItem("reileyChecklist") || "{}");
      state[input.dataset.checkKey] = input.checked;
      localStorage.setItem("reileyChecklist", JSON.stringify(state));
      input.closest(".check-item").classList.toggle("done", input.checked);
    });
  });
}

function setupHotelConfirmations() {
  document.querySelectorAll(".confirmation-box").forEach(box => {
    const key = `hotel-${box.dataset.key}`;
    const saved = JSON.parse(localStorage.getItem(key) || "{}");
    const check = box.querySelector(".confirm-check");
    const note = box.querySelector(".confirm-note");
    check.checked = !!saved.checked;
    note.value = saved.note || "";
    const save = () => localStorage.setItem(key, JSON.stringify({ checked: check.checked, note: note.value }));
    check.addEventListener("change", save);
    note.addEventListener("input", save);
  });
}

const budgetDefaults = {
  "regular-price": 3.35,
  "premium-price": 4.05,
  "sequoia-mpg": 14.5,
  "x5-mpg": 23,
  "night1-cost": 250,
  "night1-pet": 75,
  "night2-cost": 300,
  "parking-tolls": 120,
  "meals-supplies": 260
};

function setupBudget() {
  Object.entries(budgetDefaults).forEach(([id, value]) => {
    const input = document.getElementById(id);
    input.value = localStorage.getItem(`budget-${id}`) ?? value;
  });
  document.querySelectorAll(".calculator-card input").forEach(input => {
    input.addEventListener("input", () => {
      localStorage.setItem(`budget-${input.id}`, input.value);
      recalcBudget();
    });
  });
  recalcBudget();
}

function recalcBudget() {
  const n = id => parseFloat(document.getElementById(id)?.value || 0);
  const miles = n("trip-miles");
  const sequoia = (miles / Math.max(n("sequoia-mpg"), 1)) * n("regular-price");
  const x5 = (miles / Math.max(n("x5-mpg"), 1)) * n("premium-price");
  document.getElementById("sequoia-fuel").textContent = formatMoney(sequoia);
  document.getElementById("x5-fuel").textContent = formatMoney(x5);
  document.getElementById("combined-fuel").textContent = formatMoney(sequoia + x5);
  const total = sequoia + x5 + n("night1-cost") + n("night1-pet") + n("night2-cost") + n("parking-tolls") + n("meals-supplies");
  document.getElementById("grand-total").textContent = formatMoney(total);
}

document.querySelectorAll(".route-button").forEach(button => button.addEventListener("click", () => renderRoute(button.dataset.route)));
document.getElementById("refresh-weather").addEventListener("click", () => { fetchWeather(); fetchAlerts(); });
document.getElementById("reset-checklist").addEventListener("click", () => { localStorage.removeItem("reileyChecklist"); renderChecklist(); });
document.getElementById("print-page").addEventListener("click", () => window.print());

updateCountdown();
setInterval(updateCountdown, 60000);
renderRoute(localStorage.getItem("reileySelectedRoute") || "kimpton");
renderChecklist();
setupHotelConfirmations();
setupBudget();
fetchWeather();
fetchAlerts();
