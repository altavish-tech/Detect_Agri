import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'database', 'agridetect.db');

console.log('🔧 Fixing Disease Library with Accurate Data...\n');

const diseases = [
  // ==================== TOMATO ====================
  {
    disease_name: 'Early Blight',
    crop_name: 'Tomato',
    scientific_name: 'Solanum lycopersicum',
    category: 'Fungal',
    severity: 'High',
    symptoms: 'Dark brown concentric rings on older leaves (target-like spots), yellowing around spots, premature leaf drop, stem lesions',
    visual_symptoms: 'Bull\'s eye pattern on leaves, browning stems, fruit spots near stem end',
    causes: 'Alternaria solani fungus, warm humid weather, poor air circulation',
    pathogen_name: 'Alternaria solani',
    favorable_temperature: '24-29°C',
    favorable_humidity: '80-90%',
    favorable_conditions: 'Warm humid weather, overhead irrigation, dense planting',
    prevention_methods: 'Crop rotation (3 years), disease-free seeds, proper spacing, drip irrigation, remove plant debris',
    cultural_practices: 'Mulching, stake plants, avoid overhead watering, maintain plant vigor',
    management_methods: 'Remove infected leaves, improve air circulation, apply fungicides at first sign',
    chemical_control: 'Mancozeb, Chlorothalonil, Copper fungicides, Azoxystrobin',
    biological_control: 'Trichoderma harzianum, Bacillus subtilis',
    ipm_strategy: 'Resistant varieties + cultural practices + biological control + need-based chemical spray',
    thumbnail_image: 'https://plantix.net/en/library/assets/custom/crop-images/tomato-early-blight.jpg'
  },
  {
    disease_name: 'Late Blight',
    crop_name: 'Tomato',
    scientific_name: 'Solanum lycopersicum',
    category: 'Fungal',
    severity: 'Critical',
    symptoms: 'Water-soaked lesions on leaves, white fuzzy growth on undersides, rapid wilting, brown-black fruit rot',
    visual_symptoms: 'Greasy-looking spots on leaves, white mold underneath, blackened stems, rotting fruits',
    causes: 'Phytophthora infestans, cool wet weather, high humidity',
    pathogen_name: 'Phytophthora infestans',
    favorable_temperature: '10-25°C',
    favorable_humidity: '90-100%',
    favorable_conditions: 'Cool moist weather, frequent rainfall, dew formation, cloudy days',
    prevention_methods: 'Resistant varieties, avoid overhead irrigation, wide plant spacing, remove volunteers',
    cultural_practices: 'Stake plants, mulch, remove lower leaves, ensure good drainage',
    management_methods: 'Destroy infected plants immediately, preventive fungicide sprays',
    chemical_control: 'Metalaxyl, Mancozeb, Cymoxanil, Copper oxychloride',
    biological_control: 'Trichoderma viride, Pseudomonas fluorescens',
    ipm_strategy: 'Disease forecasting + resistant varieties + preventive sprays + sanitation',
    thumbnail_image: 'https://www.planetnatural.com/wp-content/uploads/2012/12/tomato-late-blight.jpg'
  },
  {
    disease_name: 'Bacterial Wilt',
    crop_name: 'Tomato',
    scientific_name: 'Solanum lycopersicum',
    category: 'Bacterial',
    severity: 'Critical',
    symptoms: 'Sudden wilting of entire plant, no leaf yellowing, vascular browning, bacterial ooze from cut stems',
    visual_symptoms: 'Wilted plant without leaf discoloration, brown vascular tissue, milky ooze',
    causes: 'Ralstonia solanacearum bacteria, soil-borne pathogen, warm temperatures',
    pathogen_name: 'Ralstonia solanacearum',
    favorable_temperature: '25-35°C',
    favorable_humidity: 'High soil moisture',
    favorable_conditions: 'Warm soil, high moisture, wounds in roots, acidic soil',
    prevention_methods: 'Disease-free transplants, soil solarization, crop rotation (4 years), resistant varieties',
    cultural_practices: 'Avoid waterlogging, maintain soil pH 6.5-7.0, remove infected plants',
    management_methods: 'Remove and destroy infected plants, treat soil, use resistant rootstocks',
    chemical_control: 'Streptomycin sulfate (limited effectiveness), Copper compounds',
    biological_control: 'Pseudomonas fluorescens, Bacillus spp.',
    ipm_strategy: 'Resistant varieties + soil treatment + biocontrol + sanitation',
    thumbnail_image: 'https://extension.umn.edu/sites/extension.umn.edu/files/tomato-bacterial-wilt.jpg'
  },
  {
    disease_name: 'Leaf Curl Virus',
    crop_name: 'Tomato',
    scientific_name: 'Solanum lycopersicum',
    category: 'Viral',
    severity: 'Critical',
    symptoms: 'Severe leaf curling and cupping, stunted growth, yellowing, reduced fruit size, leaf margin rolling',
    visual_symptoms: 'Upward curling leaves, puckered appearance, bushy growth, small fruits',
    causes: 'Tomato Leaf Curl Virus (ToLCV), transmitted by whiteflies',
    pathogen_name: 'Tomato Leaf Curl Virus (ToLCV)',
    favorable_temperature: '25-30°C',
    favorable_humidity: 'Low humidity favors whitefly',
    favorable_conditions: 'High whitefly population, warm weather, continuous cropping',
    prevention_methods: 'Virus-free seedlings, whitefly control, yellow sticky traps, remove infected plants',
    cultural_practices: 'Use insect-proof nets, remove weed hosts, maintain field hygiene',
    management_methods: 'Control whitefly vectors, remove infected plants, use resistant varieties',
    chemical_control: 'Imidacloprid, Thiamethoxam, Acetamiprid for whitefly control',
    biological_control: 'Chrysoperla carnea, Encarsia formosa (whitefly parasitoids)',
    ipm_strategy: 'Resistant varieties + whitefly management + yellow traps + timely removal',
    thumbnail_image: 'https://www.gardeningknowhow.com/wp-content/uploads/2021/05/tomato-leaf-curl.jpg'
  },

  // ==================== WHEAT ====================
  {
    disease_name: 'Yellow Rust (Stripe Rust)',
    crop_name: 'Wheat',
    scientific_name: 'Triticum aestivum',
    category: 'Fungal',
    severity: 'Critical',
    symptoms: 'Yellow-orange pustules in stripes on leaves, reduced grain filling, shriveled grains',
    visual_symptoms: 'Parallel yellow stripes on leaves, pustules arranged in rows',
    causes: 'Puccinia striiformis fungus, cool wet weather, dense planting',
    pathogen_name: 'Puccinia striiformis',
    favorable_temperature: '10-15°C',
    favorable_humidity: '80-100%',
    favorable_conditions: 'Cool temperature, high humidity, frequent dews, cloudy weather',
    prevention_methods: 'Resistant varieties, timely sowing, avoid late sowing',
    cultural_practices: 'Proper seed rate, balanced fertilization, remove volunteer plants',
    management_methods: 'Fungicide spray at first appearance, use resistant varieties',
    chemical_control: 'Propiconazole, Tebuconazole, Mancozeb + Metalaxyl',
    biological_control: 'Limited biological options available',
    ipm_strategy: 'Resistant varieties + timely sowing + disease monitoring + need-based spray',
    thumbnail_image: 'https://www.apsnet.org/edcenter/disandpath/fungalbasidio/pdlessons/PublishingImages/StripeRust01.jpg'
  },
  {
    disease_name: 'Brown Rust (Leaf Rust)',
    crop_name: 'Wheat',
    scientific_name: 'Triticum aestivum',
    category: 'Fungal',
    severity: 'High',
    symptoms: 'Orange-brown pustules scattered on leaves, premature drying, yield loss',
    visual_symptoms: 'Random distribution of brown pustules on leaf surface',
    causes: 'Puccinia triticina fungus, moderate temperatures, moisture',
    pathogen_name: 'Puccinia triticina',
    favorable_temperature: '15-22°C',
    favorable_humidity: '95-100%',
    favorable_conditions: 'Moderate temperature, high humidity, dew formation',
    prevention_methods: 'Resistant varieties, balanced nutrition, proper sowing time',
    cultural_practices: 'Avoid excessive nitrogen, maintain field sanitation',
    management_methods: 'Foliar fungicide application, resistant varieties',
    chemical_control: 'Propiconazole, Tebuconazole, Trifloxystrobin',
    biological_control: 'Trichoderma species (seed treatment)',
    ipm_strategy: 'Resistant varieties + balanced fertilization + fungicide at boot stage',
    thumbnail_image: 'https://www.apsnet.org/edcenter/disandpath/fungalbasidio/pdlessons/PublishingImages/LeafRust01.jpg'
  },
  {
    disease_name: 'Powdery Mildew',
    crop_name: 'Wheat',
    scientific_name: 'Triticum aestivum',
    category: 'Fungal',
    severity: 'Moderate',
    symptoms: 'White powdery growth on leaves and stems, yellowing, reduced photosynthesis',
    visual_symptoms: 'White to gray powder-like coating on plant surfaces',
    causes: 'Blumeria graminis fungus, moderate temperatures, high humidity',
    pathogen_name: 'Blumeria graminis f. sp. tritici',
    favorable_temperature: '15-22°C',
    favorable_humidity: '70-80%',
    favorable_conditions: 'Moderate temperature, high humidity, shaded conditions',
    prevention_methods: 'Resistant varieties, avoid late sowing, proper spacing',
    cultural_practices: 'Balanced fertilization, avoid excessive nitrogen',
    management_methods: 'Sulfur dusting, fungicide spray',
    chemical_control: 'Sulfur, Triadimefon, Propiconazole',
    biological_control: 'Ampelomyces quisqualis (hyperparasite)',
    ipm_strategy: 'Resistant varieties + sulfur dust + balanced nutrition',
    thumbnail_image: 'https://ipmimages.org/images/768x512/1234220.jpg'
  },
  {
    disease_name: 'Loose Smut',
    crop_name: 'Wheat',
    scientific_name: 'Triticum aestivum',
    category: 'Fungal',
    severity: 'High',
    symptoms: 'Black powdery spore masses replace grain, early heading, complete grain loss in affected heads',
    visual_symptoms: 'Black dusty spores instead of grain, naked rachis after spore dispersal',
    causes: 'Ustilago tritici fungus, seed-borne infection, systemic growth',
    pathogen_name: 'Ustilago tritici',
    favorable_temperature: '20-25°C during flowering',
    favorable_humidity: 'Moderate humidity',
    favorable_conditions: 'Infected seed, warm weather during flowering',
    prevention_methods: 'Seed treatment (hot water or fungicide), use certified seed',
    cultural_practices: 'Rogue out infected plants before heading, field sanitation',
    management_methods: 'Seed treatment is most effective control',
    chemical_control: 'Carboxin, Vitavax (seed treatment)',
    biological_control: 'Limited options',
    ipm_strategy: 'Certified seed + seed treatment + roguing infected plants',
    thumbnail_image: 'https://www.apsnet.org/edcenter/disandpath/fungalbasidio/pdlessons/PublishingImages/LooseSmut01.jpg'
  },

  // ==================== RICE ====================
  {
    disease_name: 'Blast Disease',
    crop_name: 'Rice',
    scientific_name: 'Oryza sativa',
    category: 'Fungal',
    severity: 'Critical',
    symptoms: 'Diamond-shaped lesions on leaves, neck rot, panicle blast, grain discoloration',
    visual_symptoms: 'Spindle-shaped spots with gray center and brown margin, broken necks',
    causes: 'Pyricularia oryzae fungus, high humidity, excessive nitrogen',
    pathogen_name: 'Pyricularia oryzae (Magnaporthe oryzae)',
    favorable_temperature: '25-28°C',
    favorable_humidity: '90-95%',
    favorable_conditions: 'High humidity, prolonged leaf wetness, excessive nitrogen, cloudy weather',
    prevention_methods: 'Resistant varieties, balanced fertilization, proper water management',
    cultural_practices: 'Avoid excessive nitrogen, maintain 2-5 cm water depth, proper spacing',
    management_methods: 'Fungicide spray at tillering and booting stage',
    chemical_control: 'Tricyclazole, Carbendazim, Tebuconazole',
    biological_control: 'Pseudomonas fluorescens, Trichoderma spp.',
    ipm_strategy: 'Resistant varieties + balanced NPK + fungicide at critical stages',
    thumbnail_image: 'https://www.knowledgebank.irri.org/images/docs/rice-blast-leaf.jpg'
  },
  {
    disease_name: 'Bacterial Leaf Blight',
    crop_name: 'Rice',
    scientific_name: 'Oryza sativa',
    category: 'Bacterial',
    severity: 'High',
    symptoms: 'Water-soaked lesions on leaf tips and margins, yellowing, kresek (wilting of seedlings)',
    visual_symptoms: 'Yellow to white lesions starting from leaf tip, wavy margins',
    causes: 'Xanthomonas oryzae bacteria, warm humid weather, wounds',
    pathogen_name: 'Xanthomonas oryzae pv. oryzae',
    favorable_temperature: '25-34°C',
    favorable_humidity: 'High humidity',
    favorable_conditions: 'Warm humid weather, storm damage, high nitrogen',
    prevention_methods: 'Resistant varieties, disease-free seed, balanced fertilization',
    cultural_practices: 'Avoid mechanical damage, drain field before spraying',
    management_methods: 'Copper spray, remove infected plants',
    chemical_control: 'Copper oxychloride, Streptocycline',
    biological_control: 'Pseudomonas fluorescens',
    ipm_strategy: 'Resistant varieties + balanced fertilizer + biocontrol + copper spray',
    thumbnail_image: 'https://www.knowledgebank.irri.org/images/docs/bacterial-blight-rice.jpg'
  },
  {
    disease_name: 'Sheath Blight',
    crop_name: 'Rice',
    scientific_name: 'Oryza sativa',
    category: 'Fungal',
    severity: 'High',
    symptoms: 'Oval to elliptical lesions on leaf sheath, greenish-gray spots, lodging',
    visual_symptoms: 'Lesions with brown margin and gray center, snake-skin pattern',
    causes: 'Rhizoctonia solani fungus, dense planting, high humidity',
    pathogen_name: 'Rhizoctonia solani',
    favorable_temperature: '28-32°C',
    favorable_humidity: '95-98%',
    favorable_conditions: 'Dense planting, high humidity, excessive nitrogen',
    prevention_methods: 'Avoid dense planting, balanced fertilization, water management',
    cultural_practices: 'Proper spacing, drain water periodically',
    management_methods: 'Fungicide spray, improve air circulation',
    chemical_control: 'Validamycin, Hexaconazole, Propiconazole',
    biological_control: 'Trichoderma harzianum, Pseudomonas fluorescens',
    ipm_strategy: 'Proper spacing + balanced NPK + biocontrol + fungicide if severe',
    thumbnail_image: 'https://www.knowledgebank.irri.org/images/docs/rice-sheath-blight.jpg'
  },
  {
    disease_name: 'Brown Spot',
    crop_name: 'Rice',
    scientific_name: 'Oryza sativa',
    category: 'Fungal',
    severity: 'Moderate',
    symptoms: 'Circular to oval brown spots on leaves, grains, and glumes, seedling blight',
    visual_symptoms: 'Brown spots with yellow halo, numerous spots on leaves',
    causes: 'Bipolaris oryzae fungus, nutrient deficiency, water stress',
    pathogen_name: 'Bipolaris oryzae (Helminthosporium oryzae)',
    favorable_temperature: '25-30°C',
    favorable_humidity: '80-90%',
    favorable_conditions: 'Nutrient deficiency, drought stress, poor soil',
    prevention_methods: 'Seed treatment, balanced fertilization, resistant varieties',
    cultural_practices: 'Apply adequate potash and silicon, maintain proper water',
    management_methods: 'Seed treatment, foliar spray of fungicide',
    chemical_control: 'Mancozeb, Edifenphos, Copper fungicides',
    biological_control: 'Trichoderma viride',
    ipm_strategy: 'Seed treatment + balanced fertilizer + resistant varieties',
    thumbnail_image: 'https://www.knowledgebank.irri.org/images/docs/brown-spot-rice.jpg'
  },

  // ==================== POTATO ====================
  {
    disease_name: 'Early Blight',
    crop_name: 'Potato',
    scientific_name: 'Solanum tuberosum',
    category: 'Fungal',
    severity: 'High',
    symptoms: 'Concentric ring spots on leaves, collar rot, tuber lesions',
    visual_symptoms: 'Target-like lesions on older leaves, stem girdling',
    causes: 'Alternaria solani fungus, warm dry weather',
    pathogen_name: 'Alternaria solani',
    favorable_temperature: '24-29°C',
    favorable_humidity: '80-90%',
    favorable_conditions: 'Warm weather, alternate wet-dry periods',
    prevention_methods: 'Crop rotation, disease-free seed, proper hilling',
    cultural_practices: 'Remove crop residue, avoid overhead irrigation',
    management_methods: 'Fungicide spray, remove infected plants',
    chemical_control: 'Mancozeb, Chlorothalonil, Azoxystrobin',
    biological_control: 'Trichoderma harzianum',
    ipm_strategy: 'Rotation + resistant varieties + fungicide spray',
    thumbnail_image: 'https://extension.umn.edu/sites/extension.umn.edu/files/potato-early-blight.jpg'
  },
  {
    disease_name: 'Late Blight',
    crop_name: 'Potato',
    scientific_name: 'Solanum tuberosum',
    category: 'Fungal',
    severity: 'Critical',
    symptoms: 'Water-soaked lesions, white mold growth, rapid plant death, tuber rot',
    visual_symptoms: 'Dark brown lesions with white mold underneath, blackened stems',
    causes: 'Phytophthora infestans, cool wet weather',
    pathogen_name: 'Phytophthora infestans',
    favorable_temperature: '10-25°C',
    favorable_humidity: '90-100%',
    favorable_conditions: 'Cool moist weather, frequent rainfall, cloudy days',
    prevention_methods: 'Resistant varieties, proper hilling, avoid overhead irrigation',
    cultural_practices: 'Destroy infected plants, proper earthing up',
    management_methods: 'Preventive fungicide spray, destroy infected crop',
    chemical_control: 'Metalaxyl + Mancozeb, Cymoxanil, Copper compounds',
    biological_control: 'Limited effectiveness',
    ipm_strategy: 'Disease forecasting + resistant varieties + preventive spray',
    thumbnail_image: 'https://extension.umn.edu/sites/extension.umn.edu/files/potato-late-blight.jpg'
  },
  {
    disease_name: 'Black Scurf',
    crop_name: 'Potato',
    scientific_name: 'Solanum tuberosum',
    category: 'Fungal',
    severity: 'Moderate',
    symptoms: 'Black sclerotia on tubers, stem cankers, aerial tubers, rolled leaves',
    visual_symptoms: 'Black hard structures on tuber surface, brown stem lesions',
    causes: 'Rhizoctonia solani fungus, cool wet soil',
    pathogen_name: 'Rhizoctonia solani',
    favorable_temperature: '15-18°C',
    favorable_humidity: 'High soil moisture',
    favorable_conditions: 'Cool wet soil, deep planting, poor drainage',
    prevention_methods: 'Seed tuber treatment, avoid deep planting, well-drained soil',
    cultural_practices: 'Proper hilling, avoid waterlogging',
    management_methods: 'Seed treatment, avoid planting infected tubers',
    chemical_control: 'Pencycuron, Flutolanil (seed treatment)',
    biological_control: 'Trichoderma species',
    ipm_strategy: 'Seed treatment + proper drainage + biocontrol',
    thumbnail_image: 'https://www.apsnet.org/edcenter/disandpath/prokaryote/pdlessons/PublishingImages/PotatoBlackScurf.jpg'
  },
  {
    disease_name: 'Bacterial Wilt',
    crop_name: 'Potato',
    scientific_name: 'Solanum tuberosum',
    category: 'Bacterial',
    severity: 'Critical',
    symptoms: 'Sudden wilting, vascular browning, bacterial ooze from cut stems, tuber rot',
    visual_symptoms: 'Wilted plant, brown vascular tissue, milky bacterial streaming',
    causes: 'Ralstonia solanacearum bacteria, warm soil',
    pathogen_name: 'Ralstonia solanacearum',
    favorable_temperature: '25-35°C',
    favorable_humidity: 'High soil moisture',
    favorable_conditions: 'Warm moist soil, wounds, continuous cropping',
    prevention_methods: 'Disease-free seed, crop rotation, avoid waterlogging',
    cultural_practices: 'Deep plowing, soil solarization, remove infected plants',
    management_methods: 'Remove infected plants, treat soil, long rotation',
    chemical_control: 'Limited effectiveness, copper compounds',
    biological_control: 'Pseudomonas fluorescens',
    ipm_strategy: 'Long rotation + disease-free seed + soil treatment',
    thumbnail_image: 'https://extension.umn.edu/sites/extension.umn.edu/files/potato-bacterial-wilt.jpg'
  },

  // ==================== MAIZE ====================
  {
    disease_name: 'Fall Armyworm',
    crop_name: 'Maize',
    scientific_name: 'Zea mays',
    category: 'Pest',
    severity: 'Critical',
    symptoms: 'Irregular holes in leaves, sawdust-like frass, damaged whorl, ear damage',
    visual_symptoms: 'Ragged leaves, frass in whorl, larvae visible',
    causes: 'Spodoptera frugiperda caterpillar, warm weather',
    pathogen_name: 'Spodoptera frugiperda',
    favorable_temperature: '25-30°C',
    favorable_humidity: 'Moderate humidity',
    favorable_conditions: 'Warm weather, continuous cropping, late planted crop',
    prevention_methods: 'Early planting, pheromone traps, egg mass destruction',
    cultural_practices: 'Deep plowing, intercropping, hand-picking',
    management_methods: 'Insecticide spray in whorl, biocontrol agents',
    chemical_control: 'Chlorantraniliprole, Spinetoram, Emamectin benzoate',
    biological_control: 'Trichogramma wasps, NPV, Bacillus thuringiensis',
    ipm_strategy: 'Pheromone traps + biocontrol + need-based chemical spray',
    thumbnail_image: 'https://i.imgur.com/fall-armyworm-damage.jpg'
  },
  {
    disease_name: 'Turcicum Leaf Blight',
    crop_name: 'Maize',
    scientific_name: 'Zea mays',
    category: 'Fungal',
    severity: 'High',
    symptoms: 'Long narrow tan lesions on leaves, blighting of leaves, yield loss',
    visual_symptoms: 'Cigar-shaped lesions with tan center and dark border',
    causes: 'Exserohilum turcicum fungus, cool humid weather',
    pathogen_name: 'Exserohilum turcicum',
    favorable_temperature: '18-27°C',
    favorable_humidity: '90-100%',
    favorable_conditions: 'Cool humid weather, continuous cropping, susceptible varieties',
    prevention_methods: 'Resistant hybrids, crop rotation, remove crop residue',
    cultural_practices: 'Balanced fertilization, proper spacing',
    management_methods: 'Fungicide spray, resistant hybrids',
    chemical_control: 'Mancozeb, Propiconazole, Azoxystrobin',
    biological_control: 'Trichoderma species',
    ipm_strategy: 'Resistant hybrids + crop rotation + fungicide if severe',
    thumbnail_image: 'https://crop-protection-network.s3.amazonaws.com/articles/Northern-Corn-Leaf-Blight.jpg'
  },
  {
    disease_name: 'Common Rust',
    crop_name: 'Maize',
    scientific_name: 'Zea mays',
    category: 'Fungal',
    severity: 'Moderate',
    symptoms: 'Circular to elongate reddish-brown pustules on leaves',
    visual_symptoms: 'Rust-colored powdery pustules scattered on leaf surface',
    causes: 'Puccinia sorghi fungus, moderate temperatures, humidity',
    pathogen_name: 'Puccinia sorghi',
    favorable_temperature: '16-23°C',
    favorable_humidity: '95-100%',
    favorable_conditions: 'Cool to moderate temperature, high humidity, dew',
    prevention_methods: 'Resistant hybrids, timely planting',
    cultural_practices: 'Balanced fertilization, avoid late planting',
    management_methods: 'Fungicide application if severe',
    chemical_control: 'Propiconazole, Tebuconazole, Mancozeb',
    biological_control: 'Limited options',
    ipm_strategy: 'Resistant hybrids + timely sowing + fungicide if needed',
    thumbnail_image: 'https://crop-protection-network.s3.amazonaws.com/articles/Common-Rust-Corn.jpg'
  },
  {
    disease_name: 'Downy Mildew',
    crop_name: 'Maize',
    scientific_name: 'Zea mays',
    category: 'Fungal',
    severity: 'High',
    symptoms: 'Chlorotic streaks on leaves, white downy growth, stunted plants, male sterility',
    visual_symptoms: 'Yellow-green stripes, white fungal growth on undersides',
    causes: 'Peronosclerospora spp., cool humid weather, soil-borne',
    pathogen_name: 'Peronosclerospora sacchari/maydis',
    favorable_temperature: '20-25°C',
    favorable_humidity: '95-100%',
    favorable_conditions: 'Cool humid weather, high soil moisture, infected soil',
    prevention_methods: 'Seed treatment, resistant hybrids, crop rotation',
    cultural_practices: 'Rogue out infected plants, avoid waterlogging',
    management_methods: 'Seed treatment, metalaxyl application',
    chemical_control: 'Metalaxyl (soil/seed treatment), Mancozeb',
    biological_control: 'Trichoderma viride',
    ipm_strategy: 'Seed treatment + resistant hybrids + roguing + soil treatment',
    thumbnail_image: 'https://www.cabi.org/isc/datasheet/images/large/40975.jpg'
  },

  // ==================== CHILLI ====================
  {
    disease_name: 'Anthracnose',
    crop_name: 'Chilli',
    scientific_name: 'Capsicum annuum',
    category: 'Fungal',
    severity: 'Critical',
    symptoms: 'Sunken lesions on fruits, circular spots with concentric rings, fruit rot',
    visual_symptoms: 'Dark sunken spots on ripe fruits, orange to black fungal masses',
    causes: 'Colletotrichum species, warm humid weather, fruit wounds',
    pathogen_name: 'Colletotrichum capsici/truncatum',
    favorable_temperature: '25-30°C',
    favorable_humidity: '80-95%',
    favorable_conditions: 'Warm humid weather, frequent rainfall, fruit injury',
    prevention_methods: 'Disease-free seeds, crop rotation, avoid fruit injury',
    cultural_practices: 'Proper spacing, avoid overhead irrigation, remove infected fruits',
    management_methods: 'Fungicide spray before fruiting, remove diseased fruits',
    chemical_control: 'Carbendazim, Hexaconazole, Copper fungicides',
    biological_control: 'Trichoderma harzianum, Pseudomonas fluorescens',
    ipm_strategy: 'Seed treatment + biocontrol + fungicide spray at fruiting',
    thumbnail_image: 'https://www.plantwise.org/FullTextPDF/2012/20127800906.pdf'
  },
  {
    disease_name: 'Powdery Mildew',
    crop_name: 'Chilli',
    scientific_name: 'Capsicum annuum',
    category: 'Fungal',
    severity: 'Moderate',
    symptoms: 'White powdery growth on leaves, leaf curling, defoliation',
    visual_symptoms: 'White to gray powder on upper leaf surface',
    causes: 'Leveillula taurica fungus, dry weather, moderate temperature',
    pathogen_name: 'Leveillula taurica',
    favorable_temperature: '20-30°C',
    favorable_humidity: '50-70%',
    favorable_conditions: 'Warm dry days with cool nights, low to moderate humidity',
    prevention_methods: 'Resistant varieties, adequate spacing, avoid water stress',
    cultural_practices: 'Prune to improve air circulation, balanced nutrition',
    management_methods: 'Sulfur dusting, fungicide spray',
    chemical_control: 'Sulfur, Dinocap, Triadimefon',
    biological_control: 'Ampelomyces quisqualis',
    ipm_strategy: 'Proper spacing + sulfur dust + resistant varieties',
    thumbnail_image: 'https://vegetablemdonline.ppath.cornell.edu/Photos/Pepper_PM.jpg'
  },
  {
    disease_name: 'Leaf Curl',
    crop_name: 'Chilli',
    scientific_name: 'Capsicum annuum',
    category: 'Viral',
    severity: 'High',
    symptoms: 'Severe leaf curling, yellowing, stunted growth, reduced fruiting',
    visual_symptoms: 'Upward curling and cupping of leaves, vein clearing',
    causes: 'Chilli Leaf Curl Virus, transmitted by whiteflies',
    pathogen_name: 'Chilli Leaf Curl Virus',
    favorable_temperature: '25-30°C',
    favorable_humidity: 'Low to moderate',
    favorable_conditions: 'High whitefly population, warm weather',
    prevention_methods: 'Virus-free seedlings, whitefly control, yellow sticky traps',
    cultural_practices: 'Remove infected plants, control weeds, use insect nets',
    management_methods: 'Whitefly vector control, remove infected plants',
    chemical_control: 'Imidacloprid, Thiamethoxam for whitefly control',
    biological_control: 'Chrysoperla, Encarsia formosa',
    ipm_strategy: 'Whitefly management + yellow traps + resistant varieties',
    thumbnail_image: 'https://www.indiaagronet.com/indiaagronet/Disease/chilli_leaf_curl.jpg'
  },

  // ==================== CABBAGE ====================
  {
    disease_name: 'Black Rot',
    crop_name: 'Cabbage',
    scientific_name: 'Brassica oleracea',
    category: 'Bacterial',
    severity: 'Critical',
    symptoms: 'V-shaped yellow lesions from leaf margin, black veins, head rot',
    visual_symptoms: 'Yellow V-shaped areas, blackened veins, foul smell',
    causes: 'Xanthomonas campestris bacteria, warm humid weather',
    pathogen_name: 'Xanthomonas campestris pv. campestris',
    favorable_temperature: '25-30°C',
    favorable_humidity: '95-100%',
    favorable_conditions: 'Warm humid weather, overhead irrigation, wounds',
    prevention_methods: 'Disease-free seeds, hot water seed treatment, crop rotation',
    cultural_practices: 'Avoid overhead irrigation, remove crop debris, field sanitation',
    management_methods: 'Remove infected plants, copper spray',
    chemical_control: 'Copper oxychloride, Streptocycline',
    biological_control: 'Pseudomonas fluorescens',
    ipm_strategy: 'Hot water seed treatment + copper spray + sanitation',
    thumbnail_image: 'https://vegetablemdonline.ppath.cornell.edu/Photos/Cabbage_BlackRot.jpg'
  },
  {
    disease_name: 'Clubroot',
    crop_name: 'Cabbage',
    scientific_name: 'Brassica oleracea',
    category: 'Fungal',
    severity: 'High',
    symptoms: 'Swollen distorted roots, wilting during day, stunted growth, yellow leaves',
    visual_symptoms: 'Clubbed roots, galls on roots, plant wilting',
    causes: 'Plasmodiophora brassicae, acidic soil, soil-borne',
    pathogen_name: 'Plasmodiophora brassicae',
    favorable_temperature: '20-25°C',
    favorable_humidity: 'High soil moisture',
    favorable_conditions: 'Acidic soil (pH <7), wet soil, continuous brassica cropping',
    prevention_methods: 'Liming to raise pH to 7.2, long crop rotation, resistant varieties',
    cultural_practices: 'Improve drainage, avoid brassica rotation',
    management_methods: 'Soil pH adjustment, long rotation (7+ years)',
    chemical_control: 'Limited options, soil fumigation before planting',
    biological_control: 'Trichoderma harzianum (limited effect)',
    ipm_strategy: 'Soil pH adjustment + long rotation + resistant varieties',
    thumbnail_image: 'https://extension.umn.edu/sites/extension.umn.edu/files/clubroot-cabbage.jpg'
  }
];

