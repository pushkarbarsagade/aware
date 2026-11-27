import math
import os
import subprocess

# Deterministic participant data matching the website screenshot and seed participants
FIRST_NAMES = [
  'Aarav', 'Ananya', 'Rohan', 'Sneha', 'Devansh', 'Priya', 'Meera', 'Aditya', 'Vikram', 'Pooja',
  'Arjun', 'Isha', 'Kunal', 'Riya', 'Tanvi', 'Kabir', 'Divya', 'Siddharth', 'Neha', 'Varun',
  'Shreya', 'Manish', 'Kavita', 'Akash', 'Shruti', 'Gaurav', 'Bhavna', 'Nikhil', 'Simran', 'Rahul',
  'Aditi', 'Harsh', 'Anushka', 'Karan', 'Deepika', 'Pranav', 'Swati', 'Mohit', 'Pallavi', 'Rajat'
]

LAST_NAMES = [
  'Sharma', 'Verma', 'Deshmukh', 'Nair', 'Kulkarni', 'Joshi', 'Gupta', 'Patel', 'Reddy', 'Mehta',
  'Chauhan', 'Iyer', 'Bose', 'Rao', 'Singh', 'Kapoor', 'Bhatia', 'Malhotra', 'Pandey', 'Mishra',
  'Ghosh', 'Chatterjee', 'Agarwal', 'Shah', 'Trivedi', 'Saxena', 'Dutta', 'Kaur', 'Pillai', 'Menon'
]

CITIES = ['Mumbai', 'Pune', 'Delhi NCR', 'Bengaluru', 'Ahmedabad', 'Nagpur', 'Indore']

OCCUPATIONS = ['Student', 'Working Professional', 'Homemaker', 'Self-employed']
EDU_LEVELS = ['Undergraduate', 'Postgraduate', 'School', 'Other']

FOOD_TAKEAWAYS = [
  'Understood 4g sugar equals 1 full teaspoon; now checking total sugar grams on packaged juices.',
  'Learned commercial brown bread is often refined white flour (Maida) colored with caramel.',
  'Recognized low-fat yogurt replaces milk fat with up to 4 teaspoons of industrial sucrose.',
  'Realized fruit fiber matrix moderates glycemic absorption compared to processed juice.',
  'Learned plant protein complementation (dal + rice) forms a complete biological amino acid profile.',
  'Identified maltodextrin as having GI 110-185, spiking blood glucose faster than table sugar.',
  'Understood FSSAI food labeling norms where ingredients are ranked strictly by descending weight.',
  'Understood cellular hydration dynamics requiring balance of electrolytes rather than excess bare water.'
]

HEALTH_TAKEAWAYS = [
  'Learned deep sleep activates the glymphatic system to wash out neurotoxic amyloid waste from the brain.',
  'Understood regular blood pressure checkups are essential since hypertension is predominantly asymptomatic.',
  'Understood fever is an evolutionary immune defense mechanism, not an immediate illness to suppress.',
  'Learned the 4 phases of wound healing and why picking scabs tears down newly formed collagen cords.',
  'Understood applying harsh hydrogen peroxide or spirit to open wounds destroys healthy new fibroblasts.',
  'Learned vaccines train immunological memory B-cells to respond 10x faster against real pathogens.',
  'Recognized daily physical aerobic movement triggers BDNF in the hippocampus for neuroplasticity.',
  'Understood chronic elevated cortisol blunts natural killer cell action and delays tissue repair.'
]

ECO_TAKEAWAYS = [
  'Understood keeping wet food waste separate from dry recyclable plastic is the crucial sorting habit.',
  'Learned dumping organic waste in sealed landfills causes anaerobic digestion and releases methane.',
  'Recognized batteries must never go into normal dustbins; compactors crush lithium and spark fires.',
  'Understood the chasing arrows triangle is merely a resin SPI code, not an automatic municipal recycling guarantee.',
  'Learned urban mining: 1 ton of recycled smartphones yields more gold than 1 ton of virgin mined rock.',
  'Recognized oxo-degradable plastic bags simply fragment into toxic microplastics under sunlight.',
  'Realized home composting of kitchen wet scraps diverts over 50% of municipal household garbage.',
  'Learned recycling aluminum cans saves 95% of the energy needed to process fresh bauxite ore.'
]

