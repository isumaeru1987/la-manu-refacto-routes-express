# 📁 Consigne — Séparer les routes par ressources

## 🎯 Objectif
Organiser l’API Express en séparant les routes **par type de ressource**
(utilisateurs, produits, commandes, etc.).

Cette organisation améliore :
- la lisibilité du code
- la maintenance
- l’évolutivité de l’application

---

## ❌ Exemple à éviter (toutes les routes dans `app.js`)

```js
// app.js
app.get("/users", ...);
app.post("/users", ...);
app.get("/products", ...);
app.post("/products", ...);
app.get("/orders", ...);
```

## Utiliser plutôt cette structure

```sh
src/
 ├── routes/
 │    ├── users.routes.js
 │    ├── products.routes.js
 │    └── orders.routes.js
 ├── app.js
 └── server.js
 ```