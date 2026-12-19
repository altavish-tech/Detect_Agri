/**
 * Add More Diseases for Different Vegetables
 */

const Database = require('better-sqlite3');
const db = new Database('./agridetect.db');

console.log('🌾 Adding More Vegetable Diseases...\n');

const newDiseases = [
  {
    disease_name: 'Powdery Mildew',
    crop_name: 'Cucumber',
    scientific_name: 'Cucumis sativus',
    category: 'Fungal',
    severity: 'Moderate',
    symptoms: 'White powdery coating on upper leaf surfaces. Yellowing and curling of infected leaves. Stunted plant growth. Reduced fruit quality.',
    visual_symptoms: 'White to gray powdery patches, Leaf yellowing, Distorted leaf growth, Premature leaf death',
    causes: 'Fungus Podosphaera xanthii and Erysiphe cichoracearum',
    pathogen_name: 'Podosphaera xanthii',
    favorable_temperature: '20-27°C',
    favorable_humidity: '50-70% (moderate humidity)',
    favorable_conditions: 'Warm days and cool nights. Moderate humidity. Poor air circulation. Shaded conditions.',
    prevention_methods: 'Use resistant varieties. Provide adequate spacing. Ensure good air circulation. Avoid overhead irrigation. Remove infected leaves.',
    cultural_practices: 'Prune to improve air flow. Mulch to prevent soil splash. Avoid excess nitrogen. Remove plant debris.',
    management_methods: 'Remove infected parts. Apply sulfur or potassium bicarbonate. Use fungicides preventively.',
    chemical_control: 'Sulfur dust (3g/L), Hexaconazole (1ml/L), Myclobutanil (0.5ml/L), Azoxystrobin (1ml/L)',
    biological_control: 'Bacillus subtilis, Ampelomyces quisqualis, Neem oil (5ml/L)',
    ipm_strategy: 'Resistant varieties + cultural practices + biological controls + need-based fungicides',
    thumbnail_image: 'https://images.unsplash.com/photo-1604431696980-07e3e09f5b8d?w=800',
    gallery_images: JSON.stringify([
      'https://images.unsplash.com/photo-1604431696980-07e3e09f5b8d?w=800',
      'https://images.unsplash.com/photo-1568584711271-2f1a90f62fad?w=800'
    ])
  },
  {
    disease_name: 'Downy Mildew',
    crop_name: 'Spinach',
    scientific_name: 'Spinacia oleracea',
    category: 'Fungal',
    severity: 'High',
    symptoms: 'Yellow spots on upper leaf surface. Purple-gray fuzzy growth on lower leaf surface. Leaf distortion and stunting. Plant wilting.',
    visual_symptoms: 'Yellow angular lesions, Purple mold on underside, Leaf curling, Stunted growth',
    causes: 'Oomycete Peronospora farinosa f.sp. spinaciae',
    pathogen_name: 'Peronospora farinosa',
    favorable_temperature: '7-15°C (cool weather)',
    favorable_humidity: '90-100%',
    favorable_conditions: 'Cool moist conditions. Prolonged leaf wetness. High humidity. Dense planting.',
    prevention_methods: 'Resistant varieties. Avoid overcrowding. Drip irrigation. Good drainage. Crop rotation.',
    cultural_practices: 'Wide spacing. Remove infected plants. Improve air circulation. Avoid working when wet.',
    management_methods: 'Remove infected plants. Improve drainage. Apply preventive fungicides.',
    chemical_control: 'Metalaxyl-M (1ml/L), Fosetyl-Al (2g/L), Copper oxychloride (3g/L)',
    biological_control: 'Trichoderma harzianum, Bacillus subtilis',
    ipm_strategy: 'Resistant varieties + sanitation + preventive fungicides + good drainage',
    thumbnail_image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=800',
    gallery_images: JSON.stringify([
      'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=800'
    ])
  },
  {
    disease_name: 'Anthracnose',
    crop_name: 'Chilli',
    scientific_name: 'Capsicum annuum',
    category: 'Fungal',
    severity: 'High',
    symptoms: 'Circular sunken lesions on ripe fruits. Black dots (fungal fruiting bodies) in lesion centers. Premature fruit drop. Stem and leaf lesions.',
    visual_symptoms: 'Sunken brown spots on fruits, Concentric rings in lesions, Black spore masses, Fruit rot',
    causes: 'Fungus Colletotrichum species (C. capsici, C. gloeosporioides)',
    pathogen_name: 'Colletotrichum capsici',
    favorable_temperature: '25-30°C',
    favorable_humidity: '90-95%',
    favorable_conditions: 'Warm humid weather. Frequent rains. Wounded fruits. Ripe fruits more susceptible.',
    prevention_methods: 'Disease-free seeds. Resistant varieties. Proper spacing. Avoid fruit injury. Harvest mature fruits.',
    cultural_practices: 'Remove infected fruits. Mulching. Avoid overhead irrigation. Proper drainage.',
    management_methods: 'Regular fruit inspection. Remove infected fruits. Preventive fungicide sprays.',
    chemical_control: 'Carbendazim (1g/L), Mancozeb (2g/L), Copper oxychloride (3g/L), Azoxystrobin (1ml/L)',
    biological_control: 'Trichoderma viride, Pseudomonas fluorescens',
    ipm_strategy: 'Resistant varieties + sanitation + mulching + biocontrol + timely fungicides',
    thumbnail_image: 'https://images.unsplash.com/photo-1583638387512-e1c9b7afa9b6?w=800',
    gallery_images: JSON.stringify([
      'https://images.unsplash.com/photo-1583638387512-e1c9b7afa9b6?w=800',
      'https://images.unsplash.com/photo-1612170153139-6f881ff067e0?w=800'
    ])
  },
  {
    disease_name: 'Fusarium Wilt',
    crop_name: 'Brinjal',
    scientific_name: 'Solanum melongena',
    category: 'Fungal',
    severity: 'Critical',
    symptoms: 'Yellowing and wilting of lower leaves. Browning of vascular tissue. Progressive upward wilting. Plant death. Brown streaks in stem.',
    visual_symptoms: 'One-sided leaf yellowing, Vascular browning (cut stem), Drooping leaves, Stunted growth, Plant death',
    causes: 'Soil-borne fungus Fusarium oxysporum f.sp. melongenae. Enters through roots. Blocks vascular system.',
    pathogen_name: 'Fusarium oxysporum f.sp. melongenae',
    favorable_temperature: '25-30°C',
    favorable_humidity: 'Variable (soil moisture important)',
    favorable_conditions: 'Warm soil temperature. Acidic soil (pH 5-5.5). Root-knot nematode presence. Poor drainage.',
    prevention_methods: 'Resistant rootstocks. Soil solarization. Organic amendments. Proper pH management. Crop rotation (4-5 years).',
    cultural_practices: 'Grafting on resistant rootstock (tomato). Raised beds. Proper drainage. Avoid soil compaction.',
    management_methods: 'Remove and destroy infected plants. Soil treatment. Use resistant varieties or grafted plants.',
    chemical_control: 'Carbendazim soil drench (1g/L), Copper oxychloride (3g/L)', 
    biological_control: 'Trichoderma harzianum soil application, Pseudomonas fluorescens, VAM fungi',
    ipm_strategy: 'Resistant rootstock grafting + soil solarization + biocontrol + crop rotation + sanitation',
    thumbnail_image: 'https://images.unsplash.com/photo-1617477606121-74e0bb24f700?w=800',
    gallery_images: JSON.stringify([
      'https://images.unsplash.com/photo-1617477606121-74e0bb24f700?w=800',
      'https://images.unsplash.com/photo-1619540352685-80ddecfb0024?w=800'
    ])
  },
  {
    disease_name: 'Cercospora Leaf Spot',
    crop_name: 'Okra',
    scientific_name: 'Abelmoschus esculentus',
    category: 'Fungal',
    severity: 'Moderate',
    symptoms: 'Small circular brown spots with gray centers on leaves. Yellow halos around spots. Defoliation in severe cases. Reduced pod quality.',
    visual_symptoms: 'Brown spots with yellow halos, Gray fungal growth in centers, Shot-hole effect, Leaf yellowing',
    causes: 'Fungus Cercospora abelmoschi. Spreads through rain splash and wind. Overwinters in crop debris.',
    pathogen_name: 'Cercospora abelmoschi',
    favorable_temperature: '25-30°C',
    favorable_humidity: '80-90%',
    favorable_conditions: 'Warm humid weather. Frequent dew or rain. Poor air circulation. High plant density.',
    prevention_methods: 'Disease-free seeds. Proper spacing. Crop rotation. Remove crop debris. Balanced fertilization.',
    cultural_practices: 'Wide spacing (45-60 cm). Avoid overhead irrigation. Remove lower infected leaves. Mulching.',
    management_methods: 'Regular inspection. Remove infected leaves. Apply fungicides when first spots appear.',
    chemical_control: 'Mancozeb (2g/L), Copper oxychloride (3g/L), Carbendazim (1g/L)',
    biological_control: 'Trichoderma species, Bacillus subtilis',
    ipm_strategy: 'Sanitation + proper spacing + cultural practices + timely fungicides',
    thumbnail_image: 'https://images.unsplash.com/photo-1569096843653-28e755d58215?w=800',
    gallery_images: JSON.stringify([
      'https://images.unsplash.com/photo-1569096843653-28e755d58215?w=800'
    ])
  },
  {
    disease_name: 'Black Rot',
    crop_name: 'Cabbage',
    scientific_name: 'Brassica oleracea var. capitata',
    category: 'Bacterial',
    severity: 'High',
    symptoms: 'V-shaped yellow lesions from leaf margins. Black veins within lesions. Wilting and head rot. Foul-smelling decay.',
    visual_symptoms: 'V-shaped yellowing from margins, Blackened veins, Head rot, Vascular discoloration',
    causes: 'Bacterium Xanthomonas campestris pv. campestris. Enters through wounds, hydathodes. Seed-borne.',
    pathogen_name: 'Xanthomonas campestris pv. campestris',
    favorable_temperature: '25-30°C',
    favorable_humidity: 'High humidity, rain',
    favorable_conditions: 'Warm moist conditions. Frequent rains. Insect wounds. Contaminated tools.',
    prevention_methods: 'Disease-free certified seeds. Hot water seed treatment (50°C, 25 min). Crop rotation (2-3 years). Avoid overhead irrigation.',
    cultural_practices: 'Remove infected plants. Sanitize tools. Avoid working when wet. Control insects. Good drainage.',
    management_methods: 'Roguing infected plants. Copper bactericides. Avoid injuring plants.',
    chemical_control: 'Copper oxychloride (3g/L), Streptomycin sulfate (0.1g/L)',
    biological_control: 'Pseudomonas fluorescens, Bacillus subtilis (seed treatment)',
    ipm_strategy: 'Disease-free seed + seed treatment + crop rotation + sanitation + biocontrol',
    thumbnail_image: 'https://images.unsplash.com/photo-1594282893879-4bdb17db589c?w=800',
    gallery_images: JSON.stringify([
      'https://images.unsplash.com/photo-1594282893879-4bdb17db589c?w=800',
      'https://images.unsplash.com/photo-1534940519139-f860fb8e2f27?w=800'
    ])
  },
  {
    disease_name: 'Damping Off',
    crop_name: 'Multiple Vegetables',
    scientific_name: 'Various',
    category: 'Fungal',
    severity: 'High',
    symptoms: 'Seedling collapse at soil level. Water-soaked stem base. Pre-emergence seedling death. Post-emergence wilting and death.',
    visual_symptoms: 'Stem base softening, Seedling toppling over, Water-soaked lesions, White fungal growth at soil line',
    causes: 'Soil-borne fungi: Pythium, Rhizoctonia, Fusarium species. Attacks seeds and young seedlings.',
    pathogen_name: 'Pythium spp., Rhizoctonia solani, Fusarium spp.',
    favorable_temperature: '15-30°C (varies by pathogen)',
    favorable_humidity: 'High soil moisture',
    favorable_conditions: 'Excessive watering. Poor drainage. Cold wet soil. Contaminated media. Overcrowding. Deep sowing.',
    prevention_methods: 'Use sterilized growing media. Treat seeds with fungicide. Proper drainage. Avoid overwatering. Optimal sowing depth.',
    cultural_practices: 'Raised beds for good drainage. Avoid overcrowding. Bottom heat for faster emergence. Proper ventilation.',
    management_methods: 'Reduce watering. Improve drainage. Apply fungicide drench. Remove infected seedlings.',
    chemical_control: 'Metalaxyl soil drench (1ml/L), Captan seed treatment (2g/kg), Thiram (2g/kg)',
    biological_control: 'Trichoderma harzianum in potting mix, Bacillus subtilis, Pseudomonas fluorescens seed treatment',
    ipm_strategy: 'Sterilized media + seed treatment + proper watering + biocontrol + good drainage',
    thumbnail_image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800',
    gallery_images: JSON.stringify([
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800'
    ])
  },
  {
    disease_name: 'Leaf Curl Virus',
    crop_name: 'Tomato',
    scientific_name: 'Solanum lycopersicum',
    category: 'Viral',
    severity: 'Critical',
    symptoms: 'Severe upward and inward leaf curling. Leaf thickening and yellowing. Stunted plant growth. Reduced or no fruit setting.',
    visual_symptoms: 'Severe leaf curling (upward), Puckered leaves, Yellow-green mottling, Plant stunting, Flower drop',
    causes: 'Begomovirus (Tomato leaf curl virus) transmitted by whitefly Bemisia tabaci.',
    pathogen_name: 'Tomato leaf curl virus (ToLCV)',
    favorable_temperature: '25-35°C (hot weather)',
    favorable_humidity: 'Variable',
    favorable_conditions: 'High whitefly population. Warm weather. Nearby infected plants. Continuous cropping.',
    prevention_methods: 'Resistant/tolerant varieties. Whitefly control. Yellow sticky traps. Reflective mulch. Barrier crops. Remove infected plants.',
    cultural_practices: 'Rogue infected plants immediately. Control whiteflies. Avoid continuous tomato cropping. Use insect-proof nets in nursery.',
    management_methods: 'Early detection and removal. Vector (whitefly) control is key. Use resistant varieties.',
    chemical_control: 'Insecticides for whitefly: Imidacloprid (0.5ml/L), Thiamethoxam (0.5g/L), Spiromesifen (1ml/L). No cure for virus.',
    biological_control: 'Chrysoperla (lacewing) for whitefly control. Beauveria bassiana for whitefly.',
    ipm_strategy: 'Resistant varieties + whitefly monitoring + yellow traps + insect-proof barriers + early roguing + insecticides if needed',
    thumbnail_image: 'https://images.unsplash.com/photo-1546548970-71785318a17b?w=800',
    gallery_images: JSON.stringify([
      'https://images.unsplash.com/photo-1546548970-71785318a17b?w=800'
    ])
  }
];

