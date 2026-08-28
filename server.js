const express = require("express");

const app = express();

app.use(express.json());

const users = [
  {
    id: 1,
    name: "Meeran",
    age: 26
  },
  {
    id: 2,
    name: "Swaiba",
    age: 28
  },
  {
    id: 3,
    name: "Sara",
    age: 2
  }
];

app.get("/", (req, res) => {
  res.send("My full-stack learning server 🚀");
});

app.get("/api/users", (req, res) => {
  res.json(users);
});

app.get("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const user = users.find(user => user.id === id);

  if (!user) {
    return res.status(404).json({
      error: "User not found"
    });
  }

  res.json(user);
});

app.listen(3000, () => {
  console.log("Server is running at http://localhost:3000");
});
app.post("/api/users", (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    age: req.body.age
  };

  users.push(newUser);

  res.status(201).json(newUser);
});