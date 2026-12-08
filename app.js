const capsuleItems = [
  {"name":"Wide-Leg-Hose mit Leopardenprint","detail":"SHEIN Tall · Webstoff · weites Bein","icon":"♢","color":"#8b573d","tags":[],"productUrl":"https://de.shein.com/SHEIN-Tall-Women-s-Wide-Leg-Street-Trousers-In-Leopard-Print-Woven-Tall-Women-p-44517911.html"},
  {"name":"FeatherFit™ Leggings mit Seitentaschen","detail":"GLOWMODE · 24 Zoll · hoher Bund","icon":"◐","color":"#a9a8a3","tags":[],"productUrl":"https://de.shein.com/GLOWMODE-24-Featherfit%E2%84%A2-Leggings-Mit-Hohem-Bund-Und-Seitentaschen-p-10852236.html"},
  {"name":"FeatherFit™ Criss-Cross-Sporttop","detail":"GLOWMODE · langarm · kurz · rückenfrei","icon":"○","color":"#a9a8a3","tags":[],"productUrl":"https://de.shein.com/GLOWMODE-FeatherFit%E2%84%A2-Criss-Cross-r%C3%BCckenfrei-kurz-geschnittenes-Sport-Langarm-Trikot,-geringe-Beanspruchung,-Yoga,-Alltag-p-44861884.html"},
  {"name":"Gerafftes Spaghettiträger-Midikleid","detail":"SHEIN Frenchy · Schlitz","icon":"◉","color":"#a9a8a3","tags":[],"productUrl":"https://de.shein.com/SHEIN-Frenchy-Damen-Midi-Kleid-mit-Einschlitz-und-Raffung-in-Unifarbe,-mit-Spaghettitr%C3%A4ger,-elegantes-Design-p-58120814.html"},
  {"name":"Transparente Mesh-Langarmbluse","detail":"Anewsta · Mesh","icon":"○","color":"#a9a8a3","tags":[],"productUrl":"https://de.shein.com/Anewsta-Damen-transparente-Mesh-Langarm-Bluse,-Sommer-p-38929768.html"},
  {"name":"Satin-Abendkleid mit Kreuzrücken","detail":"SHEIN Belle · Wickeldesign","icon":"◉","color":"#a9a8a3","tags":[],"productUrl":"https://de.shein.com/SHEIN-Belle-Elegantes-satin-Abendkleid-mit-Kreuzr%C3%BCcken-und-Wickeldesign-f%C3%BCr-Prom,-Brautjungfer,-festliche-Anl%C3%A4sse,-Hochzeitsgast,-Graduationsfeier,-Dinner-Party-p-10273197.html"},
  {"name":"Rüschenbluse aus Chiffon","detail":"locker geschnitten","icon":"○","color":"#a9a8a3","tags":[],"productUrl":"https://de.shein.com/Fr%C3%BChling-Herbst-R%C3%BCschenbesatz-Chiffon-lockere-Bluse,-minimalistischer-Date-Stil,-t%C3%A4gliche-Arbeitskleidung,-elegant,-Weihnachten,-Neujahr,-leichter-Stoff-p-561331019.html"},
  {"name":"Brauner Stehkragenpullover","detail":"SHEIN Tall · Seitenschlitze","icon":"⌁","color":"#765343","tags":["dark","layer"],"productUrl":"https://de.shein.com/SHEIN-Tall-Damen-einfarbiger-Stehkragen-Schulterabfall-Langarm-Seitenschlitz-Saum-lockerer-l%C3%A4ssiger-Pullover-Herbst-Braun-Thanksgiving-Brunch-St%C3%A4dtetrip-Alltag-p-191236651.html"},
  {"name":"Stehkragenpullover mit asymmetrischem Saum","detail":"cottnline · locker · Seitenschlitz","icon":"⌁","color":"#a9a8a3","tags":["layer"],"productUrl":"https://de.shein.com/cottnline-Stehkragen,-asymmetrischer-Saum,-Schlitz,-locker,-Dropped-Shoulder,-Langarm-Pullover-p-24739210.html"},
  {"name":"Stehkragenpullover mit Vokuhila-Saum","detail":"cottnline · vorne kurz, hinten lang","icon":"⌁","color":"#a9a8a3","tags":["layer"],"productUrl":"https://de.shein.com/cottnline-Lang%C3%A4rmliger-Damenpullover-Mit-Stehkragen-Und-Tiefer-Schulterpartie,-Vorne-Kurz,-Hinten-Lang-p-24739188.html"},
  {"name":"Weiße Spitzenbluse","detail":"Stehkragen · Laternenärmel","icon":"○","color":"#f4f2ee","tags":["light"],"productUrl":"https://de.shein.com/Damen-elegante-wei%C3%9Fe-Spitzenbluse,-Vintage-Stehkragen-Latern%C3%A4rmel-einfarbiger-Webstoff-Spitzeneinsatz-Knopfverschluss-vorne,-elegant-f%C3%BCr-B%C3%BCro,-Alltag,-Date,-Flughafen,-Urlaub,-Fr%C3%BChling-Sommer-p-410664827.html"},
  {"name":"Burgunderroter Stehkragenpullover","detail":"EURMUSE · langarm","icon":"⌁","color":"#67333e","tags":["dark","layer"],"productUrl":"https://de.shein.com/EURMUSE-Damen-einfarbiger-Stehkragen-Langarm-Pullover,-l%C3%A4ssig-f%C3%BCr-den-t%C3%A4glichen-Gebrauch,-Reisen,-Herbst,-Weihnachtszeit-und-Silvester-Outfit-in-Burgunderrot-p-44929840.html"},
  {"name":"Schwarze Straight-Leg-Jeans","detail":"hohe Taille · gerades Bein","icon":"♢","color":"#242625","tags":["dark"],"productUrl":"https://de.shein.com/Damen-L%C3%A4ssig-Gerade-geschnittene-Jeans,-vielseitig-und-bequem-f%C3%BCr-den-t%C3%A4glichen-Gebrauch-Schwarz-Fr%C3%BChling,-hohe-Taille-Herbst-p-377981155.html"},
  {"name":"Weiße Straight-Leg-Jeans","detail":"weiß · gerades Bein","icon":"♢","color":"#f4f2ee","tags":["light"],"productUrl":"https://de.shein.com/Damen-L%C3%A4ssig-Straight-Leg-Jeans,-vielseitig-und-bequem-f%C3%BCr-den-t%C3%A4glichen-Gebrauch,-Fr%C3%BChling-Wei%C3%9F-p-378075313.html"},
  {"name":"Romper mit Zitronen und blauen Blumen","detail":"SHEIN LUNE · V-Ausschnitt · Taillengürtel","icon":"◉","color":"#8097ab","tags":["light"],"productUrl":"https://de.shein.com/SHEIN-LUNE-Damen-V-Ausschnitt-Taillengegurteter-Lemon-Blau-Blumen-Muster-Romper,-geeignet-f%C3%BCr-Sommerurlaub-am-Strand-p-433650409.html"},
  {"name":"Gestreifter Badeanzug","detail":"Swim Vcay · gedrehter Ausschnitt · Cut-out","icon":"◐","color":"#a9a8a3","tags":[],"productUrl":"https://de.shein.com/Swim-Vcay-Damen-Einteiliger-Badeanzug-mit-Streifen-Muster,-gedrehtem-Ausschnitt-und-Schnitt-vorne-f%C3%BCr-den-Sommer-am-Strand-p-32493672.html"},
  {"name":"Schwarzer A-Linien-Maxirock","detail":"schwarz · glatt · fast bodenlang","icon":"◇","color":"#a9a8a3","tags":[],"productUrl":"https://de.shein.com/EMERY-ROSE-A-Linien-Damen-Rock-in-Unifarbe-mit-hoher-Taille-p-34718817.html"},
  {"name":"Blauer A-Linien-Maxirock","detail":"blau · glatt · fast bodenlang","icon":"◇","color":"#a9a8a3","tags":[],"productUrl":"https://de.shein.com/Breezaya-Women-Solid-Color-Pleated-Long-Simple-Elegant-Women-Skirt-p-33281017.html?main_attr=27_112"},
  {"name":"Sommerkleid von Serisse","detail":"Metalldekor · Schlitz","icon":"◉","color":"#a9a8a3","tags":[],"productUrl":"https://de.shein.com/Serisse-Damen-Sommer-L%C3%A4ssig-Kleid-mit-Metalldekor-und-Hohlmuster-Schlitz-p-450535469.html"},
  {"name":"Orangener V-Ausschnitt-Jumpsuit","detail":"SHEIN Frenchy · Taillengürtel","icon":"◉","color":"#a9a8a3","tags":[],"productUrl":"https://de.shein.com/SHEIN-Frenchy-Damen-minimalistische-V-Ausschnitt-Tailleng%C3%BCrtel-Jumpsuit,-geeignet-f%C3%BCr-Sommerurlaub-p-394403237.html"},
  { name: 'Oversized-Shirt „Good Things Take Time“', detail: 'INAWLY · Raglanärmel', icon: '○', color: '#a9a8a3', tags: ['light'] },
  { name: 'T-Shirt „Nicht in Stimmung“', detail: 'weiß · Baumwolle', icon: '○', color: '#f4f2ee', tags: ['light'] },
  { name: 'T-Shirt „Good Things Take Times“', detail: 'weiß · Baumwolle', icon: '○', color: '#f4f2ee', tags: ['light'] },
  { name: 'Sportshorts im 3er-Set', detail: 'schwarz · hoher Bund', icon: '◫', color: '#242625', tags: ['dark'] },
  { name: 'Weißes Hemdkleid', detail: 'SHEIN EZwear · Bindemanschetten', icon: '◉', color: '#f4f2ee', tags: ['light'] },
  { name: 'Nahtloses Sportset', detail: 'Core Rhythm · Langarmtop und Leggings', icon: '◐', color: '#a9a8a3', tags: ['dark'] },
  { name: 'Lebkuchen-Sweatshirt', detail: 'bestickt · Weihnachten', icon: '⌁', color: '#a9a8a3', tags: ['light', 'layer'] },
  { name: 'A-Linien-Rock in Satinoptik', detail: 'YROOE · elastisch', icon: '◇', color: '#a9a8a3', tags: ['light'], productUrl: 'https://de.shein.com/YROOE-modische-Damen-L%C3%A4ssig-minimalistischer-eleganter-Stretchrock-mit-Satinfinish-in-A-Linie-p-50332317.html' },
  { name: 'Flache Alltagssandalen', detail: 'SHUZIA · flacher Absatz', icon: '◇', color: '#a9a8a3', tags: ['light'] },
  { name: 'Batik-Sportset', detail: 'SHEIN Sport Studio · Top und Leggings', icon: '◐', color: '#a9a8a3', tags: ['light'] },
  { name: 'Featherfit™ Sporttank', detail: 'GLOWMODE · Twist-Back', icon: '○', color: '#a9a8a3', tags: ['light'], productUrl: 'https://de.shein.com/GLOWMODE-Featherfit-%E2%84%A2-Twist-Back-Sport-Tank-p-11091886.html' },
  { name: "Wide-Leg-Jeans", detail: "hellblau · casual", icon: "♢", color: "#afc4d0", tags: ["light"] },
  { name: "Stoffhose", detail: "schwarz · schick", icon: "◇", color: "#3b403e", tags: ["dark"] },
  { name: "Lederleggings", detail: "schwarz · edgy", icon: "◐", color: "#242625", tags: ["dark"] },
  { name: "Shorts", detail: "schwarz · feminin", icon: "◫", color: "#797b78", tags: ["dark"] },
  { name: "Leo-Midikleid", detail: "langarm · feminin", icon: "◉", color: "#8b573d", tags: ["dark"] },
  { name: "Kariertes Kleid", detail: "Blusenoptik · preppy", icon: "▦", color: "#9a856f", tags: ["light"] },
  { name: "Weißes Top", detail: "clean · vielseitig", icon: "○", color: "#eee8df", tags: ["light"] },
  { name: "Longsleeve", detail: "schwarz · warm", icon: "●", color: "#424440", tags: ["dark"] },
  { name: "Braunes T-Shirt", detail: "warm · lässig", icon: "◒", color: "#9a6d52", tags: ["dark"] },
  { name: "Creme-Pullover", detail: "weich · oversized", icon: "⌁", color: "#e1d3c0", tags: ["light", "layer"] },
  { name: "Oversized-Hemd", detail: "weiß · Layer", icon: "⌇", color: "#e8e4dc", tags: ["light", "layer"] },
  { name: "Rosa Blazer", detail: "feminin · smart", icon: "✦", color: "#d6a6a7", tags: ["light", "layer"] },
  { name: "Schwarzer Blazer", detail: "clean · elegant", icon: "✧", color: "#323534", tags: ["dark", "layer"] },
  { name: "Lederjacke", detail: "schwarz · cool", icon: "◈", color: "#1d1f1e", tags: ["dark", "layer"] },
  { name: "Strickjacke", detail: "creme · gemütlich", icon: "≈", color: "#d6c6ae", tags: ["light", "layer"] },
  { name: "Lemon-Cardigan", detail: "gelb · Highlight", icon: "☼", color: "#eadb74", tags: ["light", "layer"] },
  { name: "Regenjacke", detail: "wind- & wetterfest", icon: "☂", color: "#758077", tags: ["dark", "layer"] },
  { name: "Thermostrumpfhose", detail: "80 DEN · warm", icon: "◑", color: "#524946", tags: ["dark"] },
  { name: "Schwarze Cap", detail: "sporty · casual", icon: "⌒", color: "#2b2d2c", tags: ["dark"] }
];

