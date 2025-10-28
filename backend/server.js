const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();

const port = process.env.PORT || 4000;

connectDB().then(() => {
    app.listen(port, () => {
    console.log(`Server is running at Port: ${port}`);
    });
})

