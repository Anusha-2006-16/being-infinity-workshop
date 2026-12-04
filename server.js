const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("frontend"));

let users = [
  {
    id: 1,
    name: "John Doe",
    gender: "Male",
    image: "male-icon-7928.png"
  },
  {
    id: 2,
    name: "Jane Doe",
    gender: "Female",
    image: "male-icon-7928.png"
  }
];
let nextId = 3;
 
function findIndex(id) {
  return users.findIndex((user) => user.id === id);
}
 
app.get("/api/users", function (req, res) {
  return res.status(200).json(users);
});
 
app.get("/api/users/randomuser", function (req, res) {
  if (users.length === 0) {
    return res.status(404).json({ message: "No Users Found" });
  }
  const randomIndex = Math.floor(Math.random() * users.length);
  return res.status(200).json(users[randomIndex]);
});

// Get user by ID
app.get("/api/users/:id", function (req, res) {
  const id = Number(req.params.id);
  const index = findIndex(id);
  
  if (index === -1) {
    return res.status(404).json({ message: "User Not Found" });
  }
  return res.status(200).json(users[index]);
}); 
app.post("/api/users", function (req, res) {
  if (!req.body.name || !req.body.gender) {
    return res.status(400).json({
      message: "Name and gender are mandatory to create a new user"
    });
  }
  
  const newUser = {
    id: nextId++,
    name: req.body.name,
    gender: req.body.gender,
    image: req.body.image || "male-icon-7928.png" // Fallback default image
  };
  
  users.push(newUser);
  return res.status(201).json({
    message: "New user is created",
    createdUser: newUser
  });
}); 
app.patch("/api/users/:id", function (req, res) {
  const id = Number(req.params.id);
  const index = findIndex(id);
  
  if (index === -1) {
    return res.status(404).json({ message: "User Not Found" });
  }

  const { name, gender, image } = req.body;
  if (!name && !gender && !image) {
    return res.status(400).json({
      message: "Provide at least one field (name, gender, or image) to update"
    });
  }

  const user = users[index];
  if (name) user.name = name;
  if (gender) user.gender = gender;
  if (image) user.image = image;

  return res.status(200).json({
    message: "Updated User Successfully",
    updatedUser: user
  });
});
 
app.delete("/api/users/:id", function (req, res) {
  const id = Number(req.params.id);
  const index = findIndex(id);
  
  if (index === -1) {
    return res.status(404).json({ message: "User Not Found" });
  }

  users.splice(index, 1);
  return res.status(200).json({ message: "User Deleted" });
});

app.listen(port, function () {
  console.log("Server is running on http://localhost:" + port);
});
