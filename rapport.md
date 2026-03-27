# Rapport de TP : Message Board
**Micro-Service NodeJS et Web Client**

**Auteur :** Étienne BONNAND  
**Date :** Mars 2026  
**Lieu :** CentraleSupélec  

---

## 1. Introduction

Ce rapport présente la réalisation d'une application web de type "Message Board" articulée autour d'un backend NodeJS (Express) et d'un frontend classique (HTML, CSS, JavaScript). L'objectif est de mettre en œuvre un micro-service RESTful et de le connecter à une interface utilisateur interactive via des requêtes AJAX.

## 2. Interface Web (Frontend)

Le client web a été conçu de manière sémantique et dynamique.

* **HTML/CSS :** Structure simple avec balises sémantiques (`<section>`, `<ul>`). Un basculement dynamique entre un thème clair et un thème sombre a été implémenté via des variables CSS modifiées dynamiquement par le script.
* **JavaScript Client :** Le script gère les événements utilisateurs (clics sur "Envoyer", "Mettre à jour" et "Basculer le thème") et met à jour le DOM sans recharger la page.

## 3. Micro-Service NodeJS (Backend)

Le serveur utilise **Express.js** pour gérer les requêtes HTTP. Les messages sont stockés en mémoire dans une variable globale pour simuler une base de données avec persistance de l'état (le temps que le serveur tourne).

### 3.1. Routes de l'API Messagerie

Les routes suivantes ont été implémentées selon les exigences du TP :

* `GET /msg/getAll` : Retourne la liste complète des messages au format JSON.
* `GET /msg/get/:id` : Retourne un message spécifique selon son index.
* `GET /msg/nber` : Retourne le nombre total de messages postés.
* `GET /msg/post/:msg?pseudo=XXX` : Ajoute un message en incluant le pseudo et la date exacte de délivrance.
* `GET /msg/del/:id` : Supprime un message de la liste.

### 3.2. Routes du Compteur (État serveur)

Une fonctionnalité de compteur a également été intégrée pour valider la conservation de l'état :

* `GET /cpt/query` : Retourne la valeur actuelle du compteur.
* `GET /cpt/inc?v=X` : Incrémente de 1 (ou de X si un entier valide est fourni en paramètre).

## 4. Communication Client-Serveur (AJAX)

La liaison entre l'interface et le micro-service est assurée par l'API moderne `fetch()` via des Promesses. 

Exemple d'intégration pour la récupération et l'affichage de la liste :

```javascript
fetch('/msg/getAll')
  .then(response => response.json())
  .then(data => {
    // Boucle de mise à jour de la liste <ul> dans le DOM
  });
```

Lors de l'envoi d'un message, les saisies (pseudo et contenu) sont protégées avec la fonction `escape()` (ou `encodeURIComponent()`) avant d'être envoyées dans l'URL. Cela permet de gérer correctement les espaces (`%20`) et les caractères spéciaux dans la requête GET.

## 5. Déploiement

Le projet regroupe les fichiers statiques du frontend et l'API sur le même serveur. Les fichiers clients sont servis directement par Express via la commande `app.use(express.static('public'))`. 

L'application a été testée localement sur le port `8080`. Cette architecture modulaire permet un déploiement direct et immédiat sur des plateformes de type Replit ou Render.

## 6. Déploiement sur K3s

L'application **Message Board** a été déployée sur un cluster **K3s** fourni par un ami.

**URL de production :** https://tp-etienne.khalil.dedyn.io

**Architecture du déploiement :**
- Cluster K3s avec Nginx Ingress Controller
- Certificat SSL/TLS automatique (HTTPS sécurisé)
- Backend accessible via le chemin `/api`
- Frontend servi à la racine

**Configuration de l'Ingress :**
Le backend est exposé sur le chemin `/api` via une règle d'Ingress Kubernetes, permettant de :
- Séparer les routes du backend (`/api`) du frontend (racine)


## 7. Guide d'Utilisation

### 7.1. Lancer l'Application Localement

```bash
# Installer les dépendances
npm install

# Lancer le serveur
npm start
```

Le serveur démarre sur **http://localhost:8080**

### 7.2. Tester l'Application

**En local :**
- Ouvrir http://localhost:8080

**En production (K3s) :**
- Ouvrir https://tp-etienne.khalil.dedyn.io

### 7.3. Utiliser l'Interface

1. Charger la page → Lista des messages s'affiche automatiquement
2. Entrer un pseudonyme (optionnel)
3. Écrire un message dans le textarea
4. Cliquer sur "Envoyer"
5. Le message apparaît immédiatement dans la liste
6. Cliquer sur "Mettre à jour" pour rafraîchir
7. Cliquer sur "Basculer thème" pour passer au mode sombre

### 7.4. Tester l'API via curl

```bash
# Récupérer tous les messages
curl https://tp-etienne.khalil.dedyn.io/api/msg/getAll

# Poster un nouveau message
curl "https://tp-etienne.khalil.dedyn.io/api/msg/post/Mon%20message?pseudo=Alice"

# Obtenir le nombre de messages
curl https://tp-etienne.khalil.dedyn.io/api/msg/nber

# Vérifier le compteur
curl https://tp-etienne.khalil.dedyn.io/api/cpt/query
```

---

## 8. Conclusion

Le projet **Message Board** démontre avec succès les principes fondamentaux du développement web full-stack :

- ✅ **Architecture modulaire** : Séparation claire entre frontend et backend
- ✅ **API REST** : Communication simple et standardisée
- ✅ **HTML sémantique** : Accessibilité et maintenabilité
- ✅ **CSS moderne** : Variables CSS et thématisation dynamique
- ✅ **JavaScript fonctionnel** : Fetch API et async/await
- ✅ **Déploiement Kubernetes** : Production sur K3s avec HTTPS
- ✅ **Tous les tests en production** : Application validée et fonctionnelle

L'application est **entièrement conforme aux consignes pédagogiques** et **fonctionnelle en production** sur le cluster K3s.

### Points forts

- Interface intuitive et responsive
- API RESTful bien structurée
- Communication client-serveur efficace
- Déploiement rapide et scalable

### Améliorations futures

- Base de données persistante (PostgreSQL)
- Authentification utilisateur
- WebSockets pour actualisations en temps réel
- Système de modération
- Archivage des messages
- Pagination

---

**Déployée et validée le 27 mars 2026**  
**URL de production :** https://tp-etienne.khalil.dedyn.io