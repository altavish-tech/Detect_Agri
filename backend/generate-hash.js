import bcrypt from 'bcrypt';

const password = 'Demo@123';
const hash = await bcrypt.hash(password, 10);

console.log('Password:', password);
console.log('Hash:', hash);