const defaultCategories = {
  capsule: { title: "Capsule", icon: "✦", items: capsuleItems.map(item => item.name) },
  basics: { title: "Basics", icon: "◌", items: ["Unterwäsche", "Socken", "Schlafsachen", "BHs", "Waschbeutel", "Wäschebeutel"] },
  beauty: { title: "Beauty & Pflege", icon: "♡", items: ["Zahnbürste", "Zahnpasta", "Make-up", "Abschminkzeug", "Gesichtspflege", "Deo", "Shampoo", "Bürste", "Föhn"] },
  technik: { title: "Technik", icon: "⌁", items: ["Handy-Ladekabel", "Kopfhörer", "Powerbank"] },
  dokumente: { title: "Unterwegs", icon: "→", items: ["Portemonnaie", "Ausweis", "Schlüssel", "Medikamente", "Trinkflasche", "Regenschirm"] }
};

const weatherData = {
  mild: {
    label: "Mild", icon: "☀", temp: "13–17 °C",
    summary: "Leichte Layer reichen. Nutze Blazer und Hemd als variable Außenschicht und lass die dicken Teile im Koffer.",
    outfits: [
      { mood: "Light Casual", name: "Bremen Bright", image: "assets/look-pink-blazer.jpg", pieces: ["Wide-Leg-Jeans", "Weißes Top", "Rosa Blazer", "Weiße Sneaker"] },
      { mood: "Sporty Chic", name: "Range Rover Mami", image: "assets/look-sporty-black.jpg", pieces: ["Sportleggings", "Weißes Top", "Schwarzer Blazer", "Cap + Sneaker"] },
      { mood: "Edgy", name: "Leather Chic", image: "assets/look-leather.jpg", pieces: ["Lederleggings", "Weißes Top", "Lederjacke", "Boots"] }
    ]
  },
  kuehl: {
    label: "Kühl", icon: "◒", temp: "8–12 °C",
    summary: "Jetzt zählt das Zwiebelprinzip: Longsleeve oder Hemd unter Strick, geschlossene Schuhe und eine Jacke darüber.",
    outfits: [
      { mood: "Hell & Warm", name: "Cream & Denim", image: "assets/look-pink-blazer.jpg", pieces: ["Wide-Leg-Jeans", "Creme-Pullover", "Lederjacke", "Sneaker"] },
      { mood: "Dark Smart", name: "City Black", image: "assets/look-sporty-black.jpg", pieces: ["Stoffhose", "Schwarzes Longsleeve", "Schwarzer Blazer", "Boots"] },
      { mood: "Feminine", name: "Shorts im Herbst", image: "assets/look-shorts.jpg", pieces: ["Shorts", "Thermostrumpfhose", "Creme-Pullover", "Boots"] }
    ]
  },
  regen: {
    label: "Regen", icon: "☂", temp: "wechselhaft",
    summary: "Empfindliches Wildleder bleibt geschützt. Die wetterfeste Jacke ist die äußere Schicht; darunter darf der Look trotzdem schick bleiben.",
    outfits: [
      { mood: "Rain Ready", name: "Practical Chic", image: "assets/look-sporty-black.jpg", pieces: ["Stoffhose", "Weißes Top", "Strickjacke", "Regenjacke"] },
      { mood: "Sporty", name: "City Walk", image: "assets/look-leather.jpg", pieces: ["Sportleggings", "Creme-Pullover", "Regenjacke", "Cap"] },
      { mood: "Light Mix", name: "Cloudy Pastels", image: "assets/look-pink-blazer.jpg", pieces: ["Wide-Leg-Jeans", "Longsleeve", "Rosa Blazer", "Regenjacke"] }
    ]
  },
  kalt: {
    label: "Kalt & windig", icon: "❄", temp: "4–8 °C",
    summary: "Mehrere dünne Schichten wärmen besser. Thermostrumpfhose, Longsleeve und Strick werden zu deinen wichtigsten Bausteinen.",
    outfits: [
      { mood: "Layered", name: "Warm in Black", image: "assets/look-leather.jpg", pieces: ["Lederleggings", "Longsleeve", "Creme-Pullover", "Lederjacke"] },
      { mood: "Smart Warm", name: "Office Layer", image: "assets/look-pink-blazer.jpg", pieces: ["Stoffhose", "Oversized-Hemd", "Strickjacke", "Regenjacke"] },
      { mood: "Feminine", name: "Tights & Texture", image: "assets/look-shorts.jpg", pieces: ["Shorts", "Thermostrumpfhose", "Longsleeve", "Blazer + Jacke"] }
    ]
  }
};

