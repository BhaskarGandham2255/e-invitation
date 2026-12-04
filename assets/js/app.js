/* =========================================
   VUYALA CEREMONY
   Main Application JavaScript
========================================= */

"use strict";

let invitationData = null;
let countdownInterval = null;
let celebrationStarted = false;

/* 1. INITIALIZE APPLICATION */

document.addEventListener("DOMContentLoaded", initializeApp);

async function initializeApp() {
  try {
    const response = await fetch("data/invitation.json");

    if (!response.ok) {
      throw new Error("Unable to load invitation data.");
    }

    invitationData = await response.json();

    applyTheme();
    renderInvitation();
    initializeScrollAnimations();
    initializeCountdown();
  } catch (error) {
    console.error("Application initialization failed:", error);

    document.getElementById("invitation").innerHTML = `
            <div class="text-center p-5">
                <h2>Unable to load invitation</h2>
                <p>Please refresh the page.</p>
            </div>
        `;
  }
}

/* 2. APPLY THEME */

function applyTheme() {
  const theme = invitationData.theme;

  const root = document.documentElement;

  root.style.setProperty("--color-primary", theme.primary);
  root.style.setProperty("--color-secondary", theme.secondary);
  root.style.setProperty("--color-dark", theme.dark);
  root.style.setProperty("--color-background", theme.background);
  root.style.setProperty("--color-cream", theme.cream);
  root.style.setProperty("--color-peach", theme.peach);
}

/* 3. RENDER INVITATION */

