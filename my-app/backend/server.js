const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const homeRoutes = require("./routes/homeRoutes");  // adjust path

const app = express();

// Allow requests from your React dev server (5173)
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST"],
  credentials: true
}));

app.use(express.json());
app.use("/auth", authRoutes);
app.use("/home-details", homeRoutes);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