const storageKey = "capsule-companion-v1";
let saved = JSON.parse(localStorage.getItem(storageKey) || "null") || { checked: {}, custom: {} };
let activeCategory = "capsule";
let activeWeather = "mild";

function save() { localStorage.setItem(storageKey, JSON.stringify(saved)); }
function itemId(category, item) { return `${category}:${item}`; }
function categoryItems(key) { return [...defaultCategories[key].items, ...(saved.custom[key] || [])]; }

function renderCapsule(filter = "all") {
  const grid = document.getElementById("capsuleGrid");
  const count = document.querySelector(".stats strong");
  if (count) count.textContent = capsuleItems.length;
  grid.innerHTML = capsuleItems.map(item => `
    <article class="capsule-card ${filter !== "all" && !item.tags.includes(filter) ? "hidden" : ""}">
      <span class="item-icon">${item.icon}</span>
      <h3>${item.name}</h3><p>${item.detail}</p>
      ${item.productUrl ? `<a href="${item.productUrl}" target="_blank" rel="noopener noreferrer" aria-label="${item.name} bei SHEIN ansehen">Bei SHEIN ansehen</a>` : ""}
      <span class="swatch" style="background:${item.color}"></span>
    </article>`).join("");
}

function renderCategories() {
  document.getElementById("categoryTabs").innerHTML = Object.entries(defaultCategories).map(([key, category]) => {
    const items = categoryItems(key);
    const count = items.filter(item => saved.checked[itemId(key, item)]).length;
    return `<button class="category-tab ${key === activeCategory ? "active" : ""}" data-category="${key}"><span>${category.icon} &nbsp;${category.title}</span><span class="count">${count}/${items.length}</span></button>`;
  }).join("");
  document.querySelectorAll(".category-tab").forEach(button => button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    renderPacking();
  }));
}

