/* Give feedback. This site has no server, so nothing is stored: the reader sends the note themselves, by WhatsApp or as copied text.
   It says which page they were on. It never includes their jokes. */
{
  const box = document.querySelector("#feedback"), form = box.querySelector("form"), wa = box.querySelector("#fb-wa"), say = box.querySelector("[role=status]"); let page = "", opener;
  const note = () => { const f = new FormData(form); return `Feedback on How funny works\nPage: ${page}\nIt was: ${f.get("rating")}\n${(f.get("comment") || "").trim()}`.trim(); };
  const link = () => { wa.href = "https://wa.me/?text=" + encodeURIComponent(note()); };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-feedback]"); if (!b) return; opener = b; document.querySelector("#menu").open = false;
    const h = [...document.querySelectorAll("#page h1,#page h2")].find((x) => x.offsetParent), l = document.querySelector('[data-lang="mr"][aria-pressed="true"]') ? "Marathi" : "English";
    page = `${document.title.split(" | ")[0]}${h && !document.title.startsWith(h.textContent.trim()) ? ", " + h.textContent.trim().replace(/^(\d)(?=\D)/, "$1. ") : ""} (${l})`; box.querySelector("#fb-page").textContent = page; say.textContent = ""; link(); box.showModal();
  });
  form.addEventListener("input", link); form.addEventListener("submit", (e) => e.preventDefault());
  box.querySelector("[data-close]").onclick = () => box.close();
  box.addEventListener("close", () => (opener?.offsetWidth ? opener : document.querySelector("#menu summary")).focus());
  box.querySelector("#fb-copy").onclick = () => { const no = () => { say.textContent = "Copying isn't allowed here. Use WhatsApp instead."; }; navigator.clipboard ? navigator.clipboard.writeText(note()).then(() => { say.textContent = "Copied. Paste it to whoever sent you this book."; }, no) : no(); };
}
