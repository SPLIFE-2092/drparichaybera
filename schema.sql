CREATE TABLE IF NOT EXISTS bookings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  booking_ref TEXT UNIQUE NOT NULL,
  consult_type TEXT NOT NULL DEFAULT 'In-Clinic Visit',
  clinic TEXT DEFAULT '',
  appointment_date TEXT NOT NULL,
  appointment_time TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT DEFAULT '',
  phone TEXT NOT NULL,
  address TEXT DEFAULT '',
  city TEXT DEFAULT '',
  state TEXT DEFAULT '',
  pin_code TEXT DEFAULT '',
  dob TEXT NOT NULL,
  govt_id TEXT DEFAULT '',
  payment_method TEXT DEFAULT 'Cash / UPI',
  insurer_name TEXT DEFAULT '',
  insurance_plan TEXT DEFAULT '',
  policy_number TEXT DEFAULT '',
  reason TEXT DEFAULT '',
  referral_source TEXT DEFAULT '',
  marketing_consent TEXT DEFAULT 'no',
  status TEXT NOT NULL DEFAULT 'New',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Child Health',
  cover_image TEXT DEFAULT '/assets/images/drpb/dr-bera-with-child.jpg',
  content_html TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'published',
  published_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

INSERT OR IGNORE INTO posts (slug, title, excerpt, category, cover_image, content_html, status) VALUES
(
  'india-vaccination-schedule',
  'India Child Vaccination Schedule (Birth to 10 Years)',
  'A complete, easy-to-follow immunization chart covering birth vaccines through adolescent boosters for parents in India.',
  'Vaccination',
  '/assets/images/drpb/UN0551440.JPG.webp',
  '<p><strong>Quick Answer:</strong> Routine childhood vaccination in India begins at birth with BCG, Hep B1, and OPV, followed by key doses at 6, 10, and 14 weeks, 6–18 months, 4–6 years, and adolescent vaccines at 9–10 years.</p><h2>Why Timely Vaccination Matters</h2><p>Babies are most vulnerable to serious infections during their first two years. Vaccines train the immune system safely without causing the disease, protecting both your child and the wider community.</p><h2>Recommended Schedule</h2><ul><li><strong>Birth:</strong> BCG, Hep B1, and OPV</li><li><strong>6, 10 &amp; 14 weeks:</strong> Pentavalent, IPV, Rotavirus, Pneumococcal conjugate vaccine (PCV)</li><li><strong>6 &amp; 7 months:</strong> Influenza 1 &amp; TCV (6m), Influenza 2 (7m)</li><li><strong>9 months:</strong> MMR-1 and MCV-1</li><li><strong>12 &amp; 13 months:</strong> HepA-1, JE-1, MCV-2 (12m), JE-2 (13m)</li><li><strong>15 months:</strong> MMR-2, Varicella-1, PCV booster</li><li><strong>16–18 months:</strong> DTP booster</li><li><strong>18 months to 2 yrs:</strong> Varicella-2, Hep A-2</li><li><strong>2 to 5 yrs:</strong> Yearly influenza booster</li><li><strong>4 to 6 yrs:</strong> MMR-3, DTP booster</li><li><strong>9 yrs:</strong> HPV 1 &amp; 2</li><li><strong>10 yrs:</strong> Tdap</li></ul><p><em>Always confirm your child’s personalized vaccination card with Dr. Parichaya Bera during your Well Baby Clinic visit.</em></p>',
  'published'
),
(
  'newborn-warning-signs',
  'Newborn Warning Signs: When to See a Pediatrician Immediately',
  'Learn the critical red-flag symptoms in newborns—such as fast breathing, poor feeding, fever, or unusual drowsiness—that need urgent evaluation.',
  'Neonatal Care',
  '/assets/images/drpb/Immediate-care-of-newborn.webp',
  '<p><strong>Quick Answer:</strong> Seek immediate medical attention if your newborn develops a fever (100.4°F / 38°C or higher), fast or labored breathing, poor feeding, persistent vomiting, yellowing of palms/soles, or unusual drowsiness.</p><h2>Emergency Red Flags</h2><ul><li><strong>Breathing difficulty:</strong> Fast breathing (&gt;60 breaths/min), chest retractions, grunting, or bluish lips.</li><li><strong>Fever or low temperature:</strong> Rectal/axillary fever of 38°C (100.4°F) or higher, or unusually cold hands and feet.</li><li><strong>Poor feeding:</strong> Refusing feeds, weak sucking, or fewer than 6 wet diapers in 24 hours after day 5.</li><li><strong>Lethargy or irritability:</strong> Very hard to wake for feeds or nonstop high-pitched crying.</li><li><strong>Jaundice spreading:</strong> Deep yellowing reaching the chest, abdomen, arms, or legs.</li></ul><h2>What Parents Should Do</h2><p>In newborns (first 28 days), health can change quickly. Do not wait for symptoms to pass or give unprescribed medicines—bring your baby to an emergency pediatric department such as Ruby General Hospital, Kolkata immediately.</p>',
  'published'
),
(
  'preterm-baby-care-guide',
  'Preterm Baby Care After Hospital Discharge: A Parent Guide',
  'Practical guidance on keeping preterm newborns warm, supporting feeding and weight gain, preventing infections, and scheduling follow-ups.',
  'Preterm Care',
  '/assets/images/drpb/Newborns.jpg',
  '<p><strong>Quick Answer:</strong> Preterm babies thrive at home with consistent warmth (including skin-to-skin Kangaroo Mother Care), frequent feeding, strict hand hygiene, timely vaccines, and regular pediatrician growth follow-ups.</p><h2>Core Home Care Priorities</h2><ul><li><strong>Warmth &amp; Kangaroo Mother Care:</strong> Preterm infants lose heat easily; skin-to-skin contact helps regulate temperature, heart rate, and bonding.</li><li><strong>Safe Sleep:</strong> Always place your baby on their back on a firm, flat mattress with no loose pillows or blankets.</li><li><strong>Infection Prevention:</strong> Ask every caregiver and visitor to wash hands thoroughly before holding the baby, and avoid crowded places initially.</li><li><strong>Follow-Up Visits:</strong> Track weight gain, vision/hearing checks, developmental milestones, and adjusted vaccination dates closely with your neonatologist.</li></ul>',
  'published'
);
