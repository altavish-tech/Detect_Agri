/**
 * Complete Disease Details Update
 * Adds detailed symptoms, causes, and management information
 */

const Database = require('better-sqlite3');
const db = new Database('./agridetect.db');

console.log('📝 Updating Complete Disease Details...\n');

const detailedDiseases = [
  {
    id: 1,
    disease_name: 'Early Blight',
    crop_name: 'Tomato',
    scientific_name: 'Solanum lycopersicum',
    category: 'Fungal',
    severity: 'High',
    symptoms: 'Dark brown circular spots with concentric rings on older leaves. Yellow halos around lesions. Progressive defoliation from bottom to top. Stem lesions may cause girdling. Fruit infections near the stem.',
    visual_symptoms: 'Target-like bull\'s eye lesions (concentric rings), Brown to black spots (1-2 cm), Yellow chlorotic halos, Leaf yellowing and drop, Stem cankers',
    causes: 'Fungus Alternaria solani. Spreads through wind-blown spores, rain splash, and contaminated tools. Overwinters in plant debris and soil.',
    pathogen_name: 'Alternaria solani',
    favorable_temperature: '24-29°C (75-85°F)',
    favorable_humidity: '80-90% relative humidity',
    favorable_conditions: 'Warm humid weather with frequent rain or dew. Poor air circulation. Overhead irrigation. Dense plant spacing. Nutrient deficiency (especially nitrogen).',
    prevention_methods: 'Use disease-free certified seeds. Practice 3-4 year crop rotation. Remove and destroy infected plant debris. Maintain proper plant spacing (45-60 cm). Apply mulch to prevent soil splash. Use drip irrigation instead of overhead. Ensure adequate nitrogen nutrition.',
    cultural_practices: 'Stake and prune plants for better air circulation. Remove lower leaves touching soil. Avoid working with plants when wet. Sanitize tools between plants. Remove volunteer tomato plants. Balance fertilization (avoid excess nitrogen).',
    management_methods: 'Remove infected leaves immediately. Improve air circulation through pruning. Apply preventive fungicides before disease appears. Use resistant varieties when available. Monitor regularly (weekly inspection).',
    chemical_control: 'Mancozeb (2g/L water), Chlorothalonil (2ml/L), Copper oxychloride (3g/L), Azoxystrobin (1ml/L), Difenoconazole (0.5ml/L). Apply every 7-10 days during favorable conditions.',
    biological_control: 'Trichoderma harzianum (5g/L as soil drench), Bacillus subtilis (foliar spray 2ml/L), Pseudomonas fluorescens (seed treatment), Streptomyces species. Apply preventively.',
    ipm_strategy: '1. Resistant varieties 2. Cultural practices (rotation, spacing, sanitation) 3. Regular monitoring 4. Biological controls as preventive 5. Chemical fungicides only when threshold crossed 6. Record keeping for disease pressure tracking.',
    thumbnail_image: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=800',
    gallery_images: JSON.stringify([
      'https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=800',
      'https://images.unsplash.com/photo-1546548970-71785318a17b?w=800',
      'https://images.unsplash.com/photo-1558818498-28c1e002b655?w=800'
    ])
  },
  {
    id: 2,
    disease_name: 'Late Blight',
    crop_name: 'Tomato',
    scientific_name: 'Solanum lycopersicum',
    category: 'Fungal',
    severity: 'Critical',
    symptoms: 'Large irregular water-soaked lesions on leaves. White fungal growth on underside of leaves during moist conditions. Rapid spread from leaf to leaf. Blackening of stems and petioles. Brown firm rot on green and ripe fruits.',
    visual_symptoms: 'Water-soaked lesions expanding rapidly, White downy mold on leaf undersides, Black/brown stem lesions, Greasy appearance on affected parts, Complete plant collapse within days',
    causes: 'Oomycete Phytophthora infestans. Spreads rapidly through wind-blown sporangia and rain splash. Can travel long distances through air. Requires moisture for infection.',
    pathogen_name: 'Phytophthora infestans',
    favorable_temperature: '10-25°C (50-77°F)',
    favorable_humidity: '90-100% (high moisture essential)',
    favorable_conditions: 'Cool moist weather with frequent rain or fog. High humidity (>90%). Prolonged leaf wetness (6+ hours). Dense canopy. Poor drainage.',
    prevention_methods: 'Use disease-free certified seeds and transplants. Choose resistant varieties (many available). Avoid overhead irrigation especially in evening. Ensure good drainage. Wide plant spacing. Remove cull piles and volunteer plants. Monitor weather forecasts.',
    cultural_practices: 'Destroy infected plants immediately (do not compost). Avoid working in wet conditions. Hill soil around plants. Improve air circulation. Apply mulch. Avoid excessive nitrogen. Remove lower leaves before fruit set.',
    management_methods: 'Scout fields twice weekly during favorable weather. Remove infected plants immediately and destroy. Apply preventive fungicides before disease appears. Use weather-based disease forecasting systems. Roguing (complete plant removal).',
    chemical_control: 'Metalaxyl-M + Mancozeb (2.5g/L), Dimethomorph + Mancozeb (2g/L), Cymoxanil + Famoxadone (2g/L), Fluazinam (2ml/L), Mandipropamid (1ml/L). Start preventive sprays 7-10 days intervals.',
    biological_control: 'Limited effectiveness. Bacillus subtilis as preventive. Trichoderma as soil amendment. Focus on prevention rather than cure.',
    ipm_strategy: '1. Disease forecasting systems (weather monitoring) 2. Resistant varieties (critical) 3. Cultural practices (sanitation, spacing) 4. Preventive fungicide application 5. Rapid response to first appearance 6. Crop-free periods in epidemic areas 7. Community-wide management.',
    thumbnail_image: 'https://images.unsplash.com/photo-1546548970-71785318a17b?w=800',
    gallery_images: JSON.stringify([
      'https://images.unsplash.com/photo-1546548970-71785318a17b?w=800',
      'https://images.unsplash.com/photo-1558818498-28c1e002b655?w=800'
    ])
  },
  {
    id: 3,
    disease_name: 'Late Blight',
    crop_name: 'Potato',
    scientific_name: 'Solanum tuberosum',
    category: 'Fungal',
    severity: 'Critical',
    symptoms: 'Dark brown to black lesions on leaves spreading from tips and edges. White mold growth on underside during humid conditions. Rapid collapse of foliage. Brown rot of tubers starting from eyes. Secondary bacterial soft rot in storage.',
    visual_symptoms: 'Irregular dark lesions with pale green borders, White fuzzy growth on leaf undersides, Blackened stems and petioles, Brown rot entering tubers, Field showing rapid wilting',
    causes: 'Phytophthora infestans oomycete. Overwinters in infected seed tubers and cull piles. Airborne spores can travel kilometers. Rain splash spreads to tubers.',
    pathogen_name: 'Phytophthora infestans',
    favorable_temperature: '10-20°C (50-68°F)',
    favorable_humidity: '90-100%',
    favorable_conditions: 'Cool wet weather. Frequent rain or heavy dew. Cloudy conditions. High soil moisture. Poor drainage. Deep planting that delays emergence.',
    prevention_methods: 'Use certified disease-free seed potatoes. Plant resistant varieties. Proper hilling (10-15 cm coverage). Avoid low-lying wet areas. Destroy cull piles far from fields. Roguing of volunteer plants. Early planting when possible.',
    cultural_practices: 'Hill plants to protect tubers from spores. Avoid irrigation during cool humid periods. Destroy vines 2 weeks before harvest. Cure tubers properly. Avoid harvesting during wet conditions. Remove and destroy groundkeepers.',
    management_methods: 'Begin preventive spray program at emergence or first disease report in area. Scout fields regularly. Use disease forecasting tools. Kill vines before harvest if disease present. Proper storage conditions (high humidity, low temp).',
    chemical_control: 'Metalaxyl-M + Mancozeb (2.5-3g/L), Cymoxanil + Mancozeb (2g/L), Fluazinam (2ml/L), Mandipropamid (1ml/L), Zoxamide + Mancozeb (2.5g/L). Apply every 5-7 days during epidemic conditions.',
    biological_control: 'Bacillus species (limited effect). Trichoderma harzianum for soil. Focus on resistant varieties and chemical prevention.',
    ipm_strategy: '1. Certified seed tubers 2. Resistant varieties 3. Early planting 4. Disease forecasting 5. Preventive fungicide program 6. Hilling and sanitation 7. Vine killing before harvest 8. Proper storage 9. Crop rotation (3+ years) 10. Regional coordination.',
    thumbnail_image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800',
    gallery_images: JSON.stringify([
      'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800',
      'https://images.unsplash.com/photo-1587049352846-4a222e784046?w=800'
    ])
  },
  {
    id: 4,
    disease_name: 'Stem Rust',
    crop_name: 'Wheat',
    scientific_name: 'Triticum aestivum',
    category: 'Fungal',
    severity: 'Critical',
    symptoms: 'Reddish-brown elongated pustules on stems, leaf sheaths and spikes. Pustules rupture releasing orange-red powdery spores. Weakening of stems leading to lodging. Shriveled lightweight grains. Black spores appear late in season.',
    visual_symptoms: 'Rusty red pustules on green stems, Elongated lesions (5-10 mm), Orange powdery spore masses, Stem breakage at pustule sites, Black teliospores in late season',
    causes: 'Fungus Puccinia graminis f.sp. tritici. Long-distance spore dispersal by wind. Requires alternate host (barberry) for sexual stage. Can have multiple infection cycles per season.',
    pathogen_name: 'Puccinia graminis f.sp. tritici',
    favorable_temperature: '15-25°C (59-77°F) for urediniospores',
    favorable_humidity: '95-100% for 6+ hours for infection',
    favorable_conditions: 'Moderate temperatures with high humidity. Dew formation at night. Light frequent rains. Susceptible varieties. Late-sown crops. High nitrogen fertilization.',
    prevention_methods: 'Grow resistant varieties (most effective). Early sowing to escape peak infection period. Removal of barberry (alternate host). Crop rotation with non-host crops. Avoid excessive nitrogen. Balanced fertilization. Eliminate volunteer wheat.',
    cultural_practices: 'Monitor resistant variety recommendations annually. Adjust sowing time based on historical disease pressure. Proper crop spacing. Remove barberry plants within 1 km. Destroy crop residues. Avoid very late sowing.',
    management_methods: 'Regular field monitoring from boot stage onwards. Apply fungicides at first sign of disease. Use resistant varieties as primary strategy. Regional disease surveillance and warning systems.',
    chemical_control: 'Propiconazole (0.1%, 1ml/L), Tebuconazole (0.1%, 1ml/L), Triadimefon (0.1%), Mancozeb (2g/L). Apply at boot to heading stage. Repeat if necessary at 15-day intervals.',
    biological_control: 'Limited options. Some mycoparasites under research. Focus on resistant varieties.',
    ipm_strategy: '1. Resistant varieties (critical) 2. Early sowing 3. Barberry eradication 4. Field monitoring 5. Timely fungicide at boot/heading stage 6. Balanced nutrition 7. Regional coordination 8. Variety rotation to manage resistance 9. Disease surveillance networks.',
    thumbnail_image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800',
    gallery_images: JSON.stringify([
      'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800'
    ])
  },
  {
    id: 5,
    disease_name: 'Bacterial Leaf Blight',
    crop_name: 'Rice',
    scientific_name: 'Oryza sativa',
    category: 'Bacterial',
    severity: 'High',
    symptoms: 'Water-soaked lesions starting at leaf tips or margins. Lesions turn yellow then white with wavy margins. Bacterial ooze visible in morning. Kresek symptom (wilting of young plants). Yellowing and drying of entire leaves.',
    visual_symptoms: 'Yellow to white lesions with wavy margins, Bacterial exudate (milky ooze), Kresek - sudden wilting of seedlings, Leaf tip dieback, Orange-yellow discoloration',
    causes: 'Bacterium Xanthomonas oryzae pv. oryzae. Enters through wounds, hydathodes, and stomata. Spreads via irrigation water, rain splash, wind-driven rain. Survives in crop residues and seed.',
    pathogen_name: 'Xanthomonas oryzae pv. oryzae',
    favorable_temperature: '25-34°C (77-93°F)',
    favorable_humidity: 'High humidity, frequent rains',
    favorable_conditions: 'Flooding or continuous submergence. Typhoon/cyclone damage creating wounds. Nitrogen excess. Susceptible varieties. Direct seeding. High plant density. Presence of alternate hosts.',
    prevention_methods: 'Use disease-free certified seeds. Treat seeds with copper oxychloride (2g/kg) or streptocycline (0.1g/L soak). Plant resistant varieties. Avoid deep flooding. Balanced fertilization (avoid N excess). Remove weed hosts. Optimize plant spacing.',
    cultural_practices: 'Drain fields before infection periods if possible. Avoid injuring plants during cultivation. Control insect vectors. Remove stubble and volunteer plants. Use clean irrigation water. Practice 2-3 year crop rotation where feasible.',
    management_methods: 'Remove and destroy infected plants. Drain and dry field temporarily. Apply copper-based bactericides. Reduce nitrogen if disease appears. Use resistant varieties in next season. Remove alternate weed hosts.',
    chemical_control: 'Copper oxychloride (2.5-3g/L spray), Streptocycline (0.1g/L + copper oxy 2g/L), Bismerthiazol (0.5ml/L). Apply at tillering and booting stages. Repeat at 10-15 day intervals if needed.',
    biological_control: 'Pseudomonas fluorescens (seed treatment 10g/kg, soil application 2.5kg/ha with FYM), Bacillus subtilis (seed treatment and foliar spray).',
    ipm_strategy: '1. Resistant varieties (key strategy) 2. Disease-free seed 3. Seed treatment 4. Balanced nutrition 5. Water management (avoid deep flooding) 6. Biocontrol agents 7. Copper bactericides 8. Sanitation 9. Weed control 10. Avoid injuries.',
    thumbnail_image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=800',
    gallery_images: JSON.stringify([
      'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=800',
      'https://images.unsplash.com/photo-1569396116180-210c182bedb8?w=800'
    ])
  }
];

