import Database from 'better-sqlite3';

const db = new Database('./backend/database/agridetect.db');

console.log('🎯 Adding Quiz Questions for All Topics...\n');

// Get all topics
const topics = db.prepare('SELECT * FROM quiz_topics WHERE is_published = 1').all();

// IPM Strategies Quiz Questions (Topic ID 2)
const ipmQuestions = [
  {
    topic_id: 2,
    question_text: 'What does IPM stand for in agriculture?',
    option_a: 'Internal Pest Management',
    option_b: 'Integrated Pest Management',
    option_c: 'International Pest Monitoring',
    option_d: 'Intensive Pest Methods',
    correct_answer: 'B',
    explanation: 'IPM stands for Integrated Pest Management, a sustainable approach combining multiple pest control strategies.'
  },
  {
    topic_id: 2,
    question_text: 'Which is the first step in an IPM program?',
    option_a: 'Apply pesticides',
    option_b: 'Monitor and identify pests',
    option_c: 'Remove all insects',
    option_d: 'Change crop variety',
    correct_answer: 'B',
    explanation: 'Monitoring and correctly identifying pests is crucial before taking any control action in IPM.'
  },
  {
    topic_id: 2,
    question_text: 'What is a beneficial insect in IPM?',
    option_a: 'Aphid',
    option_b: 'Whitefly',
    option_c: 'Ladybird beetle',
    option_d: 'Thrips',
    correct_answer: 'C',
    explanation: 'Ladybird beetles (ladybugs) are beneficial insects that prey on aphids and other harmful pests.'
  },
  {
    topic_id: 2,
    question_text: 'Which cultural practice helps in pest management?',
    option_a: 'Crop rotation',
    option_b: 'Monoculture',
    option_c: 'Continuous cropping',
    option_d: 'Ignoring weeds',
    correct_answer: 'A',
    explanation: 'Crop rotation disrupts pest life cycles and reduces pest buildup in fields.'
  },
  {
    topic_id: 2,
    question_text: 'What is the economic threshold in IPM?',
    option_a: 'Pest population at which control measures become profitable',
    option_b: 'Maximum pest population allowed',
    option_c: 'Minimum temperature for pest survival',
    option_d: 'Cost of pesticides',
    correct_answer: 'A',
    explanation: 'Economic threshold is the pest density at which control measures are needed to prevent economic damage.'
  },
  {
    topic_id: 2,
    question_text: 'Which is an example of biological control?',
    option_a: 'Using chemical pesticides',
    option_b: 'Releasing predatory insects',
    option_c: 'Burning crop residues',
    option_d: 'Using synthetic fertilizers',
    correct_answer: 'B',
    explanation: 'Biological control uses natural enemies like predators, parasitoids, or pathogens to control pests.'
  },
  {
    topic_id: 2,
    question_text: 'What are pheromone traps used for in IPM?',
    option_a: 'Killing all insects',
    option_b: 'Monitoring and mass trapping of specific pests',
    option_c: 'Increasing pest population',
    option_d: 'Fertilizing crops',
    correct_answer: 'B',
    explanation: 'Pheromone traps use sex pheromones to attract and monitor or trap specific pest species.'
  },
  {
    topic_id: 2,
    question_text: 'Which practice is part of mechanical pest control?',
    option_a: 'Spraying insecticides',
    option_b: 'Hand-picking pests',
    option_c: 'Using antibiotics',
    option_d: 'Genetic modification',
    correct_answer: 'B',
    explanation: 'Mechanical control includes physical methods like hand-picking, trapping, and barriers.'
  },
  {
    topic_id: 2,
    question_text: 'What is the main advantage of IPM over conventional pest control?',
    option_a: 'Uses more chemicals',
    option_b: 'Sustainable and reduces pesticide resistance',
    option_c: 'Eliminates all insects',
    option_d: 'Requires no monitoring',
    correct_answer: 'B',
    explanation: 'IPM is sustainable, reduces chemical use, minimizes resistance, and protects beneficial organisms.'
  },
  {
    topic_id: 2,
    question_text: 'Which is a characteristic of resistant crop varieties?',
    option_a: 'Susceptible to all pests',
    option_b: 'Can tolerate or resist pest damage',
    option_c: 'Requires more pesticides',
    option_d: 'Lower yield potential',
    correct_answer: 'B',
    explanation: 'Resistant varieties have genetic traits that allow them to tolerate or resist pest attacks.'
  },
  {
    topic_id: 2,
    question_text: 'What role does sanitation play in IPM?',
    option_a: 'No role',
    option_b: 'Removes pest breeding sites and reduces population',
    option_c: 'Increases pest habitat',
    option_d: 'Only for human health',
    correct_answer: 'B',
    explanation: 'Sanitation removes crop residues, weeds, and debris that serve as pest breeding and hiding sites.'
  },
  {
    topic_id: 2,
    question_text: 'When should chemical control be used in IPM?',
    option_a: 'As the first option always',
    option_b: 'Never',
    option_c: 'As a last resort when other methods fail',
    option_d: 'Daily application',
    correct_answer: 'C',
    explanation: 'In IPM, chemicals are used judiciously only when pest levels exceed thresholds and other methods are insufficient.'
  },
  {
    topic_id: 2,
    question_text: 'What is the purpose of field scouting in IPM?',
    option_a: 'Finding lost equipment',
    option_b: 'Regular monitoring of pest populations and crop health',
    option_c: 'Harvesting crops',
    option_d: 'Planting seeds',
    correct_answer: 'B',
    explanation: 'Field scouting involves regular monitoring to detect pest problems early and make informed decisions.'
  },
  {
    topic_id: 2,
    question_text: 'Which natural enemy is effective against caterpillars?',
    option_a: 'Neem tree',
    option_b: 'Trichogramma wasp',
    option_c: 'Fungus',
    option_d: 'Bacteria only',
    correct_answer: 'B',
    explanation: 'Trichogramma wasps are parasitoids that lay eggs in caterpillar eggs, preventing pest development.'
  },
  {
    topic_id: 2,
    question_text: 'What is the benefit of crop diversification in IPM?',
    option_a: 'Increases single pest population',
    option_b: 'Reduces pest buildup and promotes beneficial insects',
    option_c: 'Requires more pesticides',
    option_d: 'No benefit',
    correct_answer: 'B',
    explanation: 'Crop diversification creates a less favorable environment for pests and supports natural enemy populations.'
  }
];

