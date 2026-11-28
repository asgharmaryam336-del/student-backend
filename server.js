
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

let isConnected = false;

async function connectToMongoDB(){
  try{
    await mongoose.connect(process.env.MONGO_URI,{
      userNewUrlParser: true,
      useUnifiedTopology: true
    });
    isConnected = true;
    console.log('Connected to MongoDB');
    } catch (error){
      console.log('Error connecting to MongoDB');
      
    }
}

//add middleware

app.use((req, res, next) =>{
  if (!isConnected){
    connectToMongoDB();
  }
  next();
})

// Routes
app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));

// Home Route
app.get("/", (req, res) => {
  res.send("Student Management API is Running");
});

// Server
const PORT = process.env.PORT || 5000;

// if (process.env.NODE_ENV !== "production") {
//   app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
//   });
// }

module.exports = app;
