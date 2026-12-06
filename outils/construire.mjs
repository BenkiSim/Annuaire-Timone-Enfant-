// Construit index.html (chiffré) à partir de donnees/annuaire.json (en clair, jamais commité).
// Usage : MOT_DE_PASSE='...' node outils/construire.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { chiffrer, motDePasse, MARQUEUR } from "./commun.mjs";

const annuaire = JSON.parse(readFileSync("donnees/annuaire.json", "utf8"));
const modele = readFileSync("modele/page.html", "utf8");
if (!MARQUEUR.test(modele)) throw new Error("Marqueur introuvable dans modele/page.html");
const bloc = await chiffrer(annuaire, motDePasse());
writeFileSync("index.html", modele.replace(MARQUEUR, () => "/*DONNEES_CHIFFREES*/" + JSON.stringify(bloc) + ";"));
console.log("index.html construit.");
