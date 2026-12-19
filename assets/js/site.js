/**
 * Shared client-side interactivity for Dr. Parichaya Bera — Paediatrics & Neonatology (India Replica)
 * - Mobile nav drawer
 * - Active nav highlighting
 * - Dismissible localization confirmation notice
 * - Pay Now virtual-consult modal (with honest gateway hook)
 * - Smart Chat launcher (Voiceflow loader or fallback info modal)
 * - Multi-step Appointment Booking form (India: +91, PIN, States/UTs, IST)
 */
(function () {
  "use strict";

  const cfg = window.SITE_CONFIG || {};

  // 1. Mobile navigation drawer
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const drawer = document.querySelector("[data-mobile-drawer]");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        drawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
    });
  }

  // 2. Active nav link highlighting
  const currentPath = window.location.pathname.replace(/index\.html$/, "").replace(/\/+$/, "") || "/";
  document.querySelectorAll("[data-nav-link]").forEach((a) => {
    const href = (a.getAttribute("href") || "").replace(/index\.html$/, "").replace(/\/+$/, "") || "/";
    if (href === currentPath) a.classList.add("is-active");
  });

  // 3. Localization confirmation banner dismiss
  const banner = document.querySelector("[data-localization-banner]");
  const dismissBtn = document.querySelector("[data-dismiss-banner]");
  if (banner && dismissBtn) {
    if (sessionStorage.getItem("in_loc_banner_dismissed") === "1") {
      banner.classList.add("is-hidden");
    }
    dismissBtn.addEventListener("click", () => {
      banner.classList.add("is-hidden");
      sessionStorage.setItem("in_loc_banner_dismissed", "1");
    });
  }

  // 4. Generic modal helpers
  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.add("is-open");
    m.setAttribute("aria-hidden", "false");
    const close = m.querySelector("[data-modal-close]");
    if (close) close.focus();
  }
  function closeModal(m) {
    if (!m) return;
    m.classList.remove("is-open");
    m.setAttribute("aria-hidden", "true");
  }
  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-open-modal")));
  });
  document.querySelectorAll("[data-modal-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.closest(".modal-backdrop")));
  });
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop.is-open").forEach(closeModal);
    }
  });

  // 5. Pay Now modal status hydration
  const payActionBtn = document.querySelector("[data-pay-proceed]");
  const payStatus = document.querySelector("[data-pay-status]");
  if (payActionBtn) {
    payActionBtn.addEventListener("click", () => {
      if (cfg.payment && cfg.payment.enabled && cfg.payment.checkoutUrl) {
        window.location.href = cfg.payment.checkoutUrl;
        return;
      }
      if (payStatus) {
        payStatus.hidden = false;
        payStatus.textContent = "Coming Soon — Online payment via UPI for virtual consultations will be available shortly.";
      }
    });
  }

  // 6. Smart Chat launcher (Voiceflow preserved with fallback)
  let vfLoaded = false;
  document.querySelectorAll("[data-open-chat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (cfg.chat && cfg.chat.voiceflowEnabled && cfg.chat.voiceflowProjectId) {
        if (!vfLoaded) {
          vfLoaded = true;
          const s = document.createElement("script");
          s.src = "https://cdn.voiceflow.com/widget-next/bundle.mjs";
          s.type = "text/javascript";
          s.onload = () => {
            if (window.voiceflow && window.voiceflow.chat) {
              window.voiceflow.chat.load({
                verify: { projectID: cfg.chat.voiceflowProjectId },
                url: "https://general-runtime.voiceflow.com",
                versionID: "production",
                voice: { url: "https://runtime-api.voiceflow.com" }
              });
              setTimeout(() => {
                if (window.voiceflow && window.voiceflow.chat.open) {
                  window.voiceflow.chat.open();
                }
              }, 800);
            }
          };
          s.onerror = () => openModal("chat-modal");
          document.body.appendChild(s);
        } else if (window.voiceflow && window.voiceflow.chat && window.voiceflow.chat.open) {
          window.voiceflow.chat.open();
        } else {
          openModal("chat-modal");
        }
      } else {
        openModal("chat-modal");
      }
    });
  });

  // 7. Wire WhatsApp floating link from config
  document.querySelectorAll("[data-whatsapp-link]").forEach((a) => {
    const num = (cfg.contact && cfg.contact.primaryWhatsAppNumber) || "";
    if (num) {
      a.href = "https://api.whatsapp.com/send?phone=" + encodeURIComponent(num);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    } else {
      a.href = "/contact/";
      a.title = "Confirm Indian +91 WhatsApp number in assets/js/site-config.js";
    }
  });

  // 8. Multi-step Appointment Booking Form (India localized)
  const bookingForm = document.querySelector("[data-booking-form]");
  if (bookingForm) {
    const step1 = bookingForm.querySelector('[data-step="1"]');
    const step2 = bookingForm.querySelector('[data-step="2"]');
    const stepSuccess = bookingForm.querySelector('[data-step="success"]');
    const pill1 = document.querySelector('[data-step-pill="1"]');
    const pill2 = document.querySelector('[data-step-pill="2"]');
    const dateInput = bookingForm.querySelector("#bk-date");
    const slotInput = bookingForm.querySelector("#bk-time");
    const slotGrid = bookingForm.querySelector("[data-slot-grid]");
    const step1Error = bookingForm.querySelector("[data-step1-error]");
    const submitError = bookingForm.querySelector("[data-submit-error]");
    const nextBtn = bookingForm.querySelector("[data-next-step]");
    const backBtn = bookingForm.querySelector("[data-prev-step]");
    const submitBtn = bookingForm.querySelector("[data-submit-booking]");
    const insuranceBlock = bookingForm.querySelector("[data-insurance-fields]");
    const stateSelect = bookingForm.querySelector("#bk-state");
    const locationSelect = bookingForm.querySelector("#bk-location");

    // Populate Indian States & UTs
    if (stateSelect && Array.isArray(cfg.indianStates)) {
      cfg.indianStates.forEach((st) => {
        const opt = document.createElement("option");
        opt.value = st;
        opt.textContent = st;
        stateSelect.appendChild(opt);
      });
    }

    // Populate clinic locations from config
    if (locationSelect && Array.isArray(cfg.locations)) {
      cfg.locations.forEach((loc) => {
        const opt = document.createElement("option");
        opt.value = loc.id;
        opt.textContent = loc.name + " — " + loc.addressLine;
        locationSelect.appendChild(opt);
      });
    }

    // Set min date to today in Asia/Kolkata (IST)
    if (dateInput) {
      const istToday = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).format(new Date());
      dateInput.min = istToday;
      dateInput.value = istToday;
    }

    // Generate IST consultation slots
    const istSlots = [
      "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
      "12:00 PM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM",
      "04:30 PM", "05:00 PM", "05:30 PM"
    ];
    if (slotGrid && slotInput) {
      istSlots.forEach((label) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "slot-btn";
        b.textContent = label;
        b.addEventListener("click", () => {
          slotGrid.querySelectorAll(".slot-btn").forEach((x) => x.classList.remove("is-selected"));
          b.classList.add("is-selected");
          slotInput.value = label;
          if (step1Error) step1Error.hidden = true;
        });
        slotGrid.appendChild(b);
      });
    }

    // Show/hide Health Insurance / TPA fields
    bookingForm.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        if (!insuranceBlock) return;
        const show = radio.value === "Health Insurance / TPA" && radio.checked;
        insuranceBlock.classList.toggle("is-visible", show);
      });
    });

    const step1ClinicWrap = bookingForm.querySelector("[data-step1-clinic-wrap]");
    const step1Clinic = bookingForm.querySelector("#bk-step1-clinic");
    bookingForm.querySelectorAll('input[name="consultType"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        const isOnline = radio.value === "Online Consultation" && radio.checked;
        if (step1ClinicWrap) step1ClinicWrap.style.display = isOnline ? "none" : "flex";
        if (isOnline && step1Clinic) step1Clinic.value = "";
        if (step1Error) step1Error.hidden = true;
      });
    });

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const consultType = bookingForm.querySelector('input[name="consultType"]:checked')?.value || "In-Clinic Visit";
        const chosenClinic = step1Clinic ? step1Clinic.value : "";
        if (!dateInput.value || !slotInput.value) {
          if (step1Error) {
            step1Error.hidden = false;
            step1Error.textContent = "Please select both a preferred date and an IST consultation time slot.";
          }
          return;
        }
        if (consultType === "In-Clinic Visit" && step1Clinic && !chosenClinic) {
          if (step1Error) {
            step1Error.hidden = false;
            step1Error.textContent = "Please choose a clinic location for your in-clinic visit, or select Online Booking.";
          }
          return;
        }
        step1.classList.remove("is-active");
        step2.classList.add("is-active");
        pill1.classList.remove("is-active");
        pill1.classList.add("is-done");
        pill2.classList.add("is-active");
        const summary = bookingForm.querySelector("[data-slot-summary]");
        if (summary) {
          summary.textContent = consultType === "Online Consultation"
            ? `Online Consultation (Virtual) · ${dateInput.value} at ${slotInput.value} IST (Asia/Kolkata)`
            : `${chosenClinic} · ${dateInput.value} at ${slotInput.value} IST (Asia/Kolkata)`;
        }
      });
    }

    const backBtns = bookingForm.querySelectorAll("[data-prev-step]");
    backBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        step2.classList.remove("is-active");
        step1.classList.add("is-active");
        pill2.classList.remove("is-active");
        pill1.classList.remove("is-done");
        pill1.classList.add("is-active");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    bookingForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (submitError) submitError.hidden = true;

      const phone = (bookingForm.querySelector("#bk-phone")?.value || "").replace(/\s|-/g, "");
      const pin = (bookingForm.querySelector("#bk-pin")?.value || "").trim();
      const dob = bookingForm.querySelector("#bk-dob")?.value || "";
      const email = (bookingForm.querySelector("#bk-email")?.value || "").trim();
      const first = (bookingForm.querySelector("#bk-first")?.value || "").trim();
      const last = (bookingForm.querySelector("#bk-last")?.value || "").trim();

      const errors = [];
      if (!first || !last) errors.push("First name and last name are required.");
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Enter a valid email address.");
      if (!/^[6-9]\d{9}$/.test(phone)) errors.push("Enter a valid 10-digit Indian mobile number (without +91).");
      if (pin && !/^[1-9]\d{5}$/.test(pin)) errors.push("Enter a valid 6-digit Indian PIN code.");
      if (!dob) errors.push("Date of birth is required.");

      if (errors.length) {
        if (submitError) {
          submitError.hidden = false;
          submitError.textContent = errors.join(" ");
        }
        return;
      }

      const consultType = bookingForm.querySelector('input[name="consultType"]:checked')?.value || "In-Clinic Visit";
      const chosenClinic = step1Clinic ? step1Clinic.value : "";

      const payload = {
        consultType,
        clinic: consultType === "Online Consultation" ? "" : chosenClinic,
        date: dateInput.value,
        timeIST: slotInput.value,
        timeZone: "Asia/Kolkata",
        firstName: first,
        lastName: last,
        email,
        phone: "+91" + phone,
        address: (bookingForm.querySelector("#bk-address")?.value || "").trim(),
        city: (bookingForm.querySelector("#bk-city")?.value || "").trim(),
        state: stateSelect?.value || "",
        pinCode: pin,
        location: locationSelect?.value || "",
        govtIdOptional: (bookingForm.querySelector("#bk-id")?.value || "").trim(),
        dob,
        paymentMethod: bookingForm.querySelector('input[name="paymentMethod"]:checked')?.value || "Cash / UPI",
        insurerName: (bookingForm.querySelector("#bk-insurer")?.value || "").trim(),
        insurancePlan: (bookingForm.querySelector("#bk-plan")?.value || "").trim(),
        policyNumber: (bookingForm.querySelector("#bk-policy")?.value || "").trim(),
        reason: (bookingForm.querySelector("#bk-reason")?.value || "").trim(),
        referralSource: bookingForm.querySelector("#bk-source")?.value || "",
        marketingConsent: bookingForm.querySelector('input[name="marketingConsent"]:checked')?.value || "no"
      };

      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting...";

      try {
        let bookingRef = "";
        if (cfg.booking && cfg.booking.submitEndpoint) {
          const resp = await fetch(cfg.booking.submitEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          const data = await resp.json().catch(() => ({}));
          if (!resp.ok) throw new Error(data.error || ("Booking server returned " + resp.status));
          bookingRef = data.bookingRef || "";
        } else {
          sessionStorage.setItem("last_booking_preview", JSON.stringify(payload));
        }

        step2.classList.remove("is-active");
        stepSuccess.classList.add("is-active");
        pill2.classList.remove("is-active");
        pill2.classList.add("is-done");
        const confText = bookingForm.querySelector("[data-confirmation-details]");
        if (confText) {
          confText.textContent =
            (bookingRef ? `Booking Ref: ${bookingRef} · ` : "") +
            `${payload.firstName} ${payload.lastName} · ${payload.consultType}` +
            (payload.clinic ? ` (${payload.clinic})` : "") +
            ` · ${payload.date} at ${payload.timeIST} IST · ${payload.phone}`;
        }
      } catch (err) {
        if (submitError) {
          submitError.hidden = false;
          submitError.textContent = "Could not submit your booking right now. Please try again or contact reception.";
        }
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit";
      }
    });
  }

  // 9. Scroll-triggered entrance animations (matching original Wix motion-fadeIn / revealIn)
  const revealTargets = document.querySelectorAll(
    ".section .section-title, .section .info-card, .section .service-card, .section .contact-card, .section .split-media"
  );
  if (revealTargets.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((el, idx) => {
      el.classList.add("reveal-on-scroll");
      el.style.transitionDelay = `${(idx % 3) * 80}ms`;
      io.observe(el);
    });
  }

  // 10. Count-Up Numbers (triggers once when visible)
  const counters = document.querySelectorAll("[data-count-target]");
  if (counters.length && "IntersectionObserver" in window) {
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          cio.unobserve(el);
          const target = parseFloat(el.getAttribute("data-count-target"));
          const decimals = parseInt(el.getAttribute("data-count-decimals") || "0", 10);
          const suffix = el.getAttribute("data-count-suffix") || "";
          const dur = 1100;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = (target * eased).toFixed(decimals) + suffix;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => cio.observe(c));
  }

  // 11. Instant Form Validation Ticks on /bookings/
  const tickRules = [
    ["#bk-first", (v) => v.trim().length >= 2],
    ["#bk-last", (v) => v.trim().length >= 1],
    ["#bk-phone", (v) => /^[6-9]\d{9}$/.test(v.replace(/\s|-/g, ""))],
    ["#bk-pin", (v) => v.trim() === "" ? false : /^[1-9]\d{5}$/.test(v.trim())],
    ["#bk-email", (v) => v.trim() === "" ? false : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())]
  ];
  tickRules.forEach(([sel, check]) => {
    const input = document.querySelector(sel);
    if (!input || !input.parentNode) return;
    const wrap = document.createElement("div");
    wrap.className = "input-tick-wrap";
    input.parentNode.insertBefore(wrap, input);
    wrap.appendChild(input);
    const badge = document.createElement("span");
    badge.className = "form-tick";
    badge.setAttribute("aria-hidden", "true");
    badge.textContent = "✓";
    wrap.appendChild(badge);
    const update = () => wrap.classList.toggle("is-valid", check(input.value));
    input.addEventListener("input", update);
    input.addEventListener("blur", update);
  });

  // 12. Mobile Sticky Book Bar (hidden on /bookings/)
  if (!window.location.pathname.startsWith("/bookings")) {
    const bar = document.createElement("div");
    bar.className = "sticky-book-bar";
    bar.setAttribute("aria-label", "Quick booking bar");
    bar.innerHTML = `<a class="sticky-call" href="tel:+917439904491">Call Now</a><a class="sticky-book" href="/bookings/">Book Appointment</a>`;
    document.body.appendChild(bar);
    document.body.classList.add("has-sticky-bar");
  }
})();
