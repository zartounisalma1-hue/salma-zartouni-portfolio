/* =========================================================
   Salma Zartouni — Portfolio interactions (vanilla JavaScript)
   1. Initialisation
   2. Mobile menu
   3. Navigation state (scroll + active section)
   4. Scroll-reveal animations
   5. Photo fallback
   6. Contact form
   7. Footer year
   ========================================================= */

/* ---------- 1. Initialisation ---------- */
// Tells CSS that JavaScript is available (enables .js-prefixed rules)
document.documentElement.classList.add("js");

/* ---------- 2. Mobile menu ---------- */
const navToggle = document.getElementById("navToggle");
const navMenu   = document.getElementById("navMenu");

function setMenu(open) {
  navMenu.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  // Prevent body scroll while menu is open on mobile
  document.body.style.overflow = open ? "hidden" : "";
}

navToggle.addEventListener("click", function () {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  setMenu(!isOpen);
});

// Close on link click
navMenu.addEventListener("click", function (e) {
  if (e.target.tagName === "A") setMenu(false);
});

// Close with Escape
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && navMenu.classList.contains("open")) {
    setMenu(false);
    navToggle.focus();
  }
});

// Close if user clicks outside the menu on mobile
document.addEventListener("click", function (e) {
  if (
    navMenu.classList.contains("open") &&
    !navMenu.contains(e.target) &&
    !navToggle.contains(e.target)
  ) {
    setMenu(false);
  }
});

/* ---------- 3. Navigation state ---------- */
const header   = document.getElementById("header");
const sections = document.querySelectorAll("main section[id]");
const navLinks = navMenu.querySelectorAll("a[href^='#']");

function updateNav() {
  // Add border under nav once user scrolls
  header.classList.toggle("scrolled", window.scrollY > 10);

  // Determine which section is in view
  let currentId = sections[0] ? sections[0].id : "";
  const threshold = window.innerHeight * 0.35;

  sections.forEach(function (sec) {
    if (sec.getBoundingClientRect().top <= threshold) {
      currentId = sec.id;
    }
  });

  // Edge case: very bottom of page activates last section
  const atBottom =
    window.innerHeight + Math.round(window.scrollY) >=
    document.documentElement.scrollHeight - 4;
  if (atBottom && sections.length) {
    currentId = sections[sections.length - 1].id;
  }

  navLinks.forEach(function (link) {
    const active = link.getAttribute("href") === "#" + currentId;
    link.classList.toggle("active", active);
    active
      ? link.setAttribute("aria-current", "page")
      : link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", updateNav, { passive: true });
updateNav();

/* ---------- 4. Scroll-reveal animations ---------- */
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target); // animate only once
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach(function (el) { revealObserver.observe(el); });
} else {
  // Fallback for browsers without IntersectionObserver
  revealEls.forEach(function (el) { el.classList.add("visible"); });
}

/* ---------- 5. Photo fallback ---------- */
const photo      = document.getElementById("profilePhoto");
const photoFrame = document.getElementById("photoFrame");

function showFallback() {
  photoFrame.classList.add("missing");
  console.warn(
    '[Portfolio] Profile photo not found. ' +
    'Make sure "image de salma.jpeg" exists one folder above index.html.'
  );
}

if (photo) {
  photo.addEventListener("error", showFallback);
  // The error event may have fired before this script ran
  if (photo.complete && photo.naturalWidth === 0) showFallback();
}
/* ---------- 6. Contact form ---------- */
const contactForm = document.getElementById("contactForm");
const formStatus  = document.getElementById("formStatus");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const data    = new FormData(contactForm);
    const name    = (data.get("name")    || "").trim();
    const email   = (data.get("email")   || "").trim();
    const subject = (data.get("subject") || "").trim();
    const message = (data.get("message") || "").trim();

    // Basic validation
    if (!name || !email || !subject || !message) {
      showStatus("Please fill in all fields before sending.", "error");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus("Please enter a valid email address.", "error");
      return;
    }

    const body =
      message +
      "\n\n---\nFrom: " + name +
      "\nReply-to: " + email;

    window.location.href =
      "mailto:zartounisalma1@gmail.com" +
      "?subject=" + encodeURIComponent(subject) +
      "&body="    + encodeURIComponent(body);

    showStatus(
      "Your email client should open now. If it did not, write directly to zartounisalma1@gmail.com.",
      "success"
    );
  });
}

