const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const notesRouter = require("./routes/noteRoute");

dotenv.config();

const app = express();


app.use(express.json());

connectDB();

app.use('/api/notes', notesRouter);

const PORT = process.env.PORT || 3000;
app.listen( PORT, ()=>
    console.log(`server is running on ${PORT}`));
