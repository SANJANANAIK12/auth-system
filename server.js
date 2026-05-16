require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const app = express();

app.use(express.json());
app.use(cors());

const startServer = async () => {

    try {

        await connectDB();

        app.use("/api/auth", require("./routes/authRoutes"));

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {

        console.log(error);

    }
};

startServer();