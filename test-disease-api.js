// Quick test script to verify disease API endpoint
// Run with: node test-disease-api.js

async function testDiseaseAPI() {
  try {
    console.log('🧪 Testing Disease API...\n');

    // Test 1: Fetch all diseases
    console.log('📡 Fetching all diseases...');
    const response = await fetch('http://localhost:5000/api/learning/diseases');
    const data = await response.json();

    if (!data.success) {
      console.error('❌ API returned error:', data);
      return;
    }

    console.log(`✅ Success! Found ${data.diseases.length} diseases\n`);

    // Test 2: Check disease structure
    console.log('🔍 Sample disease data:');
    const sample = data.diseases[0];
    console.log({
      id: sample.id,
      disease_name: sample.disease_name,
      crop_name: sample.crop_name,
      category: sample.category,
      severity: sample.severity,
      has_symptoms: !!sample.symptoms,
      has_management: !!sample.management,
      has_prevention: !!sample.prevention,
      has_image: !!sample.thumbnail_image
    });

    // Test 3: Count by crop
    console.log('\n📊 Diseases per crop:');
    const cropCounts = {};
    data.diseases.forEach(d => {
      cropCounts[d.crop_name] = (cropCounts[d.crop_name] || 0) + 1;
    });
    Object.entries(cropCounts).sort().forEach(([crop, count]) => {
      console.log(`   ${crop}: ${count} diseases`);
    });

    // Test 4: Test crop filter
    console.log('\n🔎 Testing crop filter (Tomato):');
    const tomatoResponse = await fetch('http://localhost:5000/api/learning/diseases?crop=Tomato');
    const tomatoData = await tomatoResponse.json();
    console.log(`✅ Found ${tomatoData.diseases.length} tomato diseases`);
    tomatoData.diseases.forEach(d => {
      console.log(`   - ${d.disease_name} (${d.severity})`);
    });

    console.log('\n✅ All API tests passed!');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testDiseaseAPI();
