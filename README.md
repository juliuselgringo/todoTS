# Etape d'initialisation d'un projet Typescript

## Initialisation du projet création de package.json
````
npm init -y 
````

## installation typescript dans le projet
````
npm install typescript --save-dev
````

## Création des dossiers et fichiers de départ

- créer un dossier **src** et y mettre le fichier **app.ts**
- créer un dossier **dist** et d'un fichier **app.js**
- créer un fichier **tsconfig.json**

````
npx tsc // pour compiler
````

ou

````
npx tsc --watch // pour auto compiler à chaque changement
````