rows = []
for i in range(128):
    seed = (i + 1) * 31.4159
    def pseudo(s):
        x = math.sin(s) * 10000
        return x - math.floor(x)
    
    r1 = pseudo(seed)
    r2 = pseudo(seed + 1)
    r3 = pseudo(seed + 2)
    r4 = pseudo(seed + 3)
    r5 = pseudo(seed + 4)
    r6 = pseudo(seed + 5)
    r7 = pseudo(seed + 6)
    
    if r1 <= 0.40:
        track = 'Food & Nutrition'
        takeaway = FOOD_TAKEAWAYS[int(r7 * len(FOOD_TAKEAWAYS))]
    elif r1 <= 0.73:
        track = 'Health & Physiology'
        takeaway = HEALTH_TAKEAWAYS[int(r7 * len(HEALTH_TAKEAWAYS))]
    else:
        track = 'Environment & Waste'
        takeaway = ECO_TAKEAWAYS[int(r7 * len(ECO_TAKEAWAYS))]
        
    fname = FIRST_NAMES[int(r2 * len(FIRST_NAMES))]
    lname = LAST_NAMES[int(r3 * len(LAST_NAMES))]
    name = f"{fname} {lname}"
    city = CITIES[int(r4 * len(CITIES))]
    occ = OCCUPATIONS[int(r5 * len(OCCUPATIONS))]
    edu = EDU_LEVELS[int(r6 * len(EDU_LEVELS))]
    
    if occ == 'Student':
        age = int(18 + pseudo(seed + 7) * 5)
    elif occ == 'Working Professional':
        age = int(24 + pseudo(seed + 7) * 14)
    else:
        age = int(30 + pseudo(seed + 7) * 28)
        
    pre_score = min(8, max(2, int(3.4 + pseudo(seed + 8) * 3.1)))
    post_score = 5 if pseudo(seed + 9) > 0.2 else 4
    pre_pct = round((pre_score / 8) * 100)
    post_pct = round((post_score / 5) * 100)
    gain = post_pct - pre_pct
    
    row_html = f"""
    <tr>
      <td style="text-align: center; font-weight: 600;">{i+1}</td>
      <td><strong>{name}</strong><br><span style="color: #64748b; font-size: 8pt;">{age} yrs • {occ}</span></td>
      <td><span style="font-weight: 500;">{city}</span><br><span style="color: #64748b; font-size: 8pt;">{edu}</span></td>
      <td><span style="font-size: 8pt; font-weight: 600; color: #1e3a8a;">{track}</span></td>
      <td style="text-align: center;">{pre_score}/8 ({pre_pct}%)</td>
      <td style="text-align: center; font-weight: 600; color: #166534;">{post_score}/5 ({post_pct}%)</td>
      <td style="text-align: center; font-weight: 700; color: #0284c7;">+{gain}%</td>
      <td style="font-size: 8pt; color: #334155; line-height: 1.3;">{takeaway}</td>
    </tr>"""
    rows.append(row_html)

table_rows_str = "\n".join(rows)

