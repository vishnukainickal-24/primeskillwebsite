const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  siteNav.classList.toggle("open", !isOpen);
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("open");
  }
});

const serviceItems = document.querySelectorAll(".service-item");

serviceItems.forEach((item) => {
  item.setAttribute("tabindex", "0");
  item.setAttribute("role", "button");
  item.setAttribute("aria-pressed", "false");

  item.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;

    if (item.dataset.pageUrl) {
      window.location.href = item.dataset.pageUrl;
      return;
    }

    if (item.dataset.externalUrl) {
      window.open(item.dataset.externalUrl, "_blank", "noopener,noreferrer");
      return;
    }

    const isActive = item.classList.contains("active");
    serviceItems.forEach((serviceItem) => {
      serviceItem.classList.remove("active");
      serviceItem.setAttribute("aria-pressed", "false");
    });

    if (!isActive) {
      item.classList.add("active");
      item.setAttribute("aria-pressed", "true");
    }
  });

  item.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (item.dataset.pageUrl) {
        window.location.href = item.dataset.pageUrl;
        return;
      }
      if (item.dataset.externalUrl) {
        window.open(item.dataset.externalUrl, "_blank", "noopener,noreferrer");
        return;
      }
      item.click();
    }
  });
});