async function fixDiseaseLibrary() {
  const SQL = await initSqlJs();
  const buffer = fs.readFileSync(DB_PATH);
  const db = new SQL.Database(buffer);

  console.log('🗑️  Clearing old disease data...');
  db.run('DELETE FROM disease_library');
  db.run('DELETE FROM disease_progression');

  console.log('✅ Adding new accurate disease data...\n');

  let count = 0;
  for (const disease of diseases) {
    try {
      db.run(`
        INSERT INTO disease_library (
          disease_name, crop_name, scientific_name, category, severity,
          symptoms, visual_symptoms, causes, pathogen_name,
          favorable_temperature, favorable_humidity, favorable_conditions,
          prevention_methods, cultural_practices, management_methods,
          chemical_control, biological_control, ipm_strategy,
          thumbnail_image, is_published
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
      `, [
        disease.disease_name, disease.crop_name, disease.scientific_name,
        disease.category, disease.severity, disease.symptoms, disease.visual_symptoms,
        disease.causes, disease.pathogen_name, disease.favorable_temperature,
        disease.favorable_humidity, disease.favorable_conditions,
        disease.prevention_methods, disease.cultural_practices,
        disease.management_methods, disease.chemical_control,
        disease.biological_control, disease.ipm_strategy,
        disease.thumbnail_image
      ]);

      count++;
      console.log(`✅ Added: ${disease.crop_name} - ${disease.disease_name}`);
    } catch (error) {
      console.error(`❌ Failed: ${disease.disease_name} - ${error.message}`);
    }
  }

  // Save database
  const data = db.export();
  fs.writeFileSync(DB_PATH, data);

  console.log(`\n💾 Database saved with ${count} diseases`);

  // Show summary
  const cropCount = db.exec(`
    SELECT crop_name, COUNT(*) as count
    FROM disease_library
    GROUP BY crop_name
    ORDER BY crop_name
  `);

  console.log('\n📊 Diseases per Crop:');
  if (cropCount && cropCount.length > 0) {
    cropCount[0].values.forEach(row => {
      console.log(`   ${row[0]}: ${row[1]} diseases`);
    });
  }

  db.close();
  console.log('\n🎉 Disease Library Fixed! Restart backend to see changes.\n');
}

fixDiseaseLibrary();
