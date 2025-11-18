import express from "express";

const app = express();
app.use(express.json());

// POST /api/transform
app.post("/api/transform", (req, res) => {
  const { sentence } = req.body;

  if (!sentence || typeof sentence !== "string") {
    return res.status(400).json({ error: "Sentence is required and must be a string." });
  }

  // Split sentence into words
  const words = sentence.trim().split(/\s+/);

  // Word count
  const word_count = words.length;

  // Unique words (lowercased)
  const unique_words = [...new Set(words.map(w => w.toLowerCase()))];

  // Reverse sentence
  const reversed_sentence = words.reverse().join(" ");

  // Output
  return res.json({
    word_count,
    unique_words,
    reversed_sentence
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server is running on port 3000...");
});
