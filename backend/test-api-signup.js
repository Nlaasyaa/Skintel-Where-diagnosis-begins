const fetch = require('node-fetch');

const url = "http://localhost:3001/api/v1/users";
const data = {
    username: "api_test_user_" + Date.now() + "@test.com",
    password: "password123",
    confirmPassword: "password123"
};

console.log("Posting to:", url);

fetch(url, {
    method: 'POST',
    body: JSON.stringify(data),
    headers: { 'Content-Type': 'application/json' }
})
    .then(async res => {
        console.log("Status:", res.status);
        const body = await res.text();
        console.log("Body:", body);
    })
    .catch(err => {
        console.error("Error:", err);
    });
