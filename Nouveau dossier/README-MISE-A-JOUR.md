# Centre Culturel Polyvalent Mbolo — version prête au déploiement

## 1. Mise en ligne
Cette version est un site statique : elle peut être publiée sur un hébergement web classique ou un hébergement statique (Netlify, GitHub Pages, Cloudflare Pages, etc.). Téléversez **tout le contenu** de ce dossier en conservant l’arborescence. La page d’accueil est `index.html`.

Pour tester localement, ouvrez ce dossier avec Live Server dans VS Code (ne pas ouvrir `index.html` directement en `file://`, car les fichiers JSON sont chargés par `fetch`).

## 2. Mettre à jour les contenus
Les contenus sont séparés dans `data/` :
- `site.json` : adresse, téléphones, WhatsApp, email, horaires et réseaux sociaux.
- `announcements.json` : bandeau d’annonces en haut. Chaque entrée possède `title`, `title_en`, `active`, `url`.
- `news.json` : actualités. Champs recommandés : `title`, `title_en`, `date` (AAAA-MM-JJ), `category`, `excerpt`, `excerpt_en`, `content`, `content_en`, `image`, `published`.
- `events.json` : agenda. Champs : `title`, `title_en`, `date` (AAAA-MM-JJ), `time`, `location`, `description`, `description_en`, `image`, `published`. La fiche détail possède un bouton d’inscription via WhatsApp.
- `gallery.json` : photos et vidéos. Photo : `title`, `image`, `category`. Vidéo externe : `type: "video"`, `title`, `url`, `category`.
- `partners.json` : partenaires avec `name`, `description`, `description_en`, `logo`, `url`, `published`.

Déposez les nouveaux médias dans `images/` et indiquez leur chemin relatif, par exemple `images/mon-evenement.webp`. Les images fournies avec le projet sont déjà intégrées et optimisées pour le web.

## 3. WhatsApp et formulaire
Le formulaire de contact ouvre WhatsApp avec un message prérempli au numéro `+237 697 40 57 40`. Le visiteur doit confirmer l’envoi dans WhatsApp ; le site n’envoie pas de message sans son action. Les boutons d’inscription des événements utilisent le même canal.

## 4. Réseaux sociaux et adresse professionnelle
Dans `data/site.json`, renseignez les URL officielles `socials.facebook` et `socials.tiktok`. Tant que les URL sont vides, les liens correspondants ne sont pas affichés. Lorsque le domaine et la boîte professionnelle seront créés, remplacez `email` dans `site.json` et l’adresse affichée dans la section contact de `index.html`.

## 5. Avant annonce publique
- Ajouter les URL officielles Facebook et TikTok.
- Remplacer l’adresse Gmail par la future adresse professionnelle après création.
- Ajouter les événements, articles et partenaires réels dès qu’ils sont confirmés. Les rubriques vides affichent un message propre plutôt que du contenu fictif.
- Tester les formulaires WhatsApp sur téléphone et ordinateur.
- Ajouter les textes anglais validés dans les champs `*_en` pour chaque contenu. Le sélecteur FR/EN bascule les contenus dynamiques ; les textes éditoriaux statiques de la page restent en français dans cette livraison et devront être traduits/validés avant de présenter le site comme intégralement bilingue.

## 6. Arborescence
`index.html`, `styles.css`, `script.js`, `data/`, `assets/`, `images/`. Ne supprimez pas ces dossiers lors du transfert.
