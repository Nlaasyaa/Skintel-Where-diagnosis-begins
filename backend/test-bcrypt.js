const bcrypt = require('bcrypt');

const password = "password123";
const saltRounds = 10;

console.log("Testing bcrypt...");
bcrypt.hash(password, saltRounds)
    .then(hash => {
        console.log("Hash generated successfully:", hash);
    })
    .catch(err => {
        console.error("Bcrypt Error:", err);
    });
