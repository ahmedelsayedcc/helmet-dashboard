const express = require("express");
const app = express();
const path = require("path");

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

// Fake login
app.post("/login", (req, res) => {
  // Skip auth for demo
  res.redirect("/dashboard");
});

app.get("/", (req, res) =>
  res.sendFile(path.join(__dirname, "views/login.html"))
);
app.get("/dashboard", (req, res) =>
  res.sendFile(path.join(__dirname, "views/dashboard.html"))
);
app.get("/mission/:id", (req, res) =>
  res.sendFile(path.join(__dirname, "views/mission.html"))
);
app.get("/soldier/:id", (req, res) =>
  res.sendFile(path.join(__dirname, "views/soldier.html"))
);

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
