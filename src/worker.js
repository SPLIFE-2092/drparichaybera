const SESSION_COOKIE = "drpb_admin_session";
const CACHE_TTL = 300; // 5 min edge cache, purged instantaneously on publish/update/delete
const PUBLIC_ORIGIN = "https://parichaybera.beudyami.com";
const ADMIN_HOST = "drprbr-admin01.beudyami.com";

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...headers }
  });
}

function htmlResponse(body, status = 200, cacheControl = "public, max-age=300, stale-while-revalidate=86400") {
  return new Response(body, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": cacheControl
    }
  });
}

function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

async function hmacSign(message, secret) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function getCookie(request, name) {
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return match ? decodeURIComponent(match[1]) : null;
}

async function isAdmin(request, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const token = getCookie(request, SESSION_COOKIE);
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [ts, sig] = parts;
  const expected = await hmacSign(`admin:${ts}`, env.ADMIN_PASSWORD);
  if (sig !== expected) return false;
  const ageMs = Date.now() - Number(ts);
  return ageMs >= 0 && ageMs < 7 * 24 * 60 * 60 * 1000;
}

async function purgeBlogCaches(_origin, slug) {
  const cache = caches.default;
  const paths = ["/blog/", "/blog", "/blog-sitemap.xml"];
  if (slug) {
    paths.push(`/blog/${slug}`, `/blog/${slug}/`);
  }
  await Promise.all(
    paths.map((p) => cache.delete(new Request(`${PUBLIC_ORIGIN}${p}`)))
  );
}

