// The reader: catCafe's PDF.js viewer on one side, the paper's notes on the other.
// Talks to the viewer with postMessage: setPage and highlightQuote out, pageChanged in.

const slug = new URLSearchParams(location.search).get("p");
const viewer = document.getElementById("viewer");
const notesBox = document.getElementById("notes");
const notesPage = document.getElementById("notes-page");
let anchors = [];          // [{page, quote, el}] in document order
let lastNotesScroll = 0;   // when the reader last scrolled the notes by hand

const isPhone = () => matchMedia("(max-width: 700px)").matches;
const isTablet = () => matchMedia("(max-width: 1000px) and (min-width: 701px)").matches;

function send(type, payload) { viewer.contentWindow.postMessage({ type, payload }, location.origin); }

function showTab(which) {
  document.body.classList.toggle("tab-notes", which === "notes");
  document.getElementById("tab-paper").setAttribute("aria-pressed", which === "paper");
  document.getElementById("tab-notes").setAttribute("aria-pressed", which === "notes");
}
document.getElementById("tab-paper").onclick = () => showTab("paper");
document.getElementById("tab-notes").onclick = () => showTab("notes");
document.getElementById("drawer").onclick = () => document.body.classList.toggle("show-notes");

function goTo(page, quote) {
  if (isPhone()) showTab("paper");
  if (isTablet()) document.body.classList.remove("show-notes");
  send("highlightQuote", { pageNumber: Number(page), quote });
}

// Mark the last anchor at or before the page the PDF is showing; scroll to it unless the reader is busy in the notes.
function followPage(page) {
  if (!anchors.length) return;
  let current = null;
  for (const a of anchors) if (a.page <= page) current = a;
  if (!current) current = anchors[0];
  anchors.forEach(a => a.el.classList.toggle("current", a === current));
  const visible = getComputedStyle(notesBox).display !== "none";
  if (visible && !isTablet() && Date.now() - lastNotesScroll > 2500) {
    notesBox.scrollTo({ top: current.el.offsetTop - 40, behavior: "smooth" });
  }
}
notesBox.addEventListener("wheel", () => (lastNotesScroll = Date.now()), { passive: true });
notesBox.addEventListener("touchmove", () => (lastNotesScroll = Date.now()), { passive: true });

window.addEventListener("message", e => {
  if (e.origin !== location.origin || !e.data) return;
  if (e.data.type === "pageChanged") followPage(e.data.payload.pageNumber);
});

async function load() {
  if (!slug) { location.href = "./"; return; }
  const list = await (await fetch("papers.json")).json();
  const paper = list.papers.find(p => p.slug === slug);
  if (!paper) { notesPage.innerHTML = `<p>No paper called <code>${slug}</code>.</p>`; return; }
  document.title = paper.short;
  document.getElementById("title").textContent = `${paper.short}: ${paper.title}`;
  viewer.src = `viewer/viewer.html?file=${encodeURIComponent("../papers/" + slug + ".pdf")}`;

  const res = await fetch(`notes/${slug}.md`);
  if (!res.ok) { notesPage.innerHTML = `<h1>${paper.title}</h1><p class="muted">No notes yet for this paper.</p>`; return; }
  const { meta, root } = renderNotes(await res.text());

  const head = document.createElement("div");
  head.innerHTML = `<p class="small muted">${paper.authors} (${paper.year}). ${paper.venue}.` +
    (paper.doi ? ` <a href="https://doi.org/${paper.doi}">doi:${paper.doi}</a>` : "") +
    ` Read depth: ${meta.read_depth || "unknown"}.</p>` +
    (meta.status !== "checked" ? `<div class="banner"><b>Generated notes, not yet checked.</b> Every quote has been matched to its page, but the explanations and objections still need a careful read.</div>` : "");
  notesPage.innerHTML = "";
  const h1 = root.querySelector("h1");
  if (h1) notesPage.appendChild(h1);
  notesPage.appendChild(head);
  notesPage.appendChild(root);

  if (Array.isArray(meta.links) && meta.links.length) {
    const byslug = Object.fromEntries(list.papers.map(p => [p.slug, p]));
    const sec = document.createElement("div");
    sec.innerHTML = "<h2>Linked papers</h2><ul></ul>";
    for (const l of meta.links) {
      const p = byslug[l.to];
      if (!p) continue;
      sec.querySelector("ul").insertAdjacentHTML("beforeend",
        `<li>${l.relation.replace(/-/g, " ")} <a href="read.html?p=${p.slug}">${p.short}</a></li>`);
    }
    notesPage.appendChild(sec);
  }

  anchors = [...notesPage.querySelectorAll(".anchor")].map(el => ({ page: Number(el.dataset.page), quote: el.dataset.quote, el }));
  for (const a of anchors) {
    a.el.querySelector("a.pg").addEventListener("click", e => { e.preventDefault(); goTo(a.page, a.quote); });
  }
}

load();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
