# Plan : Architecture TodoList TypeScript + Express + MySQL (MVC)

**TL;DR**  
Votre projet utilise une architecture **monorepo MVC** avec les fichiers de configuration (`package.json`, `tsconfig.json`, `.env`) à la **racine**, et le code source organisé dans le dossier `app/`. Express sert l'API backend et les fichiers statiques frontend. Les fichiers TypeScript sont compilés en JavaScript dans `app/dist/`. Structure moderne et facile à scaler.

---

## Structure de dossiers

```
firstTypescriptProject/
├── app/                       # Monolithe (serveur + frontend)
│   ├── src/
│   │   ├── server.ts          # Point d'entrée
│   │   ├── config/
│   │   │   └── db.ts          # Connexion MySQL
│   │   ├── routes/
│   │   │   └── todoRoutes.ts  # Routes API
│   │   ├── controllers/
│   │   │   └── todoController.ts
│   │   ├── models/
│   │   │   └── todoModel.ts
│   │   ├── types/
│   │   │   └── todo.ts
│   │   └── utils/
│   │       └── helpers.ts
│   │
│   ├── public/                # Fichiers statiques
│   │   ├── index.html
│   │   ├── styles.css
│   │   └── app.ts
│   │
│   └── dist/                  # Compilation TypeScript (généré)
│
├── database/
│   └── init.sql               # Script création BD
│
├── docs/
│   └── plan_dev.md
│
├── package.json               # Config racine
├── tsconfig.json              # Config TypeScript à la racine
├── .env                       # Variables d'environnement
├── .gitignore
└── README.md
```

---

## Architecture MVC expliquée

```
┌─────────────────────────────────────────────────────────────┐
│                          Browser                             │
│  (index.html + app.ts compilé en app.js)                   │
└──────────────────────────┬──────────────────────────────────┘
                            │
                      Fetch HTTP
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│                    Express Server                             │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Controller (todoController.ts)                       │   │
│  │ - Valide les requêtes                               │   │
│  │ - Appelle le Model                                  │   │
│  │ - Envoie les réponses HTTP                          │   │
│  └──────────────────┬───────────────────────────────────┘   │
│                     │                                         │
│  ┌──────────────────▼───────────────────────────────────┐   │
│  │ Model (todoModel.ts)                                │   │
│  │ - Exécute les requêtes SQL                          │   │
│  │ - Gère l'accès aux données                          │   │
│  └──────────────────┬───────────────────────────────────┘   │
└──────────────────────────┬──────────────────────────────────┘
                            │
                      MySQL Query
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│                    MySQL Database                             │
│                     (todo_database)                          │
└──────────────────────────────────────────────────────────────┘
```

---

## Flux de requête détaillé

**Exemple : Ajouter une tâche**

1. **Frontend (app.ts)** : L'utilisateur clique sur "Ajouter" 
2. **Fetch POST** : `POST /api/todos { titre, description }`
3. **Route (todoRoutes.ts)** : Reçoit et oriente vers le controller
4. **Controller (todoController.ts)** : Valide les données, appelle le model
5. **Model (todoModel.ts)** : Exécute `INSERT INTO todos ...`
6. **MySQL** : Insère la ligne
7. **Response** : Status 201 + ID du nouveau todo
8. **Frontend** : Recharge la liste, affiche le nouveau todo

---

## Routes API à implémenter

| Méthode | URL | Contrôleur | Action |
|---------|-----|-----------|--------|
| **GET** | `/api/todos` | `getAllTodos` | Récupère toutes les tâches |
| **GET** | `/api/todos/:id` | `getTodoById` | Récupère une tâche par ID |
| **POST** | `/api/todos` | `createTodo` | Crée une nouvelle tâche |
| **PUT** | `/api/todos/:id` | `updateTodo` | Modifie une tâche |
| **DELETE** | `/api/todos/:id` | `deleteTodo` | Supprime une tâche |

---

## Dépendances npm

