const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// simple in-memory store
let messages = [
  { id: 1, text: "Welcome to the guestbook!" }
];

app.get("/api/messages", (req, res) => {
  res.json(messages);
});

app.post("/api/messages", (req, res) => {
  const { text } = req.body;
  if (!text || typeof text !== "string") return res.status(400).json({ error: "Invalid" });
  const newMsg = { id: Date.now(), text };
  messages.unshift(newMsg);
  res.json(newMsg);
});

// render (host) sets PORT
const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Server listening on port", port));
