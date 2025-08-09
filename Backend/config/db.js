const mongoose = require('mongoose');
//const mongooesUrl = "mongodb://localhost:27017/Email_Generation";

const connectToMongodb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("Connected to Mongodb Sucessfully");
    }
    catch (e) {
        console.log("Mongodb Connection Failed ", e.message);
        process.exit(1); // Exit the process with failure
    }
}

module.exports = connectToMongodb