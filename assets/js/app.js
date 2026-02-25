// assets/js/app.js

const $ = (sel) => document.querySelector(sel);

function byId(id){
  return (window.DORI_PRODUCTS || []).find(p => p.id === id);
}

function qp(name){
  return new URL(window.location.href).searchParams.get(name);
}

function renderGrid(targetSel, items){
  const el = $(targetSel);
  if(!el) return;

  el.innerHTML = items.map(p => `
    <a class="card product" href="product.html?id=${encodeURIComponent(p.id)}">
      <div class="productImg">
        <img src="${p.mainImage}" alt="${escapeHtml(p.name)}" onerror="this.src='assets/img/placeholder.jpg'">
      </div>
      <div class="productBody">
        <p class="productName">${escapeHtml(p.name)}</p>
        <div class="productMeta">
          <span class="pill">${escapeHtml(p.category)}</span>
          <span class="pill">${escapeHtml(p.priceLabel || "")}</span>
        </div>
      </div>
    </a>
  `).join("");
}

function escapeHtml(s){
  return String(s || "")
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

/* SHOP-like pages (shop/men/women/new) */
function initListingPage(){
  const page = document.body.getAttribute("data-page");
  if(!page) return;

  const search = $("[data-search]");
  const filters = $("[data-filters]");

  let base = [...window.DORI_PRODUCTS];

  if(page === "men") base = base.filter(p => p.gender === "Men");
  if(page === "women") base = base.filter(p => p.gender === "Women");
  if(page === "new") base = base.filter(p => (p.collection || "").toLowerCase() === "new arrival");

  const cats = ["All", ...Array.from(new Set(base.map(p => p.category)))];
  let active = "All";

  if(filters){
    filters.innerHTML = cats.map(c =>
      `<button class="filterBtn ${c==="All"?"active":""}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
    ).join("");

    filters.addEventListener("click", (e) => {
      const b = e.target.closest("[data-cat]");
      if(!b) return;
      active = b.getAttribute("data-cat");
      filters.querySelectorAll(".filterBtn").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      apply();
    });
  }

  function apply(){
    const term = (search?.value || "").trim().toLowerCase();
    let list = [...base];

    if(active !== "All") list = list.filter(p => p.category === active);

    if(term){
      list = list.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        (p.description || "").toLowerCase().includes(term)
      );
    }

    renderGrid("[data-grid]", list);
  }

  search?.addEventListener("input", apply);
  apply();
}

/* PRODUCT PAGE */
function initProductPage(){
  if(document.body.getAttribute("data-page") !== "product") return;

  const id = qp("id");
  const p = byId(id);
  const mount = $("[data-product]");

  if(!mount) return;
  if(!p){
    mount.innerHTML = `<div class="card" style="padding:16px">Product not found.</div>`;
    return;
  }

  const gallery = (p.gallery && p.gallery.length) ? p.gallery : [p.mainImage];
  const colors = (p.colors && p.colors.length) ? p.colors : [];

  mount.innerHTML = `
    <div class="productWrap">
      <div class="gallery">
        <div class="mainShot">
          <img id="mainImg" src="${gallery[0]}" alt="${escapeHtml(p.name)}" onerror="this.src='assets/img/placeholder.jpg'">
        </div>
        <div class="thumbs">
          ${gallery.map((src, i) => `<button class="thumbBtn" data-img="${src}">View ${i+1}</button>`).join("")}
        </div>
      </div>

      <div class="pinfo">
        <div class="kicker">${escapeHtml(p.gender)} • ${escapeHtml(p.category)}</div>
        <h1>${escapeHtml(p.name)}</h1>
        <div class="row">
          ${p.priceLabel ? `<span class="pill">${escapeHtml(p.priceLabel)}</span>` : ``}
          ${p.collection ? `<span class="pill">${escapeHtml(p.collection)}</span>` : ``}
        </div>

        <p class="small" style="margin-top:12px">${escapeHtml(p.description)}</p>

        ${colors.length ? `
          <div class="divider"></div>
          <div class="kicker">Color</div>
          <div class="row" style="margin-top:8px;gap:12px">
            <b id="colorName" style="font:800 14px/1 var(--font2)">${escapeHtml(colors[0].name)}</b>
            <span id="colorNote" class="small"></span>
          </div>
          <div class="swatches">
            ${colors.map((c, idx) => `
              <button class="swatch ${idx===0?"active":""}"
                title="${escapeHtml(c.name)}"
                data-color="${escapeHtml(c.name)}"
                data-hex="${escapeHtml(c.hex)}"
                data-colorimg="${c.image ? escapeHtml(c.image) : ""}"
                style="background:${c.hex}">
              </button>
            `).join("")}
          </div>
        
          ${p.moreColorsUrl ? `
            <div style="margin-top:10px">
              <a class="small inlineLink" href="${escapeHtml(p.moreColorsUrl)}" target="_blank" rel="noopener">View more colors ↗</a>
              <span class="small"> (fabric photos)</span>
            </div>
          ` : ``}
` : ``}

        ${p.sizes?.length ? `
          <div class="divider"></div>
          <div class="kicker">Sizes</div>
          <div class="row" style="margin-top:10px">
            ${p.sizes.map(s => `<span class="pill">${escapeHtml(s)}</span>`).join("")}
          </div>
        ` : ``}

        ${p.details?.length ? `
          <div class="divider"></div>
          <div class="kicker">Details</div>
          <ul class="list">
            ${p.details.map(d => `<li>${escapeHtml(d)}</li>`).join("")}
          </ul>
        ` : ``}

        <div class="divider"></div>
        <a class="btn secondary" href="contact.html">Enquire / Contact</a>
      </div>
    </div>
  `;

  // thumbnail switching
  mount.addEventListener("click", (e) => {
    const t = e.target.closest("[data-img]");
    if(t){
      $("#mainImg").src = t.getAttribute("data-img");
    }

    const sw = e.target.closest(".swatch");
    if(sw){
      mount.querySelectorAll(".swatch").forEach(x => x.classList.remove("active"));
      sw.classList.add("active");

      const color = sw.getAttribute("data-color");
      const colorImg = sw.getAttribute("data-colorimg");
      $("#colorName").textContent = color;

      // if we have a specific image for this color, swap it. otherwise keep current.
      const note = $("#colorNote");
      if(colorImg){
        $("#mainImg").src = colorImg;
        if(note) note.textContent = "";
      } else {
        if(note) note.textContent = "• image coming soon";
      }
    }
  });

  // related
  const rel = (window.DORI_PRODUCTS || [])
    .filter(x => x.category === p.category && x.id !== p.id)
    .slice(0, 4);
  renderGrid("[data-related]", rel);
}

document.addEventListener("DOMContentLoaded", () => {
  initListingPage();
  initProductPage();

  // year
  const y = document.querySelector("[data-year]");
  if(y) y.textContent = new Date().getFullYear();
});