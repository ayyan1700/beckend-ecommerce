const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors({
  origin: ["http://localhost:5173"],
  credentials: true
}));

app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });

// In-memory database
let users = [
  { id: 1, name: "Admin", username: "admin", email: "admin@gmail.com", password: "admin123", role: "admin" }
];

let products = [
  { id: 1, name: "Product 1", price: 10, description: "Awesome product 1", image: "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?_gl=1*1xashcj*_ga*MjA1MTQxNzkzMi4xNzYzNzIyNTkz*_ga_8JE65Q40S6*czE3NjQyMTk4NjAkbzQkZzEkdDE3NjQyMTk4NjQkajU2JGwwJGgw" },
  { id: 2, name: "Product 2", price: 20, description: "Awesome product 2", image: "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?_gl=1*1xashcj*_ga*MjA1MTQxNzkzMi4xNzYzNzIyNTkz*_ga_8JE65Q40S6*czE3NjQyMTk4NjAkbzQkZzEkdDE3NjQyMTk4NjQkajU2JGwwJGgw" }
];

// REGISTER
app.post("/api/register", upload.single("profile"), (req, res) => {
  const { name, username, email, password } = req.body;

  if (!name || !username || !email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  if (users.find(u => u.username === username || u.email === email)) {
    return res.status(400).json({ message: "User already exists" });
  }

  const profile = req.file ? `/uploads/${req.file.filename}` : null;

  const user = {
    id: users.length + 1,
    name,
    username,
    email,
    password,
    profile,
    role: "user"
  };

  users.push(user);

  res.status(201).json({ message: "Account created successfully", user });
});

// LOGIN
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  return res.json({ message: "Login success", user });
});

// GET PRODUCTS
app.get("/api/products", (req, res) => {
  res.json(products);
});

// ADD PRODUCT
app.post("/api/products", (req, res) => {
  const { name, price, description, image } = req.body;

  if (!name || !price) return res.status(400).json({ message: "Missing fields" });

  const newProduct = {
    id: products.length + 1,
    name,
    price,
    description,
    image
  };

  products.push(newProduct);

  res.json(newProduct);
});

// UPDATE PRODUCT
app.patch("/api/products/:id", (req, res) => {
  const product = products.find(p => p.id == req.params.id);

  if (!product) return res.status(404).json({ message: "Product not found" });

  Object.assign(product, req.body);

  res.json(product);
});

// DELETE PRODUCT
app.delete("/api/products/:id", (req, res) => {
  products = products.filter(p => p.id != req.params.id);

  res.json({ message: "Deleted successfully" });
});

app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));