function showStatus(message, type) {
  if (!formStatus) return;
  formStatus.textContent = message;
  formStatus.style.color = type === "error" ? "var(--danger)" : "var(--turquoise)";
}

/* ---------- 7. Footer year ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- 8. Language switching ---------- */

var langBtn  = document.getElementById("langToggle");
var langOpts = langBtn ? langBtn.querySelectorAll(".lang-opt") : [];

// Rich-HTML translations for elements that contain markup (data-i18n key)
var i18nHTML = {
  "about-title": {
    en: "Learning from data,<br>building with purpose",
    fr: "Apprendre des données,<br>construire avec sens"
  },
  "about-p1": {
    en: "I hold a <strong>Bachelor\u2019s Degree in Data Science and Intelligent Systems</strong> and a <strong>Higher Technician Certificate (BTS) in Information Systems Development</strong>. This academic path bridges two disciplines I am passionate about: understanding data deeply and engineering software that works.",
    fr: "Je suis titulaire d\u2019une <strong>Licence en Science des Donn\u00e9es et Syst\u00e8mes Intelligents</strong> et d\u2019un <strong>Brevet de Technicien Sup\u00e9rieur (BTS) en D\u00e9veloppement des Syst\u00e8mes d\u2019Information</strong>. Ce parcours acad\u00e9mique relie deux disciplines qui me passionnent\u00a0: comprendre les donn\u00e9es en profondeur et concevoir des logiciels performants."
  }
};

// Copyright line translations (uses the year span already in place)
var copyrightText = {
  en: " Salma Zartouni. All rights reserved.",
  fr: " Salma Zartouni. Tous droits r\u00e9serv\u00e9s."
};

// Active language — read from localStorage, default EN
var activeLang = localStorage.getItem("sz-lang") || "en";

function applyLang(lang) {
  activeLang = lang;
  localStorage.setItem("sz-lang", lang);

  // 1. Update <html lang>
  document.documentElement.lang = lang;

  // 2. Swap all plain-text elements (data-en / data-fr, no child elements)
  document.querySelectorAll("[data-en], [data-fr]").forEach(function (el) {
    // Skip elements that contain child elements — handled below or not needed
    if (el.children.length > 0) return;
    var val = el.getAttribute("data-" + lang);
    if (val !== null) el.textContent = val;
  });

  // 3. Swap rich-HTML blocks (data-i18n key)
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var key = el.getAttribute("data-i18n");
    if (i18nHTML[key] && i18nHTML[key][lang] !== undefined) {
      el.innerHTML = i18nHTML[key][lang];
    }
  });

  // 4. Swap input / textarea placeholders
  document.querySelectorAll("[data-" + lang + "-placeholder]").forEach(function (el) {
    var ph = el.getAttribute("data-" + lang + "-placeholder");
    if (ph !== null) el.setAttribute("placeholder", ph);
  });

  // 5. Update copyright (year span must stay intact)
  var yearSpan = document.getElementById("year");
  var cpEl     = document.getElementById("copyright-text");
  if (cpEl && yearSpan) {
    cpEl.innerHTML = "\u00a9 " + yearSpan.textContent + copyrightText[lang];
  }

  // 6. Update form validation messages language
  window._portfolioLang = lang;

  // 7. Highlight the active lang-opt button
  langOpts.forEach(function (btn) {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });
}

// Click handler — works on the whole pill or individual EN/FR spans
if (langBtn) {
  langBtn.addEventListener("click", function (e) {
    var clicked = e.target.closest(".lang-opt");
    if (clicked) {
      applyLang(clicked.getAttribute("data-lang"));
    } else {
      // Clicked the separator or pill background — toggle
      applyLang(activeLang === "en" ? "fr" : "en");
    }
  });
}

// Apply on page load (restores saved preference)
applyLang(activeLang);
