const mongoose = require("mongoose");

const connectDB = async () => {
    await mongoose.connect(process.env.MONGO_URI, {
        dbName: "issue_tracker"
    });

    console.log("MongoDB connected successfully");
};

module.exports = connectDB;