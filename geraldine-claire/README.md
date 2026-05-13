# 💇‍♀️ Site Web — Géraldine Claire · Salon de Coiffure

Site web complet, moderne et élégant pour le salon de coiffure **Géraldine Claire**.

---

## 📁 Structure du projet

```
geraldine-claire/
├── index.html          ← Page principale (tout le site)
├── css/
│   └── style.css       ← Tous les styles
├── js/
│   └── main.js         ← Toutes les fonctionnalités JS
├── images/             ← ⚠️ DOSSIER À REMPLIR AVEC VOS PHOTOS
└── README.md           ← Ce fichier
```

---

## 🖼️ IMAGES À REMPLACER

Placez vos photos dans le dossier `images/` avec exactement ces noms :

| Nom du fichier       | Utilisation                        | Format conseillé |
|----------------------|------------------------------------|------------------|
| `hero-bg.jpg`        | Photo principale (bannière accueil)| Paysage, 1920×1080 |
| `about-main.jpg`     | Photo de Géraldine (À propos)      | Portrait, 800×1000 |
| `about-accent.jpg`   | Détail salon / outils               | Carré, 600×600  |
| `gallery-1.jpg`      | Galerie — photo 1 (grande)         | Portrait, 800×1200 |
| `gallery-2.jpg`      | Galerie — photo 2                  | Paysage, 800×600 |
| `gallery-3.jpg`      | Galerie — photo 3                  | Paysage, 800×600 |
| `gallery-4.jpg`      | Galerie — photo 4 (large)          | Paysage, 1200×600 |
| `gallery-5.jpg`      | Galerie — photo 5                  | Paysage, 800×600 |
| `gallery-6.jpg`      | Galerie — photo 6                  | Paysage, 800×600 |
| `cta-bg.jpg`         | Fond section "Offrez-vous..."      | Paysage, 1920×800 |
| `client-1.jpg`       | Avatar cliente 1 (témoignage)      | Carré, 200×200  |
| `client-2.jpg`       | Avatar cliente 2 (témoignage)      | Carré, 200×200  |
| `client-3.jpg`       | Avatar cliente 3 (témoignage)      | Carré, 200×200  |
| `client-4.jpg`       | Avatar cliente 4 (témoignage)      | Carré, 200×200  |

> **Conseil** : compressez vos images sur https://squoosh.app ou https://tinypng.com
> avant de les mettre en ligne pour une meilleure vitesse de chargement.

---

## ✏️ PERSONNALISATIONS RAPIDES

### 1. Changer les coordonnées
Dans `index.html`, cherchez et remplacez :
- `+237 699 000 000` → votre numéro réel
- `123 Rue de la Beauté, Akwa` → votre adresse réelle
- `contact@geraldine-claire.cm` → votre email réel
- `https://wa.me/237699000000` → votre lien WhatsApp

### 2. Changer les prix
Cherchez `FCFA` dans `index.html` et ajustez les montants.

### 3. Changer les liens réseaux sociaux
Cherchez les `<a href="#">` dans la section `.contact__socials` et remplacez `#` par vos URLs.

### 4. Activer l'envoi du formulaire
Dans `js/main.js`, la section `CONTACT FORM` simule l'envoi.
Pour un vrai envoi, utilisez :
- **FormSubmit** : remplacez l'action du formulaire par `https://formsubmit.co/votre@email.com`
- **EmailJS** : https://emailjs.com (gratuit jusqu'à 200 emails/mois)
- **WhatsApp direct** : redirigez vers `https://wa.me/237699000000?text=...`

---

## 🎨 Sections du site

1. **Hero** — Grande bannière avec nom, accroche et boutons d'action
2. **Bandeau défilant** — Services en boucle dorée
3. **À propos** — Présentation de Géraldine + stats clés
4. **Services** — 6 prestations avec prix
5. **Galerie** — 6 photos avec lightbox au clic
6. **Pourquoi nous** — 4 arguments clés
7. **Témoignages** — Slider 4 avis clientes
8. **CTA** — Appel à l'action avec fond photo
9. **Contact** — Formulaire + coordonnées + réseaux
10. **Footer** — Liens + copyright

---

## ✨ Fonctionnalités incluses

- ✅ Curseur personnalisé doré (desktop)
- ✅ Loader animé au chargement
- ✅ Navigation fixe qui change au scroll
- ✅ Menu hamburger mobile
- ✅ Animations d'apparition au scroll
- ✅ Effet parallaxe sur le hero
- ✅ Galerie avec lightbox (clic pour agrandir)
- ✅ Slider témoignages avec swipe mobile
- ✅ Compteurs animés (stats À propos)
- ✅ Effet 3D tilt sur les cartes services
- ✅ Badge tournant GC
- ✅ Bandeau défilant infini
- ✅ Formulaire avec validation et confirmation
- ✅ Bouton retour en haut
- ✅ 100% responsive (mobile, tablette, desktop)

---

## 🚀 Mise en ligne

1. **Hébergement gratuit** : Netlify (glissez-déposez le dossier sur netlify.com)
2. **Hébergement payant** : Namecheap, Hostinger, OVH
3. **Domaine conseillé** : `www.geraldine-claire.cm` ou `.com`

---

*Site conçu avec ❤️ pour sublimer la beauté de chaque cliente.*
