const express = require("express");
const cors = require("cors");
require('dotenv').config();
require('./conn/conn')

const app = express();
const User = require('./routes/user');
const Blog = require("./routes/blog");
const Contact = require("./routes/ contact");

app.use(cors());
app.use(express.json());

app.use('/api/v1', User)
app.use('/api/v1', Blog)
app.use('/api/v1', Contact)


app.listen(process.env.PORT, () => {
    console.log(`Server started at port ${process.env.PORT}`)
})