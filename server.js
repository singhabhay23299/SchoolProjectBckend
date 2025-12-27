require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const schoolRoutes = require("./routes/schools");

const app = express();

/* ---------------- MIDDLEWARES ---------------- */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ---------------- STATIC FILES (IMAGES) ---------------- */
app.use(
  "/schoolImages",
  express.static(path.join(__dirname, "schoolImages"))
);

/* ---------------- ROUTES ---------------- */
app.use("/api/schools", schoolRoutes);

/* ---------------- HEALTH CHECK ---------------- */
app.get("/", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Backend is running 🚀",
  });
});

/* ---------------- SERVER ---------------- */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
