const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const TOTAL_QUESTIONS = 20;
let votes = Array.from({ length: TOTAL_QUESTIONS }, () => [0, 0, 0, 0]);
// Track who voted: { "questionIndex": { "clientId": optionIndex } }
let voted = Array.from({ length: TOTAL_QUESTIONS }, () => ({}));
let resetGeneration = 0;

app.get("/api/votes", (_req, res) => {
  res.json({ votes, resetGeneration });
});

app.post("/api/vote", (req, res) => {
  const { question, option, clientId } = req.body;
  if (
    question >= 0 && question < votes.length &&
    option >= 0 && option < 4 &&
    clientId
  ) {
    // Only allow one vote per client per question
    if (!(clientId in voted[question])) {
      votes[question][option]++;
      voted[question][clientId] = option;
    }
  }
  res.json({ votes, resetGeneration });
});

app.post("/api/reset", (req, res) => {
  if (req.body.password !== "marian") {
    return res.status(403).json({ error: "wrong password" });
  }
  votes = Array.from({ length: TOTAL_QUESTIONS }, () => [0, 0, 0, 0]);
  voted = Array.from({ length: TOTAL_QUESTIONS }, () => ({}));
  resetGeneration++;
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
