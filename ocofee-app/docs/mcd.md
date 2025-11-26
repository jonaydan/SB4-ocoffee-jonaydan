# MCD - O'Coffee

## Entités
- **Café** (id, nom, description, prix, image, disponible, id_pays, id_caractéristique)
- **Pays** (id, nom)
- **Caractéristique** (id, nom)

## Relations
- Café → Pays : **1:N** (Un café a un pays, un pays a plusieurs cafés)
- Café ↔ Caractéristique : **N:M** (nécessite une table de liaison)
