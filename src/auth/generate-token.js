import jwt from 'jsonwebtoken';
import 'dotenv/config';

// const payload = {
//     sub: 1,
//     email: 'shreya@example.com',
//     role: 'ADMIN',
// };

const payload = {
    sub: 2,
    email: 'doctor@example.com',
    role: 'DOCTOR',
};

const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: '1h',
});

console.log('Generated JWT Token:');
console.log(token);