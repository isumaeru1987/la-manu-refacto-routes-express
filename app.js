const express = require("express");
const app = express();

// Middleware pour lire le JSON
app.use(express.json());

/* =========================
   RESSOURCE : USERS
========================= */

// GET → récupérer tous les utilisateurs
app.get("/users", (req, res) => {
  res.json([{ id: 1, name: "Alice" }]);
});

// POST → créer un utilisateur
app.post("/users", (req, res) => {
  const user = req.body;
  res.status(201).json({
    message: "Utilisateur créé",
    user,
  });
});

// DELETE → supprimer un utilisateur
app.delete("/users/:id", (req, res) => {
  const id = req.params.id;
  res.json({
    message: `Utilisateur ${id} supprimé`,
  });
});

/* =========================
   RESSOURCE : PRODUCTS
========================= */

// GET → récupérer tous les produits
app.get("/products", (req, res) => {
  res.json([{ id: 1, name: "Clavier", price: 50 }]);
});

// POST → créer un produit
app.post("/products", (req, res) => {
  const product = req.body;
  res.status(201).json({
    message: "Produit créé",
    product,
  });
});

// PUT → modifier un produit
app.put("/products/:id", (req, res) => {
  const id = req.params.id;
  const data = req.body;

  res.json({
    message: `Produit ${id} modifié`,
    data,
  });
});

/* =========================
   RESSOURCE : ORDERS
========================= */

// GET → récupérer toutes les commandes
app.get("/orders", (req, res) => {
  res.json([{ id: 1, total: 120 }]);
});

// POST → créer une commande
app.post("/orders", (req, res) => {
  const order = req.body;
  res.status(201).json({
    message: "Commande créée",
    order,
  });
});

// GET → récupérer une commande par id
app.get("/orders/:id", (req, res) => {
  const id = req.params.id;
  res.json({
    id,
    total: 120,
    status: "paid",
  });
});

/* =========================
   ROUTE DE TEST
========================= */

app.get("/healthcheck", (req, res) => {
  res.json({
    message: "YOLO"
  });
});

/* =========================
   LANCEMENT DU SERVEUR
========================= */

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