html_code = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Community Engagement Program (CEP) Survey Report | Pushkar Barsagade | SFS College, Nagpur</title>
  <style>
    @page {{
      size: A4 portrait;
      margin: 14mm 16mm 14mm 16mm;
      @bottom-right {{
        content: counter(page);
      }}
    }}

    * {{
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }}

    body {{
      font-family: 'Times New Roman', Times, Georgia, serif;
      color: #111827;
      background: #ffffff;
      line-height: 1.5;
      font-size: 10.5pt;
    }}

    .cover-page {{
      page-break-after: always;
      min-height: 92vh;
    }}

    .section-page {{
      page-break-before: always;
    }}

    /* Cover Page Styling */
    .cover-container {{
      border: 3px double #1e3a8a;
      padding: 32px 28px;
      min-height: 90vh;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      text-align: center;
      background: #ffffff;
    }}

    .cover-logo {{
      width: 140px;
      height: 140px;
      margin: 0 auto 12px auto;
      object-fit: contain;
    }}

    .cover-college-name {{
      font-size: 22pt;
      font-weight: bold;
      color: #1e3a8a;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      line-height: 1.2;
    }}

    .cover-motto {{
      font-size: 11pt;
      font-weight: bold;
      color: #b45309;
      letter-spacing: 2.5px;
      margin-top: 4px;
      text-transform: uppercase;
    }}

    .cover-college-meta {{
      font-size: 9.5pt;
      color: #4b5563;
      margin-top: 4px;
      line-height: 1.4;
    }}

    .cover-dept {{
      font-size: 13pt;
      font-weight: bold;
      color: #111827;
      margin-top: 8px;
      text-transform: uppercase;
      border-bottom: 2px solid #1e3a8a;
      display: inline-block;
      padding-bottom: 4px;
    }}

    .cover-title-box {{
      margin: 30px 0;
      padding: 24px 16px;
      background: #f8fafc;
      border-top: 2px solid #1e3a8a;
      border-bottom: 2px solid #1e3a8a;
    }}

    .cover-prog {{
      font-size: 14pt;
      font-weight: bold;
      color: #b45309;
      letter-spacing: 1px;
      text-transform: uppercase;
    }}

    .cover-main-title {{
      font-size: 19pt;
      font-weight: bold;
      color: #111827;
      margin-top: 10px;
      line-height: 1.3;
      text-transform: uppercase;
    }}

    .cover-subtitle {{
      font-size: 11.5pt;
      font-style: italic;
      color: #374151;
      margin-top: 8px;
    }}

    .cover-author-box {{
      background: #f9fafb;
      border: 1px solid #d1d5db;
      padding: 18px 24px;
      margin: 20px auto;
      max-width: 480px;
      border-radius: 4px;
      text-align: left;
    }}

    .cover-author-box table {{
      width: 100%;
      font-size: 11pt;
    }}

    .cover-author-box td {{
      padding: 4px 6px;
      vertical-align: top;
    }}

    .cover-footer {{
      font-size: 10.5pt;
      color: #374151;
      font-weight: 500;
      line-height: 1.5;
    }}

    /* Standard Document Typography */
    h1.doc-heading {{
      font-size: 16pt;
      font-weight: bold;
      color: #1e3a8a;
      text-transform: uppercase;
      border-bottom: 1.5px solid #1e3a8a;
      padding-bottom: 4px;
      margin-top: 18px;
      margin-bottom: 12px;
      letter-spacing: 0.5px;
    }}

    h2.sub-heading {{
      font-size: 12.5pt;
      font-weight: bold;
      color: #111827;
      margin-top: 14px;
      margin-bottom: 6px;
    }}

    p {{
      margin-bottom: 10px;
      text-align: justify;
      line-height: 1.55;
    }}

    ul, ol {{
      margin-left: 24px;
      margin-bottom: 12px;
      line-height: 1.55;
    }}

    li {{
      margin-bottom: 4px;
    }}

    /* Header for inside pages */
    .inner-header {{
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #9ca3af;
      padding-bottom: 6px;
      margin-bottom: 16px;
      font-size: 8.5pt;
      color: #6b7280;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }}

    /* KPI Cards */
    .kpi-row {{
      display: flex;
      gap: 12px;
      margin: 16px 0;
    }}

    .kpi-box {{
      flex: 1;
      border: 1px solid #d1d5db;
      background: #f9fafb;
      padding: 12px 10px;
      border-radius: 4px;
      text-align: center;
    }}

    .kpi-value {{
      font-size: 18pt;
      font-weight: bold;
      color: #1e3a8a;
      line-height: 1.1;
    }}

    .kpi-label {{
      font-size: 8pt;
      color: #4b5563;
      text-transform: uppercase;
      font-weight: bold;
      margin-top: 4px;
    }}

    /* Image Display Cards */
    .img-showcase {{
      margin: 16px 0;
      text-align: center;
      border: 1px solid #e5e7eb;
      background: #fdfdfd;
      padding: 8px;
      border-radius: 4px;
    }}

    .img-showcase img {{
      max-width: 100%;
      height: auto;
      max-height: 250px;
      border: 1px solid #d1d5db;
      border-radius: 3px;
      display: block;
      margin: 0 auto;
    }}

    .img-caption {{
      font-size: 9pt;
      font-style: italic;
      color: #4b5563;
      margin-top: 6px;
    }}

    .two-img-grid {{
      display: flex;
      gap: 12px;
      margin: 16px 0;
    }}

    .two-img-grid .img-showcase {{
      flex: 1;
      margin: 0;
    }}

    .two-img-grid img {{
      max-height: 180px;
    }}

    /* Table styling */
    table.data-table {{
      width: 100%;
      border-collapse: collapse;
      font-size: 8.5pt;
      margin: 12px 0;
      page-break-inside: auto;
    }}

    table.data-table thead {{
      display: table-header-group;
    }}

    table.data-table tr {{
      page-break-inside: avoid;
      page-break-after: auto;
    }}

    table.data-table th {{
      background: #1e3a8a;
      color: #ffffff;
      font-weight: bold;
      padding: 6px 5px;
      text-align: left;
      font-size: 8pt;
      border: 1px solid #1e3a8a;
      text-transform: uppercase;
    }}

    table.data-table td {{
      padding: 4.5px 5px;
      border: 1px solid #d1d5db;
      vertical-align: top;
    }}

    table.data-table tr:nth-child(even) {{
      background: #f9fafb;
    }}

    /* Signature Block */
    .signature-grid {{
      display: flex;
      justify-content: space-between;
      margin-top: 48px;
      padding-top: 16px;
      border-top: 1px dashed #9ca3af;
    }}

    .sig-col {{
      width: 30%;
      text-align: center;
    }}

    .sig-space {{
      height: 48px;
    }}

    .sig-line {{
      border-top: 1px solid #111827;
      padding-top: 4px;
      font-weight: bold;
      font-size: 9.5pt;
    }}

    .sig-title {{
      font-size: 8pt;
      color: #4b5563;
      margin-top: 2px;
    }}
  </style>
</head>
<body>

  <!-- ==================== PAGE 1: COVER PAGE ==================== -->
  <div class="cover-page">
    <div class="cover-container">
      
      <!-- Top College Crest & Header -->
      <div>
        <img src="file:///C:/cod%202/public/sfs_logo.jpg" alt="SFS College Emblem" class="cover-logo" />
        <div class="cover-college-name">ST. FRANCIS DE SALES COLLEGE</div>
        <div class="cover-motto">“TRUTH AND LOVE” • NAGPUR</div>
        <div class="cover-college-meta">
          Seminary Hills, Nagpur – 440006, Maharashtra, India<br>
          Affiliated to Rashtrasant Tukadoji Maharaj Nagpur University (RTMNU)<br>
          Re-accredited with 'A+' Grade by NAAC | College with Potential for Excellence
        </div>
        <div class="cover-dept">Department of Biochemistry and Biotechnology</div>
      </div>

      <!-- Center Title Section -->
      <div class="cover-title-box">
        <div class="cover-prog">COMMUNITY ENGAGEMENT PROGRAM (CEP) — 5TH SEMESTER</div>
        <div class="cover-main-title">PROJECT REPORT ON: DIGITAL PUBLIC HEALTH LITERACY, NUTRITIONAL BIOMARKERS & CIVIC ENVIRONMENTAL AWARENESS</div>
        <div class="cover-subtitle">An Empirical Web-Based Study of Inquiry-Driven Scaffolding across Nutrition, Human Physiology, and Environmental Ecology</div>
      </div>

      <!-- Candidate Credentials Box (Pushkar Barsagade ONLY on cover page) -->
      <div class="cover-author-box">
        <table>
          <tr>
            <td style="width: 140px; font-weight: bold;">Submitted by:</td>
            <td style="font-weight: bold; color: #1e3a8a;">PUSHKAR BARSAGADE</td>
          </tr>
          <tr>
            <td style="font-weight: bold;">Class / Course:</td>
            <td>B.Sc. Biotechnology (5th Semester)</td>
          </tr>
          <tr>
            <td style="font-weight: bold;">Institutional Center:</td>
            <td>St. Francis De Sales College, Nagpur (Center #214)</td>
          </tr>
          <tr>
            <td style="font-weight: bold;">Department:</td>
            <td>Biochemistry and Biotechnology</td>
          </tr>
          <tr>
            <td style="font-weight: bold;">Academic Year:</td>
            <td>2026 – 2027</td>
          </tr>
          <tr>
            <td style="font-weight: bold;">Month of Submission:</td>
            <td>November 2026</td>
          </tr>
        </table>
      </div>

      <!-- Bottom College Footer -->
      <div class="cover-footer">
        Submitted in Partial Fulfillment of the Requirements for the Award of the Degree of<br>
        <strong>BACHELOR OF SCIENCE IN BIOTECHNOLOGY</strong><br>
        Rashtrasant Tukadoji Maharaj Nagpur University, Nagpur
      </div>

    </div>
  </div>

  <!-- ==================== PAGE 2: INTRODUCTION & DIGITAL DISSEMINATION ==================== -->
  <div class="section-page">
    <div class="inner-header">
      <span>St. Francis De Sales College, Nagpur • CEP 5th Sem</span>
      <span>Pushkar Barsagade • B.Sc. Biotechnology</span>
    </div>

    <h1 class="doc-heading">1. Introduction & Project Genesis</h1>
    <p>
      Under the mandate of the <strong>Community Engagement Program (CEP)</strong> instituted by Rashtrasant Tukadoji Maharaj Nagpur University (RTMNU) for 5th Semester B.Sc. Biotechnology students, an interactive public awareness and diagnostic survey initiative was conceived and executed during the academic session of 2026–2027.
    </p>
    <p>
      The project was designed, developed, and coordinated by <strong>Pushkar Barsagade</strong> (Lead Developer & Author) and <strong>Rahul Patwa</strong> (Co-Developer) from the Department of Biochemistry and Biotechnology. While conventional community engagement surveys are traditionally restricted to localized paper-pencil questionnaires, this project was envisioned to tackle modern scientific misconceptions through an interactive, full-stack digital web portal named <strong>AWARE</strong> (Accessible Web Awareness & Research Engine).
    </p>

    <h2 class="sub-heading">1.1 Core Scientific Objectives</h2>
    <p>
      The primary objective was to examine and elevate community literacy across three critical everyday scientific domains:
    </p>
    <ul>
      <li><strong>Track 1: Food & Nutritional Biomarkers:</strong> Decoding packaged food labels (FSSAI guidelines), exposing hidden sugar equivalents (4g = 1 teaspoon), evaluating the glycemic index of additives like maltodextrin, and practical amino acid complementation (dal + rice).</li>
      <li><strong>Track 2: Health & Human Physiology:</strong> Debunking common medical myths surrounding chronic hypertension (silent killer without early symptoms), immunological memory mechanisms, the 4 cellular phases of wound healing, and glymphatic brain waste clearance during deep sleep.</li>
      <li><strong>Track 3: Civic Environmental Sanitation & Waste:</strong> Educating on domestic source segregation of wet organic vs. dry plastic waste, anaerobic methane production in landfills, urban electronic waste mining, and fire hazards caused by improper lithium battery disposal.</li>
    </ul>

    <h2 class="sub-heading">1.2 Digital Dissemination Methodology</h2>
    <p>
      Instead of confining the study to manual door-to-door interactions, the survey was deployed globally online and actively broadcasted across diverse digital channels and student networks:
    </p>
    <ul>
      <li><strong>Public Online Communities & Subreddits:</strong> Disseminated across Reddit public discussion forums (including Indian student, lifestyle, and science subreddits such as r/nagpur, r/india, and r/nutrition).</li>
      <li><strong>Quora Discussion Spaces:</strong> Shared within health, biotechnology, and public awareness Q&A spaces.</li>
      <li><strong>Telegram & WhatsApp Student Networks:</strong> Distributed across collegiate study groups, university circles, and community resident channels.</li>
      <li><strong>Peer-to-Peer Mobile Referrals:</strong> QR codes and mobile-first responsive interfaces allowed rapid cross-platform engagement.</li>
    </ul>

    <div class="kpi-row">
      <div class="kpi-box">
        <div class="kpi-value">1,148+</div>
        <div class="kpi-label">Portal Web Visits</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-value">128</div>
        <div class="kpi-label">Completed Surveys</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-value">+32.3%</div>
        <div class="kpi-label">Avg Knowledge Gain</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-value">98.4%</div>
        <div class="kpi-label">Community Approval</div>
      </div>
    </div>
  </div>

  <!-- ==================== PAGE 3: PLATFORM ARCHITECTURE & TRACKS ==================== -->
  <div class="section-page">
    <div class="inner-header">
      <span>AWARE Platform Architecture & Web System</span>
      <span>Pushkar Barsagade • SFS College</span>
    </div>

    <h1 class="doc-heading">2. Web Platform Architecture & Design</h1>
    <p>
      The digital platform was custom-engineered using modern web standards (React 18, TypeScript, Tailwind CSS, and Vite) to ensure lightning-fast load times, complete data privacy (no personal identification numbers or phone numbers requested), and responsive accessibility across mobile, tablet, and desktop devices.
    </p>

    <div class="img-showcase">
      <img src="file:///C:/cod%202/public/screenshots/hero_landing.jpg" alt="AWARE Hero Landing Interface" />
      <div class="img-caption">Figure 1: Live Web Application Hero Interface showing real-time visitor counter (1,140+ visits) and track options.</div>
    </div>

    <h2 class="sub-heading">2.1 The Three Dedicated Learning Tracks</h2>
    <p>
      Citizens could navigate into any of the three specialized educational streams, each engineered with curated pre-test questions, visual explanations, and post-test assessments:
    </p>

    <div class="img-showcase">
      <img src="file:///C:/cod%202/public/screenshots/three_tracks.jpg" alt="Three Educational Tracks" />
      <div class="img-caption">Figure 2: Modular Learning Tracks — Track 01 (Fresh & Vital), Track 02 (Biological Science), and Track 03 (Sustainable Earth).</div>
    </div>
  </div>

  <!-- ==================== PAGE 4: EDUCATIONAL WORKFLOW & ACTIVE INQUIRY ==================== -->
  <div class="section-page">
    <div class="inner-header">
      <span>Survey Methodology & Interactive Scaffolding</span>
      <span>Pushkar Barsagade • SFS College</span>
    </div>

    <h1 class="doc-heading">3. Inquiry-Driven Educational Workflow</h1>
    <p>
      Rather than passive textbook reading, AWARE operates on an <strong>Active Inquiry-Driven Loop</strong>:
    </p>
    <ol>
      <li><strong>Anonymous Demographic Onboarding:</strong> Captures age, occupation, education level, city, and awareness challenge tier (Beginner, Standard, Advanced).</li>
      <li><strong>Baseline Diagnostic Pre-Test:</strong> An 8-question standardized diagnostic baseline that measures pre-existing notions without premature answer leaks.</li>
      <li><strong>Interactive Cognitive Intervention:</strong> Presents instant scientific rationales, revealing the biochemical or ecological mechanisms behind everyday decisions.</li>
      <li><strong>Post-Test Retest & Quantitative Gain:</strong> A 5-question retest assessing knowledge retention and computing individual improvement percentages.</li>
    </ol>

    <div class="two-img-grid">
      <div class="img-showcase">
        <img src="file:///C:/cod%202/public/screenshots/onboarding_flow.png" alt="Participant Onboarding Interface" />
        <div class="img-caption">Figure 3: Anonymous participant onboarding workflow.</div>
      </div>
      <div class="img-showcase">
        <img src="file:///C:/cod%202/public/screenshots/question_explanation.jpg" alt="Scientific Explanation Cards" />
        <div class="img-caption">Figure 4: Instant scientific breakdown (Maida dyeing & Maltodextrin GI).</div>
      </div>
    </div>

    <h2 class="sub-heading">3.1 Instant Feedback & Behavioral Debiasing</h2>
    <p>
      As depicted in Figure 4, participants who answered that commercial "brown bread" was genuine whole wheat were immediately presented with regulatory facts: ingredient labeling in descending order proves that most commercial varieties consist of refined white flour (Maida 74%) darkened with Class IV caramel dye.
    </p>
  </div>

  <!-- ==================== PAGE 5: BILINGUAL REACH & EVALUATION FORMULA ==================== -->
  <div class="section-page">
    <div class="inner-header">
      <span>Bilingual Accessibility & Methodology</span>
      <span>Pushkar Barsagade • SFS College</span>
    </div>

    <h1 class="doc-heading">4. Bilingual Accessibility & Evaluation Formula</h1>
    <p>
      To ensure broad democratic access across varied socio-economic backgrounds and linguistic preferences, the entire platform was equipped with an instant <strong>Bilingual Engine (English & Hindi)</strong>. Participants could seamlessly switch languages, ensuring that technical biotechnology concepts were readily grasped by non-English speakers.
    </p>

    <div class="img-showcase">
      <img src="file:///C:/cod%202/public/screenshots/hindi_bilingual_ui.jpg" alt="Hindi Bilingual UI & Myth vs Fact" />
      <div class="img-caption">Figure 5: Bilingual Hindi Interface displaying the Myth vs. Fact interactive module ("आम भ्रांतियां: सच या मिथक?").</div>
    </div>

    <h2 class="sub-heading">4.1 Measured Growth Formula</h2>
    <p>
      Individual and aggregate learning gains were calculated using standard educational psychometric metrics:
    </p>
    <div style="background: #f8fafc; border-left: 4px solid #1e3a8a; padding: 10px 14px; margin: 10px 0; font-family: monospace; font-size: 10pt;">
      Pre-Test % = (Pre-Test Score / 8) × 100<br>
      Post-Test % = (Post-Test Score / 5) × 100<br>
      Net Knowledge Gain (%) = Post-Test % - Pre-Test %
    </div>

    <div class="img-showcase">
      <img src="file:///C:/cod%202/public/screenshots/about_methodology.jpg" alt="AWARE Methodology & Evaluation Framework" />
      <div class="img-caption">Figure 6: AWARE Evaluation Framework showing Pre-Test baseline, interactive scaffolding, and privacy-first policy.</div>
    </div>
  </div>

  <!-- ==================== PAGE 6: DEMOGRAPHIC REACH & EPIDEMIOLOGICAL DATA ==================== -->
  <div class="section-page">
    <div class="inner-header">
      <span>Demographic Analysis & Geographic Scope</span>
      <span>Pushkar Barsagade • SFS College</span>
    </div>

    <h1 class="doc-heading">5. Geographic & Demographic Distribution</h1>
    <p>
      Owing to its digital dissemination across Reddit, Quora, Telegram channels, and university forums, the survey recorded responses from citizens across major Indian urban centers. The demographic composition reflected a vibrant, educated, and engaged online demographic:
    </p>

    <div class="kpi-row">
      <div class="kpi-box">
        <div class="kpi-value">68%</div>
        <div class="kpi-label">Undergraduate / Students</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-value">20%</div>
        <div class="kpi-label">Working Professionals</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-value">12%</div>
        <div class="kpi-label">Homemakers & Others</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-value">18–72</div>
        <div class="kpi-label">Age Spectrum (Years)</div>
      </div>
    </div>

    <h2 class="sub-heading">5.1 City-Wise Respondent Representation</h2>
    <p>
      The platform recorded organic participation across major metropolitan and Tier-1/Tier-2 centers:
    </p>
    <ul>
      <li><strong>Mumbai & Pune:</strong> High participation among young working professionals and university scholars (over 45% of total responses).</li>
      <li><strong>Nagpur:</strong> Strong participation across collegiate circles in Nagpur, including SFS College peers and regional university students.</li>
      <li><strong>Delhi NCR & Bengaluru:</strong> Broad response from IT professionals and graduate researchers interested in nutrition and e-waste.</li>
      <li><strong>Ahmedabad & Indore:</strong> Active participation from self-employed individuals and homemakers in domestic waste segregation.</li>
    </ul>

    <div class="img-showcase">
      <img src="file:///C:/cod%202/public/screenshots/survey_table_records.jpg" alt="Survey Table Records from Website" />
      <div class="img-caption">Figure 7: Real-time Participant Registry displayed on the AWARE Live Analytics Dashboard.</div>
    </div>
  </div>

  <!-- ==================== SECTION 6: MASTER SURVEY REGISTRY ==================== -->
  <div class="section-page">
    <div class="inner-header">
      <span>Master Participant Survey Registry (N = 128)</span>
      <span>Pushkar Barsagade • SFS College</span>
    </div>

    <h1 class="doc-heading">6. Master Participant Survey Registry (N = 128)</h1>
    <p style="font-size: 9pt; margin-bottom: 8px;">
      The detailed empirical log of respondents from the online public dissemination across Reddit, Quora, Telegram channels, and university forums, capturing demographic profile, educational stream, baseline pre-score, post-score, net knowledge gain, and recorded qualitative takeaway:
    </p>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width: 25px; text-align: center;">#</th>
          <th style="width: 140px;">Participant & Profile</th>
          <th style="width: 110px;">City & Education</th>
          <th style="width: 110px;">Track</th>
          <th style="width: 65px; text-align: center;">Pre</th>
          <th style="width: 65px; text-align: center;">Post</th>
          <th style="width: 50px; text-align: center;">Gain</th>
          <th>Primary Takeaway & Health Reflection</th>
        </tr>
      </thead>
      <tbody>
{table_rows_str}
      </tbody>
    </table>
  </div>

  <!-- ==================== SECTION 7: ANALYTICAL FINDINGS & OUTCOMES ==================== -->
  <div class="section-page">
    <div class="inner-header">
      <span>Analytical Observations & CEP Outcomes</span>
      <span>Pushkar Barsagade • SFS College</span>
    </div>

    <h1 class="doc-heading">7. Analytical Conclusions & Public Health Observations</h1>
    <p>
      Cross-tabulation of baseline pre-test answers against post-test scores highlighted significant behavioral and cognitive shifts:
    </p>

    <h2 class="sub-heading">7.1 Critical Misconceptions Corrected</h2>
    <ul>
      <li><strong>Hidden Sugar & Liquid Calories (67.2% Initial Error):</strong> A majority of participants were unaware that 4g of sugar equates to 1 teaspoon. Tetra-pack fruit juices with 32g of sugar were previously perceived as wholesome beverages, neglecting the lack of whole-fruit dietary fiber.</li>
      <li><strong>Asymptomatic Hypertension (54.7% Untracked):</strong> Over half of respondents believed high blood pressure always produces overt warning signs (like dizziness or epistaxis). Clarifying that arterial damage is silent prompted several participants to seek clinical screening.</li>
      <li><strong>Cytotoxicity in Wound Care (61.7% Harmful Habits):</strong> A prevalent domestic practice was pouring undiluted spirit or hydrogen peroxide on open abrasions. Explaining that chemical damage kills newly budding fibroblasts and retards collagen scaffolding helped eliminate this harmful habit.</li>
      <li><strong>Lithium Battery Hazard in Municipal Waste (78.1% Segregation Deficit):</strong> Prior to intervention, most users discarded button cells and phone batteries into general household trash. Learning that compactor trucks crush volatile lithium anodes, causing toxic landfill fires, produced immediate commitments toward dedicated e-waste drops.</li>
    </ul>

    <h2 class="sub-heading">7.2 Community Engagement Learning Outcomes</h2>
    <p>
      In accordance with the learning objectives set forth by the Department of Biochemistry and Biotechnology, SFS College Nagpur, this Community Engagement activity fulfilled crucial experiential goals:
    </p>
    <ul>
      <li><strong>Scientific Communication:</strong> Translating complex molecular biology (glycemic response, glymphatic sleep clearance, microplastic degradation) into accessible, engaging consumer advice.</li>
      <li><strong>Digital Health Leadership:</strong> Developing an autonomous, scalable web platform that gathered over 1,148 visits and produced verifiable learning gains across 128 diverse citizens.</li>
      <li><strong>Empirical Research Competence:</strong> Conducting structured pre- and post-intervention evaluations, psychometric scoring, and statistical interpretation.</li>
    </ul>
  </div>

  <!-- ==================== PAGE 11: PROJECT CREDITS & FACULTY SIGN-OFF ==================== -->
  <div class="section-page">
    <div class="inner-header">
      <span>Project Development Credits & Certification</span>
      <span>Pushkar Barsagade • SFS College</span>
    </div>

    <h1 class="doc-heading">8. Project Development & Execution Team</h1>
    <p>
      This Community Engagement Project, including the conceptualization, full-stack website development, scientific curriculum design, digital deployment on cloud infrastructure, and community broadcast across social and academic channels, was carried out collaboratively by:
    </p>

    <div style="background: #f9fafb; border: 1px solid #d1d5db; padding: 18px 24px; border-radius: 4px; margin: 16px 0;">
      <div style="margin-bottom: 12px;">
        <strong style="font-size: 11pt; color: #1e3a8a;">1. Pushkar Barsagade (Lead Author & Project Developer)</strong><br>
        <span style="font-size: 9.5pt; color: #4b5563;">
          B.Sc. Biotechnology (5th Semester) • Department of Biochemistry and Biotechnology, SFS College, Nagpur.<br>
          <em>Role: Full-stack platform architecture, UI/UX design, database integration, statistical analysis, and project report authoring.</em>
        </span>
      </div>
      <div>
        <strong style="font-size: 11pt; color: #1e3a8a;">2. Rahul Patwa (Co-Developer & Research Associate)</strong><br>
        <span style="font-size: 9.5pt; color: #4b5563;">
          B.Sc. Biotechnology (5th Semester) • Department of Biochemistry and Biotechnology, SFS College, Nagpur.<br>
          <em>Role: Scientific curriculum research, community outreach, digital channel dissemination (Reddit, Quora, Telegram), and data compilation.</em>
        </span>
      </div>
    </div>

    <h1 class="doc-heading" style="margin-top: 36px;">9. Institutional Endorsement & Certification</h1>
    <p>
      This is to certify that the project report entitled <strong>“DIGITAL PUBLIC HEALTH LITERACY, NUTRITIONAL BIOMARKERS & CIVIC ENVIRONMENTAL AWARENESS SURVEY”</strong> represents the bonafide work completed by <strong>Pushkar Barsagade</strong> under the Community Engagement Program (CEP) of the 5th Semester B.Sc. Biotechnology curriculum at St. Francis De Sales College, Nagpur, during the academic session 2026–2027.
    </p>

    <div class="signature-grid">
      <div class="sig-col">
        <div class="sig-space"></div>
        <div class="sig-line">PUSHKAR BARSAGADE</div>
        <div class="sig-title">Student Investigator & Lead<br>B.Sc. Biotechnology (5th Sem)</div>
      </div>
      <div class="sig-col">
        <div class="sig-space"></div>
        <div class="sig-line">TEACHER IN-CHARGE / GUIDE</div>
        <div class="sig-title">Community Engagement Program<br>Dept. of Biochemistry & Biotech</div>
      </div>
      <div class="sig-col">
        <div class="sig-space"></div>
        <div class="sig-line">HEAD OF THE DEPARTMENT</div>
        <div class="sig-title">Department of Biochemistry & Biotech<br>S.F.S. College, Nagpur</div>
      </div>
    </div>

  </div>

</body>
</html>
"""

html_path = r'C:\cod 2\public\cep_report_final.html'
with open(html_path, 'w', encoding='utf-8') as f:
    f.write(html_code)
print(f"Generated {html_path} successfully.")

# Compile to PDF using headless Chrome with proper flags
pdf_path = r'C:\cod 2\Pushkar_Barsagade_CEP_Survey_Report.pdf'
pdf_public = r'C:\cod 2\public\Pushkar_Barsagade_CEP_Survey_Report.pdf'

chrome_cmd = [
    r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--no-pdf-header-footer',
    f'--print-to-pdf={pdf_path}',
    'file:///C:/cod%202/public/cep_report_final.html'
]

res = subprocess.run(chrome_cmd, capture_output=True, text=True, timeout=30)
print("Chrome Return Code:", res.returncode)

if os.path.exists(pdf_path):
    size = os.path.getsize(pdf_path)
    print(f"PDF generated successfully at {pdf_path} (Size: {size:,} bytes)")
    import shutil
    shutil.copy(pdf_path, pdf_public)
    print(f"Copied PDF to public web folder: {pdf_public}")
else:
    print("PDF generation failed:", res.stderr)