function renderInvitation() {
  const hero = invitationData.hero;
  const baby = invitationData.baby;
  const invite = invitationData.invitation;
  const event = invitationData.event;
  const gallery = invitationData.gallery;
  const venue = invitationData.venue;
  const footer = invitationData.footer;

  const invitation = document.getElementById("invitation");

  invitation.innerHTML = `

  <!-- HERO WRAPPER -->
<div class="hero-wrapper">

    <!-- NAVIGATION -->

<nav class="main-navigation" aria-label="Main navigation">
    <!--<a href="#home" class="nav-brand">Vuyala Ceremony</a> -->

    <div class="nav-links">
        <a href="#home">Home</a>
        <!--<a href="#about">About</a> -->
        <a href="#event">Event</a>
        <a href="#gallery">Gallery</a>
        <a href="#venue">Venue</a>
    </div>
</nav>

        <!-- HERO SECTION -->

        <section class="hero-section" id="home">

            <div class="hero-content fade-in">

                <p class="hero-label">
                    ${escapeHTML(hero.label)}
                </p>

                <h1 class="hero-title">
                    ${escapeHTML(hero.title)}
                </h1>

                <p class="hero-subtitle">
                    ${escapeHTML(hero.subtitle)}
                </p>

                <div class="hero-image-wrapper">

                    <img
                        src="${escapeHTML(hero.image)}"
                        alt="Baby photograph"
                        class="hero-image"
                        onerror="this.style.display='none'"
                    >

                </div>

                <h2 class="hero-baby-name">
                    ${escapeHTML(hero.babyName)}
                </h2>

                <span class="hero-scroll">
                    ${escapeHTML(hero.scrollText)}
                </span>

            </div>

        </section>
</div>

        <!-- BABY SECTION -->

        <section class="section baby-section">

            <div class="section-container">

                <p class="section-label">
                    ${escapeHTML(baby.sectionLabel)}
                </p>

                <h2 class="section-title">
                    ${escapeHTML(baby.heading)}
                </h2>

                <h3 class="baby-name">
                    ${escapeHTML(hero.babyName)}
                </h3>

                <p class="baby-description">
                    ${escapeHTML(baby.description)}
                </p>

            </div>

        </section>


        <!-- INVITATION SECTION -->

        <section class="section invitation-section">

            <div class="section-container">

                <p class="section-label">
                    ${escapeHTML(invite.sectionLabel)}
                </p>

                <h2 class="section-title">
                    ${escapeHTML(invite.heading)}
                </h2>

                <div class="invitation-card">

                    <p class="invitation-message">
                        ${escapeHTML(invite.message)}
                    </p>

                    <div class="mt-4">

                        <p>${escapeHTML(invite.parents)}</p>

                        <h3 class="venue-name">
                            ${escapeHTML(invite.fatherName)}
                            & ${escapeHTML(invite.motherName)}
                        </h3>

                    </div>

                </div>

            </div>

        </section>


        <!-- EVENT SECTION -->

        <section class="section event-section" id="event">

            <div class="section-container">

                <p class="section-label">
                    ${escapeHTML(invitationData.event.sectionLabel)}
                </p>

                <h2 class="section-title">
                    ${escapeHTML(event.heading)}
                </h2>

                <div class="event-card">

                    <div class="event-item">

                        <h3>Celebration Date</h3>

                        <p>${formatDate(event.date)}</p>

                    </div>

                    <div class="event-item">

                        <h3>Time</h3>

                        <p>${escapeHTML(event.time)}</p>

                    </div>

                    <div class="event-item">

                        <h3>Venue</h3>

                        <p>${escapeHTML(event.venue)}</p>

                        <p>${escapeHTML(event.address)}</p>

                    </div>

                </div>

            </div>

        </section>


        <!-- COUNTDOWN SECTION -->

        ${
          invitationData.countdown.enabled
            ? `

        <section class="section countdown-section">

            <div class="section-container">

                <h2 class="section-title">
                    ${escapeHTML(invitationData.countdown.heading)}
                </h2>

                <div class="countdown" id="countdown">

                    <div class="countdown-box">
                        <span class="countdown-number" id="days">00</span>
                        <span class="countdown-label">Days</span>
                    </div>

                    <div class="countdown-box">
                        <span class="countdown-number" id="hours">00</span>
                        <span class="countdown-label">Hours</span>
                    </div>

                    <div class="countdown-box">
                        <span class="countdown-number" id="minutes">00</span>
                        <span class="countdown-label">Minutes</span>
                    </div>

                    <div class="countdown-box">
                        <span class="countdown-number" id="seconds">00</span>
                        <span class="countdown-label">Seconds</span>
                    </div>

                </div>

            </div>

        </section>

        `
            : ""
        }


        <!-- GALLERY SECTION -->

        ${
          gallery.enabled
            ? `

        <section class="section gallery-section" id="gallery">

            <div class="section-container">

                <p class="section-label">
                    ${escapeHTML(gallery.sectionLabel)}
                </p>

                <h2 class="section-title">
                    ${escapeHTML(gallery.heading)}
                </h2>

                <div class="gallery-grid">

                    ${gallery.images
                      .map(
                        (image, index) => `

                        <div class="gallery-item">

                            <img
                                src="${escapeHTML(image)}"
                                alt="Celebration memory ${index + 1}"
                                loading="lazy"
                            >

                        </div>

                    `,
                      )
                      .join("")}

                </div>

            </div>

        </section>

        `
            : ""
        }


        
        <!-- VENUE SECTION -->

        ${
          venue.enabled
            ? `

        <section class="section venue-section" id="venue">

            <div class="section-container">

                <p class="section-label">
                    ${escapeHTML(venue.sectionLabel)}
                </p>

                <h2 class="section-title">
                    ${escapeHTML(venue.heading)}
                </h2>

                <h3 class="venue-name">
                    ${escapeHTML(venue.name)}
                </h3>

                <p class="venue-address">
                    ${escapeHTML(venue.address)}
                </p>

                <div class="venue-map-wrapper">
                    <iframe
src="https://www.google.com/maps?q=${encodeURIComponent(venue.address)}&output=embed"                        width="100%"
                        height="350"
                        style="border:0;"
                        allowfullscreen=""
                        loading="lazy"
                        referrerpolicy="no-referrer-when-downgrade"
                        title="Google Map showing ${escapeHTML(venue.name)}"
                    ></iframe>
                </div>

                <a
                    href="${safeURL(venue.mapUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="map-button"
                >
                    ${escapeHTML(venue.buttonText)}
                </a>

            </div>

        </section>

        `
            : ""
        }



        <!-- WHATSAPP SECTION -->

        ${
          invitationData.contact.whatsappNumber
            ? `

        <section class="section text-center">

            <div class="section-container">

                <a
                    href="${getWhatsAppLink()}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="whatsapp-button"
                >
                    Share Your Wishes
                </a>

            </div>

        </section>

        `
            : ""
        }

        <!-- FOOTER SECTION -->

        <footer class="footer-section">

            <div class="section-container closing-message">

                <p class="closing-eyebrow">
                    WITH LOVE & BLESSINGS
                </p>

                <h2 class="footer-title">
                    ${escapeHTML(footer.heading)}
                </h2>

                <p class="footer-message">
                    ${escapeHTML(footer.message)}
                </p>

                <p class="closing-with-love">
                    With Love,
                </p>

                <h3 class="footer-family">
                    ${escapeHTML(footer.familyName)}
                </h3>

                <p class="closing-footer">
                    ${escapeHTML(footer.copyright)}
                </p>

            </div>

        </footer>
    `;
}

/* 4. ESCAPE HTML */

function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character],
  );
}

