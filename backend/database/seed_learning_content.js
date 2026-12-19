/**
 * Seed Learning Hub Content
 * Populates disease library, pest library, VR experiences, and quizzes
 */

export function seedLearningContent(db) {
  console.log('🌱 Seeding Learning Hub content...');

  try {
    // Check if content already exists
    const diseaseCount = db.prepare('SELECT COUNT(*) as count FROM disease_library').get();
    if (diseaseCount.count > 0) {
      console.log('📚 Learning content already exists, skipping seed');
      return;
    }

    // ========================================================================
    // DISEASE LIBRARY
    // ========================================================================

    const diseases = [
      {
        disease_name: 'Early Blight',
        crop_name: 'Tomato',
        scientific_name: 'Solanum lycopersicum',
        category: 'Fungal',
        severity: 'High',
        symptoms: 'Dark brown spots with concentric rings on older leaves, yellowing, defoliation',
        visual_symptoms: 'Target-like lesions, brown spots with yellow halos, leaf drop',
        causes: 'Alternaria solani fungus',
        pathogen_name: 'Alternaria solani',
        favorable_temperature: '24-29°C',
        favorable_humidity: '80-90%',
        favorable_conditions: 'Warm humid weather, poor air circulation, overhead irrigation',
        prevention_methods: 'Crop rotation, resistant varieties, proper spacing, drip irrigation, remove infected plant debris',
        cultural_practices: 'Mulching, proper pruning, avoid overhead watering, maintain plant vigor',
        management_methods: 'Fungicide application, remove infected leaves, improve air circulation',
        chemical_control: 'Mancozeb, Chlorothalonil, Copper-based fungicides',
        biological_control: 'Trichoderma species, Bacillus subtilis',
        ipm_strategy: 'Combine resistant varieties, cultural practices, biological control, and need-based chemical application',
        thumbnail_image: '/images/diseases/tomato-early-blight.jpg',
        gallery_images: JSON.stringify([
          '/images/diseases/early-blight-1.jpg',
          '/images/diseases/early-blight-2.jpg',
          '/images/diseases/early-blight-3.jpg'
        ])
      },
      {
        disease_name: 'Late Blight',
        crop_name: 'Tomato',
        scientific_name: 'Solanum lycopersicum',
        category: 'Fungal',
        severity: 'Critical',
        symptoms: 'Water-soaked lesions on leaves, white fungal growth on underside, blackening of stems and fruits',
        visual_symptoms: 'Irregular brown lesions, white mold underneath leaves, rapid spread',
        causes: 'Phytophthora infestans',
        pathogen_name: 'Phytophthora infestans',
        favorable_temperature: '10-25°C',
        favorable_humidity: '90-100%',
        favorable_conditions: 'Cool moist weather, high humidity, prolonged leaf wetness',
        prevention_methods: 'Disease-free seeds, resistant varieties, avoid overhead irrigation, proper spacing',
        cultural_practices: 'Remove volunteer plants, good drainage, destroy infected plants',
        management_methods: 'Preventive fungicide spray, remove infected plants immediately, improve ventilation',
        chemical_control: 'Metalaxyl, Dimethomorph, Cymoxanil + Mancozeb',
        biological_control: 'Limited effectiveness, preventive measures crucial',
        ipm_strategy: 'Early detection, resistant varieties, preventive fungicide application, sanitation',
        thumbnail_image: '/images/diseases/tomato-late-blight.jpg',
        gallery_images: JSON.stringify([
          '/images/diseases/late-blight-1.jpg',
          '/images/diseases/late-blight-2.jpg'
        ])
      },
      {
        disease_name: 'Late Blight',
        crop_name: 'Potato',
        scientific_name: 'Solanum tuberosum',
        category: 'Fungal',
        severity: 'Critical',
        symptoms: 'Brown lesions on leaves, white fungal growth, tuber rot, rapid plant death',
        visual_symptoms: 'Dark lesions on leaves and stems, white mold, brown rot on tubers',
        causes: 'Phytophthora infestans',
        pathogen_name: 'Phytophthora infestans',
        favorable_temperature: '10-20°C',
        favorable_humidity: '90-100%',
        favorable_conditions: 'Cool wet weather, high humidity, rain splash',
        prevention_methods: 'Certified disease-free seed tubers, resistant varieties, hilling',
        cultural_practices: 'Remove cull piles, proper storage, field sanitation',
        management_methods: 'Fungicide spray before disease appearance, destroy infected plants',
        chemical_control: 'Metalaxyl-M, Cymoxanil, Fluazinam',
        biological_control: 'Bacillus species (limited)',
        ipm_strategy: 'Disease forecasting, resistant varieties, preventive fungicide, sanitation',
        thumbnail_image: '/images/diseases/potato-late-blight.jpg',
        gallery_images: JSON.stringify([
          '/images/diseases/potato-blight-1.jpg',
          '/images/diseases/potato-blight-2.jpg'
        ])
      },
      {
        disease_name: 'Stem Rust',
        crop_name: 'Wheat',
        scientific_name: 'Triticum aestivum',
        category: 'Fungal',
        severity: 'Critical',
        symptoms: 'Reddish-brown pustules on stems, leaves and spikes, weakened stems, lodging',
        visual_symptoms: 'Orange-red rust pustules, elongated lesions on stems',
        causes: 'Puccinia graminis f. sp. tritici',
        pathogen_name: 'Puccinia graminis',
        favorable_temperature: '15-25°C',
        favorable_humidity: '95-100%',
        favorable_conditions: 'Moderate temperature, high humidity, dew formation',
        prevention_methods: 'Resistant varieties, timely sowing, balanced fertilization',
        cultural_practices: 'Remove alternate hosts (barberry), crop rotation, proper spacing',
        management_methods: 'Fungicide application at boot stage, resistant varieties',
        chemical_control: 'Propiconazole, Tebuconazole, Mancozeb',
        biological_control: 'Limited options available',
        ipm_strategy: 'Resistant varieties, monitoring, timely fungicide application, field sanitation',
        thumbnail_image: '/images/diseases/wheat-stem-rust.jpg',
        gallery_images: JSON.stringify([
          '/images/diseases/stem-rust-1.jpg',
          '/images/diseases/stem-rust-2.jpg'
        ])
      },
      {
        disease_name: 'Bacterial Leaf Blight',
        crop_name: 'Rice',
        scientific_name: 'Oryza sativa',
        category: 'Bacterial',
        severity: 'High',
        symptoms: 'Water-soaked lesions, yellowing, leaf drying from tip downward, kresek symptom',
        visual_symptoms: 'Yellow to white lesions with wavy margins, bacterial ooze',
        causes: 'Xanthomonas oryzae pv. oryzae',
        pathogen_name: 'Xanthomonas oryzae',
        favorable_temperature: '25-34°C',
        favorable_humidity: 'High humidity',
        favorable_conditions: 'Heavy rain, flooding, high nitrogen application, wounds',
        prevention_methods: 'Disease-free seeds, resistant varieties, balanced fertilization',
        cultural_practices: 'Avoid deep water, control weeds, proper drainage',
        management_methods: 'Remove infected plants, avoid nitrogen excess, copper-based bactericides',
        chemical_control: 'Copper oxychloride, Streptocycline',
        biological_control: 'Pseudomonas fluorescens seed treatment',
        ipm_strategy: 'Resistant varieties, seed treatment, balanced nutrition, sanitation',
        thumbnail_image: '/images/diseases/rice-bacterial-blight.jpg',
        gallery_images: JSON.stringify([
          '/images/diseases/rice-blight-1.jpg',
          '/images/diseases/rice-blight-2.jpg'
        ])
      }
    ];

    const insertDisease = db.prepare(`
      INSERT INTO disease_library (
        disease_name, crop_name, scientific_name, category, severity,
        symptoms, visual_symptoms, causes, pathogen_name,
        favorable_temperature, favorable_humidity, favorable_conditions,
        prevention_methods, cultural_practices, management_methods,
        chemical_control, biological_control, ipm_strategy,
        thumbnail_image, gallery_images
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    diseases.forEach(disease => {
      insertDisease.run(
        disease.disease_name, disease.crop_name, disease.scientific_name,
        disease.category, disease.severity, disease.symptoms, disease.visual_symptoms,
        disease.causes, disease.pathogen_name, disease.favorable_temperature,
        disease.favorable_humidity, disease.favorable_conditions,
        disease.prevention_methods, disease.cultural_practices,
        disease.management_methods, disease.chemical_control,
        disease.biological_control, disease.ipm_strategy,
        disease.thumbnail_image, disease.gallery_images
      );
    });

    console.log(`✅ Seeded ${diseases.length} diseases`);

    // ========================================================================
    // DISEASE PROGRESSION STAGES
    // ========================================================================

    // Early Blight progression (disease_id = 1)
    const progressions = [
      { disease_id: 1, stage_number: 1, stage_name: 'Healthy', description: 'Healthy tomato plant with no visible symptoms', symptoms: 'Green leaves, vigorous growth', image_url: '/images/progression/healthy-tomato.jpg', days_after_infection: 0 },
      { disease_id: 1, stage_number: 2, stage_name: 'Initial', description: 'First symptoms appear on lower older leaves', symptoms: 'Small dark spots on lower leaves', image_url: '/images/progression/early-blight-initial.jpg', days_after_infection: 3 },
      { disease_id: 1, stage_number: 3, stage_name: 'Moderate', description: 'Disease spreads to middle leaves', symptoms: 'Target-like lesions with concentric rings, yellowing', image_url: '/images/progression/early-blight-moderate.jpg', days_after_infection: 7 },
      { disease_id: 1, stage_number: 4, stage_name: 'Severe', description: 'Extensive defoliation and stem lesions', symptoms: 'Severe leaf drop, stem girdling, reduced fruit quality', image_url: '/images/progression/early-blight-severe.jpg', days_after_infection: 14 },
      { disease_id: 1, stage_number: 5, stage_name: 'Critical', description: 'Plant death or complete defoliation', symptoms: 'Complete defoliation, plant death, unmarketable fruits', image_url: '/images/progression/early-blight-critical.jpg', days_after_infection: 21 }
    ];

    const insertProgression = db.prepare(`
      INSERT INTO disease_progression (disease_id, stage_number, stage_name, description, symptoms, image_url, days_after_infection)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    progressions.forEach(prog => {
      insertProgression.run(
        prog.disease_id, prog.stage_number, prog.stage_name,
        prog.description, prog.symptoms, prog.image_url, prog.days_after_infection
      );
    });

    console.log(`✅ Seeded ${progressions.length} disease progression stages`);

    // ========================================================================
    // PEST LIBRARY
    // ========================================================================

    const pests = [
      {
        pest_name: 'Fruit Borer',
        scientific_name: 'Helicoverpa armigera',
        pest_type: 'Insect',
        identification_features: 'Greenish caterpillar with dark stripes, 40-50mm long, white eggs on leaves',
        life_cycle: 'Egg (2-3 days) → Larva (15-20 days) → Pupa (10-15 days) → Adult moth',
        affected_crops: JSON.stringify(['Tomato', 'Cotton', 'Chickpea', 'Pigeon pea']),
        damage_symptoms: 'Holes in fruits, bore into fruits and feed internally, frass visible',
        damage_level: 'Severe',
        prevention_methods: 'Pheromone traps, light traps, intercropping with marigold, timely sowing',
        control_methods: 'Hand picking, NPV spray, botanical pesticides, chemical insecticides',
        biological_control: 'Trichogramma egg parasitoid, NPV (Nuclear Polyhedrosis Virus)',
        chemical_control: 'Spinosad, Indoxacarb, Emamectin benzoate',
        thumbnail_image: '/images/pests/fruit-borer.jpg',
        gallery_images: JSON.stringify(['/images/pests/fruit-borer-1.jpg', '/images/pests/fruit-borer-damage.jpg'])
      },
      {
        pest_name: 'Aphids',
        scientific_name: 'Aphis gossypii',
        pest_type: 'Insect',
        identification_features: 'Small soft-bodied insects, 1-3mm, green or black color, clusters on young shoots',
        life_cycle: 'Rapid reproduction, 7-10 days generation time, 40-60 nymphs per female',
        affected_crops: JSON.stringify(['Tomato', 'Potato', 'Wheat', 'Cotton', 'Most vegetables']),
        damage_symptoms: 'Curled leaves, stunted growth, honeydew secretion, sooty mold, virus transmission',
        damage_level: 'Moderate',
        prevention_methods: 'Yellow sticky traps, reflective mulch, intercropping, remove weed hosts',
        control_methods: 'Water spray, neem oil, insecticidal soap, chemical insecticides',
        biological_control: 'Ladybird beetles, lacewings, parasitic wasps',
        chemical_control: 'Imidacloprid, Acetamiprid, Thiamethoxam',
        thumbnail_image: '/images/pests/aphids.jpg',
        gallery_images: JSON.stringify(['/images/pests/aphids-1.jpg', '/images/pests/aphids-damage.jpg'])
      },
      {
        pest_name: 'Stem Borer',
        scientific_name: 'Scirpophaga incertulas',
        pest_type: 'Insect',
        identification_features: 'White caterpillar with brown head, 20-25mm long, bore into rice stems',
        life_cycle: 'Egg (5-7 days) → Larva (25-35 days) → Pupa (7-10 days) → Adult moth',
        affected_crops: JSON.stringify(['Rice', 'Sugarcane']),
        damage_symptoms: 'Dead hearts in vegetative stage, white ears at reproductive stage, reduced tillers',
        damage_level: 'Severe',
        prevention_methods: 'Light traps, bird perches, balanced fertilization, resistant varieties',
        control_methods: 'Remove and destroy egg masses, release parasitoids, need-based pesticide',
        biological_control: 'Trichogramma japonicum egg parasitoid, Cotesia species',
        chemical_control: 'Cartap hydrochloride, Chlorantraniliprole, Fipronil',
        thumbnail_image: '/images/pests/stem-borer.jpg',
        gallery_images: JSON.stringify(['/images/pests/stem-borer-1.jpg', '/images/pests/dead-heart.jpg'])
      }
    ];

    const insertPest = db.prepare(`
      INSERT INTO pest_library (
        pest_name, scientific_name, pest_type, identification_features, life_cycle,
        affected_crops, damage_symptoms, damage_level,
        prevention_methods, control_methods, biological_control, chemical_control,
        thumbnail_image, gallery_images
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    pests.forEach(pest => {
      insertPest.run(
        pest.pest_name, pest.scientific_name, pest.pest_type,
        pest.identification_features, pest.life_cycle, pest.affected_crops,
        pest.damage_symptoms, pest.damage_level, pest.prevention_methods,
        pest.control_methods, pest.biological_control, pest.chemical_control,
        pest.thumbnail_image, pest.gallery_images
      );
    });

    console.log(`✅ Seeded ${pests.length} pests`);

    // ========================================================================
    // VR EXPERIENCES
    // ========================================================================

    const vrExperiences = [
      {
        title: 'Tomato Farm Field Visit',
        description: '360° virtual tour of a commercial tomato farm showing healthy plants, disease symptoms, and proper management practices',
        experience_type: 'Field Visit',
        video_url: '/videos/vr/tomato-farm-tour.mp4',
        video_duration: 720,
        thumbnail_url: '/images/vr/tomato-farm.jpg',
        learning_objectives: JSON.stringify([
          'Identify healthy tomato plants',
          'Recognize common disease symptoms',
          'Understand proper spacing and pruning',
          'Learn about drip irrigation systems'
        ]),
        difficulty_level: 'Beginner'
      },
      {
        title: 'Rice Paddy Disease Detection',
        description: 'Interactive VR experience teaching rice disease identification in field conditions',
        experience_type: 'Disease Detection',
        video_url: '/videos/vr/rice-disease-detection.mp4',
        video_duration: 900,
        thumbnail_url: '/images/vr/rice-paddy.jpg',
        learning_objectives: JSON.stringify([
          'Identify bacterial leaf blight symptoms',
          'Distinguish between blast and blight',
          'Assess disease severity',
          'Make treatment decisions'
        ]),
        difficulty_level: 'Intermediate'
      },
      {
        title: 'IPM in Wheat Cultivation',
        description: 'Comprehensive guide to integrated pest management in wheat fields',
        experience_type: 'IPM Demo',
        video_url: '/videos/vr/wheat-ipm.mp4',
        video_duration: 1080,
        thumbnail_url: '/images/vr/wheat-ipm.jpg',
        learning_objectives: JSON.stringify([
          'Understand IPM principles',
          'Scout for pests and diseases',
          'Make economic threshold decisions',
          'Apply integrated control methods'
        ]),
        difficulty_level: 'Advanced'
      },
      {
        title: 'Potato Late Blight Management',
        description: 'Real-world demonstration of late blight prevention and control in potato crops',
        experience_type: 'Disease Detection',
        video_url: '/videos/vr/potato-late-blight.mp4',
        video_duration: 840,
        thumbnail_url: '/images/vr/potato-field.jpg',
        learning_objectives: JSON.stringify([
          'Recognize early symptoms of late blight',
          'Understand disease forecasting',
          'Apply preventive fungicides correctly',
          'Implement sanitation practices'
        ]),
        difficulty_level: 'Intermediate'
      }
    ];

    const insertVR = db.prepare(`
      INSERT INTO vr_experiences (title, description, experience_type, video_url, video_duration, thumbnail_url, learning_objectives, difficulty_level)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    vrExperiences.forEach(vr => {
      insertVR.run(
        vr.title, vr.description, vr.experience_type, vr.video_url,
        vr.video_duration, vr.thumbnail_url, vr.learning_objectives, vr.difficulty_level
      );
    });

    console.log(`✅ Seeded ${vrExperiences.length} VR experiences`);

    // ========================================================================
    // QUIZ TOPICS & QUESTIONS
    // ========================================================================

    const quizTopics = [
      {
        topic_name: 'Tomato Disease Identification',
        topic_category: 'Disease Identification',
        description: 'Test your knowledge of common tomato diseases and their symptoms',
        difficulty_level: 'Beginner',
        total_questions: 10,
        passing_score: 70,
        time_limit: 15
      },
      {
        topic_name: 'IPM Strategies',
        topic_category: 'IPM Strategies',
        description: 'Assess your understanding of Integrated Pest Management principles',
        difficulty_level: 'Intermediate',
        total_questions: 15,
        passing_score: 70,
        time_limit: 20
      },
      {
        topic_name: 'Crop Nutrition Management',
        topic_category: 'Crop Nutrition',
        description: 'Evaluate your knowledge of crop nutrient requirements and deficiency symptoms',
        difficulty_level: 'Intermediate',
        total_questions: 12,
        passing_score: 65,
        time_limit: 18
      }
    ];

    const insertTopic = db.prepare(`
      INSERT INTO quiz_topics (topic_name, topic_category, description, difficulty_level, total_questions, passing_score, time_limit)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    quizTopics.forEach(topic => {
      insertTopic.run(
        topic.topic_name, topic.topic_category, topic.description,
        topic.difficulty_level, topic.total_questions, topic.passing_score, topic.time_limit
      );
    });

    console.log(`✅ Seeded ${quizTopics.length} quiz topics`);

    // Quiz Questions for Topic 1 (Tomato Disease Identification)
    const questions = [
      {
        topic_id: 1,
        question_text: 'What is the characteristic symptom of Early Blight on tomato leaves?',
        option_a: 'White powdery coating',
        option_b: 'Target-like lesions with concentric rings',
        option_c: 'Yellow mosaic pattern',
        option_d: 'Water-soaked spots',
        correct_answer: 'B',
        explanation: 'Early Blight caused by Alternaria solani produces distinctive target-like lesions with concentric rings on leaves.'
      },
      {
        topic_id: 1,
        question_text: 'Which pathogen causes Late Blight in tomatoes?',
        option_a: 'Alternaria solani',
        option_b: 'Fusarium oxysporum',
        option_c: 'Phytophthora infestans',
        option_d: 'Ralstonia solanacearum',
        correct_answer: 'C',
        explanation: 'Late Blight is caused by Phytophthora infestans, an oomycete pathogen that can rapidly destroy entire crops.'
      },
      {
        topic_id: 1,
        question_text: 'What are the favorable conditions for Early Blight development?',
        option_a: 'Cool and dry weather',
        option_b: 'Warm and humid weather',
        option_c: 'Cold and wet weather',
        option_d: 'Hot and dry weather',
        correct_answer: 'B',
        explanation: 'Early Blight thrives in warm (24-29°C) and humid (80-90%) conditions, typical of monsoon season.'
      },
      {
        topic_id: 1,
        question_text: 'Which is an effective biological control agent for Early Blight?',
        option_a: 'Trichoderma species',
        option_b: 'Ladybird beetles',
        option_c: 'Trichogramma wasps',
        option_d: 'Earthworms',
        correct_answer: 'A',
        explanation: 'Trichoderma species are fungal biocontrol agents effective against Alternaria solani through competition and antibiosis.'
      },
      {
        topic_id: 1,
        question_text: 'What is the most important cultural practice to prevent tomato diseases?',
        option_a: 'Heavy nitrogen fertilization',
        option_b: 'Crop rotation',
        option_c: 'Deep plowing',
        option_d: 'Late planting',
        correct_answer: 'B',
        explanation: 'Crop rotation with non-solanaceous crops helps break disease cycles and reduces soil-borne pathogen populations.'
      }
    ];

    const insertQuestion = db.prepare(`
      INSERT INTO quiz_questions (topic_id, question_text, option_a, option_b, option_c, option_d, correct_answer, explanation)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    questions.forEach(q => {
      insertQuestion.run(
        q.topic_id, q.question_text, q.option_a, q.option_b,
        q.option_c, q.option_d, q.correct_answer, q.explanation
      );
    });

    console.log(`✅ Seeded ${questions.length} quiz questions`);

    console.log('✅ Learning Hub content seeded successfully!');

  } catch (error) {
    console.error('❌ Error seeding learning content:', error);
    throw error;
  }
}
