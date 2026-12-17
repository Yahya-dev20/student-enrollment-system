# Système de gestion des inscriptions universitaires

Application web de démonstration permettant de gérer les étudiants, les cours et les inscriptions universitaires. Le projet associe une interface React à un backend Java/Spring Boot organisé en microservices, derrière une API Gateway.

> Projet pédagogique conçu pour illustrer une architecture distribuée et les règles métier d'un processus d'inscription. Les bases de données configurées par défaut sont en mémoire et leurs données sont perdues à l'arrêt des services.

## Fonctionnalités

### Étudiants

- Ajouter un étudiant avec son CNIE, son prénom, son nom et son adresse e-mail.
- Consulter la liste des étudiants et retrouver un étudiant par identifiant ou CNIE.
- Supprimer un étudiant.
- CNIE unique en base de données.

### Cours

- Créer un cours avec un titre, une description et un nombre de crédits.
- Consulter les cours et en retrouver un par identifiant.
- Supprimer un cours.

### Inscriptions

- Inscrire un étudiant à un cours à partir de son CNIE et de l'identifiant du cours.
- Vérifier que l'étudiant et le cours existent.
- Refuser les inscriptions en double et limiter chaque cours à trois étudiants.
- Consulter les inscriptions d'un étudiant à partir de son CNIE.
- Annuler une inscription pendant les 24 heures qui suivent sa création ; l'interface indique si elle est encore annulable.

### Interface web

- Pages dédiées à l'accueil, aux étudiants, aux cours et aux inscriptions.
- Formulaires avec contrôles de champs, états de chargement, notifications de succès ou d'erreur et confirmation avant suppression.
- Tableau de bord des inscriptions par CNIE.

## Architecture

```text
Frontend React (http://localhost:5173)
            |
            v
API Gateway (http://localhost:8080)
     |             |                |
     v             v                v
Student Service  Course Service  Enrollment Service
  :8081             :8082             :8083
     H2                H2          H2 + appels HTTP
```

- **Frontend** : React 19, Vite, React Router, Axios et Lucide.
- **API Gateway** : Spring Cloud Gateway ; route `/api/students/**` vers le service étudiant, `/api/courses/**` vers le service cours et `/api/enrollments/**` vers le service inscription.
- **Student Service** : Spring Boot, Spring Web, Spring Data JPA et H2.
- **Course Service** : Spring Boot, Spring Web, Spring Data JPA et H2.
- **Enrollment Service** : Spring Boot, Spring Web, Spring Data JPA, WebClient et H2. Il récupère les étudiants et les cours depuis les services correspondants.
- **Java** : les modules déclarent Spring Boot 3.2.0 ; la configuration Spring Cloud utilise la ligne 2023.0.0.
- **Données** : chaque service métier possède sa base H2 en mémoire (`create-drop`). La console H2 est activée sur le chemin `/h2-console` de chaque service.

## Prérequis

- JDK 17 ou version compatible avec Spring Boot 3.2.
- Maven installé (`mvn`) ; chaque service contient son propre `pom.xml`.
- Node.js et npm, versions compatibles avec Vite 8.
- Ports disponibles : `5173`, `8080`, `8081`, `8082` et `8083`.

## Lancement en local

Les chemins ci-dessous sont relatifs à la racine du dépôt. Ouvrir un terminal par service et lancer les commandes dans cet ordre pour que la Gateway et le service d'inscription puissent joindre leurs dépendances.

### 1. Service étudiant

```bash
cd student-service
mvn spring-boot:run
```

### 2. Service cours

```bash
cd course-service
mvn spring-boot:run
```

### 3. Service d'inscription

```bash
cd enrollment-service
mvn spring-boot:run
```

### 4. API Gateway

```bash
cd api-gateway
mvn spring-boot:run
```

### 5. Frontend

```bash
cd frontend
npm install
npm run dev
```

