const mongoose = require('mongoose');
const User = require('./models/user');
const uri = "mongodb+srv://laasyan2004_db_user:PRC5guILk01PizXC@cluster0.fouadfz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(uri)
    .then(async () => {
        console.log("Connected to DB.");

        const testUsername = "test_user_" + Date.now();
        console.log("Attempting to create user:", testUsername);

        const user = new User({
            username: testUsername,
            passwordHash: "hashedpassword123"
        });

        try {
            const savedUser = await user.save();
            console.log("User saved successfully:", savedUser.username);
        } catch (err) {
            console.error("Error saving user:", err);
        }

        process.exit(0);
    })
    .catch((err) => {
        console.error("DB Connection Error:", err);
        process.exit(1);
    });
