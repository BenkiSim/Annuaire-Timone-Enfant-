// Récupère donnees/annuaire.json en déchiffrant index.html (utile dans un nouvel environnement).
// Usage : MOT_DE_PASSE='...' node outils/extraire.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dechiffrer, motDePasse } from "./commun.mjs";

const page = readFileSync("index.html", "utf8");
const m = page.match(/\/\*DONNEES_CHIFFREES\*\/(\{.*?\});/);
if (!m) throw new Error("Aucune donnée chiffrée dans index.html");
const annuaire = await dechiffrer(JSON.parse(m[1]), motDePasse());
mkdirSync("donnees", { recursive: true });
writeFileSync("donnees/annuaire.json", JSON.stringify(annuaire, null, 2) + "\n");
console.log("donnees/annuaire.json extrait.");
