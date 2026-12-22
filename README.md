# Site du club Sensei Karaté Do (Haussy, Nord)

Site statique publié sur Cloudflare Pages (domaine senseikaratedo.fr). Chaque push sur `main` est mis en ligne automatiquement.

- `index.html` : la page du site
- `mentions-legales.html` : mentions légales et données personnelles
- `contenu.js` : tout le contenu évolutif (voir ci-dessous)
- `histoire.html` et `histoire.js` : l'histoire du karaté en trois parties (racines, naissance, katas Shotokan), un épisode par semaine, affiché tout seul à sa date (`publier_le`). Aperçu de tous les épisodes : `histoire.html?apercu=1`
  **Règle inviolable (Fred, 22/12/2026) : ne rien inventer.** Chaque fait vient d'une source lue et citée ; ce qui est incertain est écrit comme tel ; ce qui n'a pas de source est retiré. Vaut aussi pour les posts.
- `docs/` : documents d'inscription (règlement, licence, santé), à ne pas modifier sans Fred
- `medias/` : photos et vidéos du club (enfants de dos ou avec accord des parents, jamais de nom)
- `partage.png` : image d'aperçu quand le lien est partagé (1200×630)
- `hymne.mp3` : l'hymne du club

## contenu.js

| Bloc | Rôle | Mis à jour par |
|---|---|---|
| `annonce` | Bandeau éphémère en haut, masqué seul à partir de `finLe` | Fred, à la demande |
| `galerie` | Photos et vidéos (fichiers dans `medias/` ou liens YouTube) | Fred, à la demande |
| `passSport` | Encart Pass'Sport dans les tarifs, masqué seul à partir de `finLe` | Chaque saison |
| `actu` | Plus affiché depuis le 4/11/2026 : la section « Nos dernières publications » lit posts/index.json (4 derniers posts publiés, datés ; les anciens restent dans le fichier) | — |
| `competition` | Classement de Julie, palmarès, calendrier kata | Tâche du lundi |
| `ceintureDuMois` | Ceinture étudiée, 4 semaines | Fred (programme), affiché seul |
| `lexique`, `kihon`, `katas`, `nunchaku` | Fiches de la rubrique Apprendre | Tâche du lundi (une fiche par semaine) |

Vérifier après chaque modification :

    node -e "global.window={};require('./contenu.js');if(!window.CONTENU.competition||!window.CONTENU.ceintureDuMois)process.exit(1)"

## posts/index.json

Publications Facebook/Instagram programmées, publiées par le robot du Firebat via l'API Meta.

| Champ | Rôle |
|---|---|
| `id` | `AAAA-MM-JJ-theme`, unique |
| `publier_le` | Date et heure de publication (heure de Paris, ex. `2026-11-22T18:00:00+01:00`) |
| `texte` | Le texte du post (moins de 2 000 caractères) |
| `image` | Image JPEG carrée 1080×1080 (`posts/img/<id>.jpg`). Toujours présente, sert aussi de vignette |
| `video` | Facultatif. URL d'une vidéo MP4 (H.264/AAC, de préférence verticale 9:16, 90 s max). Si présent, le robot publie une vidéo (Facebook) et un Reel (Instagram) au lieu de l'image |
