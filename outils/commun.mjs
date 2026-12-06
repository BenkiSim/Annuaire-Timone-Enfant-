// Paramètres et fonctions de chiffrement partagés (identiques à ceux de la page).
import { webcrypto as crypto } from "node:crypto";

export const ITERATIONS = 600000;
export const MARQUEUR = /\/\*DONNEES_CHIFFREES\*\/[^;]*;/;

const b64 = (buf) => Buffer.from(buf).toString("base64");
const deB64 = (s) => new Uint8Array(Buffer.from(s, "base64"));

async function cle(motDePasse, sel, iterations, usages) {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(motDePasse), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: sel, iterations },
    base, { name: "AES-GCM", length: 256 }, false, usages);
}

export async function chiffrer(objet, motDePasse) {
  const sel = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const k = await cle(motDePasse, sel, ITERATIONS, ["encrypt"]);
  const donnees = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, new TextEncoder().encode(JSON.stringify(objet)));
  return { iterations: ITERATIONS, sel: b64(sel), iv: b64(iv), donnees: b64(donnees) };
}

export async function dechiffrer(bloc, motDePasse) {
  const k = await cle(motDePasse, deB64(bloc.sel), bloc.iterations, ["decrypt"]);
  const clair = await crypto.subtle.decrypt({ name: "AES-GCM", iv: deB64(bloc.iv) }, k, deB64(bloc.donnees));
  return JSON.parse(new TextDecoder().decode(clair));
}

export function motDePasse() {
  const m = process.env.MOT_DE_PASSE;
  if (!m) { console.error("Définir la variable MOT_DE_PASSE."); process.exit(1); }
  return m;
}
