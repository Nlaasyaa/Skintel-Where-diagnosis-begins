const fetch = require('node-fetch');

const url = "http://localhost:3001/api/v1/users";
const data = {
    username: "api_test_really_valid_" + Date.now() + "@test.com",
    password: "SecretKey123!",
    confirmPassword: "SecretKey123!"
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
