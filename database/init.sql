-- ============================================
-- Initialisation de la base de données TodoList
-- ============================================

-- Supprimer la base existante pour réinitialiser rapidement pendant le dev
DROP DATABASE IF EXISTS todo_database;

-- Créer la base de données
CREATE DATABASE todo_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Utiliser la base de données
USE todo_database;

-- Créer la table todos
CREATE TABLE todos (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT 'Identifiant unique',
  titre VARCHAR(255) NOT NULL COMMENT 'Titre de la tâche',
  description TEXT COMMENT 'Description détaillée de la tâche',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Date de création',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Date de dernière modification'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Table des tâches de la todolist';

-- Index sur le titre pour les recherches
CREATE INDEX idx_titre ON todos(titre);

-- Données de test (optionnel)
INSERT INTO todos (titre, description) VALUES
('Apprendre TypeScript', 'Comprendre les types, les interfaces et les décorateurs'),
('Configurer Express', 'Mettre en place un serveur Express avec les routes'),
('Intégrer MySQL', 'Connecter la base de données MySQL au backend');

-- Afficher les tâches créées
SELECT * FROM todos;
