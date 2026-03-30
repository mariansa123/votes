const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// 20 questions, 4 options each — all start at 0
const TOTAL_QUESTIONS = 20;
let votes = Array.from({ length: TOTAL_QUESTIONS }, () => [0, 0, 0, 0]);

app.get("/api/votes", (_req, res) => {
  res.json(votes);
});

app.post("/api/vote", (req, res) => {
  const { question, option } = req.body;
  if (
    question >= 0 && question < votes.length &&
    option >= 0 && option < 4
  ) {
    votes[question][option]++;
  }
  res.json(votes);
});

app.post("/api/reset", (req, res) => {
  if (req.body.password !== "marian") {
    return res.status(403).json({ error: "wrong password" });
  }
  votes = Array.from({ length: TOTAL_QUESTIONS }, () => [0, 0, 0, 0]);
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
