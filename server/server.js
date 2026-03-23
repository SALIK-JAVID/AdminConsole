const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const connectDB = require('./config/db')
const userRoutes = require('./routes/userRoutes')
// const errorHandler = require('./middleware/errorHandler')




// loads env variables
dotenv.config();

// connect db from ./config;
connectDB();

const app = express()

app.use(cors({
  origin: "http://localhost:5173", // Vite dev server (React)
  methods: ["GET", "POST", "PUT", "DELETE"]
  
}));
// api routes
app.use('/api/users' , userRoutes);



app.get('/', (req, res) => {
  res.send('Backend is running on port 3000!')
})

// 404 — catch unknown routes
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// global error handler
// app.use(errorHandler);


const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})