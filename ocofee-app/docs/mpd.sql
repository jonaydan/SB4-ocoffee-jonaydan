-- Création de la table Pays
CREATE TABLE Pays (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(50) NOT NULL
);

-- Création de la table Caractéristique
CREATE TABLE Caractéristique (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(50) NOT NULL
);

-- Création de la table Café
CREATE TABLE Cafe (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  description TEXT,
  prix DECIMAL(6,2) NOT NULL,
  image VARCHAR(100),
  disponible BOOLEAN DEFAULT TRUE,
  id_pays INT,
  FOREIGN KEY (id_pays) REFERENCES Pays(id)
);

-- Création de la table de liaison Café_Caractéristique
CREATE TABLE Cafe_Caracteristique (
  id_café INT,
  id_caracteristique INT,
  PRIMARY KEY (id_café, id_caracteristique),
  FOREIGN KEY (id_café) REFERENCES Cafe(id),
  FOREIGN KEY (id_caracteristique) REFERENCES Caractéristique(id)
);
