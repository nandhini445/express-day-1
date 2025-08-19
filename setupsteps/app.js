import express from "express";

const app = express()

const PORT = 5000
app.get("/", (req, res) => {
    res.send("Hello all good evening")
});
 
app.get("/get", (req, res) => {
  res.json({ message: "This is a GET route example" });
});

app.listen(PORT, () => {
  console.log(` Server running at http://localhost:${PORT}`);
});