Ouvrir ensuite [http://localhost:5173](http://localhost:5173). Le frontend appelle la Gateway sur `http://localhost:8080`. Les services sont configurés par défaut sur `8081` (étudiants), `8082` (cours) et `8083` (inscriptions). Les URL de Gateway, les adresses interservices et les ports sont définis dans les fichiers de configuration de chaque module.

## API REST

Toutes les routes ci-dessous sont exposées à travers la Gateway sur `http://localhost:8080`. Les exemples de corps sont au format JSON.

### Étudiants — `/api/students`

| Méthode | Route | Description |
| --- | --- | --- |
| `GET` | `/api/students` | Lister les étudiants |
| `GET` | `/api/students/{id}` | Consulter un étudiant par identifiant |
| `GET` | `/api/students/cnie/{cnie}` | Rechercher par CNIE |
| `POST` | `/api/students` | Créer un étudiant |
| `DELETE` | `/api/students/{id}` | Supprimer un étudiant |

Exemple de création :

```json
{
  "cnie": "CD2387",
  "firstName": "Ahmed",
  "lastName": "Benali",
  "email": "ahmed@example.com"
}
```

### Cours — `/api/courses`

| Méthode | Route | Description |
| --- | --- | --- |
| `GET` | `/api/courses` | Lister les cours |
| `GET` | `/api/courses/{id}` | Consulter un cours par identifiant |
| `POST` | `/api/courses` | Créer un cours |
| `DELETE` | `/api/courses/{id}` | Supprimer un cours |

Exemple de création :

```json
{
  "title": "Spring Framework",
  "description": "Introduction au développement avec Spring",
  "credits": 3
}
```

### Inscriptions — `/api/enrollments`

| Méthode | Route | Description |
| --- | --- | --- |
| `GET` | `/api/enrollments` | Lister toutes les inscriptions |
| `POST` | `/api/enrollments/enroll` | Inscrire un étudiant à un cours |
| `GET` | `/api/enrollments/my-enrollments/{cnie}` | Consulter les inscriptions par CNIE |
| `DELETE` | `/api/enrollments/{id}` | Annuler une inscription dans le délai autorisé |

Exemple d'inscription :

```json
{
  "cnie": "CD2387",
  "courseId": 1
}
```

## Préparer une démonstration d'entretien

### Déroulé en 3 à 5 minutes

1. Présenter le besoin : centraliser les étudiants, les cours et le suivi des inscriptions.
2. Montrer la séparation frontend, Gateway et services métier, puis expliquer la responsabilité de chacun.
3. Créer un étudiant et un cours, puis effectuer une inscription depuis l'interface.
4. Illustrer les règles métier : étudiant et cours obligatoires, trois places par cours, blocage des doublons et fenêtre d'annulation de 24 heures.
5. Rechercher les inscriptions par CNIE et montrer la réponse agrégée avec le nom du cours et l'état annulable.

### Exemple de présentation orale

> « J'ai réalisé une application de gestion des inscriptions universitaires. Le frontend React communique avec une API Gateway Spring Cloud, qui distribue les requêtes vers trois microservices : étudiants, cours et inscriptions. Le service d'inscription interroge les deux autres services pour vérifier l'identité de l'étudiant et l'existence du cours. J'ai implémenté des règles métier de capacité, d'anti-doublon et de délai d'annulation, ainsi qu'une interface de consultation par CNIE. Ce projet m'a permis de travailler sur les API REST, la séparation des responsabilités entre services, les échanges interservices et l'intégration frontend/backend. »

### Points techniques à savoir expliquer

- **Pourquoi une API Gateway ?** Fournir un point d'entrée unique au frontend et router les requêtes vers le service concerné.
- **Pourquoi des microservices ?** Séparer les domaines étudiants, cours et inscriptions en composants aux responsabilités distinctes.
- **Comment une inscription est-elle validée ?** Le service d'inscription normalise le CNIE, récupère l'étudiant et le cours, contrôle la capacité et l'absence de doublon, puis persiste l'inscription.
- **Comment la période d'annulation fonctionne-t-elle ?** La date de création est conservée ; le backend calcule l'échéance de 24 heures et refuse les suppressions après celle-ci.
- **Comment sont gérés les échanges ?** Le service d'inscription utilise des clients HTTP (`WebClient`) vers les services étudiant et cours.

## Limites et pistes d'évolution

- Remplacer H2 en mémoire par une base persistante, par exemple PostgreSQL, et ajouter des migrations de schéma.
- Ajouter Docker Compose pour démarrer facilement la Gateway et les services.
- Ajouter des tests unitaires, d'intégration et de contrat pour les règles métier et les API.
- Externaliser les URL des services et l'adresse de l'API dans une configuration par environnement.
- Renforcer la validation des entrées, la gestion typée des erreurs, la sécurité et l'observabilité.
- Évaluer la concurrence lors des dernières places d'un cours : le contrôle actuel du nombre d'inscrits est effectué avant la sauvegarde et n'inclut pas de mécanisme dédié de réservation atomique.

## Commandes frontend utiles

```bash
npm run dev      # lancer le serveur de développement
npm run build    # générer le build de production
npm run preview  # prévisualiser le build
npm run lint     # lancer ESLint
```

## Licence

Aucune licence n'est déclarée dans le dépôt à ce jour. Contactez l'auteur avant toute réutilisation ou redistribution si les conditions de licence ne sont pas définies.
