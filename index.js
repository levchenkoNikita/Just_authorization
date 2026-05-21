require('dotenv').config();
const express = require('express');
const cors = require('cors');
const router = require('./routes');
const mongoose = require('mongoose');
const config = require('./config');

const PORT = config.port || 7000;

const app = express();

app.use(cors());
app.use(express.json());
app.use('/auth', router);

const start = async () => {
    try {
        await mongoose.connect(config.mongo_url);
        app.listen(PORT, () => console.log(`Server start on port ${PORT}!`));
    } catch(e) {
        console.log(e);
    }
}

start();