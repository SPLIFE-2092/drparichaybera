/**
 * Central India-Market Localization Configuration
 * -------------------------------------------------------------------------
 * Update the flagged [CONFIRM_IN_*] fields below with your verified Indian
 * clinic details before deploying to production. No fabricated prices,
 * addresses, phone numbers, credentials, or payment keys are hardcoded.
 */
window.SITE_CONFIG = {
  brandName: "Dr. Parichaya Bera — Paediatrics & Neonatology",
  shortBrand: "Dr. Parichaya Bera",
  womensClinicName: "Fresh Start Women's Clinic",
  locale: "en-IN",
  currency: "INR",
  currencySymbol: "₹",
  country: "India",
  callingCode: "+91",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST (Asia/Kolkata)",

  // Verified domain & contact from drparichaybera.com
  siteUrl: "https://drparichaybera.com",

  // Confirmed Indian consultation fee
  pricing: {
    consultationFeeINR: 1500,
    consultationFeeDisplay: "₹1,500",
    acuteMedicationFeeINR: null,
    acuteMedicationFeeDisplay: "[CONFIRM_IN_MEDS_FEE_INR]",
    gstNote: "[CONFIRM_IN_GST_STATUS: Confirm whether consultation fee is GST-exempt or inclusive]"
  },

  // Verified Indian contact details from supplied screenshots
  contact: {
    address: "576, Anandapur, EM Bypass, Kasba Golpark, Kolkata – 700107, West Bengal, India",
    mapAddress: "576, Anandapur Main Road, Sector I, Kasba, Golpark, Kolkata, West Bengal 700107, India",
    primaryPhoneDisplay: "7439904491",
    primaryPhoneHref: "tel:+917439904491",
    secondaryPhoneDisplay: "7947103956",
    secondaryPhoneHref: "tel:+917947103956",
    primaryWhatsAppNumber: "917439904491",
    primaryWhatsAppDisplay: "+91 74399 04491",
    emailPrimary: "info@drparichaybera.com",
    emailSecondary: "drparichaybera@gmail.com",
    email: "info@drparichaybera.com"
  },

  // Verified Indian medical registration
  registration: {
    footerLine: "MBBS, Diploma in Paediatrics, DNB (Paediatrics), PGPN (Boston, USA) · WBMC Reg. No.: 67340 (2011)",
    originalReference: "West Bengal Medical Council — 67340 (2011) · Member: IAP, IAP-ICC, IAP-NRC"
  },

  // All 5 verified clinics & schedules (source of truth from supplied screenshots)
  locations: [
    {
      id: "accuhealth-diagnostics",
      name: "AccuHealth Diagnostics Best Diagnostic Centre",
      location: "Rajpur Sonarpur, West Bengal, India",
      days: "Monday to Saturday",
      timing: "5 PM to 6 PM",
      phone: "+91 98303 24422",
      phoneHref: "tel:+919830324422",
      mapQuery: "AccuHealth Diagnostics Best Diagnostic Centre, Rajpur Sonarpur, West Bengal, India"
    },
    {
      id: "4m-diagnostics",
      name: "4M Diagnostics",
      location: "Baruipur area, West Bengal, India",
      days: "Monday to Saturday",
      timing: "6:30 PM to 7:30 PM",
      phone: "+91 81003 47637",
      phoneHref: "tel:+918100347637",
      mapQuery: "4M Diagnostics, Baruipur, West Bengal, India"
    },
    {
      id: "unus-diagnostics",
      name: "UNUS Diagnostics & Medicines LLP",
      location: "Kolkata, West Bengal, India",
      days: "Monday to Saturday",
      timing: "7:30 PM to 8:30 PM",
      phone: "+91 97484 00444",
      phoneHref: "tel:+919748400444",
      mapQuery: "UNUS Diagnostics & Medicines LLP, Kolkata, West Bengal, India"
    },
    {
      id: "welkin-medicare",
      name: "Welkin Medicare",
      location: "Kolkata, West Bengal, India",
      days: "Monday to Saturday",
      timing: "By Appointment",
      phone: "+91 92399 25254",
      phoneHref: "tel:+919239925254",
      mapQuery: "Welkin Medicare Private Limited, Kolkata, West Bengal, India"
    },
    {
      id: "ruby-general-hospital",
      name: "Ruby General Hospital",
      location: "576, Anandapur, EM Bypass, Kasba Golpark, Kolkata – 700107, West Bengal, India",
      days: "Monday to Wednesday",
      timing: "9 AM to 1 PM",
      phone: "+91 83369 90451",
      phoneHref: "tel:+918336990451",
      mapQuery: "Ruby General Hospital, 576 Anandapur Main Road, Golpark, Sector I, Kasba, Kolkata, West Bengal 700107, India"
    }
  ],

  // [CONFIRM_IN_PAYMENT] Configure an Indian payment gateway (Razorpay / PhonePe / Cashfree / UPI)
  payment: {
    enabled: false,
    provider: "Razorpay / UPI (Not Yet Configured)",
    checkoutUrl: "", // Optional hosted payment link URL
    supportedMethods: [
      "UPI (GPay, PhonePe, Paytm, BHIM)",
      "Indian Debit & Credit Cards",
      "Net Banking"
    ]
  },

  // Booking submission endpoint (leave empty to save in local session demo mode & show confirmation note)
  booking: {
    submitEndpoint: "", // e.g., "/api/bookings"
    calendlyUrl: ""
  },

  // Voiceflow AI Chat widget disabled
  chat: {
    voiceflowEnabled: false,
    voiceflowProjectId: ""
  },

  social: {
    facebook: "https://www.facebook.com/share/1L5dxfxFN6/?mibextid=wwXIfr",
    tiktok: "#",
    linkedin: "#",
    instagram: "#"
  },

  indianStates: [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal",
    "Andaman and Nicobar Islands", "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu", "Delhi (NCT)",
    "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
  ]
};
