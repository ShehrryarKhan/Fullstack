import express from "express";
import cors from "cors";

const app = express();
app.use(cors()); // 👈 important for frontend access

const port = process.env.PORT || 4000;

app.get("/", (req, res) => {
  res.send("Server is ready");
});

app.get("/api/jokes", (req, res) => {
  const jokes = [
    {
      id: 1,
      title: "A joke",
      description: "This is a joke",
    },
    {
      id: 2,
      title: "This is second joke",
      description: "This two joke",
    },
  ];

  res.json(jokes);
});

app.listen(port, () => {
  console.log(`Server at http://localhost:${port}`);
});
