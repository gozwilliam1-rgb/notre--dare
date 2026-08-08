# 💕 Romantic Date — invitation interactive

Un mini site romantique, animé et interactif à envoyer par QR Code.
Fonctionne sans backend : juste `index.html`, `style.css` et `script.js`.

## ✏️ Personnaliser le site

Ouvre `script.js` et modifie l'objet `CONFIG` tout en haut du fichier :

- `monPrenom` / `sonPrenom` — les prénoms
- `dates` — les propositions de dates
- `lieux`, `repas`, `styles`, `transports`, `activites` — les choix proposés
- `nonPhrases` — les messages qui apparaissent quand le bouton NON s'enfuit

Pour changer les couleurs, ouvre `style.css` et modifie les variables tout
en haut du fichier (section `:root`) : `--rose`, `--violet`, `--corail`, etc.

Pour ajouter une musique : dépose un fichier `music.mp3` à la racine du
projet, puis dans `index.html` décommente la ligne
`<source src="music.mp3" type="audio/mpeg">`.

## 🧪 Tester en local

Double-clique simplement sur `index.html` pour l'ouvrir dans ton navigateur.
Tout fonctionne déjà, aucune installation n'est nécessaire.

## 🚀 Publier gratuitement sur GitHub Pages

1. **Créer le dépôt GitHub**
   - Va sur [github.com](https://github.com) et connecte-toi (ou crée un compte).
   - Clique sur **New repository**, donne-lui un nom (ex. `notre-date`), laisse-le public, puis **Create repository**.
   - Sur la page du dépôt vide, clique sur **uploading an existing file** et glisse les 4 fichiers (`index.html`, `style.css`, `script.js`, `README.md`), puis **Commit changes**.

2. **Activer GitHub Pages**
   - Dans le dépôt, va dans **Settings** → **Pages** (menu de gauche).
   - Sous **Build and deployment**, choisis **Source : Deploy from a branch**.
   - Choisis la branche **main** et le dossier **/ (root)**, puis **Save**.

3. **Récupérer le lien du site**
   - Attends 1 à 2 minutes, puis rafraîchis la page Settings → Pages.
   - Un lien apparaît en haut, du type : `https://ton-pseudo.github.io/notre-date/`
   - C'est ton site en ligne, gratuit et accessible à vie ✨

### Alternative : Netlify ou Vercel (encore plus rapide)

- **Netlify** : va sur [app.netlify.com/drop](https://app.netlify.com/drop) et glisse directement le dossier du projet. Le lien est généré instantanément.
- **Vercel** : crée un compte sur [vercel.com](https://vercel.com), importe le dépôt GitHub, laisse les réglages par défaut et clique sur **Deploy**.

## 📱 Transformer le lien en QR Code

1. Copie le lien de ton site (ex. `https://ton-pseudo.github.io/notre-date/`).
2. Va sur un générateur gratuit comme [qr-code-generator.com](https://www.qr-code-generator.com) ou [qrcode-monkey.com](https://www.qrcode-monkey.com).
3. Colle le lien, personnalise éventuellement les couleurs du QR Code (rose/violet 😉), puis télécharge l'image en PNG.

## 💌 Envoyer le QR Code

- Envoie simplement l'image du QR Code par message (WhatsApp, Instagram, etc.), ou imprime-la sur une petite carte.
- La personne n'a qu'à scanner le code avec l'appareil photo de son téléphone pour ouvrir le site — aucune application nécessaire.

## 📁 Structure du projet

```
romantic-date/
├── index.html   → structure des écrans
├── style.css    → design (couleurs, animations, responsive)
├── script.js    → logique interactive + configuration
└── README.md    → ce fichier
```

Bonne chance ❤️
