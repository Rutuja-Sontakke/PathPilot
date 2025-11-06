const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/connectDB.js');
// const aiRoute = require('./Routes/aiRoute.js');
// const aiController = require('./Controllers/aiController.js');


const app = express();

app.use(cors());
app.use(express.json());


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});