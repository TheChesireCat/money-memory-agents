// Turn a notes Markdown file into HTML: front matter, LaTeX maths, callouts and PDF anchors.
// Uses marked, js-yaml and KaTeX (all vendored in assets/vendor so the site works offline).

const LEADS = {
  question: "Question.", claim: "Claim.", definition: "Definition.", why: "Why this way?",
  objection: "Objection.", ours: "For our project.", check: "Not checked."
};

function splitFrontMatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { meta: {}, body: text };
  return { meta: jsyaml.load(m[1]) || {}, body: text.slice(m[0].length) };
}

// Pull maths out before Markdown sees it (so _ and * inside LaTeX survive), render it with KaTeX after.
function protectMath(body) {
  const math = [];
  const keep = (tex, display) => { math.push({ tex, display }); return `@@MATH${math.length - 1}@@`; };
  body = body.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => keep(tex, true));
  body = body.replace(/(^|[^\\$])\$(?!\s)([^$\n]+?)(?<![\s\\])\$(?!\d)/g, (_, pre, tex) => pre + keep(tex, false));
  return { body, math };
}

function restoreMath(html, math) {
  return html.replace(/@@MATH(\d+)@@/g, (_, i) => {
    const { tex, display } = math[Number(i)];
    try { return katex.renderToString(tex, { displayMode: display, throwOnError: false }); }
    catch (e) { return `<code>${tex}</code>`; }
  });
}

// After Markdown: block quotes become callouts ("[!kind]") or anchors ("p. N | "quote"").
function decorate(root) {
  for (const bq of [...root.querySelectorAll("blockquote")]) {
    const first = bq.querySelector("p");
    if (!first) continue;
    const text = first.textContent.trim();
    const anchor = text.match(/^p\.\s*(\d+)\s*\|\s*["“](.+?)["”]\s*$/s);
    if (anchor && bq.children.length === 1) {
      const div = document.createElement("div");
      div.className = "anchor";
      div.dataset.page = anchor[1];
      div.dataset.quote = anchor[2];
      div.innerHTML = `<a class="pg" href="#" title="Show in the PDF">p. ${anchor[1]}</a><q></q>`;
      div.querySelector("q").textContent = anchor[2];
      bq.replaceWith(div);
      continue;
    }
    const kind = first.innerHTML.match(/^\s*\[!([a-z]+)\]\s*(<br>)?/);
    if (kind) {
      const div = document.createElement("div");
      div.className = `callout ${kind[1]}`;
      first.innerHTML = first.innerHTML.slice(kind[0].length).trim();
      if (!first.innerHTML) first.remove();
      while (bq.firstChild) div.appendChild(bq.firstChild);
      const p = div.querySelector("p") || div.insertBefore(document.createElement("p"), div.firstChild);
      p.insertAdjacentHTML("afterbegin", `<span class="lead">${LEADS[kind[1]] || kind[1]}</span> `);
      bq.replaceWith(div);
    }
  }
  // Wide tables scroll on their own instead of pushing the page sideways.
  for (const h of root.querySelectorAll("h2, h3")) {
    h.id = h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
}

function renderNotes(text) {
  const { meta, body } = splitFrontMatter(text);
  const { body: safe, math } = protectMath(body);
  const html = restoreMath(marked.parse(safe, { mangle: false, headerIds: false }), math);
  const root = document.createElement("div");
  root.innerHTML = html;
  decorate(root);
  return { meta, root };
}
