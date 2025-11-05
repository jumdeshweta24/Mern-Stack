// import express from "express";
// import mongoose from "mongoose";
// import bodyParser from "body-parser";
// import dotenv from "dotenv";
// import route from "./routes/userRoute.js";

// dotenv.config();

// const app = express();
// app.use(bodyParser.json());

// const PORT = process.env.PORT || 8000;
// const MONGOURL = process.env.MONGODB_URL;


// mongoose
//   .connect(MONGOURL)
//   .then(() => {
//     console.log("DB Connected successfully");
//     app.listen(PORT, () => {
//       console.log(`Server is running on port ${PORT}`);
//     });
//   })
//   .catch((error) => console.log(error));

// app.use("/api", route);
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import route from "./routes/userRoute.js";

dotenv.config();

const app = express();

// ✅ Middleware
app.use(express.json()); // No need for body-parser in modern Express

// ✅ Environment Variables
const PORT = process.env.PORT || 8000;
const MONGO_URL = process.env.MONGODB_URL;

// ✅ MongoDB Connection
mongoose
  .connect(MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ Database connected successfully");
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ Database connection failed:", error.message);
  });

// ✅ API Routes
app.use("/api", route);

// ✅ Optional health route (for testing)
app.get("/", (req, res) => {
  res.send("Welcome to the User CRUD API!");
});
