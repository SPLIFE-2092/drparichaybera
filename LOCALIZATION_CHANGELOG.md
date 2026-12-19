# South Africa → India Localization Change Log

Target website: `https://www.drmmotla.info/`  
Generated: `2026-12-19`  
Central config: [assets/js/site-config.js](assets/js/site-config.js)

| # | Area | Original (South Africa) | India Localized Replica | Status |
| :- | :--- | :--- | :--- | :--- |
| 1 | Locale & Language | `en-za`, SAST | `en-IN`, `Asia/Kolkata` (IST) | Applied |
| 2 | Currency & Fees | `R600` consultation, `R150` acute meds (ZAR) | Flagged `[CONFIRM_IN_CONSULT_FEE_INR]` & `[CONFIRM_IN_MEDS_FEE_INR]` (no guessed conversion) + GST flag | Pending confirmation |
| 3 | Payment Methods | Payflex logo, EFT, SA card/mobile wallet | UPI (GPay, PhonePe, Paytm, BHIM), Indian Debit/Credit Cards, Net Banking via configurable hook in `site-config.js` | Pending gateway keys |
| 4 | Insurance Terminology | Medical Aid & Cash Accepted / Medical Aid Name, Plan, Membership No. | Health Insurance / TPA & Cash / UPI Accepted / Insurer Name, Plan, Policy Number | Applied |
| 5 | Booking Phone Field | SA phone format | 10-digit Indian mobile validation with `+91` prefix | Applied |
| 6 | Booking Address Fields | Generic Home Address | Added City, **Indian States/UTs dropdown (36 entries)**, and **6-digit PIN Code validation** | Applied |
| 7 | Booking Patient ID | SA ID Number | Optional ABHA ID / Govt ID (with note not to enter full Aadhaar) | Applied |
| 8 | Booking Time Zone | Unspecified / SAST | `Asia/Kolkata` (IST) date floor & slot labels | Applied |
| 9 | Clinic Addresses (3 branches) | Marshalltown, Midrand (Boulders), Braamfontein | Flagged `[CONFIRM_IN_BRANCH_*_ADDRESS]` | Pending confirmation |
| 10 | Phone / WhatsApp | `+27 62 113 9020`, `081 817 8263`, `011 3385221`, `010 065 1360`, `010 061 0315` | Flagged `[CONFIRM_IN_PHONE]`, `[CONFIRM_IN_WHATSAPP]` | Pending confirmation |
| 11 | Registration / Council | `MBCHB:UKZNPR NO. 0980102: MP0872059` | Flagged `[CONFIRM_IN_NMC_REG_NO]` (original SA ref noted) | Pending confirmation |
| 12 | Policy Legal References | HPCSA, NHA, POPIA, SANC, BCEA, NICD | Full original policy preserved + prominent notice flagging Indian legal review (NMC, Clinical Establishments Act, DPDP Act 2023, MTP Act) | Pending legal review |
| 13 | Fresh Start Women's Clinic | "across South Africa" | "across India"; exact `--fsap-*` layout & design preserved | Applied |
| 14 | Referral Source Dropdown | Included "Boulders Shopping Centre" | Removed SA mall name; kept all universal channels | Applied |
| 15 | SEO & Structured Data | Johannesburg / `en-za` | `en-IN`, `areaServed: "IN"`, `currenciesAccepted: "INR"`, updated `sitemap.xml` & `pages-sitemap.xml` | Confirm final domain |
