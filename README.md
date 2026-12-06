# Annuaire hospitalier

Page HTML unique, consultée sur téléphone, pour appeler les numéros de l'hôpital en numéro masqué.

**Lien de l'application : https://benkisim.github.io/Annuaire-Timone-Enfant-/**

Sur le téléphone, ouvrir ce lien, saisir le mot de passe, puis l'ajouter à l'écran d'accueil (Safari : Partager > Sur l'écran d'accueil ; Chrome : menu > Ajouter à l'écran d'accueil).

- `index.html` : page publiée. La liste des numéros y est chiffrée (AES-GCM, clé dérivée du mot de passe par PBKDF2-SHA256, 600 000 itérations).
- `modele/page.html` : modèle de la page, sans données.
- `donnees/annuaire.json` : liste en clair. Ce dossier est exclu de Git et ne doit jamais être commité.
- `outils/construire.mjs` : génère `index.html` à partir de `donnees/annuaire.json`.
- `polices/` : police Montserrat (licence SIL OFL, voir `polices/OFL.txt`).
- `outils/extraire.mjs` : reconstitue `donnees/annuaire.json` à partir de `index.html`.

## Commandes

Reconstituer la liste en clair :

```bash
MOT_DE_PASSE='...' node outils/extraire.mjs
```

Régénérer la page après modification de la liste :

```bash
MOT_DE_PASSE='...' node outils/construire.mjs
```

## Hôpitaux

- CH Toulon (Sainte-Musse) : annuaire du service de pédiatrie.
- AP-HM Timone, Hôpital Nord et Conception : services liés à la pédiatrie, relevés sur fr.ap-hm.fr/services le 6 décembre 2026.

Le choix de l'hôpital se fait en haut de la page et reste mémorisé. Un numéro peut porter un libellé (« Secrétariat », « Rendez-vous ») et être marqué comme fax.

## Règle de conversion des postes

Chaque hôpital peut définir une règle dans `regle` (l'AP-HM n'en a pas : tous ses numéros sont déjà complets). Pour Toulon, un poste à 5 chiffres commençant par 4 (ex. 45849) devient le numéro direct 04 94 14 58 49. Les autres postes (6xxxx, 8xxxx, 5xxxx, 1xxxx) sont affichés comme « poste interne uniquement », sans bouton d'appel.

## Appel masqué

- Android : les liens composent `#31#` devant le numéro.
- iPhone : Apple bloque `#` dans les liens d'appel. La page affiche la marche à suivre pour désactiver « Afficher mon numéro » dans les réglages du téléphone.

## Apparence

Le style reprend la charte visible sur fr.ap-hm.fr : police Montserrat, bleu marine #004479, bleu #0069B4, cyan #33CCFF, orange #FD9C12, fond gris #EDEDED, angles droits et titres en majuscules. Le logo de l'AP-HM n'est pas utilisé. Un thème sombre est appliqué automatiquement si le téléphone est réglé en mode sombre.