```json
{
  "dependencies": {
    "express": "^4.18.2",      // Framework web
    "mysql2": "^3.18.2",       // Client MySQL
    "cors": "^2.8.6",          // Autoriser les requêtes cross-origin
    "dotenv": "^16.6.1"        // Charger les variables d'environnement
  },
  "devDependencies": {
    "typescript": "^5.9.3",    // Compilateur TypeScript
    "@types/express": "^4.17.21",   // Types pour Express
    "@types/node": "^20.10.0",      // Types pour Node.js
    "@types/cors": "^2.8.17"        // Types pour cors
  }
}
```

---

## Variables d'environnement (.env)

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=todo_database
PORT=3000
```

---

## Commandes npm

```bash
# Installer les dépendances
npm install

# Compiler TypeScript (une fois)
npm run build
# Génère: app/dist/server.js et app/dist/**/*.js

# Lancer le serveur compilé
npm start

# Mode développement (compile en watch mode)
npm run dev:build

# Mode dev avec rechargement serveur
npm run dev
```

**Note :** Le `tsconfig.json` à la racine pointe vers :
- Input: `app/src/**/*.ts`
- Output: `app/dist/`

---

## Structure après compilation

Après `npm run build`, voici l'arborescence :

```
app/
├── src/                   # TypeScript source (ne s'exécute pas)
├── public/                # Assets statiques (images, CSS)
└── dist/
    ├── server.js
    ├── config/
    ├── routes/
    ├── controllers/
    ├── models/
    ├── types/
    └── utils/
```

Le serveur express exécute `dist/server.js` qui :
1. Démarre sur le port 3000
2. Sert les assets de `public/`
3. Route les requêtes `/api/*` vers les contrôleurs

---

### Type Principal (types/todo.ts)
```typescript
interface Todo {
  id: number;
  titre: string;
  description: string;
  created_at?: Date;
  updated_at?: Date;
}

type CreateTodoDTO = Omit<Todo, 'id' | 'created_at' | 'updated_at'>;
type UpdateTodoDTO = Partial<CreateTodoDTO>;
```

---

## Points clés de cette architecture

✅ **Un seul bundle** - Pas de séparation frontend/backend compliquée  
✅ **Simple et lisible** - Structure MVC classique et facile à comprendre  
✅ **TypeScript partout** - Types définis au même endroit  
✅ **Facile à déboguer** - Un seul serveur = moins de points d'échec  
✅ **Scalable** - Quand vous grandirez, vous pourrez séparer frontend et backend  

---

## Décisions architecturales

| Décision | Raison |
|----------|--------|
| **Monorepo avec config à la racine** | Les dépendances et config au même niveau que le code source |
| **Source dans `app/src`** | Séparation claire entre code source et assets |
| **MVC classique** | Architecture standard et facile à apprendre |
| **mysql2 natif** | Vous apprenez SQL sans abstraction ORM |
| **Express minimaliste** | Léger et flexible |
| **Fichiers statiques via Express** | Pas de bundler complexe (Webpack, Vite) |

---

## Prochaines étapes pour implémenter

1. **Créer la base de données**
   - Exécuter [database/init.sql](../database/init.sql) dans MySQL Workbench

2. **Installer les dépendances** (à la racine)
   ```bash
   npm install
   ```

3. **Compiler TypeScript**
   ```bash
   npm run build
   ```

4. **Lancer le serveur**
   ```bash
   npm start
   ```

5. **Mode développement** (compile et relance auto)
   ```bash
   npm run dev
   ```

6. **Tester dans le navigateur**
   - Allez à `http://localhost:3000`
   - La page devrait charger et afficher la TodoList

---

## Points d'extension futures

- ✨ Ajouter des tests unitaires (Jest)
- ✨ Ajouter une authentification (JWT, sessions)
- ✨ Ajouter de la validation de données (Joi, Zod)
- ✨ Utiliser un ORM (Prisma, TypeORM)
- ✨ Ajouter un logger (Winston, Pino)
- ✨ Ajouter Docker pour containerizer l'app
