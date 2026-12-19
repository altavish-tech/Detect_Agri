import Database from 'better-sqlite3';

const db = new Database('./backend/database/agridetect.db');

console.log('📊 Quiz Topics in Database:\n');
const topics = db.prepare('SELECT * FROM quiz_topics WHERE is_published = 1').all();
console.log(`Total Topics: ${topics.length}\n`);

topics.forEach(topic => {
  console.log(`${topic.id}. ${topic.topic_name}`);
  console.log(`   Category: ${topic.topic_category}`);
  console.log(`   Difficulty: ${topic.difficulty_level}`);
  console.log(`   Questions: ${topic.total_questions}`);

  // Check actual questions
  const questions = db.prepare('SELECT COUNT(*) as count FROM quiz_questions WHERE topic_id = ?').get(topic.id);
  console.log(`   Actual Questions in DB: ${questions.count}`);
  console.log('');
});

console.log('\n📝 Sample Questions:\n');
const sampleQuestions = db.prepare('SELECT * FROM quiz_questions LIMIT 3').all();
sampleQuestions.forEach(q => {
  console.log(`Q: ${q.question_text}`);
  console.log(`   A) ${q.option_a}`);
  console.log(`   B) ${q.option_b}`);
  console.log(`   C) ${q.option_c}`);
  console.log(`   D) ${q.option_d}`);
  console.log(`   Correct: ${q.correct_answer}`);
  console.log(`   Explanation: ${q.explanation || 'None'}`);
  console.log('');
});

db.close();