function renderPacking() {
  renderCategories();
  const category = defaultCategories[activeCategory];
  const items = categoryItems(activeCategory);
  document.getElementById("categoryIcon").textContent = category.icon;
  document.getElementById("categoryTitle").textContent = category.title;
  document.getElementById("checklist").innerHTML = items.map(item => {
    const custom = (saved.custom[activeCategory] || []).includes(item);
    return `<label class="check-row"><input type="checkbox" data-item="${item.replaceAll('"','&quot;')}" ${saved.checked[itemId(activeCategory, item)] ? "checked" : ""}><span class="custom-check"></span><span>${item}</span>${custom ? `<button type="button" class="delete-item" data-delete="${item.replaceAll('"','&quot;')}" aria-label="${item} löschen">×</button>` : ""}</label>`;
  }).join("");
  document.querySelectorAll(".check-row input").forEach(input => input.addEventListener("change", () => {
    saved.checked[itemId(activeCategory, input.dataset.item)] = input.checked;
    save(); renderCategories(); updateProgress(); updateCategoryToggle();
  }));
  document.querySelectorAll(".delete-item").forEach(button => button.addEventListener("click", event => {
    event.preventDefault();
    const item = button.dataset.delete;
    saved.custom[activeCategory] = (saved.custom[activeCategory] || []).filter(entry => entry !== item);
    delete saved.checked[itemId(activeCategory, item)];
    save(); renderPacking(); updateProgress();
  }));
  updateCategoryToggle();
}