// Crop Nutrition Management Quiz Questions (Topic ID 3)
const nutritionQuestions = [
  {
    topic_id: 3,
    question_text: 'Which three elements are primary macronutrients for plants?',
    option_a: 'Iron, Zinc, Copper',
    option_b: 'Nitrogen, Phosphorus, Potassium',
    option_c: 'Carbon, Hydrogen, Oxygen',
    option_d: 'Calcium, Magnesium, Sulfur',
    correct_answer: 'B',
    explanation: 'NPK (Nitrogen, Phosphorus, Potassium) are the three primary macronutrients essential for plant growth.'
  },
  {
    topic_id: 3,
    question_text: 'What is the role of Nitrogen in plants?',
    option_a: 'Root development',
    option_b: 'Flower formation',
    option_c: 'Leaf growth and chlorophyll production',
    option_d: 'Disease resistance',
    correct_answer: 'C',
    explanation: 'Nitrogen is essential for vegetative growth, leaf development, and chlorophyll synthesis.'
  },
  {
    topic_id: 3,
    question_text: 'Yellowing of older leaves indicates deficiency of which nutrient?',
    option_a: 'Iron',
    option_b: 'Nitrogen',
    option_c: 'Boron',
    option_d: 'Copper',
    correct_answer: 'B',
    explanation: 'Nitrogen deficiency appears as chlorosis (yellowing) in older leaves as nitrogen is mobile and moves to younger leaves.'
  },
  {
    topic_id: 3,
    question_text: 'Phosphorus is primarily important for?',
    option_a: 'Leaf color',
    option_b: 'Root development and flowering',
    option_c: 'Stem strength only',
    option_d: 'Water absorption',
    correct_answer: 'B',
    explanation: 'Phosphorus is crucial for root development, flowering, fruiting, and energy transfer in plants.'
  },
  {
    topic_id: 3,
    question_text: 'What does potassium help in plants?',
    option_a: 'Disease resistance and water regulation',
    option_b: 'Chlorophyll formation only',
    option_c: 'Protein synthesis only',
    option_d: 'No specific role',
    correct_answer: 'A',
    explanation: 'Potassium strengthens stems, improves disease resistance, regulates water, and enhances fruit quality.'
  },
  {
    topic_id: 3,
    question_text: 'Which micronutrient is essential for chlorophyll synthesis?',
    option_a: 'Zinc',
    option_b: 'Iron',
    option_c: 'Manganese',
    option_d: 'Boron',
    correct_answer: 'B',
    explanation: 'Iron is essential for chlorophyll synthesis; its deficiency causes interveinal chlorosis in young leaves.'
  },
  {
    topic_id: 3,
    question_text: 'What is organic manure?',
    option_a: 'Synthetic chemicals',
    option_b: 'Decomposed plant and animal matter',
    option_c: 'Pesticides',
    option_d: 'Herbicides',
    correct_answer: 'B',
    explanation: 'Organic manure includes compost, farmyard manure, and green manure from decomposed organic materials.'
  },
  {
    topic_id: 3,
    question_text: 'Which soil pH range is ideal for most crops?',
    option_a: '3.0-4.0',
    option_b: '5.5-7.5',
    option_c: '8.5-9.5',
    option_d: '10.0-11.0',
    correct_answer: 'B',
    explanation: 'Most crops grow best in slightly acidic to neutral soil pH range of 5.5-7.5.'
  },
  {
    topic_id: 3,
    question_text: 'What is the primary benefit of crop rotation for soil nutrients?',
    option_a: 'Depletes all nutrients',
    option_b: 'Maintains nutrient balance and breaks pest cycles',
    option_c: 'Increases acidity',
    option_d: 'No benefit',
    correct_answer: 'B',
    explanation: 'Crop rotation prevents nutrient depletion, improves soil structure, and reduces pest and disease buildup.'
  },
  {
    topic_id: 3,
    question_text: 'Which element causes blossom end rot in tomatoes when deficient?',
    option_a: 'Nitrogen',
    option_b: 'Phosphorus',
    option_c: 'Calcium',
    option_d: 'Potassium',
    correct_answer: 'C',
    explanation: 'Calcium deficiency causes blossom end rot, appearing as dark, sunken spots on fruit bottoms.'
  },
  {
    topic_id: 3,
    question_text: 'What is green manuring?',
    option_a: 'Applying chemical fertilizers',
    option_b: 'Growing and plowing legumes into soil',
    option_c: 'Using colored manure',
    option_d: 'Removing all plants',
    correct_answer: 'B',
    explanation: 'Green manuring involves growing legumes (like dhaincha) and plowing them into soil to add nitrogen and organic matter.'
  },
  {
    topic_id: 3,
    question_text: 'Which nutrient deficiency causes stunted growth and purplish leaves?',
    option_a: 'Nitrogen',
    option_b: 'Phosphorus',
    option_c: 'Potassium',
    option_d: 'Sulfur',
    correct_answer: 'B',
    explanation: 'Phosphorus deficiency results in stunted growth and purplish discoloration of leaves and stems.'
  }
];

