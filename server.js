const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = "./data/characters.json";

function lireDonnees() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
}

function ecrireDonnees(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

app.get("/characters", (req, res) => {
  const data = lireDonnees();
  res.json(data.characters);
});

app.post("/characters", (req, res) => {
  const data = lireDonnees();
  const perso = req.body;
  let nouveauId = 1;
  if (data.characters.length > 0) {
    const dernier = data.characters[data.characters.length - 1];
    nouveauId = dernier.id + 1;
  }
  perso.id = nouveauId;

  data.characters.push(perso);
  ecrireDonnees(data);
  res.status(201).json(perso);
});

app.put("/characters/:id", (req, res) => {
  const data = lireDonnees();
  const id = req.params.id;
  let trouve = false;

  for (let i = 0; i < data.characters.length; i++) {
    if (data.characters[i].id == id) {
      data.characters[i] = { ...data.characters[i], ...req.body };
      ecrireDonnees(data);
      res.json(data.characters[i]);
      trouve = true;
      break;
    }
  }

  if (!trouve) res.status(404).json({ message: "Pas trouvé" });
});

app.delete("/characters/:id", (req, res) => {
  const data = lireDonnees();
  const id = req.params.id;
  let trouve = false;

  for (let i = 0; i < data.characters.length; i++) {
    if (data.characters[i].id == id) {
      const supprime = data.characters.splice(i, 1);
      ecrireDonnees(data);
      res.json(supprime[0]);
      trouve = true;
      break;
    }
  }

  if (!trouve) res.status(404).json({ message: "Pas trouvé" });
});

app.listen(5000, () => {
  console.log("Serveur lancé sur http://localhost:5000");
});
