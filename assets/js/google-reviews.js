/**
 * Dr. Parichaya Bera — Floating Book Now + Expandable Google Reviews Widget
 * Real verified reviews sourced directly from user-supplied Google listing:
 *   4.9 stars · 111 Google reviews
 */
(function () {
  "use strict";

  const REVIEWS = [
    { name: "Arnab Saha", meta: "Local Guide · Edited 9 months ago", text: "Not only is he a superb doctor but he is just a phone call or WhatsApp away to answer all your queries. The reassurance that we get from him is unparalleled. His humbleness, availability and treatment sets him apart from other renowned paediatricians. Will recommend him 100%." },
    { name: "Anand Shah", meta: "5 months ago", text: "He is a very good doctor, his behavior is very nice and he looks after the patient very well, may God always help him as he helps the patients, thank you sir.", reply: "Thank you" },
    { name: "SAYANTAN GHOSH", meta: "Local Guide · 7 months ago", text: "He is very knowledgeable and polite doctor. One can approach easily and can discuss health issues about their child. Highly recommended doctor." },
    { name: "ANANYA TEWARI", meta: "Local Guide · a year ago", text: "We’ve been seeing Dr. Parichay Bera since moving to India in December 2023, when our daughter was 2 years old. He has been incredibly supportive during this transition—always available in emergencies and attentive to her health.", reply: "Thank you 😊" },
    { name: "Hariom Rawat", meta: "a year ago", text: "Dear Dr. Parichay Bera Sir, We are immensely grateful for your exceptional care and dedication in nurturing our preterm twin babies, born in January 2025, at just 6.5 months.", reply: "It was a wonderful journey with lots of ups and downs. As parents you did a fantastic job. Thank you so much." },
    { name: "Debabrata Dutta", meta: "a year ago", text: "Dr. Parichaya Bera is a fantastic doctor. He took the time to listen to my concerns and explained everything in a way that I could easily understand. His bedside manner is excellent, and I always feel comfortable and at ease when I see him. His diagnostic and medication is very impressive.", reply: "Thank you so much 😊" },
    { name: "ariya basistha", meta: "Local Guide · a year ago", text: "Dr. Parichay Bera has been absolutely amazing with our little one! From sniffles to vaccines, he’s handled everything with such gentle care (and zero toddler tears!). He’s even been there for us in last-minute situations.", reply: "Thank you so much 😊" },
    { name: "Pipasa Kundu", meta: "2 years ago", text: "In September 2022, I had to admit my daughter under Dr. Parichaya Bera. At the very beginning it was very difficult for us to keep my daughter in that environment where apart from excellent doctor skill, he handled this situation very well.", reply: "Thank you so much madam 🙏" },
    { name: "Rumita Saha", meta: "Local Guide · 11 months ago", text: "Thank you for being more than a doctor — a healer, a guide, and a constant reassurance for both child and parent. Your patience, kindness, and care make all the difference in a child’s healing journey." },
    { name: "Rupnath Das", meta: "3 years ago", text: "Dr Parichaya Bera is one of the best pediatrician so far we came across for our five years son. He is very honest, humble and most importantly available at all time.", reply: "Thank you so much 🙏" },
    { name: "Subhabrata Bera", meta: "3 years ago", text: "In May 2023 I had to admit my 1 year old son due to high fever and other issues under Dr. Parichaya Bera. He is not only an excellent doctor, he is simple, good human being, sober, friendly approach with smiling face.", reply: "Thank you so much 🙏" },
    { name: "Rubina Arshi", meta: "a year ago", text: "Dr parichaya Bera is not only a skilled professional but also compassionate... We have never had any issues getting our kids in when they need to see him and I have always felt very confident in his care.", reply: "Thank you Madam" },
    { name: "Tamoghna Bhattacheryya", meta: "a year ago", text: "We have been visiting Dr Parichay Bera from Day 7 of my new born baby. He is extremely good. Always available on phone and whatsapp. Highly recommend him.", reply: "Thank you madam 😊" },
    { name: "Swarnendu Kundu", meta: "3 years ago", text: "Dr. Parichaya sir is one of the kindest professionals I’ve ever met. After birth of our baby from the first day he is treating & taking care of her. Highly recommended.", reply: "Thank you so much for your kind words" },
    { name: "Sampa Bera", meta: "Local Guide · 4 years ago", text: "Excellent physician. Very caring and personable. He takes special time with his patients and remembers what matters. Thank you so much for being more than just a trusted doctor.", reply: "Thank you so much for your wonderful words maam" },
    { name: "Shrabasti Banerjee", meta: "3 years ago", text: "Dr Parichaya Bera as a child specialist is next to God of our child. He is very caring and personable, attentive, cooperative and responsible doctor. Highly recommending him for your kids too.", reply: "Thank you so much madam" },
    { name: "Subhadwip Saha", meta: "Local Guide · 2 years ago", text: "One of the most experienced Doctor I have ever seen. Very polite. Dr. Bera answered all my questions with interest. Thank you so much.", reply: "Thank you sir 🙏" },
    { name: "CHANDRA KANT KUMAR", meta: "3 years ago", text: "It was our 1st visit to Dr. Bera for coughing problem of our 2 years old daughter. Unlike other docs, he took ample time to go through the problem and made us feel relaxed. May God bless him.", reply: "Thank you so much sir 🙏" },
    { name: "Dr. Soumadip Panda", meta: "4 years ago", text: "There are many skilled pediatricians across the city, but humble behavior & humane touch make Dr. Parichaya Bera stand out among the rest. I strongly recommend him.", reply: "Thank u 😊" },
    { name: "Bidesh Jana", meta: "a year ago", text: "Dr. Parichaya Bera is an excellent child specialist—caring, patient, and great with kids. Highly recommend to all parents!", reply: "Thank you 😊" },
    { name: "Shinjan Saha", meta: "Local Guide · 3 years ago", text: "Very nice doctor. Looking after my child since he was 2 weeks. Listens to the problems patiently and solves with least number of medicines. Very easily approachable anytime on phone. Highly recommended.", reply: "Thank you so much sir" },
    { name: "Minakshi Nag", meta: "a year ago", text: "Dr. Parichaya Bera is a very kind and caring doctor. He listens carefully and explains everything in a way that’s easy to understand.", reply: "Thank you madam 😊🙏" },
    { name: "bijay das", meta: "2 years ago", text: "Extremely friendly… and since I am from the same field I would definitely accept that he is extremely sincere and meticulous in his work.", reply: "Thank you so much doctor 🙏" }
  ];

  const COLORS = ["#2e7d32", "#1565c0", "#6a1b9a", "#c62828", "#00695c", "#ef6c00", "#455a64"];

  function initials(name) {
    return name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("");
  }

  const G_SVG = `<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.8-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z"/><path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.2C.4 8.2 0 10.1 0 12s.4 3.8 1.2 5.4l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.6l4 3.1c1-2.9 3.6-4.9 6.8-4.9z"/></svg>`;

  // Inject floating Book Now + Google Review badge
  const dock = document.createElement("div");
  dock.className = "floating-actions";
  dock.setAttribute("aria-label", "Book appointment and Google reviews");
  dock.innerHTML = `
    <a class="fab-book-now" href="/bookings/" aria-label="Book Now">Book Now</a>
    <button type="button" class="g-review-fab" id="open-g-reviews" aria-haspopup="dialog" aria-expanded="false" aria-controls="g-reviews-drawer">
      <span class="g-review-icon">${G_SVG}</span>
      <span class="g-review-meta">
        <span class="g-review-score"><strong>4.9</strong> <span class="g-stars" aria-label="4.9 out of 5 stars">★★★★★</span></span>
        <span class="g-review-count">111 REVIEWS</span>
      </span>
    </button>
  `;
  document.body.appendChild(dock);

  // Inject right-side expandable reviews drawer
  const backdrop = document.createElement("div");
  backdrop.className = "g-drawer-backdrop";
  backdrop.id = "g-reviews-backdrop";
  backdrop.hidden = true;

  const drawer = document.createElement("aside");
  drawer.className = "g-reviews-drawer";
  drawer.id = "g-reviews-drawer";
  drawer.setAttribute("role", "dialog");
  drawer.setAttribute("aria-modal", "true");
  drawer.setAttribute("aria-label", "Google Reviews for Dr. Parichaya Bera");
  drawer.hidden = true;

  const listHtml = REVIEWS.map((r, i) => `
    <article class="g-review-item">
      <div class="g-review-item-head">
        <div class="g-avatar" style="background:${COLORS[i % COLORS.length]}">${initials(r.name)}</div>
        <div style="flex:1;min-width:0;">
          <div class="g-reviewer-name">${r.name}</div>
          <div class="g-reviewer-sub"><span class="g-stars-sm">★★★★★</span> · ${r.meta}</div>
        </div>
        <span style="flex-shrink:0;opacity:0.9;">${G_SVG}</span>
      </div>
      <p class="g-review-text">${r.text}</p>
      ${r.reply ? `<div class="g-owner-reply"><strong>Dr. Parichaya Bera (owner):</strong> ${r.reply}</div>` : ""}
    </article>
  `).join("");

  drawer.innerHTML = `
    <div class="g-drawer-header">
      <div style="display:flex;align-items:center;gap:12px;">
        ${G_SVG}
        <div>
          <div class="g-drawer-title"><strong>4.9</strong> <span class="g-stars">★★★★★</span></div>
          <div class="g-drawer-sub">111 Google Reviews · Dr. Parichaya Bera</div>
        </div>
      </div>
      <button type="button" class="g-drawer-close" id="close-g-reviews" aria-label="Close reviews">×</button>
    </div>
    <div class="g-drawer-body">
      ${listHtml}
      <p style="text-align:center;font-size:0.82rem;color:#706d6d;margin:16px 0 8px;">Showing top verified reviews from Google (111 total).</p>
    </div>
    <div class="g-drawer-footer">
      <a href="/bookings/" class="btn btn-primary" style="width:100%;">Book Appointment</a>
    </div>
  `;

  document.body.appendChild(backdrop);
  document.body.appendChild(drawer);

  const openBtn = document.getElementById("open-g-reviews");
  const closeBtn = document.getElementById("close-g-reviews");

  function openDrawer() {
    backdrop.hidden = false;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
      drawer.classList.add("is-open");
    });
    openBtn.setAttribute("aria-expanded", "true");
    closeBtn.focus();
  }
  function closeDrawer() {
    backdrop.classList.remove("is-open");
    drawer.classList.remove("is-open");
    openBtn.setAttribute("aria-expanded", "false");
    setTimeout(() => {
      backdrop.hidden = true;
      drawer.hidden = true;
    }, 240);
  }

  openBtn.addEventListener("click", openDrawer);
  closeBtn.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer();
  });
})();