// Add Tomato questions (5 more to make 10 total)
const tomatoQuestions = [
  {
    topic_id: 1,
    question_text: 'What is the best method to prevent Tomato Leaf Curl Virus?',
    option_a: 'Control whitefly vectors',
    option_b: 'Spray fungicides',
    option_c: 'Increase watering',
    option_d: 'Add more nitrogen',
    correct_answer: 'A',
    explanation: 'Tomato Leaf Curl Virus is transmitted by whiteflies, so controlling the vector is the most effective prevention.'
  },
  {
    topic_id: 1,
    question_text: 'Which disease causes V-shaped yellow lesions on tomato leaves?',
    option_a: 'Early Blight',
    option_b: 'Late Blight',
    option_c: 'Bacterial Spot',
    option_d: 'Septoria Leaf Spot',
    correct_answer: 'C',
    explanation: 'Bacterial Spot causes V-shaped yellow lesions starting from leaf edges, often with water-soaked appearance.'
  },
  {
    topic_id: 1,
    question_text: 'What is the primary transmission method for bacterial diseases in tomatoes?',
    option_a: 'Soil-borne only',
    option_b: 'Water splash and contaminated tools',
    option_c: 'Air-borne only',
    option_d: 'Through beneficial insects',
    correct_answer: 'B',
    explanation: 'Bacterial diseases spread through water splash, rain, irrigation, and contaminated tools or hands.'
  },
  {
    topic_id: 1,
    question_text: 'Which organic fungicide is effective against Early Blight?',
    option_a: 'Sugar solution',
    option_b: 'Copper-based fungicides',
    option_c: 'Salt water',
    option_d: 'Vinegar',
    correct_answer: 'B',
    explanation: 'Copper-based fungicides (like copper oxychloride) are effective organic treatments for Early Blight.'
  },
  {
    topic_id: 1,
    question_text: 'What is the recommended spacing to reduce tomato disease spread?',
    option_a: 'Plant closely together',
    option_b: 'Wide spacing for air circulation',
    option_c: 'No spacing needed',
    option_d: 'Random placement',
    correct_answer: 'B',
    explanation: 'Proper spacing (45-60 cm) ensures good air circulation, reducing humidity and disease development.'
  }
];

