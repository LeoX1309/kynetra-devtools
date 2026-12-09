"use strict";

function initMobileNavigation() {
  const header = document.querySelector(".site-header");
  const toggle = header.querySelector(".menu-toggle");
  const navigation = document.getElementById(toggle.getAttribute("aria-controls"));
  // Keep this breakpoint in sync with the mobile header styles.
  const mobile = window.matchMedia("(max-width: 760px)");

  function updateMenu(open = false) {
    toggle.hidden = !mobile.matches;
    toggle.setAttribute("aria-expanded", String(mobile.matches && open));
    navigation.hidden = mobile.matches && !open;
  }

  toggle.addEventListener("click", () => {
    updateMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      updateMenu();
      toggle.focus();
    }
  });

  navigation.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!mobile.matches || !link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const destination = document.getElementById(link.hash.slice(1));
    updateMenu();
    destination?.focus({ preventScroll: true });
  });

  mobile.addEventListener("change", () => {
    const focusedElement = document.activeElement;
    updateMenu();
    if (mobile.matches && navigation.contains(focusedElement)) toggle.focus();
    if (!mobile.matches && focusedElement === toggle) navigation.querySelector("a").focus();
  });

  header.dataset.menuReady = "";
  updateMenu();
}

function showLink(selector, href, label) {
  const link = document.querySelector(selector);
  if (!link) return false;

  link.href = href;
  if (label) link.textContent = label;
  link.parentElement.hidden = false;
  return true;
}

function getHttpsUrl(value) {
  if (!value) return "";

  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}

function applySiteConfiguration() {
  const config = globalThis.KYNETRA_CONFIG ?? {};
  const email = (config.businessEmail ?? "").trim();
  const emailParts = /^([a-z0-9.!#$%&'*+/=?^_`{|}~-]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+)$/i.exec(email);
  if (emailParts && showLink("[data-contact-email]", `mailto:${encodeURIComponent(emailParts[1])}@${emailParts[2]}`, email)) {
    document.querySelector("[data-contact-pending]").hidden = true;
  }

  const documentation = getHttpsUrl(config.documentationUrl);
  if (documentation && showLink("[data-documentation-link]", documentation)) {
    document.querySelector("[data-documentation-ready]").hidden = false;
    document.querySelector("[data-documentation-pending]").hidden = true;
  }

  const publisher = getHttpsUrl(config.publisherUrl);
  if (publisher) showLink("[data-publisher-link]", publisher);
}

initMobileNavigation();
applySiteConfiguration();

const year = String(new Date().getFullYear());
document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = year;
});
