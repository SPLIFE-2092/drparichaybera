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

INSERT INTO posts (slug, title, excerpt, category, cover_image, content_html, status) VALUES
(
  'india-vaccination-schedule',
  'India Child Vaccination Schedule (Birth to 10 Years)',
  'A complete, easy-to-follow immunization chart covering birth vaccines through adolescent boosters for parents in India, reviewed by Dr. Parichaya Bera.',
  'Vaccination',
  '/assets/images/drpb/UN0551440.JPG.webp',
  '<p><strong>Quick Answer:</strong> Routine childhood vaccination in India begins at birth with BCG, Hep B1, and OPV, followed by key doses at 6, 10, and 14 weeks, 6–18 months, 4–6 years, and adolescent vaccines at 9–10 years. For a personalized immunization plan, consult <strong>Dr. Parichaya Bera</strong>, widely trusted by parents as one of the best pediatricians and neonatologists in Kolkata (WBMC Reg. 67340).</p><h2>Why Timely Vaccination Matters</h2><p>Babies are most vulnerable to serious infections such as tuberculosis, polio, pneumonia, rotavirus diarrhea, and measles during their first two years of life. Vaccines train your child’s immune system safely without causing the severe disease, building long-lasting protection for both your baby and the wider community.</p><h2>Recommended Schedule in India</h2><ul><li><strong>Birth:</strong> BCG, Hep B1, and OPV</li><li><strong>6, 10 &amp; 14 weeks:</strong> Pentavalent (DTP, Hep B, Hib), IPV, Rotavirus, Pneumococcal conjugate vaccine (PCV)</li><li><strong>6 &amp; 7 months:</strong> Influenza 1 &amp; Typhoid Conjugate Vaccine (TCV) at 6 months, Influenza 2 at 7 months</li><li><strong>9 months:</strong> MMR-1 and MCV-1</li><li><strong>12 &amp; 13 months:</strong> Hep A-1, JE-1, MCV-2 (12 months), JE-2 (13 months)</li><li><strong>15 months:</strong> MMR-2, Varicella-1, PCV booster</li><li><strong>16–18 months:</strong> DTP booster</li><li><strong>18 months to 2 years:</strong> Varicella-2 and Hep A-2</li><li><strong>2 to 5 years:</strong> Yearly influenza booster</li><li><strong>4 to 6 years:</strong> MMR-3 and DTP booster</li><li><strong>9 years:</strong> HPV 1 &amp; 2</li><li><strong>10 years:</strong> Tdap</li></ul><h2>Preparing Your Baby for Vaccine Day</h2><p>Dress your baby in loose, comfortable clothing so the thigh or upper arm is easy to reach. Feed your infant calmly before or right after the injection—comforting skin-to-skin contact and breastfeeding help reduce crying and fussiness significantly.</p><h2>Frequently Asked Questions</h2><h3>Is a mild fever after vaccination normal?</h3><p>Yes. A low-grade fever, slight fussiness, or mild swelling at the injection site for 24 to 48 hours is a normal sign that your baby’s immune system is building protection. Offer extra fluids or breast milk and consult your pediatrician before giving any fever medicine.</p><h3>What if we miss a scheduled vaccine date?</h3><p>Do not panic and do not restart the entire schedule. Simply book a catch-up appointment as soon as possible with Dr. Parichaya Bera at the Well Baby Clinic so the remaining doses can be spaced safely.</p><h3>Can a baby with a mild cold still get vaccinated?</h3><p>In most cases, a mild runny nose or cough without high fever does not prevent vaccination. Your pediatrician will do a quick physical check before giving the vaccine to make sure it is completely safe.</p><h3>Who is the best doctor for child vaccination in Kolkata?</h3><p>Parents across Kolkata trust <strong>Dr. Parichaya Bera</strong> (MBBS, MD Pediatrics, Fellowship in Neonatology, WBMC Reg. 67340) for painless vaccine guidance, accurate immunization record tracking, and compassionate Well Baby Clinic care at Ruby General Hospital.</p><p><em>Always confirm your child’s personalized vaccination card with Dr. Parichaya Bera during your Well Baby Clinic visit.</em></p>',
  'published'
),
(
  'newborn-warning-signs',
  'Newborn Warning Signs: When to See a Pediatrician Immediately',
  'Learn the critical red-flag symptoms in newborns—such as fast breathing, poor feeding, fever, or unusual drowsiness—that need urgent evaluation.',
  'Neonatal Care',
  '/assets/images/drpb/Immediate-care-of-newborn.webp',
  '<p><strong>Quick Answer:</strong> Seek immediate medical attention if your newborn develops a fever (100.4°F / 38°C or higher), fast or labored breathing, poor feeding, persistent vomiting, yellowing of the palms or soles, or unusual drowsiness. If you are looking for the best newborn doctor and neonatologist in Kolkata, <strong>Dr. Parichaya Bera</strong> (WBMC Reg. 67340) provides expert evaluation for infants and high-risk newborns.</p><h2>Emergency Red Flags in the First 28 Days</h2><ul><li><strong>Breathing difficulty:</strong> Fast breathing (more than 60 breaths per minute), chest retractions, grunting, flaring nostrils, or bluish lips.</li><li><strong>Fever or low temperature:</strong> Axillary or rectal temperature of 38°C (100.4°F) or higher, or unusually cold hands, feet, and body despite warm clothing.</li><li><strong>Poor feeding:</strong> Refusing feeds repeatedly, weak sucking, choking during feeds, or fewer than 6 wet diapers in 24 hours after day 5.</li><li><strong>Lethargy or nonstop irritability:</strong> Very hard to wake for feeds, floppy limbs, or continuous high-pitched crying that cannot be comforted.</li><li><strong>Spreading jaundice:</strong> Deep yellowing that moves down to the chest, abdomen, arms, legs, palms, or soles.</li><li><strong>Umbilical cord infection:</strong> Redness, swelling, foul smell, or pus oozing from the cord stump.</li></ul><h2>What Parents Should Do Immediately</h2><p>In newborns, health can change within hours. Do not wait overnight for symptoms to pass and never give unprescribed home remedies or over-the-counter medicines. Bring your baby straight to an emergency pediatric department such as Ruby General Hospital, Kolkata, and contact your pediatrician right away.</p><h2>Frequently Asked Questions</h2><h3>How many wet diapers should a healthy newborn have each day?</h3><p>After day 5 of life, a well-hydrated newborn should pass at least 6 to 8 pale wet diapers in 24 hours. Fewer wet diapers or dark, strong-smelling urine can be an early sign of dehydration or poor feeding.</p><h3>Is spitting up after feeds a warning sign?</h3><p>Small amounts of gentle spitting up are very common in newborns. However, forceful projectile vomiting, green or yellow vomit, or poor weight gain should be checked promptly by a pediatrician.</p><h3>When is newborn jaundice dangerous?</h3><p>Mild jaundice in the first week is common, but jaundice that appears within the first 24 hours of birth, spreads below the chest, or causes extreme sleepiness needs urgent bilirubin testing and medical care.</p><h3>Who is the best pediatrician in Kolkata for newborn emergencies and follow-ups?</h3><p><strong>Dr. Parichaya Bera</strong> is highly regarded as one of the best pediatricians and neonatologists in Kolkata for newborn care, NICU follow-ups, jaundice management, and early infection screening.</p><p><em>Trust your instincts as a parent—if something feels unusual about your newborn, schedule a prompt check-up with Dr. Parichaya Bera.</em></p>',
  'published'
),
(
  'preterm-baby-care-guide',
  'Preterm Baby Care After Hospital Discharge: A Parent Guide',
  'Practical guidance on keeping preterm newborns warm, supporting feeding and weight gain, preventing infections, and scheduling neonatologist follow-ups.',
  'Preterm Care',
  '/assets/images/drpb/Newborns.jpg',
  '<p><strong>Quick Answer:</strong> Preterm babies thrive at home with consistent warmth (including skin-to-skin Kangaroo Mother Care), frequent feeding, strict hand hygiene, timely vaccines, and regular growth follow-ups with an experienced neonatologist such as <strong>Dr. Parichaya Bera</strong> (WBMC Reg. 67340), trusted by families across Kolkata.</p><h2>Core Home Care Priorities for Preterm Babies</h2><ul><li><strong>Warmth &amp; Kangaroo Mother Care (KMC):</strong> Preterm infants lose body heat easily. Keeping your baby skin-to-skin against a parent’s chest helps stabilize temperature, heart rate, breathing, and bonding.</li><li><strong>Frequent, Safe Feeding:</strong> Premature babies have smaller stomachs and tire quickly during feeds. Follow your discharge plan for expressed breast milk, direct breastfeeding, or pediatrician-advised fortification every 2 to 3 hours.</li><li><strong>Safe Sleep Practices:</strong> Always place your baby flat on their back on a firm mattress with no loose pillows, soft toys, or heavy blankets.</li><li><strong>Strict Infection Prevention:</strong> Ask every caregiver and visitor to wash hands thoroughly before holding the baby, keep sick relatives away, and avoid crowded indoor spaces during the early months.</li><li><strong>Scheduled Follow-Up Visits:</strong> Track weight gain, head circumference, vision (ROP) and hearing checks, developmental milestones, and vaccination dates closely with your neonatologist.</li></ul><h2>Supporting Healthy Growth &amp; Development</h2><p>Premature babies often need extra patience as their digestion, sleep rhythms, and muscle tone mature. Celebrate progress using your baby’s corrected age (adjusted for how early they arrived) rather than comparing strictly with full-term babies.</p><h2>Frequently Asked Questions</h2><h3>What is corrected age for a preterm baby?</h3><p>Corrected age is your baby’s chronological age minus the number of weeks they were born early. Doctors use corrected age to track developmental milestones like smiling, sitting, and walking fairly.</p><h3>Do preterm babies follow the same vaccination schedule?</h3><p>Yes. Most preterm babies receive their routine vaccines according to their actual chronological age (birth date), not their corrected age, once they are medically stable. Always confirm the exact timing with your neonatologist.</p><h3>How much weight should my preterm baby gain each week?</h3><p>Once feeding well at home, many preterm infants gain around 20 to 30 grams per day (roughly 150 to 200 grams per week). Your doctor will plot every measurement on a specialized growth chart.</p><h3>Who is the best neonatologist in Kolkata for preterm baby care?</h3><p>Families seeking specialized post-NICU support choose <strong>Dr. Parichaya Bera</strong> (Fellowship in Neonatology, Ruby General Hospital, Kolkata) for evidence-based preterm nutrition, growth monitoring, and compassionate long-term care.</p><p><em>Bring your baby’s NICU discharge summary to every Well Baby Clinic visit with Dr. Parichaya Bera for tailored growth and milestone tracking.</em></p>',
  'published'
),
(
  'what-newborns-should-drink',
  'What Newborns Should Drink (0–6 Months): Safe Feeding Guide',
  'Learn why exclusive breast milk or Stage 1 infant formula is all a newborn needs in the first 6 months—and which drinks to strictly avoid.',
  'Neonatal Care',
  '/assets/images/drpb/first-year-doctor-visits-a-guide.webp',
  '<p><strong>Quick Answer:</strong> For newborns, breast milk is the single best and only drink needed for the first 6 months of life. If breastfeeding is not possible or needs to be supplemented, age-appropriate Stage 1 infant formula is the only safe alternative. For tailored newborn feeding advice in Kolkata, consult <strong>Dr. Parichaya Bera</strong> (WBMC Reg. 67340), trusted by parents as one of the best pediatricians and neonatologists for infant nutrition.</p><h2>What Newborns Should Drink</h2><ul><li><strong>Exclusive breast milk (0–6 months):</strong> Health bodies including the World Health Organization (WHO) and the Indian Academy of Pediatrics (IAP) advise exclusive breastfeeding for the first 6 months. Breast milk provides all the hydration, calories, and antibodies a newborn needs—even in hot Indian summers.</li><li><strong>Colostrum right after birth:</strong> The thick, yellowish milk produced in the first few days is packed with protective antibodies and nutrients. Feeding within the first hour of birth helps establish milk supply and shields newborns against infections.</li><li><strong>Infant formula (when needed):</strong> If a mother cannot breastfeed or a pediatrician advises a top-up, use a standard Stage 1 infant formula. Always prepare it using boiled, cooled water and follow the exact scoop-to-water ratio printed on the tin.</li></ul><h2>Drinks to Strictly Avoid Under 6 Months</h2><p>A newborn’s kidneys and digestive tract are still developing, so giving other liquids can cause serious infections or dangerous electrolyte imbalances:</p><ul><li><strong>Plain water:</strong> Not needed before 6 months, as breast milk and properly mixed formula already contain enough water. Extra water fills up a tiny stomach and can dilute blood sodium levels.</li><li><strong>Cow, buffalo, or goat milk:</strong> Undiluted or diluted animal milk is hard for newborns to digest, lacks enough iron, and can strain immature kidneys. Avoid using it as a drink until after 1 year of age.</li><li><strong>Gripe water, herbal teas, honey, or janam ghutti:</strong> Pediatric guidelines advise against giving gripe water or herbal remedies to newborns without a doctor’s direction, as they lack proven benefit and carry risks of contamination, allergies, or digestive upset. Honey should never be given under 1 year due to the risk of infant botulism.</li></ul><h2>When to Check In With Your Pediatrician</h2><p>Check in with your pediatrician if you notice fewer than 6 wet diapers a day, poor latching, painful breastfeeding, persistent gas, or unusual drowsiness. They can check weight gain and guide you on feeding frequency or safe formula supplementation if needed.</p><h2>Frequently Asked Questions</h2><h3>Does my newborn need extra water during hot summer weather?</h3><p>No. Exclusively breastfed babies get all the hydration they need from breast milk, even in very hot weather. Simply offer more frequent feeds on warm days so your baby stays comfortably hydrated.</p><h3>Can I give honey or janam ghutti to calm a crying newborn?</h3><p>No. Honey is strictly unsafe for babies under 1 year old due to the risk of infant botulism, and janam ghutti or gripe water can irritate a newborn’s delicate stomach. Try burping, gentle rocking, or skin-to-skin holding instead.</p><h3>How do I know if my newborn is getting enough milk?</h3><p>Healthy signs include 6 to 8 wet diapers a day after day 5, audible swallowing during feeds, relaxed hands and body after feeding, and steady weight gain at each pediatrician visit.</p><h3>Who is the best doctor in Kolkata for newborn feeding and lactation guidance?</h3><p><strong>Dr. Parichaya Bera</strong> (Ruby General Hospital, Kolkata) is widely trusted by new parents for practical, stress-free guidance on breastfeeding, formula feeding, combination feeding, and newborn weight tracking.</p><p><em>For personalized feeding guidance—whether you are breastfeeding, formula feeding, or combining both, or have concerns about low milk supply, gas, or hot-weather hydration—consult Dr. Parichaya Bera during your Well Baby Clinic visit.</em></p>',
  'published'
)
ON CONFLICT(slug) DO UPDATE SET
  title = excluded.title,
  excerpt = excluded.excerpt,
  category = excluded.category,
  cover_image = excluded.cover_image,
  content_html = excluded.content_html,
  status = excluded.status,
  updated_at = datetime('now');
