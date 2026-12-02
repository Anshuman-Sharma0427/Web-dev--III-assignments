
const mongoose = require("mongoose");

async function MONGODBConnection() {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("MongoDB Connected");
    } catch (err) {
        console.log("MongoDB Connection Error:", err);
        process.exit(1);
    }
}

module.exports = MONGODBConnection;
