// Small enhancements; every one of them has a no-script fallback in the markup.
const mqMobile = window.matchMedia("(max-width: 767px)");
const mqMenu = window.matchMedia("(max-width: 899px)");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

/* Header: hairline after scrolling, mobile menu. */
const header = document.querySelector<HTMLElement>("[data-header]");
const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const toggleLabel = document.querySelector<HTMLElement>("[data-menu-label]");
function setMenu(open: boolean) {
  if (!header || !toggle) return;
  header.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  if (toggleLabel) toggleLabel.textContent = open ? "Закрити" : "Меню";
}
toggle?.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
header?.querySelectorAll<HTMLAnchorElement>(".site-nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && header?.classList.contains("is-open")) { setMenu(false); toggle?.focus(); }
});
mqMenu.addEventListener("change", () => setMenu(false));
const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* Clinic picker: «Записатися» and «Подзвонити» open the dialog; without it they stay links to #clinics. */
const picker = document.querySelector<HTMLDialogElement>("[data-picker]");
if (picker && typeof picker.showModal === "function") {
  let opener: HTMLElement | null = null;
  document.querySelectorAll<HTMLElement>("[data-picker-open]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      opener = el;
      setMenu(false);
      picker.showModal();
    });
  });
  picker.querySelector("[data-picker-close]")?.addEventListener("click", () => picker.close());
  picker.addEventListener("click", (e) => { if (e.target === picker) picker.close(); });
  picker.addEventListener("close", () => opener?.focus());
}

/* Services: groups open on desktop; on 390 an accordion with the first group open. */
const groups = Array.from(document.querySelectorAll<HTMLElement>("[data-group]"));
function setupGroups() {
  groups.forEach((g, i) => {
    const btn = g.querySelector<HTMLButtonElement>("[data-group-toggle]");
    const list = g.querySelector<HTMLElement>(".group__items");
    if (!btn || !list) return;
    if (mqMobile.matches) {
      btn.removeAttribute("tabindex");
      btn.removeAttribute("aria-disabled");
      const open = i === 0;
      btn.setAttribute("aria-expanded", String(open));
      list.hidden = !open;
    } else {
      btn.setAttribute("tabindex", "-1");
      btn.setAttribute("aria-disabled", "true");
      btn.setAttribute("aria-expanded", "true");
      list.hidden = false;
    }
  });
}
groups.forEach((g) => {
  const btn = g.querySelector<HTMLButtonElement>("[data-group-toggle]");
  const list = g.querySelector<HTMLElement>(".group__items");
  btn?.addEventListener("click", () => {
    if (!mqMobile.matches || !list) return;
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    list.hidden = !open;
  });
});
setupGroups();
mqMobile.addEventListener("change", setupGroups);

/* Before/after: the range moves the seam; arrow keys step by 10 with a short transition. */
document.querySelectorAll<HTMLElement>("[data-ba]").forEach((ba) => {
  const range = ba.querySelector<HTMLInputElement>(".ba__range");
  if (!range) return;
  const set = (v: number) => {
    ba.style.setProperty("--pos", `${v}%`);
    range.setAttribute("aria-valuetext", `${v}% до, ${100 - v}% після`);
  };
  range.addEventListener("input", () => set(Number(range.value)));
  range.addEventListener("keydown", (e) => {
    const keys: Record<string, number> = { ArrowLeft: -10, ArrowDown: -10, ArrowRight: 10, ArrowUp: 10 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const v = Math.min(100, Math.max(0, Number(range.value) + keys[e.key]));
    range.value = String(v);
    if (!reduce.matches) {
      ba.classList.add("is-stepping");
      window.setTimeout(() => ba.classList.remove("is-stepping"), 220);
    }
    set(v);
  });
});

/* Insurance: a real filter over the 25 names. */
const filter = document.querySelector<HTMLElement>("[data-ins-filter]");
const input = document.querySelector<HTMLInputElement>("#ins-q");
const items = Array.from(document.querySelectorAll<HTMLElement>("[data-ins-list] li"));
const empty = document.querySelector<HTMLElement>("[data-ins-empty]");
const status = document.querySelector<HTMLElement>("#ins-status");
if (filter && input) {
  filter.hidden = false;
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    items.forEach((li) => {
      const hit = !q || (li.dataset.name ?? "").includes(q);
      li.hidden = !hit;
      if (hit) shown += 1;
    });
    if (empty) empty.hidden = shown > 0;
    if (status) status.textContent = q ? (shown ? `Знайдено: ${shown}` : "Нічого не знайдено") : "";
  });
}

/* Bottom bar (390): shown once the hero is out of view. */
const bar = document.querySelector<HTMLElement>("[data-bottombar]");
const hero = document.querySelector<HTMLElement>("#hero");
if (bar && hero && "IntersectionObserver" in window) {
  bar.inert = true;
  new IntersectionObserver(([entry]) => {
    bar.classList.toggle("is-shown", !entry.isIntersecting);
    bar.inert = entry.isIntersecting;
  }, { threshold: 0, rootMargin: "-40% 0px 0px 0px" }).observe(hero);
} else {
  bar?.classList.add("is-shown");
}
