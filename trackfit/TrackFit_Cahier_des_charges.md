# Cahier des charges — TrackFit
### Application mobile de suivi sportif communautaire

**Auteur :** Mory Coulibaly
**Date :** Juillet 2026
**Version :** 1.0

---

## 1. Contexte et objectifs

### 1.1 Contexte
Ce projet s'inscrit dans une démarche de consolidation des compétences en développement mobile (React Native), dans la continuité des projets déjà réalisés (Canopée, Freeads, portfolios). L'objectif n'est pas de lancer un produit commercial, mais de construire une application mobile complète, du cahier des charges jusqu'au déploiement, en touchant des briques techniques peu explorées jusqu'ici : offline-first, notifications push, accès caméra/géolocalisation, animations natives.

### 1.2 Objectifs pédagogiques
- Maîtriser la navigation complexe (stack + tabs + drawer) avec React Navigation
- Implémenter une architecture offline-first robuste
- Intégrer des APIs natives du téléphone (caméra, notifications, géolocalisation)
- Structurer un state management propre (Zustand) à l'échelle d'une vraie app
- Réutiliser et adapter les patterns déjà éprouvés (séparation logique métier / composant, hooks type `useX`)
- Livrer un produit testé et déployable (build Expo / TestFlight / APK)

### 1.3 Objectif produit
Permettre à un utilisateur de créer et suivre ses séances de sport, visualiser sa progression dans le temps, et se motiver via des défis partagés avec des amis — même dans un contexte de connexion réseau instable.

---

## 2. Périmètre du projet

### 2.1 Ce qui est inclus (in scope)
- Application mobile iOS/Android via Expo
- Backend API (réutilisation/adaptation du backend NestJS + PostgreSQL)
- Gestion de compte, séances, progression, défis entre amis

### 2.2 Ce qui est exclu (out of scope pour la v1)
- Paiement ou fonctionnalités premium
- Coach IA ou recommandations automatiques de programme
- Intégration avec des montres connectées (Apple Watch, Garmin...)
- Version web

---

## 3. Utilisateurs cibles et cas d'usage

### 3.1 Persona principal
Jeune actif ou étudiant souhaitant structurer sa pratique sportive personnelle (course, musculation, cardio) et rester motivé grâce à l'aspect communautaire.

### 3.2 Cas d'usage principaux
1. En tant qu'utilisateur, je m'inscris et me connecte pour accéder à mon espace personnel
2. En tant qu'utilisateur, je crée une séance (type, durée, exercices, notes)
3. En tant qu'utilisateur, je consulte l'historique de mes séances et ma progression
4. En tant qu'utilisateur, je crée une séance même sans connexion, et elle se synchronise automatiquement plus tard
5. En tant qu'utilisateur, je reçois une notification de rappel pour ma prochaine séance
6. En tant qu'utilisateur, j'ajoute une photo de progression à une séance
7. En tant qu'utilisateur, je crée ou rejoins un défi avec des amis et je suis le classement
8. En tant qu'utilisateur, je bascule entre mode clair et mode sombre

---

## 4. Spécifications fonctionnelles par palier

### Palier 1 — MVP (fondations)
| Fonctionnalité | Détail |
|---|---|
| Inscription / Connexion | Email + mot de passe, JWT access/refresh, stockage sécurisé via `expo-secure-store` |
| Navigation | Stack (auth) + Tabs (Accueil, Séances, Profil) |
| CRUD Séances | Créer, lister, modifier, supprimer une séance (type, durée, date, notes) |
| Profil utilisateur | Voir/modifier ses infos de base |
| Validation formulaires | React Hook Form + Zod |

**Critère de sortie du palier :** un utilisateur peut s'inscrire, se connecter, et gérer ses séances en ligne uniquement.

### Palier 2 — Fonctionnalités mobiles natives
| Fonctionnalité | Détail |
|---|---|
| Mode offline-first | Séances créées hors-ligne stockées via AsyncStorage, file de synchronisation au retour réseau |
| Notifications push | Rappel de séance programmée, notification de défi (Expo Notifications) |
| Caméra / Galerie | Ajout d'une photo de progression à une séance (expo-image-picker) |
| Géolocalisation (optionnel) | Tracking d'un parcours de course avec react-native-maps |