/* 5. VALIDATE EXTERNAL URLS */

function safeURL(value) {
  try {
    const url = new URL(value);

    if (url.protocol === "https:" || url.protocol === "http:") {
      return escapeHTML(url.href);
    }
  } catch (error) {
    console.warn("Invalid URL:", value);
  }

  return "#";
}

/* 6. FORMAT DATE */

function formatDate(dateValue) {
  const date = new Date(dateValue + "T12:00:00");

  if (Number.isNaN(date.getTime())) {
    return "Date to be announced";
  }

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/* 7. COUNTDOWN */

function initializeCountdown() {
  if (!invitationData.countdown.enabled) {
    return;
  }

  const eventDate = invitationData.event.date;
  const eventTime = invitationData.event.time;

  const match = eventTime.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);

  if (!match) {
    console.warn("Invalid event time format.");
    return;
  }

  let hour = Number(match[1]);
  const minute = Number(match[2]);
  const meridian = match[3].toUpperCase();

  if (hour < 1 || hour > 12 || minute > 59) {
    console.warn("Invalid event time.");
    return;
  }

  hour = hour % 12;

  if (meridian === "PM") {
    hour += 12;
  }

  const targetDate = new Date(
    `${eventDate}T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00+05:30`,
  );

  if (Number.isNaN(targetDate.getTime())) {
    console.warn("Invalid event date.");
    return;
  }

  updateCountdown(targetDate);

  countdownInterval = setInterval(() => {
    updateCountdown(targetDate);
  }, 1000);
}

/* 8. UPDATE COUNTDOWN */

function updateCountdown(targetDate) {
  const distance = targetDate.getTime() - Date.now();

  if (distance <= 0) {
    clearInterval(countdownInterval);

    updateElement("days", 0);
    updateElement("hours", 0);
    updateElement("minutes", 0);
    updateElement("seconds", 0);

    const countdown = document.getElementById("countdown");

    if (countdown && !document.getElementById("celebration-message")) {
      const message = document.createElement("h3");

      message.id = "celebration-message";
      message.className = "celebration-message";
      message.textContent = "Celebration Time! ❤️";

      countdown.insertAdjacentElement("afterend", message);
    }

    triggerCelebration();

    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  updateElement("days", days);
  updateElement("hours", hours);
  updateElement("minutes", minutes);
  updateElement("seconds", seconds);
}

function updateElement(id, value) {
  const element = document.getElementById(id);

  if (element) {
    element.textContent = String(value).padStart(2, "0");
  }
}

/* 9. CELEBRATION CONFETTI BLAST */

function triggerCelebration() {
  if (celebrationStarted) return;

  celebrationStarted = true;

  const overlay = document.createElement("div");
  overlay.className = "celebration-overlay";
  overlay.setAttribute("aria-hidden", "true");

  const colors = [
    "#d6b477",
    "#c99c68",
    "#9a7040",
    "#f4e2d5",
    "#fffaf2",
    "#e8c77e",
    "#ffffff",
  ];

  // Create party confetti
  for (let i = 0; i < 180; i++) {
    const piece = document.createElement("span");

    piece.className = "confetti-piece";

    const angle = Math.random() * Math.PI * 2;
    const distance = 200 + Math.random() * 450;

    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    piece.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];

    piece.style.setProperty("--x", `${x}px`);
    piece.style.setProperty("--y", `${y}px`);
    piece.style.setProperty("--fall", `${300 + Math.random() * 500}px`);
    piece.style.setProperty("--spin", `${Math.random() * 1440}deg`);
    piece.style.setProperty("--duration", `${3 + Math.random() * 2}s`);
    piece.style.setProperty("--delay", `${Math.random() * 0.25}s`);

    if (i % 4 === 0) {
      piece.classList.add("confetti-circle");
    }

    overlay.appendChild(piece);
  }

  document.body.appendChild(overlay);

  setTimeout(() => {
    overlay.remove();
    celebrationStarted = false;
  }, 6000);
}
/* 10. WHATSAPP LINK */

function getWhatsAppLink() {
  const contact = invitationData.contact;

  const number = contact.whatsappNumber.replace(/\D/g, "");

  const message = encodeURIComponent(contact.whatsappMessage);

  return `https://wa.me/${number}?text=${message}`;
}



/* 11. SUBTLE SCROLL REVEAL ANIMATIONS */

function initializeScrollAnimations() {
  const elements = document.querySelectorAll(
    ".section-container"
  );

  // Show everything if browser does not support IntersectionObserver
  if (!("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  elements.forEach((element) => {
    element.classList.add("reveal-on-scroll");
    observer.observe(element);
  });
}
