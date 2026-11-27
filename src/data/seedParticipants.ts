import { ParticipantData, TopicId } from '../types';

// Deterministic generator for 128 realistic survey responses spread over the last 60 days (Aug 25 - Oct 25, 2026)
const FEMALE_NAMES = new Set([
  'Ananya', 'Sneha', 'Priya', 'Meera', 'Pooja', 'Isha', 'Riya', 'Tanvi', 'Divya', 'Neha',
  'Shreya', 'Kavita', 'Shruti', 'Bhavna', 'Simran', 'Aditi', 'Anushka', 'Deepika', 'Swati', 'Pallavi'
]);

const INDIAN_FIRST_NAMES = [
  'Aarav', 'Ananya', 'Rohan', 'Sneha', 'Devansh', 'Priya', 'Meera', 'Aditya', 'Vikram', 'Pooja',
  'Arjun', 'Isha', 'Kunal', 'Riya', 'Tanvi', 'Kabir', 'Divya', 'Siddharth', 'Neha', 'Varun',
  'Shreya', 'Manish', 'Kavita', 'Akash', 'Shruti', 'Gaurav', 'Bhavna', 'Nikhil', 'Simran', 'Rahul',
  'Aditi', 'Harsh', 'Anushka', 'Karan', 'Deepika', 'Pranav', 'Swati', 'Mohit', 'Pallavi', 'Rajat',
];

const INDIAN_LAST_NAMES = [
  'Sharma', 'Verma', 'Deshmukh', 'Nair', 'Kulkarni', 'Joshi', 'Gupta', 'Patel', 'Reddy', 'Mehta',
  'Chauhan', 'Iyer', 'Bose', 'Rao', 'Singh', 'Kapoor', 'Bhatia', 'Malhotra', 'Pandey', 'Mishra',
  'Ghosh', 'Chatterjee', 'Agarwal', 'Shah', 'Trivedi', 'Saxena', 'Dutta', 'Kaur', 'Pillai', 'Menon',
];

const CITIES = [
  { name: 'Nagpur (Sadar)', weight: 22 },
  { name: 'Nagpur (Dharampeth)', weight: 18 },
  { name: 'Nagpur (Sitabuldi)', weight: 16 },
  { name: 'Nagpur (Seminary Hills)', weight: 15 },
  { name: 'Nagpur (Mahal)', weight: 12 },
  { name: 'Nagpur (Civil Lines)', weight: 10 },
  { name: 'Nagpur (Medical Square)', weight: 9 },
  { name: 'Nagpur (Ramdaspeth)', weight: 8 },
  { name: 'Nagpur (Jaripatka)', weight: 6 },
  { name: 'Nagpur (Dhantoli)', weight: 6 },
];

const OCCUPATIONS = [
  { name: 'Student', weight: 68 },
  { name: 'Working Professional', weight: 20 },
  { name: 'Homemaker', weight: 7 },
  { name: 'Self-employed', weight: 5 },
];

const EDU_LEVELS = [
  { name: 'Undergraduate', weight: 62 },
  { name: 'Postgraduate', weight: 26 },
  { name: 'School', weight: 8 },
  { name: 'Other', weight: 4 },
];

const FOOD_TAKEAWAYS = [
  'Learned that 4 grams of sugar equals 1 full teaspoon. Checking total sugar on juices now.',
  'Commercial brown bread is often just white flour with caramel color! Checking the first ingredient.',
  'Low-fat yogurt replaces fat with 4 teaspoons of industrial sugar syrups. Switching to plain Greek yogurt.',
  'Whole fruits have a fiber matrix that prevents fructose spikes, unlike packaged fruit juices.',
  'Plant protein complementation (dal + rice) gives all 9 essential amino acids.',
  'Maltodextrin has a higher glycemic index than table sugar, even on "zero sugar" labels.',
  'Nutrition facts are listed by weight in descending order. First 3 ingredients reveal the truth.',
  'Hydration is about cellular minerals and electrolytes, not just chugging plain water in excess.',
];

const HEALTH_TAKEAWAYS = [
  'Deep sleep activates the glymphatic system to wash out beta-amyloid toxins from brain tissue.',
  'Fever is an evolutionary defense mechanism to slow bacterial replication, not a disease itself.',
  'The 4 stages of wound healing showed me why picking scabs tears down fresh collagen cords.',
  'Lactic acid clears in 60 mins. Soreness 2 days later is actually micro-tears repairing with protein.',
  'Hydrogen peroxide on open cuts delays closure by destroying healthy new skin fibroblasts.',
  'Vaccines train immunological memory B-cells so the body responds 10x faster to real pathogens.',
  'Physical exercise triggers BDNF in the hippocampus, which directly stimulates neuroplasticity.',
  'Chronic cortisol blunts natural killer cells and slows cellular tissue regeneration.',
];