const updateStmt = db.prepare(`
  UPDATE disease_library SET
    scientific_name = ?,
    category = ?,
    severity = ?,
    symptoms = ?,
    visual_symptoms = ?,
    causes = ?,
    pathogen_name = ?,
    favorable_temperature = ?,
    favorable_humidity = ?,
    favorable_conditions = ?,
    prevention_methods = ?,
    cultural_practices = ?,
    management_methods = ?,
    chemical_control = ?,
    biological_control = ?,
    ipm_strategy = ?,
    thumbnail_image = ?,
    gallery_images = ?,
    updated_at = CURRENT_TIMESTAMP
  WHERE id = ?
`);

console.log('Updating detailed disease information...\n');

detailedDiseases.forEach(disease => {
  try {
    updateStmt.run(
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
      disease.gallery_images,
      disease.id
    );
    console.log(`✅ ${disease.disease_name} (${disease.crop_name})`);
    console.log(`   Category: ${disease.category}, Severity: ${disease.severity}`);
    console.log(`   Image: ${disease.thumbnail_image ? '✓' : '✗'}`);
    console.log('');
  } catch (error) {
    console.log(`❌ Error: ${error.message}\n`);
  }
});

console.log('═'.repeat(60));
console.log('✅ All disease details updated successfully!');
console.log('═'.repeat(60));
console.log('\n📊 Summary:');
const summary = db.prepare(`
  SELECT 
    COUNT(*) as total,
    SUM(CASE WHEN thumbnail_image IS NOT NULL THEN 1 ELSE 0 END) as with_images
  FROM disease_library
`).get();

console.log(`Total diseases: ${summary.total}`);
console.log(`With images: ${summary.with_images}`);
console.log(`\n🎉 Done! Refresh student section to see updated diseases.\n`);

db.close();