function layoutShell({ title, description, canonicalPath, bodyHtml, jsonLd = null }) {
  const canonical = `https://parichaybera.beudyami.com${canonicalPath}`;
  const ld = jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : "";
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${esc(canonical)}" />
  <link rel="icon" type="image/png" href="/favicon.png" />
  <link rel="apple-touch-icon" href="/favicon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/assets/css/styles.css" />
  ${ld}
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a href="/" class="brand-link" aria-label="Dr. Parichaya Bera Home">
        <img src="/assets/images/drpb/dr-parichaya-bera-logo.png" alt="Dr. Parichaya Bera" style="height:56px;width:auto;" />
      </a>
      <nav class="main-nav" aria-label="Primary navigation">
        <ul>
          <li><a href="/" data-nav-link>Home</a></li>
          <li><a href="/services/" data-nav-link>Our Services</a></li>
          <li><a href="/blog/" data-nav-link>Blog</a></li>
          <li><a href="/contact/" data-nav-link>Contact Us</a></li>
        </ul>
      </nav>
      <div class="header-actions">
        <a href="/bookings/" class="btn btn-primary btn-sm">Book Appointment</a>
        <button type="button" class="mobile-menu-toggle" data-menu-toggle aria-expanded="false" aria-label="Toggle navigation menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
      </div>
    </div>
    <div class="mobile-nav-drawer" data-mobile-drawer aria-label="Mobile navigation">
      <ul>
        <li><a href="/" data-nav-link>Home</a></li>
        <li><a href="/services/" data-nav-link>Our Services</a></li>
        <li><a href="/blog/" data-nav-link>Blog</a></li>
        <li><a href="/contact/" data-nav-link>Contact Us</a></li>
      </ul>
      <a href="/bookings/" class="btn btn-primary" style="width:100%;">Book Your Appointment</a>
    </div>
  </header>
  <main id="main-content">${bodyHtml}</main>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <img src="/assets/images/drpb/dr-parichaya-bera-logo.png" alt="Dr. Parichaya Bera" style="height:58px;width:auto;background:#fff;padding:6px 10px;border-radius:8px;margin-bottom:14px;" />
          <p style="margin:0 0 12px;font-weight:600;color:#fff;">PEDIATRICIAN &amp; NEONATOLOGIST · MBBS, DCH, DNB, PGPN (USA)</p>
          <p style="margin:0 0 16px;font-size:0.86rem;color:#c5d6cb;">West Bengal Medical Council Reg. No.: <strong>67340</strong> (2011)<br /><small>Consultant Pediatrician &amp; Neonatologist · Ruby General Hospital, Kolkata</small></p>
          <a href="/bookings/" class="btn btn-light btn-sm">Book Your Appointment</a>
        </div>
        <div>
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/services/">Our Services</a></li>
            <li><a href="/blog/">Blog</a></li>
            <li><a href="/contact/">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h3>Connect</h3>
          <ul>
            <li><a href="mailto:info@drparichaybera.com">info@drparichaybera.com</a></li>
            <li><a href="mailto:drparichaybera@gmail.com">drparichaybera@gmail.com</a></li>
            <li>Phone: <a href="tel:+917439904491">7439904491</a> · <a href="tel:+917947103956">7947103956</a></li>
            <li>576, Anandapur, EM Bypass, Kasba Golpark, Kolkata – 700107</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2025–2026 by Dr. Parichaya Bera · Kolkata, India</span>
        <span>Made with ❤️ <a href="https://beudyami.com" target="_blank" rel="noopener noreferrer" style="color:#ebfac2;font-weight:600;text-decoration:underline;">BeUdyami</a></span>
      </div>
    </div>
  </footer>
  <script src="/assets/js/site-config.js"></script>
  <script src="/assets/js/site.js"></script>
  <script src="/assets/js/google-reviews.js"></script>
</body>
</html>`;
}

function renderAdminHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Admin Dashboard | Dr. Parichaya Bera</title>
  <link rel="icon" type="image/png" href="/favicon.png" />
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: "Segoe UI", system-ui, sans-serif; background: #f3f6f4; color: #1b2a22; }
    header { background: #143628; color: #fff; padding: 14px 24px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
    header h1 { margin: 0; font-size: 1.15rem; }
    .container { max-width: 1120px; margin: 24px auto; padding: 0 16px; }
    .card { background: #fff; border: 1px solid #d9e2dc; border-radius: 12px; padding: 20px; margin-bottom: 20px; box-shadow: 0 4px 16px rgba(0,0,0,0.04); }
    .tabs { display: flex; gap: 10px; margin-bottom: 18px; flex-wrap: wrap; }
    .btn { display: inline-flex; align-items: center; justify-content: center; padding: 9px 16px; border-radius: 8px; border: 1px solid transparent; font-weight: 600; cursor: pointer; font-size: 0.9rem; }
    .btn-primary { background: #3f7652; color: #fff; }
    .btn-primary:hover { background: #2c573c; }
    .btn-outline { background: #fff; color: #1b2a22; border-color: #c2cec6; }
    .btn-danger { background: #c62828; color: #fff; }
    input, select, textarea { width: 100%; padding: 9px 12px; border: 1px solid #c2cec6; border-radius: 8px; font: inherit; margin-top: 4px; }
    textarea { min-height: 160px; font-family: ui-monospace, Consolas, monospace; font-size: 0.88rem; }
    label { display: block; font-size: 0.86rem; font-weight: 600; margin-top: 12px; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 0.88rem; }
    th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid #e6ece8; vertical-align: top; }
    th { background: #f4f8f5; font-weight: 600; }
    .badge { display: inline-block; padding: 3px 9px; border-radius: 99px; font-size: 0.76rem; font-weight: 600; background: #e3efe7; color: #143628; }
    .hidden { display: none !important; }
    .row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    @media (max-width: 720px) { .row { grid-template-columns: 1fr; } }
  </style>
</head>
<body>
  <header>
    <h1>Dr. Parichaya Bera — Admin</h1>
    <div style="display:flex;gap:10px;align-items:center;">
      <a href="/blog/" target="_blank" style="color:#ebfac2;font-size:0.9rem;">View Blog ↗</a>
      <button id="logout-btn" class="btn btn-outline hidden">Logout</button>
    </div>
  </header>
  <div class="container">
    <div id="login-card" class="card" style="max-width:420px;margin:60px auto;">
      <h2 style="margin-top:0;">Admin Sign In</h2>
      <p style="font-size:0.88rem;color:#556;">Enter your Cloudflare Worker <code>ADMIN_PASSWORD</code> secret to manage bookings and blog posts.</p>
      <form id="login-form">
        <label>Password <input id="login-pw" type="password" required autocomplete="current-password" /></label>
        <p id="login-err" style="color:#c62828;font-size:0.86rem;"></p>
        <button class="btn btn-primary" type="submit" style="width:100%;margin-top:8px;">Sign In</button>
      </form>
    </div>

    <div id="dashboard" class="hidden">
      <div class="tabs">
        <button class="btn btn-primary" id="tab-bookings">Bookings</button>
        <button class="btn btn-outline" id="tab-posts">Blog Posts</button>
      </div>

      <section id="panel-bookings" class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <h2 style="margin:0;">Patient Bookings</h2>
          <button class="btn btn-outline" id="refresh-bookings">Refresh</button>
        </div>
        <div class="table-wrap" style="margin-top:14px;">
          <table>
            <thead><tr><th>Ref / Date</th><th>Patient</th><th>Visit</th><th>Details</th><th>Status</th><th></th></tr></thead>
            <tbody id="bookings-tbody"></tbody>
          </table>
        </div>
      </section>

      <section id="panel-posts" class="hidden">
        <div class="card">
          <h2 id="post-form-title" style="margin-top:0;">New Blog Post</h2>
          <form id="post-form">
            <input type="hidden" id="post-id" />
            <div class="row">
              <label>Title * <input id="post-title" required placeholder="e.g. Newborn Fever Guide" /></label>
              <label>URL Slug (auto if blank) <input id="post-slug" placeholder="e.g. newborn-fever-guide" /></label>
            </div>
            <div class="row">
              <label>Category <input id="post-category" value="Child Health" /></label>
              <label>Cover Image URL <input id="post-cover" value="/assets/images/drpb/dr-bera-with-child.jpg" /></label>
            </div>
            <label>Short Summary (SEO meta description) * <input id="post-excerpt" required placeholder="1-2 sentences summarizing the article" /></label>
            <label>Article Content (HTML supported) * <textarea id="post-content" required placeholder="<p><strong>Quick Answer:</strong> ...</p>"></textarea></label>
            <div class="row">
              <label>Status
                <select id="post-status">
                  <option value="published">Published (instant live)</option>
                  <option value="draft">Draft (hidden)</option>
                </select>
              </label>
              <div style="display:flex;align-items:end;gap:10px;margin-top:12px;">
                <button class="btn btn-primary" type="submit">Save &amp; Publish</button>
                <button class="btn btn-outline" type="button" id="post-reset">Clear</button>
              </div>
            </div>
            <p id="post-msg" style="font-size:0.88rem;color:#2c573c;margin-top:10px;"></p>
          </form>
        </div>

        <div class="card">
          <h2 style="margin-top:0;">Existing Posts</h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Title</th><th>Category</th><th>Status</th><th>Updated</th><th>Actions</th></tr></thead>
              <tbody id="posts-tbody"></tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  </div>
  <script>
    const $ = (id) => document.getElementById(id);
    const showDash = (yes) => {
      $("login-card").classList.toggle("hidden", yes);
      $("dashboard").classList.toggle("hidden", !yes);
      $("logout-btn").classList.toggle("hidden", !yes);
    };

    async function loadBookings() {
      const r = await fetch("/api/bookings");
      if (r.status === 401) { showDash(false); return; }
      const { bookings = [] } = await r.json();
      $("bookings-tbody").innerHTML = bookings.length
        ? bookings.map(b => \`<tr>
            <td><strong>\${b.booking_ref}</strong><br><small>\${b.appointment_date} · \${b.appointment_time}</small></td>
            <td><strong>\${b.first_name} \${b.last_name}</strong><br><a href="tel:\${b.phone}">\${b.phone}</a>\${b.email ? "<br><small>"+b.email+"</small>" : ""}</td>
            <td><span class="badge">\${b.consult_type}</span>\${b.clinic ? "<br><small>"+b.clinic+"</small>" : ""}</td>
            <td><small>DOB: \${b.dob}<br>\${b.payment_method}\${b.reason ? "<br>Reason: "+b.reason : ""}</small></td>
            <td><select onchange="updateBookingStatus(\${b.id}, this.value)">
              \${["New","Confirmed","Completed","Cancelled"].map(s => \`<option \${b.status===s?"selected":""}>\${s}</option>\`).join("")}
            </select></td>
            <td><button class="btn btn-danger" onclick="deleteBooking(\${b.id})">×</button></td>
          </tr>\`).join("")
        : '<tr><td colspan="6" style="text-align:center;color:#667;">No bookings yet.</td></tr>';
    }

    window.updateBookingStatus = async (id, status) => {
      await fetch("/api/bookings", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) });
    };
    window.deleteBooking = async (id) => {
      if (!confirm("Delete this booking?")) return;
      await fetch("/api/bookings?id=" + id, { method: "DELETE" });
      loadBookings();
    };

    let cachedPosts = [];
    async function loadPosts() {
      const r = await fetch("/api/posts?all=1");
      if (r.status === 401) { showDash(false); return; }
      const { posts = [] } = await r.json();
      cachedPosts = posts;
      $("posts-tbody").innerHTML = posts.length
        ? posts.map(p => \`<tr>
            <td><a href="/blog/\${p.slug}/" target="_blank"><strong>\${p.title}</strong></a><br><small>/blog/\${p.slug}/</small></td>
            <td>\${p.category}</td>
            <td><span class="badge">\${p.status}</span></td>
            <td><small>\${(p.updated_at || "").slice(0,10)}</small></td>
            <td style="white-space:nowrap;">
              <button class="btn btn-outline" onclick="editPost(\${p.id})">Edit</button>
              <button class="btn btn-danger" onclick="deletePost(\${p.id})">Delete</button>
            </td>
          </tr>\`).join("")
        : '<tr><td colspan="5" style="text-align:center;color:#667;">No posts yet.</td></tr>';
    }

    window.editPost = (id) => {
      const p = cachedPosts.find(x => x.id === id);
      if (!p) return;
      $("post-form-title").textContent = "Edit Blog Post";
      $("post-id").value = p.id;
      $("post-title").value = p.title;
      $("post-slug").value = p.slug;
      $("post-category").value = p.category;
      $("post-cover").value = p.cover_image || "";
      $("post-excerpt").value = p.excerpt;
      $("post-content").value = p.content_html;
      $("post-status").value = p.status;
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.deletePost = async (id) => {
      if (!confirm("Delete this post? Edge cache will purge immediately.")) return;
      await fetch("/api/posts?id=" + id, { method: "DELETE" });
      loadPosts();
    };

    $("post-reset").onclick = () => {
      $("post-form").reset();
      $("post-id").value = "";
      $("post-form-title").textContent = "New Blog Post";
      $("post-msg").textContent = "";
    };

    $("post-form").onsubmit = async (e) => {
      e.preventDefault();
      const id = $("post-id").value;
      const body = {
        id: id ? Number(id) : undefined,
        title: $("post-title").value.trim(),
        slug: $("post-slug").value.trim(),
        category: $("post-category").value.trim() || "Child Health",
        cover_image: $("post-cover").value.trim(),
        excerpt: $("post-excerpt").value.trim(),
        content_html: $("post-content").value,
        status: $("post-status").value
      };
      const r = await fetch("/api/posts", {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const res = await r.json();
      if (!r.ok) { $("post-msg").textContent = res.error || "Save failed"; return; }
      $("post-msg").textContent = "Saved! Edge cache purged — live instantly at /blog/" + res.slug + "/";
      loadPosts();
    };

    $("tab-bookings").onclick = () => {
      $("panel-bookings").classList.remove("hidden");
      $("panel-posts").classList.add("hidden");
      $("tab-bookings").className = "btn btn-primary";
      $("tab-posts").className = "btn btn-outline";
      loadBookings();
    };
    $("tab-posts").onclick = () => {
      $("panel-posts").classList.remove("hidden");
      $("panel-bookings").classList.add("hidden");
      $("tab-posts").className = "btn btn-primary";
      $("tab-bookings").className = "btn btn-outline";
      loadPosts();
    };
    $("refresh-bookings").onclick = loadBookings;

    $("login-form").onsubmit = async (e) => {
      e.preventDefault();
      const r = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: $("login-pw").value })
      });
      if (!r.ok) { $("login-err").textContent = "Incorrect password."; return; }
      $("login-err").textContent = "";
      showDash(true);
      loadBookings();
      loadPosts();
    };
    $("logout-btn").onclick = async () => {
      await fetch("/api/logout", { method: "POST" });
      showDash(false);
    };

    // Check existing session
    fetch("/api/bookings").then(r => {
      if (r.ok) { showDash(true); loadBookings(); loadPosts(); }
    });
  </script>
</body>
</html>`;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    const isAdminHost = url.hostname === ADMIN_HOST;
    const cache = caches.default;

    // ------------------------------------------------------------------
    // Dedicated Admin Subdomain (drprbr-admin01.beudyami.com)
    // ------------------------------------------------------------------
    if (isAdminHost && (path === "/" || path === "/admin" || path === "/admin/")) {
      return htmlResponse(renderAdminHtml(), 200, "no-store");
    }

    // Block /admin/ on public domain
    if (!isAdminHost && (path === "/admin" || path === "/admin/")) {
      return new Response("Not Found", { status: 404 });
    }

    // ------------------------------------------------------------------
    // Auth endpoints (admin subdomain only)
    // ------------------------------------------------------------------
    if (path === "/api/login" && request.method === "POST") {
      if (!isAdminHost) return new Response("Not Found", { status: 404 });
      if (!env.ADMIN_PASSWORD) {
        return json({ error: "ADMIN_PASSWORD secret is not configured in Cloudflare Workers." }, 500);
      }
      const { password } = await request.json().catch(() => ({}));
      if (password !== env.ADMIN_PASSWORD) {
        return json({ error: "Invalid password" }, 401);
      }
      const ts = String(Date.now());
      const sig = await hmacSign(`admin:${ts}`, env.ADMIN_PASSWORD);
      return json(
        { ok: true },
        200,
        {
          "Set-Cookie": `${SESSION_COOKIE}=${encodeURIComponent(`${ts}.${sig}`)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${7 * 86400}`
        }
      );
    }

    if (path === "/api/logout" && request.method === "POST") {
      return json(
        { ok: true },
        200,
        { "Set-Cookie": `${SESSION_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0` }
      );
    }

    // ------------------------------------------------------------------
    // Bookings API
    // ------------------------------------------------------------------
    if (path === "/api/bookings") {
      if (request.method === "POST") {
        const b = await request.json().catch(() => null);
        if (!b || !b.firstName || !b.lastName || !b.phone || !b.date || !b.timeIST || !b.dob) {
          return json({ error: "Missing required booking fields." }, 400);
        }
        const ref = `PB-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
        await env.DB.prepare(
          `INSERT INTO bookings (
            booking_ref, consult_type, clinic, appointment_date, appointment_time,
            first_name, last_name, email, phone, address, city, state, pin_code,
            dob, govt_id, payment_method, insurer_name, insurance_plan, policy_number,
            reason, referral_source, marketing_consent
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(
          ref,
          String(b.consultType || "In-Clinic Visit"),
          String(b.clinic || ""),
          String(b.date),
          String(b.timeIST),
          String(b.firstName).trim(),
          String(b.lastName).trim(),
          String(b.email || "").trim(),
          String(b.phone).trim(),
          String(b.address || "").trim(),
          String(b.city || "").trim(),
          String(b.state || "").trim(),
          String(b.pinCode || "").trim(),
          String(b.dob),
          String(b.govtIdOptional || "").trim(),
          String(b.paymentMethod || "Cash / UPI"),
          String(b.insurerName || "").trim(),
          String(b.insurancePlan || "").trim(),
          String(b.policyNumber || "").trim(),
          String(b.reason || "").trim(),
          String(b.referralSource || "").trim(),
          String(b.marketingConsent || "no")
        ).run();
        return json({ ok: true, bookingRef: ref }, 201);
      }

      if (!(await isAdmin(request, env))) return json({ error: "Unauthorized" }, 401);

      if (request.method === "GET") {
        const { results } = await env.DB.prepare(
          `SELECT * FROM bookings ORDER BY created_at DESC LIMIT 200`
        ).all();
        return json({ bookings: results });
      }
      if (request.method === "PATCH") {
        const { id, status } = await request.json().catch(() => ({}));
        if (!id || !["New", "Confirmed", "Completed", "Cancelled"].includes(status)) {
          return json({ error: "Invalid update" }, 400);
        }
        await env.DB.prepare(`UPDATE bookings SET status = ? WHERE id = ?`).bind(status, id).run();
        return json({ ok: true });
      }
      if (request.method === "DELETE") {
        const id = Number(url.searchParams.get("id"));
        if (!id) return json({ error: "Invalid ID" }, 400);
        await env.DB.prepare(`DELETE FROM bookings WHERE id = ?`).bind(id).run();
        return json({ ok: true });
      }
    }

    // ------------------------------------------------------------------
    // Blog Posts API
    // ------------------------------------------------------------------
    if (path === "/api/posts") {
      if (request.method === "GET") {
        const wantAll = url.searchParams.get("all") === "1";
        if (wantAll) {
          if (!(await isAdmin(request, env))) return json({ error: "Unauthorized" }, 401);
          const { results } = await env.DB.prepare(`SELECT * FROM posts ORDER BY updated_at DESC`).all();
          return json({ posts: results });
        }
        const { results } = await env.DB.prepare(
          `SELECT id, slug, title, excerpt, category, cover_image, published_at, updated_at FROM posts WHERE status = 'published' ORDER BY published_at DESC`
        ).all();
        return json({ posts: results });
      }

      if (!(await isAdmin(request, env))) return json({ error: "Unauthorized" }, 401);

      if (request.method === "POST") {
        const p = await request.json().catch(() => null);
        if (!p || !p.title || !p.excerpt || !p.content_html) {
          return json({ error: "Title, summary, and content are required." }, 400);
        }
        const slug = slugify(p.slug || p.title);
        if (!slug) return json({ error: "Invalid slug." }, 400);
        await env.DB.prepare(
          `INSERT INTO posts (slug, title, excerpt, category, cover_image, content_html, status) VALUES (?, ?, ?, ?, ?, ?, ?)`
        ).bind(
          slug,
          p.title.trim(),
          p.excerpt.trim(),
          (p.category || "Child Health").trim(),
          (p.cover_image || "/assets/images/drpb/dr-bera-with-child.jpg").trim(),
          p.content_html,
          p.status === "draft" ? "draft" : "published"
        ).run();
        await purgeBlogCaches(url.origin, slug);
        return json({ ok: true, slug }, 201);
      }

      if (request.method === "PUT") {
        const p = await request.json().catch(() => null);
        if (!p || !p.id || !p.title || !p.excerpt || !p.content_html) {
          return json({ error: "ID, title, summary, and content are required." }, 400);
        }
        const slug = slugify(p.slug || p.title);
        const existing = await env.DB.prepare(`SELECT slug FROM posts WHERE id = ?`).bind(p.id).first();
        await env.DB.prepare(
          `UPDATE posts SET slug = ?, title = ?, excerpt = ?, category = ?, cover_image = ?, content_html = ?, status = ?, updated_at = datetime('now') WHERE id = ?`
        ).bind(
          slug,
          p.title.trim(),
          p.excerpt.trim(),
          (p.category || "Child Health").trim(),
          (p.cover_image || "/assets/images/drpb/dr-bera-with-child.jpg").trim(),
          p.content_html,
          p.status === "draft" ? "draft" : "published",
          p.id
        ).run();
        await purgeBlogCaches(url.origin, slug);
        if (existing && existing.slug !== slug) await purgeBlogCaches(url.origin, existing.slug);
        return json({ ok: true, slug });
      }

      if (request.method === "DELETE") {
        const id = Number(url.searchParams.get("id"));
        if (!id) return json({ error: "Invalid ID" }, 400);
        const existing = await env.DB.prepare(`SELECT slug FROM posts WHERE id = ?`).bind(id).first();
        await env.DB.prepare(`DELETE FROM posts WHERE id = ?`).bind(id).run();
        await purgeBlogCaches(url.origin, existing?.slug);
        return json({ ok: true });
      }
    }

    // ------------------------------------------------------------------
    // Dynamic Blog Sitemap (edge-cached, purged immediately on write)
    // ------------------------------------------------------------------
    if (path === "/blog-sitemap.xml") {
      const cacheKey = new Request(url.toString());
      let cached = await cache.match(cacheKey);
      if (cached) return cached;
      const { results } = await env.DB.prepare(
        `SELECT slug, updated_at FROM posts WHERE status = 'published' ORDER BY updated_at DESC`
      ).all();
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://parichaybera.beudyami.com/blog/</loc></url>\n${results.map((r) => `  <url><loc>https://parichaybera.beudyami.com/blog/${esc(r.slug)}/</loc><lastmod>${esc((r.updated_at || "").slice(0, 10))}</lastmod></url>`).join("\n")}\n</urlset>`;
      const resp = new Response(xml, {
        headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": `public, max-age=${CACHE_TTL}` }
      });
      ctx.waitUntil(cache.put(cacheKey, resp.clone()));
      return resp;
    }

    // ------------------------------------------------------------------
    // Server-rendered Blog Hub (/blog/) — Edge Cached, Instant Purge
    // ------------------------------------------------------------------
    if (path === "/blog" || path === "/blog/") {
      const cacheKey = new Request(`${url.origin}/blog/`);
      let cached = await cache.match(cacheKey);
      if (cached) return cached;

      const { results } = await env.DB.prepare(
        `SELECT slug, title, excerpt, category, cover_image, published_at FROM posts WHERE status = 'published' ORDER BY published_at DESC`
      ).all();

      const categories = [...new Set(results.map((p) => p.category).filter(Boolean))];
      const categoryStrip = categories.length
        ? `<div class="blog-cats"><span class="blog-cat is-active">All Guides</span>${categories.map((c) => `<span class="blog-cat">${esc(c)}</span>`).join("")}</div>`
        : "";

      const listItems = results.length
        ? results.map((p) => {
            const dateLabel = p.published_at
              ? new Date(p.published_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
              : "";
            return `
          <a class="blog-row" href="/blog/${esc(p.slug)}/">
            <div class="blog-row-thumb">
              <img src="${esc(p.cover_image || "/assets/images/drpb/dr-bera-with-child.jpg")}" alt="${esc(p.title)}" loading="lazy" />
            </div>
            <div class="blog-row-body">
              <div class="blog-row-meta">
                <span class="blog-row-cat">${esc(p.category)}</span>
                ${dateLabel ? `<span class="blog-row-date">${esc(dateLabel)}</span>` : ""}
              </div>
              <h2 class="blog-row-title">${esc(p.title)}</h2>
              <p class="blog-row-excerpt">${esc(p.excerpt)}</p>
            </div>
          </a>`;
          }).join("")
        : `<p class="lead">Articles are coming soon.</p>`;

      const html = layoutShell({
        title: "Pediatric & Neonatal Care Blog | Dr. Parichaya Bera",
        description: "Evidence-based child health, newborn care, preterm guidance, and vaccination articles authored by Dr. Parichaya Bera, Kolkata.",
        canonicalPath: "/blog/",
        bodyHtml: `
          <style>
            .blog-hub-header {
              background: #f6f8f5;
              border-bottom: 1px solid #e2e8e2;
              padding: 20px 0 14px;
            }
            .blog-hub-header h1 {
              font-size: 1.55rem;
              line-height: 1.2;
              margin: 0 0 6px;
              color: #163020;
            }
            .blog-hub-sub {
              margin: 0 0 12px;
              font-size: 0.9rem;
              color: #4b5c51;
              line-height: 1.4;
            }
            .blog-cats {
              display: flex;
              gap: 8px;
              overflow-x: auto;
              padding-bottom: 2px;
              scrollbar-width: none;
            }
            .blog-cats::-webkit-scrollbar { display: none; }
            .blog-cat {
              flex: 0 0 auto;
              font-size: 0.78rem;
              font-weight: 600;
              padding: 5px 12px;
              border-radius: 999px;
              background: #ffffff;
              color: #2f5e41;
              border: 1px solid #d2ddd4;
            }
            .blog-cat.is-active {
              background: #2f5e41;
              color: #ffffff;
              border-color: #2f5e41;
            }
            .blog-feed-section {
              background: #ffffff;
              padding: 8px 0 40px;
            }
            .blog-list {
              display: flex;
              flex-direction: column;
            }
            .blog-row {
              display: flex;
              gap: 14px;
              align-items: flex-start;
              padding: 16px 0;
              border-bottom: 1px solid #e8ece9;
              text-decoration: none;
              color: inherit;
              transition: background-color 0.15s ease;
            }
            .blog-row:last-child { border-bottom: none; }
            .blog-row:hover .blog-row-title { color: #2f5e41; }
            .blog-row-thumb {
              flex: 0 0 112px;
              width: 112px;
              height: 82px;
              border-radius: 8px;
              overflow: hidden;
              background: #eef2ef;
            }
            .blog-row-thumb img {
              width: 100%;
              height: 100%;
              object-fit: cover;
              display: block;
            }
            .blog-row-body {
              flex: 1 1 auto;
              min-width: 0;
            }
            .blog-row-meta {
              display: flex;
              align-items: center;
              gap: 8px;
              margin-bottom: 4px;
              font-size: 0.72rem;
              line-height: 1.2;
            }
            .blog-row-cat {
              font-weight: 700;
              text-transform: uppercase;
              letter-spacing: 0.04em;
              color: #2f5e41;
            }
            .blog-row-date {
              color: #6b7a70;
            }
            .blog-row-title {
              font-size: 1rem;
              line-height: 1.3;
              font-weight: 700;
              margin: 0 0 4px;
              color: #16241b;
              display: -webkit-box;
              -webkit-line-clamp: 3;
              -webkit-box-orient: vertical;
              overflow: hidden;
            }
            .blog-row-excerpt {
              font-size: 0.85rem;
              line-height: 1.4;
              color: #4f5e54;
              margin: 0;
              display: -webkit-box;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
              overflow: hidden;
            }
            @media (min-width: 768px) {
              .blog-hub-header { padding: 28px 0 18px; }
              .blog-hub-header h1 { font-size: 2rem; }
              .blog-row { gap: 22px; padding: 20px 0; }
              .blog-row-thumb {
                flex: 0 0 210px;
                width: 210px;
                height: 132px;
                border-radius: 10px;
              }
              .blog-row-title { font-size: 1.25rem; margin-bottom: 6px; }
              .blog-row-excerpt { font-size: 0.94rem; -webkit-line-clamp: 2; }
            }
          </style>
          <section class="blog-hub-header">
            <div class="container">
              <h1>Pediatric &amp; Neonatal Care Blog</h1>
              <p class="blog-hub-sub">Medically reviewed guides by Dr. Parichaya Bera (WBMC Reg. 67340) for parents across India.</p>
              ${categoryStrip}
            </div>
          </section>
          <section class="blog-feed-section">
            <div class="container">
              <div class="blog-list">${listItems}</div>
            </div>
          </section>`
      });
      const resp = htmlResponse(html);
      ctx.waitUntil(cache.put(cacheKey, resp.clone()));
      return resp;
    }

    // ------------------------------------------------------------------
    // Server-rendered Blog Post (/blog/<slug>/) — Edge Cached, Instant Purge
    // ------------------------------------------------------------------
    const blogMatch = path.match(/^\/blog\/([a-z0-9-]+)\/?$/);
    if (blogMatch) {
      const slug = blogMatch[1];
      const cacheKey = new Request(`${url.origin}/blog/${slug}/`);
      let cached = await cache.match(cacheKey);
      if (cached) return cached;

      const post = await env.DB.prepare(
        `SELECT * FROM posts WHERE slug = ? AND status = 'published'`
      ).bind(slug).first();

      if (!post) {
        return htmlResponse(layoutShell({
          title: "Article Not Found | Dr. Parichaya Bera",
          description: "This article could not be found.",
          canonicalPath: `/blog/${slug}/`,
          bodyHtml: `<section class="section section-white"><div class="container" style="text-align:center;"><h1>Article Not Found</h1><p class="lead" style="margin:0 auto 20px;">This blog post may have been moved or unpublished.</p><a href="/blog/" class="btn btn-primary">Back to Blog</a></div></section>`
        }), 404, "no-store");
      }

      const jsonLd = {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        headline: post.title,
        description: post.excerpt,
        image: post.cover_image ? `https://parichaybera.beudyami.com${post.cover_image}` : undefined,
        datePublished: post.published_at,
        dateModified: post.updated_at,
        author: {
          "@type": "Physician",
          name: "Dr. Parichaya Bera",
          medicalSpecialty: ["Pediatric", "Neonatology"]
        }
      };

      const html = layoutShell({
        title: `${post.title} | Dr. Parichaya Bera`,
        description: post.excerpt,
        canonicalPath: `/blog/${post.slug}/`,
        jsonLd,
        bodyHtml: `
          <section class="page-hero">
            <div class="container" style="max-width:860px;">
              <span class="eyebrow">${esc(post.category)}</span>
              <h1>${esc(post.title)}</h1>
              <p class="lead" style="margin-top:8px;">Reviewed by <strong>Dr. Parichaya Bera</strong> · WBMC Reg. 67340 · Updated ${esc((post.updated_at || "").slice(0, 10))}</p>
            </div>
          </section>
          <section class="section section-white">
            <article class="container" style="max-width:820px;">
              ${post.cover_image ? `<img src="${esc(post.cover_image)}" alt="${esc(post.title)}" style="width:100%;max-height:420px;object-fit:cover;object-position:center 20%;border-radius:16px;margin-bottom:28px;" />` : ""}
              <div style="font-size:1.02rem;line-height:1.75;color:#2b2b2b;">${post.content_html}</div>
              <div class="info-card" style="margin-top:36px;background:#f2f7f3;">
                <h3 style="margin-bottom:6px;">About the Author</h3>
                <p style="margin:0 0 12px;font-size:0.94rem;"><strong>Dr. Parichaya Bera</strong> — Consultant Pediatrician &amp; Neonatologist at Ruby General Hospital, Kolkata. MBBS (IPGMER), Diploma in Paediatrics (WBUHS), DNB Paediatrics (NBE), PGPN (Boston University, USA). West Bengal Medical Council Reg. No.: <strong>67340</strong> (2011).</p>
                <p style="margin:0 0 14px;font-size:0.84rem;color:#5c665f;"><em>Medical Disclaimer: This article is for parent education only and does not replace an in-person consultation with a qualified pediatrician.</em></p>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                  <a href="/bookings/" class="btn btn-primary btn-sm">Book Consultation</a>
                  <a href="/blog/" class="btn btn-outline btn-sm">← All Articles</a>
                </div>
              </div>
            </article>
          </section>`
      });
      const resp = htmlResponse(html);
      ctx.waitUntil(cache.put(cacheKey, resp.clone()));
      return resp;
    }

    // Fall through to static site assets
    return env.ASSETS.fetch(request);
  }
};
