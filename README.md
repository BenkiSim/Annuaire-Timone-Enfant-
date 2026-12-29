# Annuaire téléphonique de pédiatrie : CH Toulon et AP-HM

Page HTML unique, consultée sur téléphone, pour appeler les numéros de l'hôpital en numéro masqué.

**Lien de l'application : https://benkisim.github.io/Annuaire-Timone-Enfant-/**

Sur le téléphone, ouvrir ce lien, saisir le mot de passe, puis l'ajouter à l'écran d'accueil (Safari : Partager > Sur l'écran d'accueil ; Chrome : menu > Ajouter à l'écran d'accueil).

## Fichiers du dépôt

Le dépôt est public : seule la page chiffrée y est publiée, jamais la liste en clair.

- `index.html` : page publiée. La liste des numéros y est chiffrée (AES-GCM, clé dérivée du mot de passe par PBKDF2-SHA256, 600 000 itérations).
- `modele/page.html` : modèle de la page, sans données.
- `donnees/annuaire.json` : liste en clair. Ce dossier est exclu de Git et ne doit jamais être commité.
- `outils/construire.mjs` : génère `index.html` à partir de `donnees/annuaire.json`.
- `outils/extraire.mjs` : reconstitue `donnees/annuaire.json` à partir de `index.html`.
- `polices/` : police Montserrat (licence SIL OFL, voir `polices/OFL.txt`).

## Modifier les numéros ou le mot de passe

Reconstituer la liste en clair à partir de la page publiée :

```bash
MOT_DE_PASSE='...' node outils/extraire.mjs
```

Après modification de `donnees/annuaire.json`, régénérer la page. Pour changer le mot de passe, lancer la même commande avec le nouveau :

```bash
MOT_DE_PASSE='...' node outils/construire.mjs
```

Seul `index.html` est ensuite commité.

## Hôpitaux couverts et sources

- CH Toulon (Sainte-Musse) : annuaire du service de pédiatrie.
- AP-HM Timone, Hôpital Nord et Conception : fiches de fr.ap-hm.fr/services (relevées le 6 décembre 2026), complétées par le tableur « Annuaire Timone Enfant v1 », l'annuaire Word interne de la Timone et les coordonnées de la dermatologie.

La liste ne contient pas de numéros de portable (06).

## Recherche et classement des numéros

Le choix de l'hôpital se fait en haut de la page et reste mémorisé. Dans chaque rubrique, les numéros sont regroupés dans cet ordre : « Secrétariats et rendez-vous », « Infirmières (IDE) et cadres », « Internes », « Médecins » (classés par nom de famille), « Avis », puis « Autres numéros du service ».

Sous la barre de recherche, les boutons Tout, Secrétariats, IDE, Internes, Médecins et Avis limitent l'affichage à un type de numéro dans tout l'hôpital ; ils se combinent avec le texte tapé. Le type est déduit du nom de la ligne, d'après les mots-clés de la constante `GROUPES` dans `modele/page.html`.

Un numéro peut porter un libellé (« Secrétariat », « Rendez-vous ») et être marqué comme fax.

## Règles de conversion des postes

Chaque hôpital définit une liste `regles` : `[{ "debut": "8", "prefixe": "04913", "garder": 5 }]`. Un poste à 5 chiffres qui commence par `debut` devient `prefixe` suivi de ses `garder` derniers chiffres ; à l'inverse, un numéro complet qui commence par `prefixe` affiche son poste. L'ancien format `regle` (Toulon) reste lu.

Règles en place, chacune vérifiée sur une paire poste / numéro direct présente dans les sources :

| Hôpital | Poste | Numéro direct | Exemple vérifié |
| --- | --- | --- | --- |
| Toulon | 4xxxx | 04 94 14 + 4 derniers chiffres | 45849 = 04 94 14 58 49 |
| AP-HM | 8xxxx | 04 91 3 + poste | 86945 = 04 91 38 69 45 |
| AP-HM | 37xxx | 04 91 3 + poste | 37099 = 04 91 33 70 99 |
| AP-HM | 2xxxx | 04 13 4 + poste | 29525 = 04 13 42 95 25 |
| AP-HM | 32xxx, 35xxx | 04 13 7 + poste | 32065 = 04 13 73 20 65 |
| AP-HM | 6xxxx | 04 91 9 + poste | 68845 = 04 91 96 88 45 |

Les autres postes sont affichés « poste interne uniquement », sans bouton d'appel : à Toulon les 6xxxx, 8xxxx, 5xxxx et 1xxxx ; à l'AP-HM les numéros abrégés 7xxxx (DECT ou bip), les 38xxx et les numéros courts (590).

## Appel masqué : automatique sur Android, à régler sur iPhone

- Android : les liens composent `#31#` devant le numéro.
- iPhone : Apple bloque `#` dans les liens d'appel. La page affiche la marche à suivre pour désactiver « Afficher mon numéro » dans les réglages du téléphone.

## Apparence : charte de l'AP-HM, sans le logo

Le style reprend la charte visible sur fr.ap-hm.fr : police Montserrat, bleu marine #004479, bleu #0069B4, cyan #33CCFF, orange #FD9C12, fond gris #EDEDED, angles droits et titres en majuscules. Le logo de l'AP-HM n'est pas utilisé. Un thème sombre s'applique automatiquement si le téléphone est réglé en mode sombre.
