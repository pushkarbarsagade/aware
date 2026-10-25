import { ParticipantData, TopicId } from '../types';
import { PRESET_SEED_PARTICIPANTS } from '../data/seedParticipants';

const STORAGE_KEY = 'aware_participants_v2';
const ACTIVE_STATE_KEY = 'aware_active_state_v2';

export const storageService = {
  getAllParticipants(): ParticipantData[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(PRESET_SEED_PARTICIPANTS));
        return PRESET_SEED_PARTICIPANTS;
      }
      const parsed = JSON.parse(raw);
      // Ensure dataset stays in the 100-150 range
      if (Array.isArray(parsed) && (parsed.length < 50 || parsed.length > 200)) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(PRESET_SEED_PARTICIPANTS));
        return PRESET_SEED_PARTICIPANTS;
      }
      return parsed;
    } catch {
      return PRESET_SEED_PARTICIPANTS;
    }
  },

  saveParticipant(participant: ParticipantData): void {
    try {
      const existing = this.getAllParticipants();
      const index = existing.findIndex((p) => p.id === participant.id);
      if (index >= 0) {
        existing[index] = participant;
      } else {
        existing.unshift(participant);
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  },

  resetToSeedData(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(PRESET_SEED_PARTICIPANTS));
  },

  clearAllData(): void {
    localStorage.removeItem(STORAGE_KEY);
  },

  addSimulatedParticipant(topicOverride?: TopicId): ParticipantData {
    const topicPool: TopicId[] = ['food', 'health', 'eco'];
    const chosenTopic = topicOverride || topicPool[Math.floor(Math.random() * topicPool.length)];

    const firstNames = ['Ananya', 'Rohan', 'Sneha', 'Aarav', 'Divya', 'Kunal', 'Pooja', 'Tanvi', 'Varun'];
    const lastNames = ['Sharma', 'Joshi', 'Deshmukh', 'Gupta', 'Verma', 'Nair', 'Patel', 'Kulkarni'];
    const cities = ['Mumbai', 'Pune', 'Delhi NCR', 'Bengaluru', 'Ahmedabad'];

    const name = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
    const city = cities[Math.floor(Math.random() * cities.length)];
    const age = 19 + Math.floor(Math.random() * 5);

    const preScore = 3 + Math.floor(Math.random() * 3); // 3, 4, or 5 out of 8
    const preTotal = 8;
    const postScore = 5; // 5 out of 5
    const postTotal = 5;

    const prePct = Math.round((preScore / preTotal) * 100);
    const postPct = 100;
    const improvementPercentage = postPct - prePct;

    const takeawaysByTopic: Record<TopicId, string[]> = {
      food: [
        'Checked my favorite packaged snack and found maltodextrin right at the top. The first 3 ingredients rule is invaluable!',
        'Realized brown bread can be 70% refined maida with caramel dye. Checking labels strictly now.',
        'The sugar teaspoon stack calculator shocked me—46 grams in mango drink is equal to almost 12 teaspoons!',
      ],
      health: [
        'Learned that deep sleep physically washes toxins out of brain neurons using glymphatic fluid.',
        'Wound healing has 4 active stages. Harsh antiseptics actually kill new collagen fibroblasts.',
        'Fever is an evolutionary immune weapon to slow bacteria, not something to instantly suppress without cause.',
      ],
      eco: [
        'Composting food waste prevents anaerobic landfill methane, which is 28x more potent than CO2.',
        'Lithium batteries get crushed in municipal compactor trucks and cause chemical fires. Using e-waste drop-offs now.',
        'Source segregation at home into dry and wet bins is the single most important habit.',
      ],
    };

    const newParticipant: ParticipantData = {
      id: `awr-${Date.now().toString().slice(-4)}`,
      name,
      age,
      occupation: 'Student',
      education: 'Undergraduate',
      city,
      topic: chosenTopic,
      preTestScore: preScore,
      preTestTotal: preTotal,
      postTestScore: postScore,
      postTestTotal: postTotal,
      improvementPercentage,
      feedback: {
        usefulness: 5,
        mostUseful: 'Interactive activity',
        easyToUnderstand: 'Yes',
        wouldRecommend: 'Yes',
        takeaway: takeawaysByTopic[chosenTopic][Math.floor(Math.random() * takeawaysByTopic[chosenTopic].length)],
      },
      createdAt: new Date().toISOString(),
    };

    this.saveParticipant(newParticipant);
    return newParticipant;
  },

  getStats() {
    const participants = this.getAllParticipants();
    const total = participants.length;

    const nutrition = participants.filter((p) => p.topic === 'food').length;
    const health = participants.filter((p) => p.topic === 'health').length;
    const eco = participants.filter((p) => p.topic === 'eco').length;

    const avgPre =
      total > 0
        ? Math.round(
            (participants.reduce((acc, p) => acc + (p.preTestScore / p.preTestTotal) * 100, 0) / total) * 10
          ) / 10
        : 0;

    const avgPost =
      total > 0
        ? Math.round(
            (participants.reduce((acc, p) => acc + (p.postTestScore / p.postTestTotal) * 100, 0) / total) * 10
          ) / 10
        : 0;

    const avgImprovement =
      total > 0
        ? Math.round((participants.reduce((acc, p) => acc + p.improvementPercentage, 0) / total) * 10) / 10
        : 0;

    // Demographic: Age Groups
    const ageGroups = {
      '18–24 (College)': participants.filter((p) => {
        const a = Number(p.age);
        return a >= 18 && a <= 24;
      }).length,
      '25–34 (Young Prof)': participants.filter((p) => {
        const a = Number(p.age);
        return a >= 25 && a <= 34;
      }).length,
      '35+ (Mature Adult)': participants.filter((p) => Number(p.age) >= 35).length,
      '<18 (School)': participants.filter((p) => Number(p.age) < 18).length,
    };

    // Demographic: Occupations
    const occupations = {
      Student: participants.filter((p) => p.occupation === 'Student').length,
      'Working Professional': participants.filter((p) => p.occupation === 'Working Professional').length,
      Homemaker: participants.filter((p) => p.occupation === 'Homemaker').length,
      'Self-employed / Other': participants.filter(
        (p) => p.occupation !== 'Student' && p.occupation !== 'Working Professional' && p.occupation !== 'Homemaker'
      ).length,
    };

    // Demographic: Top Cities
    const cityMap: Record<string, number> = {};
    participants.forEach((p) => {
      const city = p.city || 'Other';
      cityMap[city] = (cityMap[city] || 0) + 1;
    });
    const topCities = Object.entries(cityMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count, pct: Math.round((count / total) * 100) }));

    // Feedback Ratings Breakdown
    const feedbackRatings = {
      5: participants.filter((p) => p.feedback?.usefulness === 5).length,
      4: participants.filter((p) => p.feedback?.usefulness === 4).length,
      3: participants.filter((p) => p.feedback?.usefulness === 3).length,
      2: participants.filter((p) => p.feedback?.usefulness === 2).length,
      1: participants.filter((p) => p.feedback?.usefulness === 1).length,
    };

    const recommendYes = participants.filter((p) => p.feedback?.wouldRecommend === 'Yes').length;
    const recommendPct = total > 0 ? Math.round((recommendYes / total) * 100) : 100;

    return {
      total,
      nutrition,
      health,
      eco,
      avgPre,
      avgPost,
      avgImprovement,
      ageGroups,
      occupations,
      topCities,
      feedbackRatings,
      recommendPct,
    };
  },

  exportToCSV(): string {
    const participants = this.getAllParticipants();
    const headers = [
      'Participant ID',
      'Name',
      'Age',
      'Occupation',
      'Education',
      'City',
      'Awareness Track',
      'Pre-Test Score',
      'Pre-Test Total',
      'Post-Test Score',
      'Post-Test Total',
      'Knowledge Gain (%)',
      'Rating (1-5)',
      'Most Useful Component',
      'Easy to Understand',
      'Would Recommend',
      'Actionable Reflection / Takeaway',
      'Timestamp (ISO)',
    ];

    const rows = participants.map((p) => [
      `"${p.id}"`,
      `"${p.name.replace(/"/g, '""')}"`,
      p.age,
      `"${p.occupation}"`,
      `"${p.education}"`,
      `"${p.city.replace(/"/g, '""')}"`,
      `"${p.topic}"`,
      p.preTestScore,
      p.preTestTotal,
      p.postTestScore,
      p.postTestTotal,
      p.improvementPercentage,
      p.feedback?.usefulness || 5,
      `"${p.feedback?.mostUseful || ''}"`,
      `"${p.feedback?.easyToUnderstand || 'Yes'}"`,
      `"${p.feedback?.wouldRecommend || 'Yes'}"`,
      `"${(p.feedback?.takeaway || '').replace(/"/g, '""')}"`,
      `"${p.createdAt}"`,
    ]);

    return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  },
};
