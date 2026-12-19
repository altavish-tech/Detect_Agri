/**
 * Quick authentication test script
 * Run: node test-auth.js
 */

const BASE_URL = 'http://localhost:5000/api/auth';

async function testAuth() {
  console.log('🧪 Testing AgriDetect Authentication System\n');

  // Test 1: Register a farmer
  console.log('1️⃣  Testing Farmer Registration...');
  try {
    const farmerResponse = await fetch(`${BASE_URL}/register/farmer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Farmer',
        email: 'test.farmer@example.com',
        phone: '+919876543214',
        password: 'TestPass@123',
        state: 'Bihar',
        district: 'Patna',
        village: 'Test Village'
      })
    });

    const farmerData = await farmerResponse.json();

    if (farmerData.success) {
      console.log('   ✅ Farmer registered successfully');
      console.log(`   📧 Email: ${farmerData.user.email}`);
      console.log(`   🆔 Role: ${farmerData.user.role}`);
      console.log(`   🔑 Token: ${farmerData.token.substring(0, 20)}...`);
    } else {
      console.log('   ❌ Registration failed:', farmerData.error);
    }
  } catch (error) {
    console.log('   ❌ Error:', error.message);
  }

  console.log('');

  // Test 2: Register a student
  console.log('2️⃣  Testing Student Registration...');
  try {
    const studentResponse = await fetch(`${BASE_URL}/register/student`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Student',
        email: 'test.student@example.com',
        phone: '+919876543215',
        password: 'TestPass@123',
        college_university: 'Test Agricultural University',
        course: 'B.Sc. Agriculture',
        current_year: 'Second Year',
        state: 'Bihar',
        district: 'Patna'
      })
    });

    const studentData = await studentResponse.json();

    if (studentData.success) {
      console.log('   ✅ Student registered successfully');
      console.log(`   📧 Email: ${studentData.user.email}`);
      console.log(`   🆔 Role: ${studentData.user.role}`);
    } else {
      console.log('   ❌ Registration failed:', studentData.error);
    }
  } catch (error) {
    console.log('   ❌ Error:', error.message);
  }

  console.log('');

  // Test 3: Login with demo account
  console.log('3️⃣  Testing Login...');
  try {
    const loginResponse = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'ramesh.patel@farmer.com',
        password: 'Demo@123'
      })
    });

    const loginData = await loginResponse.json();

    if (loginData.success) {
      console.log('   ✅ Login successful');
      console.log(`   👤 Name: ${loginData.user.name}`);
      console.log(`   🆔 Role: ${loginData.user.role}`);
      console.log(`   🔑 Token: ${loginData.token.substring(0, 20)}...`);

      // Test 4: Get user profile with token
      console.log('');
      console.log('4️⃣  Testing Protected Route (GET /me)...');

      const profileResponse = await fetch(`${BASE_URL}/me`, {
        headers: { 'Authorization': `Bearer ${loginData.token}` }
      });

      const profileData = await profileResponse.json();

      if (profileData.success) {
        console.log('   ✅ Profile retrieved successfully');
        console.log(`   👤 Name: ${profileData.user.name}`);
        console.log(`   📧 Email: ${profileData.user.email}`);
        console.log(`   🏠 Farm ID: ${profileData.user.profile.farm_id}`);
      } else {
        console.log('   ❌ Failed to get profile:', profileData.error);
      }
    } else {
      console.log('   ❌ Login failed:', loginData.error);
    }
  } catch (error) {
    console.log('   ❌ Error:', error.message);
  }

  console.log('\n✨ Authentication tests complete!\n');
}

testAuth();
