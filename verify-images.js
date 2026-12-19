// Quick verification script
// Tests all disease placeholder images

const diseases = [
  { id: 14, name: 'Early Blight', crop: 'Tomato', category: 'Fungal', severity: 'High' },
  { id: 15, name: 'Late Blight', crop: 'Tomato', category: 'Fungal', severity: 'Critical' },
  { id: 16, name: 'Bacterial Wilt', crop: 'Tomato', category: 'Bacterial', severity: 'Critical' },
  { id: 17, name: 'Leaf Curl Virus', crop: 'Tomato', category: 'Viral', severity: 'Critical' },
  { id: 22, name: 'Blast Disease', crop: 'Rice', category: 'Fungal', severity: 'Critical' },
  { id: 23, name: 'Bacterial Leaf Blight', crop: 'Rice', category: 'Bacterial', severity: 'High' },
  { id: 33, name: 'Anthracnose', crop: 'Chilli', category: 'Fungal', severity: 'Critical' },
  { id: 36, name: 'Black Rot', crop: 'Cabbage', category: 'Bacterial', severity: 'Critical' }
];

console.log('🧪 Testing Disease Placeholder Images...\n');
console.log('=' .repeat(60));

let passed = 0;
let failed = 0;

async function testImage(disease) {
  const params = new URLSearchParams({
    name: disease.name,
    crop: disease.crop,
    category: disease.category,
    severity: disease.severity
  });

  const url = `http://localhost:5000/api/placeholder/disease/${disease.id}?${params.toString()}`;

  try {
    const response = await fetch(url);

    if (response.ok) {
      const content = await response.text();
      const isSVG = content.includes('<svg') && content.includes('</svg>');
      const hasGradient = content.includes('linearGradient');
      const hasText = content.includes(disease.name.substring(0, 10));

      if (isSVG && hasGradient && hasText) {
        console.log(`✅ ID ${disease.id}: ${disease.name} (${disease.crop})`);
        console.log(`   ${disease.category} • ${disease.severity}`);
        console.log(`   Size: ${content.length} bytes | SVG: Yes | Gradient: Yes`);
        passed++;
      } else {
        console.log(`⚠️  ID ${disease.id}: ${disease.name} - Content issues`);
        failed++;
      }
    } else {
      console.log(`❌ ID ${disease.id}: ${disease.name} - HTTP ${response.status}`);
      failed++;
    }
  } catch (error) {
    console.log(`❌ ID ${disease.id}: ${disease.name} - Error: ${error.message}`);
    failed++;
  }

  console.log('-'.repeat(60));
}

async function runTests() {
  for (const disease of diseases) {
    await testImage(disease);
  }

  console.log('\n' + '='.repeat(60));
  console.log(`📊 Test Results:`);
  console.log(`   ✅ Passed: ${passed}/${diseases.length}`);
  console.log(`   ❌ Failed: ${failed}/${diseases.length}`);
  console.log('='.repeat(60));

  if (failed === 0) {
    console.log('\n🎉 All images are working perfectly!');
    console.log('✅ Disease Library is ready to use!');
  } else {
    console.log('\n⚠️  Some images failed. Check backend server.');
  }
}

runTests();
