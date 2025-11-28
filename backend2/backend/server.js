import express from "express";
import cors from "cors";

const app = express();

// app.get("/", (req, res) => {
//   res.send("server is ready");
// });

// get a list of 5 jokes

app.use(express.static("dist"));

app.get("/api/jokes", (req, res) => {
  const jokes = [
    {
      id: 1,
      title: "a joke",
      content: "this is a joke",
    },
    {
      id: 2,
      title: "a joke",
      content: "this is a joke",
    },
    {
      id: 3,
      title: "a joke",
      content: "this is a joke",
    },
    {
      id: 4,
      title: "a joke",
      content: "this is a joke",
    },
    {
      id: 5,
      title: "a joke",
      content: "this is a joke",
    },
  ];

  res.send(jokes);
});

const port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log(`serving at http://localhost:${port}`);
});
