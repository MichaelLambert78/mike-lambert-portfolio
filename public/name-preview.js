// The home page's example: shows a visitor's business name on a page as they type it.
// Nothing typed here is sent or saved.
(() => {
  const form = document.querySelector("[data-name-preview]");
  const page = document.querySelector("[data-preview-page]");
  if (!form || !page) return;
  const kinds = {
    repair: ["Auto repair in Escondido", ["Brakes", "Oil changes", "Check engine light", "Air conditioning"], "Open today until 5:30 pm"],
    salon: ["Hair and color in Escondido", ["Cuts", "Color", "Styling for events", "Kids’ cuts"], "Open today until 7 pm"],
    food: ["Family cooking in Escondido", ["Lunch menu", "Dinner menu", "Take-out", "Catering"], "Open today until 9 pm"],
    other: ["What you do, in one line", ["Your first service", "Your second service", "Your third service", "Your fourth service"], "Your hours"],
  };
  const put = (part, text) => { page.querySelector(`[data-part="${part}"]`).textContent = text; };
  const business = document.querySelector('[data-contact-form] [name="business"]');
  let filled = "";

  const draw = () => {
    const name = form.elements.try_name.value.trim();
    const kind = form.elements.try_kind.value;
    const [line, services, hours] = kinds[kind];
    const plain = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
    page.dataset.kind = kind;
    put("name", name || "Your Business Name");
    put("url", `${plain || "yourbusinessname"}.com`);
    put("line", line);
    put("hours", hours);
    page.querySelectorAll("li").forEach((item, i) => { item.textContent = services[i]; });
    // Carry the name down to the contact form, unless the visitor has written their own there.
    if (business && business.value === filled) business.value = filled = name;
  };
  form.addEventListener("input", draw);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector("#contact").scrollIntoView();
    document.querySelector('[data-contact-form] [name="name"]').focus({ preventScroll: true });
  });
  draw();
})();