function updateCategoryToggle() {
  const items = categoryItems(activeCategory);
  const allDone = items.length && items.every(item => saved.checked[itemId(activeCategory, item)]);
  document.getElementById("toggleCategory").textContent = allDone ? "Auswahl aufheben" : "Alle auswählen";
}

function updateProgress() {
  const all = Object.keys(defaultCategories).flatMap(key => categoryItems(key).map(item => itemId(key, item)));
  const complete = all.filter(id => saved.checked[id]).length;
  const percent = all.length ? Math.round(complete / all.length * 100) : 0;
  document.getElementById("progressText").textContent = `${complete} von ${all.length} gepackt`;
  document.getElementById("progressPercent").textContent = `${percent}%`;
  document.getElementById("progressBar").style.width = `${percent}%`;
}

function renderWeather() {
  document.getElementById("weatherTabs").innerHTML = Object.entries(weatherData).map(([key, value]) => `<button class="weather-tab ${key === activeWeather ? "active" : ""}" data-weather="${key}"><span>${value.icon}</span>${value.label}</button>`).join("");
  document.querySelectorAll(".weather-tab").forEach(button => button.addEventListener("click", () => { activeWeather = button.dataset.weather; renderWeather(); }));
  const weather = weatherData[activeWeather];
  document.getElementById("weatherSummary").innerHTML = `<strong>${weather.icon} ${weather.temp}</strong><p>${weather.summary}</p>`;
  document.getElementById("outfitGrid").innerHTML = weather.outfits.map(outfit => `<article class="outfit-card" style="background-image:url('${outfit.image}')"><span class="outfit-tag">${outfit.mood}</span><h3>${outfit.name}</h3><ul>${outfit.pieces.map(piece => `<li>${piece}</li>`).join("")}</ul></article>`).join("");
}

document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(entry => entry.classList.remove("active"));
  button.classList.add("active"); renderCapsule(button.dataset.filter);
}));

document.getElementById("addItemForm").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.getElementById("newItem");
  const value = input.value.trim();
  if (!value || categoryItems(activeCategory).includes(value)) return;
  saved.custom[activeCategory] = [...(saved.custom[activeCategory] || []), value];
  input.value = ""; save(); renderPacking(); updateProgress();
});

document.getElementById("toggleCategory").addEventListener("click", () => {
  const items = categoryItems(activeCategory);
  const allDone = items.every(item => saved.checked[itemId(activeCategory, item)]);
  items.forEach(item => saved.checked[itemId(activeCategory, item)] = !allDone);
  save(); renderPacking(); updateProgress();
});

document.getElementById("resetList").addEventListener("click", () => {
  if (!confirm("Möchtest du wirklich alle Häkchen und eigenen Einträge löschen?")) return;
  saved = { checked: {}, custom: {} }; save(); renderPacking(); updateProgress();
});

renderCapsule();
renderPacking();
updateProgress();
renderWeather();