**Critère de sortie du palier :** l'app reste utilisable sans réseau et se synchronise sans perte de données.

### Palier 3 — Polish et différenciation
| Fonctionnalité | Détail |
|---|---|
| Défis entre amis | Créer/rejoindre un défi (ex : nombre de séances sur 30 jours), classement en temps réel |
| State management | Migration vers Zustand pour l'état global (utilisateur, séances, défis) |
| Animations | Transitions d'écran et feedback tactile avec Reanimated |
| Dark mode | Persisté via AsyncStorage |
| Tests | Jest + React Native Testing Library sur les hooks critiques (`useWorkouts`, `useSync`) |

**Critère de sortie du palier :** l'app est fluide, testée, et propose une expérience différenciante.

---

## 5. Spécifications techniques

### 5.1 Stack technique
| Couche | Technologie |
|---|---|
| Mobile | React Native (Expo) + TypeScript |
| State management | Zustand |
| Formulaires | React Hook Form + Zod |
| Stockage local | AsyncStorage + expo-secure-store |
| Navigation | React Navigation (stack, tabs, drawer) |
| Backend | NestJS + PostgreSQL |
| Auth | JWT (access + refresh token) |
| Notifications | Expo Notifications |
| Tests | Jest + React Native Testing Library |

### 5.2 Architecture applicative
- Séparation stricte logique métier / UI : toute la logique d'appel API et de synchronisation vit dans des hooks dédiés (`useWorkouts`, `useAuth`, `useSync`, `useChallenges`)
- Les composants ne consomment que l'état exposé par les hooks (même principe que sur Canopée avec `useReservations`)
- Couche d'accès réseau centralisée (client API avec intercepteur pour le refresh token automatique)

### 5.3 Modèle de données (aperçu)
**User** : id, email, password_hash, nom, avatar_url, created_at
**Workout** (Séance) : id, user_id, type, durée, date, notes, photo_url, synced (bool), created_offline_at
**Challenge** (Défi) : id, nom, créateur_id, date_début, date_fin, objectif
**ChallengeParticipant** : id, challenge_id, user_id, progression

### 5.4 Gestion de la synchronisation offline
1. Toute action créée hors-ligne est stockée localement avec un statut `pending`
2. Un service de synchronisation détecte le retour de connexion (`NetInfo`)
3. Les éléments `pending` sont envoyés au backend dans l'ordre de création
4. En cas de conflit (ex: séance modifiée sur deux appareils), stratégie "dernière modification gagne" pour la v1

---

## 6. Contraintes et exigences non-fonctionnelles

- **Performance** : temps de chargement de l'écran d'accueil < 2s
- **Compatibilité** : Android 10+ et iOS 15+
- **Sécurité** : tokens stockés de façon chiffrée, jamais en clair dans AsyncStorage
- **Accessibilité** : contrastes suffisants en mode sombre et clair
- **Réseau instable** : aucune perte de données en cas de coupure réseau

---

## 7. Planning indicatif

| Semaine | Objectif |
|---|---|
| 1 | Setup projet, auth, navigation de base |
| 2 | CRUD séances en ligne (Palier 1 complet) |
| 3 | Mode offline-first + synchronisation |
| 4 | Notifications push + caméra |
| 5 | Défis entre amis + migration Zustand |
| 6 | Animations, dark mode, tests, polish final |

---

## 8. Critères de succès du projet

- [ ] Un utilisateur peut créer un compte et se connecter de façon sécurisée
- [ ] Les séances créées hors-ligne se synchronisent sans perte quand la connexion revient
- [ ] Les notifications de rappel fonctionnent sur un appareil réel
- [ ] Le classement d'un défi se met à jour correctement entre plusieurs comptes
- [ ] Au moins 3 hooks critiques sont couverts par des tests
- [ ] L'app est buildable et installable (APK ou TestFlight)

---

## 9. Pistes d'évolution (hors v1)

- Intégration montres connectées
- Programmes d'entraînement personnalisés
- Statistiques avancées (graphiques de progression)
- Version premium avec coaching
