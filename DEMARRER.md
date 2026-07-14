# FitPro — Comment démarrer

## 1. Application web (sans Python)
Double-clique sur `index.html` → ouvre directement dans le navigateur.
Les comptes sont sauvegardés en mémoire (session uniquement).

---

## 2. Backend Flask (comptes persistants en base de données)

```bash
cd backend
pip install -r requirements.txt
python app.py
```
→ API disponible sur http://localhost:5000

L'application web détecte automatiquement Flask et l'utilise si il tourne.

### Endpoints disponibles
| Méthode | URL             | Description              |
|---------|-----------------|--------------------------|
| POST    | /api/register   | Créer un compte          |
| POST    | /api/login      | Se connecter             |
| POST    | /api/logout     | Se déconnecter           |
| GET     | /api/me         | Profil de l'utilisateur  |
| POST    | /api/profile    | Sauvegarder le profil    |
| POST    | /api/stats      | Calculer BMR/TDEE/macros |
| GET     | /api/users      | Liste des utilisateurs   |

---

## 3. Générateur en ligne de commande (CLI)

```bash
cd cli
pip install colorama
python generate.py
```
→ Questions interactives → affiche le programme + plan alimentaire
→ Propose l'export PDF à la fin

---

## 4. Export PDF seul

```bash
cd cli
pip install fpdf2
python export_pdf.py
```
→ Génère un PDF complet avec programme + nutrition + conseils

---

## Structure des fichiers

```
fitpro/
├── index.html          ← App web principale
├── css/style.css       ← Styles
├── js/
│   ├── data.js         ← Données exercices & repas
│   ├── auth.js         ← Auth (API Flask ou mémoire)
│   ├── form.js         ← Formulaire & calculs
│   └── result.js       ← Affichage programme
├── backend/
│   ├── app.py          ← Serveur Flask
│   ├── database.py     ← SQLite
│   ├── requirements.txt
│   └── fitpro.db       ← Créé automatiquement
└── cli/
    ├── generate.py     ← CLI interactif
    └── export_pdf.py   ← Export PDF
```
