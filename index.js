const express = require("express");
const path = require("path");
const { readFileAsync } = require("./helpers/readFileAsync");

const app = express();

// Homepage
app.get("/", (req, res) => {
  res.status(200).set({
    "content-type": "text/html",
  });

  res.sendFile(path.join(__dirname, "pages", "index.html"));
});

// GET All users
app.get("/api/users", async (req, res) => {
  const { name, age, sort } = req.query;
  const users = await readFileAsync("db", "users.json").then((users) =>
    JSON.parse(users)
  );
  let filteredUsers = [...users];

  // filter by name
  if (name) {
    filteredUsers = filteredUsers.filter((user) =>
      user.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  // filter by age
  if (age) {
    filteredUsers = filteredUsers.filter((user) => user.age === +age);
  }

  // sort by ascending or descending
  if (sort && sort === "asc") {
    filteredUsers = filteredUsers.toSorted((a, b) => a.age - b.age);
  } else if (sort && sort === "desc") {
    filteredUsers = filteredUsers.toSorted((a, b) => b.age - a.age);
  }

  res.status(200);
  res.set({
    "content-type": "application/json",
  });

  res.json(filteredUsers);
});

// GET One user by id
app.get("/api/users/:id", async (req, res) => {
  const { id } = req.params;
  const users = await readFileAsync("db", "users.json").then((users) =>
    JSON.parse(users)
  );

  // get one user
  const user = users.find((user) => user.id === +id);

  // send response
  if (user) {
    res.status(200);
    res.set({
      "content-type": "application/json",
    });
    res.json(user);
  } else {
    res.status(404);
    res.set({
      "content-type": "application/json",
    });
    res.json({ message: `User not found` });
  }
});

app.listen(3000, () => {
  console.log("Server is running ");
});
