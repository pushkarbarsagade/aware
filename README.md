# AWARE — Learn. Question. Understand.
### Modern Interactive Educational Awareness Platform

**AWARE** is a polished, highly interactive educational awareness web application. It rejects boring questionnaires and generic survey forms in favor of an active, inquiry-driven pedagogical model:

$$\text{Learn} \longrightarrow \text{Question} \longrightarrow \text{Discover} \longrightarrow \text{Test} \longrightarrow \text{Improve}$$

---

## 🌟 Key Features

### 1. Three Distinct Awareness Journeys
Each topic has its own curated visual theme, color palette, interactive challenges, and pedagogical content:
- 🥗 **Food & Nutrition** (*Warm Orange + Fresh Green + Cream*)
  - Label reading literacy, hidden sugars in beverages, protein vs gym hype, everyday hydration.
  - Interactive Myth vs Fact ("Low fat is automatically healthy") + Interactive Nutrition Label Inspector.
- 🧬 **Health & Human Body** (*Deep Blue + Cyan + Soft Violet*)
  - Sleep glymphatic clearing, fever biology & thermoregulation, immune cell army, 4-stage wound healing.
  - Interactive Clickable Organ Explorer (Brain, Heart, Lungs, Skin, Immune Cells) + Wound Healing Timeline.
- 🌱 **Environment & Waste** (*Emerald Green + Teal + Soft Beige*)
  - Where "away" really is, recycling realities & contamination, e-waste toxicities & urban mining, composting science.
  - "Where Does This Go?" Interactive Waste Sorting Game with instant feedback + Municipal Pipeline Timeline.

### 2. Evidence-Based 5-Step Participant Journey
1. **Participant Details:** Basic demographic data collection with friendly validation. Strictly zero intrusive personal medical or government ID data collected.
2. **Pre-Test Baseline (8 Questions):** One question at a time on large clickable cards. Baseline knowledge is captured without early answer leakage.
3. **Pre-Test Results & Explanations:** Circular animated score gauge + review accordion with concise "Why?" explanations.
4. **Editorial Learning Section:** Four 45-second cards with "+ Learn More" modals and "💡 DID YOU KNOW?" micro-insights.
5. **Interactive Activity / Myth vs Fact:** Hands-on mini-apps to internalize concepts.
6. **Post-Test Verification (5 Questions):** Retest measuring concept acquisition.
7. **Final Results & Knowledge Meter:** 
   - Mathematically verified formula:
     $$\text{Improvement} = \text{Post-Test \%} - \text{Pre-Test \%}$$
8. **Digital Awareness Badges:**
   - 🥗 NUTRITION EXPLORER
   - 🧬 HEALTH EXPLORER
   - 🌱 ECO EXPLORER
   - 🏆 AWARE COMMUNITY AWARENESS EXPLORER (for completing all 3 tracks)
   - Built-in High-Resolution PNG Certificate Download via HTML5 Canvas + Print options!
9. **Participant Feedback & Takeaways:** 5-star rating, section efficacy, and learning reflection.
10. **Multi-Track Milestone:** Automatic detection when a user completes all 3 modules, unlocking the Grand Summary Table and Master Trophy Badge.

### 3. Analytics & Admin Dashboard
- Protected portal accessible from the top navbar shield icon or footer.
- **KPI Cards:** Total participants, topic breakdown, baseline average, post-test average, and net awareness gain.
- **Visual Analytics:** Topic distribution bars and Pre vs Post comparative meters.
- **Participant Data Table:** Live search by name, city, or takeaway + filter by topic.
- **CSV Data Export:** 1-click export of participant logs for reports, presentations, and statistical analysis.
- **Demo Mode & Persistence:** Seamless `localStorage` persistence pre-loaded with realistic participant entries.

---

## 🚀 Running the Project

### Development Server:
```bash
npm run dev
```

### Production Build:
```bash
npm run build
npm run preview
```

---

## 🛡️ Privacy & Academic Integrity
- **No sensitive personal data collected:** Only Name, Age, Occupation, Education, City, and Quiz/Feedback responses are gathered.
- **Educational Disclaimer:** General educational awareness only; not a medical diagnostic platform.
- **QR-Code Ready:** Integrated QR code modal in navbar for scanning and testing on smartphones.
