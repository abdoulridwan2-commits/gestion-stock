# Gestion de Stock

Application web qui aide les petits commerces à suivre leur stock : produits, entrées et sorties, alertes de rupture et tableau de bord.

> Projet en cours de développement.

## Le problème

Beaucoup de petites boutiques notent encore leur stock sur un cahier ou dans des messages. Résultat : des ruptures non détectées, des pertes et aucune vue claire de la valeur du stock. Cette application propose un outil simple, utilisable depuis un téléphone.

## Fonctionnalités prévues

- Connexion et inscription (chaque commerçant voit ses propres données)
- Gestion des produits : ajouter, modifier, supprimer (nom, catégorie, prix, quantité)
- Enregistrement des entrées et sorties de stock
- Alerte quand un produit passe sous son seuil
- Tableau de bord : valeur du stock, produits en stock bas, ruptures, mouvements de la semaine
- Design responsive, pensé d'abord pour le téléphone

## Technologies

| Partie          | Outils                                      |
| --------------- | ------------------------------------------- |
| Frontend        | React (Vite), React Router, Axios, Recharts |
| Backend         | Django, Django REST Framework               |
| Base de données | SQLite (développement)                      |
| Versionnage     | Git et GitHub                               |

## Structure du projet

```
gestion-stock/
  backend/    API Django (config/, stock/)
  frontend/   Interface React
```

## Installation

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Le backend tourne sur `http://127.0.0.1:8000` et le frontend sur `http://localhost:5173`.

## Auteur

Abdoulaye Ridwan, étudiant et développeur en formation.
GitHub : [abdoulridwan2-commits](https://github.com/abdoulridwan2-commits)

# Mon Stock

Application web de gestion de stock pour les commerçants. Chaque commerçant a son compte et ne voit que ses propres données.

**Démo en ligne :** https://gestion-stock-mu-eight.vercel.app

> Le serveur gratuit se met en veille après une période d'inactivité : la première connexion peut prendre environ une minute.

## Fonctionnalités

- Inscription, connexion et déconnexion
- Tableau de bord : valeur du stock, nombre de produits, stock bas, ruptures
- Graphique des entrées et sorties des 7 derniers jours
- Liste des produits à réapprovisionner
- Ajout, modification et suppression de produits
- Enregistrement des entrées et sorties, avec refus si le stock est insuffisant

## Aperçu

![Tableau de bord](captures/tableau-de-bord.png)

![Produits](captures/produits.png)

![Mouvements](captures/mouvements.png)

## Technologies

| Partie          | Outils                                                            |
| --------------- | ----------------------------------------------------------------- |
| Backend         | Python, Django, Django REST Framework, authentification par token |
| Frontend        | React, Vite, React Router, Axios, Recharts                        |
| Base de données | SQLite en local, PostgreSQL en ligne                              |
| Hébergement     | Render (API), Vercel (interface)                                  |

## Installation en local

Commandes pour Windows (PowerShell).

```powershell
git clone https://github.com/abdoulridwan2-commits/gestion-stock.git
cd gestion-stock
```

### Backend

```powershell
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend (dans un second terminal)

```powershell
cd frontend
npm install
npm run dev
```

Ouvrir ensuite http://localhost:5173.

## Principales routes de l'API

| Route                       | Rôle                                 |
| --------------------------- | ------------------------------------ |
| `POST /api/inscription/`    | Créer un compte                      |
| `POST /api/connexion/`      | Obtenir un token                     |
| `/api/produits/`            | Gérer les produits                   |
| `/api/mouvements/`          | Lister et enregistrer les mouvements |
| `GET /api/tableau-de-bord/` | Indicateurs du tableau de bord       |

## Auteur

Abdoulaye Ridwan et je continu d'amèlioré le projet
