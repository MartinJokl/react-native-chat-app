import express from 'express';

const app = express();

app.get("/", (req, res) => {
  res.json({ works: true });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is listening on port ${port}.`)
});