// Insert questions
let inserted = 0;

console.log('Adding Tomato Disease questions...');
for (const q of tomatoQuestions) {
  try {
    db.prepare(`
      INSERT INTO quiz_questions (topic_id, question_text, option_a, option_b, option_c, option_d, correct_answer, explanation)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(q.topic_id, q.question_text, q.option_a, q.option_b, q.option_c, q.option_d, q.correct_answer, q.explanation);
    inserted++;
  } catch (e) {
    console.log(`  Skipped: ${q.question_text.substring(0, 50)}...`);
  }
}

console.log('Adding IPM Strategies questions...');
for (const q of ipmQuestions) {
  try {
    db.prepare(`
      INSERT INTO quiz_questions (topic_id, question_text, option_a, option_b, option_c, option_d, correct_answer, explanation)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(q.topic_id, q.question_text, q.option_a, q.option_b, q.option_c, q.option_d, q.correct_answer, q.explanation);
    inserted++;
  } catch (e) {
    console.log(`  Skipped: ${q.question_text.substring(0, 50)}...`);
  }
}

console.log('Adding Crop Nutrition questions...');
for (const q of nutritionQuestions) {
  try {
    db.prepare(`
      INSERT INTO quiz_questions (topic_id, question_text, option_a, option_b, option_c, option_d, correct_answer, explanation)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(q.topic_id, q.question_text, q.option_a, q.option_b, q.option_c, q.option_d, q.correct_answer, q.explanation);
    inserted++;
  } catch (e) {
    console.log(`  Skipped: ${q.question_text.substring(0, 50)}...`);
  }
}

console.log(`\n✅ Successfully added ${inserted} quiz questions!`);

// Verify
console.log('\n📊 Updated Question Counts:');
topics.forEach(topic => {
  const count = db.prepare('SELECT COUNT(*) as count FROM quiz_questions WHERE topic_id = ?').get(topic.id);
  console.log(`${topic.topic_name}: ${count.count} questions`);
});

db.close();
console.log('\n✅ Done!');
