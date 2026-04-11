require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const app =express();
app.use(express.json());

app.use(cors());

const connectDB = require("./config/db");

// Connect DB
connectDB();

app.use('/api/auth', authRoutes);

app.listen(process.env.PORT, ()=>{
    console.log(`Server running on port ${process.env.PORT}`);
})
