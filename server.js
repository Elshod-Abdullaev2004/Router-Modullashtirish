const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let users = [
  { id: 1, name: "Ali", age: 12 },
  { id: 2, name: "Vali", age: 15 },
];

let products = [
  { id: 1, title: "Mouse", price: 100 },
  { id: 2, title: "Keyboard", price: 200 },
];

app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) return res.status(404).json({ error: "User not found" });

  res.json(user);
});

app.post("/users", (req, res) => {
  const { name, age } = req.body;

  if (!name || !age)
    return res.status(400).json({ error: "Name and age required" });

  if (name.length < 3)
    return res.status(400).json({ error: "Name min 3 chars" });

  if (isNaN(age) || age <= 0)
    return res.status(400).json({ error: "Age must be positive number" });

  const newUser = {
    id: users.length ? users[users.length - 1].id + 1 : 1,
    name,
    age: Number(age),
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) return res.status(404).json({ error: "User not found" });

  const { name, age } = req.body;

  if (name && name.length < 3)
    return res.status(400).json({ error: "Name min 3 chars" });

  if (age !== undefined && (isNaN(age) || age <= 0))
    return res.status(400).json({ error: "Age must be positive number" });

  if (name) user.name = name;
  if (age !== undefined) user.age = Number(age);

  res.json(user);
});

app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) return res.status(404).json({ error: "User not found" });

  const deleted = users.splice(index, 1);
  res.json({ message: "User deleted", user: deleted[0] });
});

app.get("/users/error", (req, res, next) => {
  next(new Error("Users error test"));
});

app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) return res.status(404).json({ error: "Product not found" });

  res.json(product);
});

app.post("/products", (req, res) => {
  const { title, price } = req.body;

  if (!title || price === undefined)
    return res.status(400).json({ error: "Title and price required" });

  if (title.length < 3)
    return res.status(400).json({ error: "Title min 3 chars" });

  if (isNaN(price) || price <= 0)
    return res.status(400).json({ error: "Price must be positive number" });

  const newProduct = {
    id: products.length ? products[products.length - 1].id + 1 : 1,
    title,
    price: Number(price),
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) return res.status(404).json({ error: "Product not found" });

  const { title, price } = req.body;

  if (title && title.length < 3)
    return res.status(400).json({ error: "Title min 3 chars" });

  if (price !== undefined && (isNaN(price) || price <= 0))
    return res.status(400).json({ error: "Price must be positive number" });

  if (title) product.title = title;
  if (price !== undefined) product.price = Number(price);

  res.json(product);
});

app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) return res.status(404).json({ error: "Product not found" });

  const deleted = products.splice(index, 1);
  res.json({ message: "Product deleted", product: deleted[0] });
});

app.get("/products/error", (req, res, next) => {
  next(new Error("Products error test"));
});

app.use((err, req, res, next) => {
  res.status(500).json({
    message: err.message,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
