require("dotenv").config();
const express = require("express");
const cors = require("cors");

require("./initDb");

const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/tasks"); // 👈 THIS LINE

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.use(authRoutes);
app.use(taskRoutes);

app.get("/", (req, res) => {
  res.json({ status: "ok" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);