const insertStmt = db.prepare(`
  INSERT INTO disease_library (
    disease_name, crop_name, scientific_name, category, severity,
    symptoms, visual_symptoms, causes, pathogen_name,
    favorable_temperature, favorable_humidity, favorable_conditions,
    prevention_methods, cultural_practices, management_methods,
    chemical_control, biological_control, ipm_strategy,
    thumbnail_image, gallery_images, is_published, created_at
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, CURRENT_TIMESTAMP)
`);

let added = 0;
let failed = 0;

newDiseases.forEach((disease, index) => {
  try {
    insertStmt.run(
      disease.disease_name,
      disease.crop_name,
      disease.scientific_name,
      disease.category,
      disease.severity,
      disease.symptoms,
      disease.visual_symptoms,
      disease.causes,
      disease.pathogen_name,
      disease.favorable_temperature,
      disease.favorable_humidity,
      disease.favorable_conditions,
      disease.prevention_methods,
      disease.cultural_practices,
      disease.management_methods,
      disease.chemical_control,
      disease.biological_control,
      disease.ipm_strategy,
      disease.thumbnail_image,
      disease.gallery_images
    );
    console.log(`✅ ${disease.disease_name} (${disease.crop_name}) - ${disease.severity}`);
    added++;
  } catch (error) {
    console.log(`❌ Failed: ${disease.disease_name} - ${error.message}`);
    failed++;
  }
});

console.log('\n' + '═'.repeat(60));
console.log(`✅ Successfully added: ${added} diseases`);
if (failed > 0) {
  console.log(`❌ Failed: ${failed} diseases`);
}

const total = db.prepare('SELECT COUNT(*) as count FROM disease_library').get();
console.log(`📊 Total diseases in database: ${total.count}`);
console.log('═'.repeat(60));
console.log('\n🎉 Done! Check student section to see all diseases.\n');

db.close();
