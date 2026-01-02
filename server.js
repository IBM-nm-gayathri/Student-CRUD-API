const express = require("express");
const app = express();

// Middleware
app.use(express.json());

// Routes
const studentRoutes = require("./routes/studentRoutes");
app.use("/students", studentRoutes);

// Server start
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
