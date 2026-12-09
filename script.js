document.addEventListener("DOMContentLoaded", () => {
  // ========================================
  // READ MORE / READ LESS
  // ========================================

  const heroDescription = document.querySelector("#heroDescription");
  const readMoreBtn = document.querySelector("#readMoreBtn");

  if (heroDescription && readMoreBtn) {
    const readMoreIcon = readMoreBtn.querySelector("i");

    readMoreBtn.addEventListener("click", () => {
      const isExpanded = heroDescription.classList.contains("expanded");

      if (isExpanded) {
        heroDescription.classList.remove("expanded");
        heroDescription.classList.add("collapsed");

        readMoreBtn.firstChild.textContent = "Read more ";

        readMoreIcon?.classList.remove("fa-arrow-up");
        readMoreIcon?.classList.add("fa-arrow-down");
      } else {
        heroDescription.classList.remove("collapsed");
        heroDescription.classList.add("expanded");

        readMoreBtn.firstChild.textContent = "Read less ";

        readMoreIcon?.classList.remove("fa-arrow-down");
        readMoreIcon?.classList.add("fa-arrow-up");
      }
    });
  }

  // ========================================
  // MOBILE NAVIGATION
  // ========================================

  const menuBtn = document.querySelector(".header__menu-toggle");
  const nav = document.querySelector(".navigation");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      menuBtn.classList.toggle("active");
      nav.classList.toggle("active");
    });
  }

  // ========================================
  // JOURNEY SLIDER
  // ========================================

  const journeySlider = document.querySelector(".journey__slider");
  const journeyTrack = document.querySelector(".journey__track");
  const journeyCards = Array.from(document.querySelectorAll(".journey-card"));

  const previousButton = document.querySelector(".journey__button--prev");
  const nextButton = document.querySelector(".journey__button--next");

  if (
    journeySlider &&
    journeyTrack &&
    journeyCards.length &&
    previousButton &&
    nextButton
  ) {
    let currentSlide = 0;

    function getSliderValues() {
      const cardWidth = journeyCards[0].offsetWidth;
      const gap = parseFloat(window.getComputedStyle(journeyTrack).gap) || 0;

      const cardStep = cardWidth + gap;

      const visibleCards = Math.max(
        1,
        Math.floor(journeySlider.clientWidth / cardStep),
      );

      const maxSlide = Math.max(0, journeyCards.length - visibleCards);

      return { cardStep, maxSlide };
    }

    function updateJourneySlider() {
      const { cardStep, maxSlide } = getSliderValues();

      currentSlide = Math.min(currentSlide, maxSlide);

      journeyTrack.style.transform = `translateX(-${currentSlide * cardStep}px)`;

      previousButton.disabled = currentSlide === 0;
      nextButton.disabled = currentSlide === maxSlide;
    }

    nextButton.addEventListener("click", () => {
      const { maxSlide } = getSliderValues();

      if (currentSlide < maxSlide) {
        currentSlide++;
        updateJourneySlider();
      }
    });

    previousButton.addEventListener("click", () => {
      if (currentSlide > 0) {
        currentSlide--;
        updateJourneySlider();
      }
    });

    window.addEventListener("resize", updateJourneySlider);

    updateJourneySlider();

    // TOUCH / SWIPE

    let touchStartX = 0;
    let touchStartY = 0;

    journeySlider.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
      },
      { passive: true },
    );

    journeySlider.addEventListener(
      "touchend",
      (event) => {
        const touchEndX = event.changedTouches[0].clientX;
        const touchEndY = event.changedTouches[0].clientY;

        const horizontalDistance = touchEndX - touchStartX;
        const verticalDistance = touchEndY - touchStartY;

        const swipeThreshold = 50;

        const isHorizontalSwipe =
          Math.abs(horizontalDistance) > swipeThreshold &&
          Math.abs(horizontalDistance) > Math.abs(verticalDistance);

        if (!isHorizontalSwipe) return;

        if (horizontalDistance < 0) {
          nextButton.click();
        } else {
          previousButton.click();
        }
      },
      { passive: true },
    );
  }

  // ========================================
  // SMOOTH SCROLL
  // ========================================

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  });

  // ========================================
  // CONTACT MODAL ELEMENTS
  // ========================================

  const contactModal = document.querySelector(".contact-modal");
  const contactClose = document.querySelector(".contact-modal__close");

  const serviceInput = document.querySelector("#service");
  const messageInput = document.querySelector("#message");

  const contactForm = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");

  const contactSubmitButton = document.querySelector(
    "#contact-form button[type='submit']",
  );

  // ========================================
  // OPEN / CLOSE MODAL
  // ========================================

  function openContactModal() {
    if (!contactModal) return;

    contactModal.classList.add("contact-modal--is-open");
    document.body.style.overflow = "hidden";
  }

  function closeContactModal() {
    if (!contactModal) return;

    contactModal.classList.remove("contact-modal--is-open");
    document.body.style.overflow = "";
  }

  if (contactClose) {
    contactClose.addEventListener("click", closeContactModal);
  }

  // Close when clicking the backdrop
  if (contactModal) {
    contactModal.addEventListener("click", (event) => {
      if (event.target === contactModal) {
        closeContactModal();
      }
    });
  }

  // Close with Escape
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      contactModal?.classList.contains("contact-modal--is-open")
    ) {
      closeContactModal();
    }
  });

  // ========================================
  // RESET FORM BUTTON
  // ========================================

  function resetSubmitButton() {
    if (contactSubmitButton) {
      contactSubmitButton.textContent = "Send Message";
    }
  }

  // ========================================
  // CONTACT TRIGGERS
  // ========================================

  const contactTriggers = document.querySelectorAll(".contact-trigger");

  contactTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();

      if (!serviceInput || !messageInput) return;

      const service = trigger.dataset.service || "";

      serviceInput.value = service;

      messageInput.value =
        `Hello, I am interested in ${service}. ` +
        `I would like to receive more information.`;

      resetSubmitButton();
      openContactModal();
    });
  });

  // ========================================
  // ONLINE THERAPY
  // ========================================

  const onlineBookingTriggers = document.querySelectorAll(
    ".online-booking__trigger",
  );

  onlineBookingTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();

      const card = trigger.closest(".therapy-card_online");

      if (!card || !serviceInput || !messageInput) return;

      const service = card.dataset.service || "";
      const duration = card.dataset.duration || "";
      const session = card.dataset.session || "";

      serviceInput.value = service;

      messageInput.value =
        `Hello, I am interested in an online ${service} session.\n\n` +
        `Session: ${session}\n` +
        `Duration: ${duration} min\n\n` +
        `I would like to send a request for an online session.`;

      if (contactSubmitButton) {
        contactSubmitButton.textContent = "Request Online Session";
      }

      openContactModal();
    });
  });

  // ========================================
  // BOOKING FROM THERAPY CARDS
  // ========================================

  const bookingTriggers = document.querySelectorAll(".booking-trigger");

  bookingTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();

      const card = trigger.closest(".therapy-card, .therapy-card_online");

      if (!card || !serviceInput || !messageInput) return;

      // SERVICE

      const service =
        card.dataset.service ||
        card.querySelector(".therapy-card__title")?.textContent.trim() ||
        "";

      // SELECTED SESSION

      const selectedSession = card.querySelector(".session-card input:checked");

      const sessionCard = selectedSession
        ? selectedSession.closest(".session-card")
        : card.querySelector(".session-card");

      // DURATION

      const duration =
        card.dataset.duration ||
        sessionCard
          ?.querySelector(".session-card__duration")
          ?.textContent.trim() ||
        "";

      // SESSION NAME

      const session =
        card.dataset.session ||
        sessionCard?.querySelector(".session-card__name")?.textContent.trim() ||
        "";

      // POPULATE FORM

      serviceInput.value = service;

      messageInput.value =
        `Hello, I am interested in ${service}. ` +
        `I would like to book this session.\n\n` +
        `Session: ${session}\n` +
        `Duration: ${duration}`;

      resetSubmitButton();
      openContactModal();
    });
  });

  // ========================================
  // EMAILJS
  // ========================================

  if (typeof emailjs !== "undefined" && contactForm) {
    emailjs.init({
      publicKey: "C9lKxIcMlLcPw7Qyq",
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (formStatus) {
        formStatus.textContent = "Sending...";
        formStatus.className = "form-status";
      }

      if (contactSubmitButton) {
        contactSubmitButton.disabled = true;
      }

      emailjs
        .sendForm("service_ezhob2u", "template_t0s1jyi", contactForm)

        .then(() => {
          if (formStatus) {
            formStatus.textContent = "Your message has been sent successfully.";

            formStatus.classList.add("success");
          }

          contactForm.reset();

          resetSubmitButton();
        })

        .catch((error) => {
          console.error("EmailJS error:", error);

          if (formStatus) {
            formStatus.textContent = "Something went wrong. Please try again.";

            formStatus.classList.add("error");
          }
        })

        .finally(() => {
          if (contactSubmitButton) {
            contactSubmitButton.disabled = false;
          }
        });
    });
  } else if (contactForm) {
    console.error("EmailJS library not loaded.");
  }

  // ========================================
  // HEADER HIDE ON SCROLL
  // ========================================

  const header = document.querySelector("header");

  if (header) {
    let lastScrollY = window.scrollY;

    window.addEventListener("scroll", () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 500) {
        // Scroll down → hide
        header.classList.add("header-hidden");
      } else {
        // Scroll up → show
        header.classList.remove("header-hidden");
      }

      lastScrollY = currentScrollY;
    });
  }
});