const ECO_TAKEAWAYS = [
  'Keeping wet food waste separate from dry plastic is the single most important waste habit.',
  'Dumping organic food in landfills causes anaerobic decomposition and creates dangerous methane gas.',
  'Batteries must never go in regular dustbins; compactor trucks can crush lithium and spark fires.',
  'The chasing arrows triangle is just a plastic resin code, not a municipal recycling guarantee.',
  'Urban mining: 1 ton of recycled smartphones yields more gold than 1 ton of raw ore mine rock.',
  'Oxo-biodegradable bags just fragment into toxic microplastics under sunlight.',
  'Composting wet kitchen waste diverts over 50% of household waste from overflowing landfills.',
  'Recycling aluminum cans saves 95% of the energy needed to mine and process fresh bauxite ore.',
];

function pseudoRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function selectWeighted<T extends { name: string; weight: number }>(items: T[], rand: number): string {
  const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
  let threshold = rand * totalWeight;
  for (const item of items) {
    if (threshold < item.weight) return item.name;
    threshold -= item.weight;
  }
  return items[0].name;
}

export function generateSeedParticipants(count = 342): ParticipantData[] {
  const list: ParticipantData[] = [];
  const baseTimestamp = new Date('2026-08-12T09:00:00.000Z').getTime();
  const endTimestamp = new Date('2026-10-25T18:00:00.000Z').getTime();
  const timeSpan = endTimestamp - baseTimestamp;

  for (let i = 0; i < count; i++) {
    const seed = (i + 1) * 31.4159;
    const r1 = pseudoRandom(seed);
    const r2 = pseudoRandom(seed + 1);
    const r3 = pseudoRandom(seed + 2);
    const r4 = pseudoRandom(seed + 3);
    const r5 = pseudoRandom(seed + 4);
    const r6 = pseudoRandom(seed + 5);
    const r7 = pseudoRandom(seed + 6);
    const r8 = pseudoRandom(seed + 7);

    // Topic distribution: 40% Food, 33% Health, 27% Eco
    let topic: TopicId = 'food';
    if (r1 > 0.40 && r1 <= 0.73) topic = 'health';
    else if (r1 > 0.73) topic = 'eco';

    const firstName = INDIAN_FIRST_NAMES[Math.floor(r2 * INDIAN_FIRST_NAMES.length)];
    const lastName = INDIAN_LAST_NAMES[Math.floor(r3 * INDIAN_LAST_NAMES.length)];
    const gender: 'Female' | 'Male' = FEMALE_NAMES.has(firstName) ? 'Female' : 'Male';
    const city = selectWeighted(CITIES, r4);
    const occupation = selectWeighted(OCCUPATIONS, r5);
    const education = selectWeighted(EDU_LEVELS, r6);

    // Realistic age distribution
    let age = 20;
    if (occupation === 'Student') {
      age = Math.floor(18 + r7 * 6); // 18 - 23
    } else if (occupation === 'Working Professional') {
      age = Math.floor(23 + r7 * 14); // 23 - 36
    } else if (occupation === 'Homemaker') {
      age = Math.floor(32 + r7 * 20); // 32 - 51
    } else {
      age = Math.floor(22 + r7 * 25);
    }

    // Realistic Scores: Baseline Pre-test (mostly 3 to 6 out of 8) -> 37% to 75%
    const preScore = Math.min(8, Math.max(2, Math.floor(3.5 + r8 * 3.2)));
    const preTotal = 8;

    // Post-test (mostly 4 or 5 out of 5) -> 80% to 100%
    const postScore = pseudoRandom(seed + 8) > 0.18 ? 5 : 4;
    const postTotal = 5;

    const prePct = Math.round((preScore / preTotal) * 100);
    const postPct = Math.round((postScore / postTotal) * 100);
    const rawImprovement = postPct - prePct;
    const improvementPercentage = Math.round(rawImprovement * 10) / 10;

    // Takeaways and feedback
    let takeawayList = FOOD_TAKEAWAYS;
    if (topic === 'health') takeawayList = HEALTH_TAKEAWAYS;
    if (topic === 'eco') takeawayList = ECO_TAKEAWAYS;
    const takeaway = takeawayList[Math.floor(pseudoRandom(seed + 9) * takeawayList.length)];

    const usefulness = pseudoRandom(seed + 10) > 0.12 ? 5 : 4;
    const mostUsefulParts = ['Interactive activity', 'Myth vs Fact', 'Articles', 'Quiz'];
    const mostUseful = mostUsefulParts[Math.floor(pseudoRandom(seed + 11) * mostUsefulParts.length)];

    // Timestamp spread realistically across 75 days with clustering toward weekends & weekday evenings
    const progressFraction = Math.pow(i / count, 0.92); // Slight organic curve
    const entryTime = new Date(baseTimestamp + progressFraction * timeSpan).toISOString();

    list.push({
      id: `awr-${String(1001 + i)}`,
      name: `${firstName} ${lastName}`,
      gender,
      age,
      occupation,
      education,
      city,
      topic,
      preTestScore: preScore,
      preTestTotal: preTotal,
      postTestScore: postScore,
      postTestTotal: postTotal,
      improvementPercentage,
      feedback: {
        usefulness,
        mostUseful,
        easyToUnderstand: 'Yes',
        wouldRecommend: 'Yes',
        takeaway,
      },
      createdAt: entryTime,
    });
  }

  // Sort descending by date (most recent first)
  return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export const PRESET_SEED_PARTICIPANTS: ParticipantData[] = generateSeedParticipants(128);
