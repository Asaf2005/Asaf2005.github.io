// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Theme toggle (remembers choice)
const root = document.documentElement;
try {
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
} catch (e) {}
document.getElementById("theme-toggle").addEventListener("click", () => {
  const isDark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = isDark ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
});

// Gallery
const grid = document.getElementById("gallery-grid");
const photos = typeof PHOTOS !== "undefined" ? PHOTOS : [];
if (!photos.length) {
  document.getElementById("gallery-empty").hidden = false;
}
photos.forEach((p, i) => {
  const btn = document.createElement("button");
  const img = document.createElement("img");
  img.src = p.src;
  img.alt = p.caption || "Photograph";
  img.loading = "lazy";
  btn.appendChild(img);
  btn.addEventListener("click", () => openLightbox(i));
  grid.appendChild(btn);
});

// Lightbox
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCap = document.getElementById("lb-cap");
let current = 0;

function show(i) {
  current = (i + photos.length) % photos.length;
  lbImg.src = photos[current].src;
  lbImg.alt = photos[current].caption || "Photograph";
  lbCap.textContent = photos[current].caption || "";
}
function openLightbox(i) { show(i); lb.hidden = false; document.body.style.overflow = "hidden"; }
function closeLightbox() { lb.hidden = true; document.body.style.overflow = ""; }

lb.querySelector(".lb-close").addEventListener("click", closeLightbox);
lb.querySelector(".lb-prev").addEventListener("click", () => show(current - 1));
lb.querySelector(".lb-next").addEventListener("click", () => show(current + 1));
lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
});
