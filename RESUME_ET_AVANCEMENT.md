# AssurFlow — Résumé du document fonctionnel & État d'avancement du projet

- **Projet :** AssurFlow (`Plateforme-AssurFlow`)
- **Secteur :** InsurTech — SaaS B2B (Afrique francophone / Dakar, Sénégal)
- **Document de référence :** `_ Document de conception fonctionnelle préliminaire.md`
- **Date du récapitulatif :** 14/12/2026
- **État global :** Prototype fonctionnel Next.js 16 très avancé côté interface utilisateur (dépassant largement le périmètre MVP initial), avec authentification Firebase Auth opérationnelle. La persistance métier repose encore sur le stockage local navigateur (`localStorage`) et des jeux de données de démonstration : l'isolation multi-tenant côté base de données et la validation marché auprès des courtiers restent à finaliser avant la mise en production commerciale.

---

## 1. Résumé du document de conception fonctionnelle préliminaire

### 1.1. Vision et positionnement

AssurFlow vise à simplifier la gestion quotidienne des **courtiers indépendants**, **petits cabinets de courtage** et **agences d'assurance** à Dakar (Sénégal), confrontés à la dispersion de leurs informations entre Excel, WhatsApp, e-mails et dossiers papier (perte de temps à retrouver un client, oubli d'échéances, archivage fragile, manque de visibilité sur le portefeuille).

Face aux plateformes concurrentes plus lourdes (comme KourtiQ), AssurFlow mise sur :
- une **prise en main simple et intuitive** sans formation complexe ;
- une expérience adaptée aux **petites structures** (ordinateur et smartphone) ;
- la **centralisation des données essentielles** ;
- l'**adaptation aux usages locaux** (relances WhatsApp, montants en FCFA, marché dakarois) ;
- des **coûts maîtrisés** et un accompagnement de proximité.

### 1.2. Profils utilisateurs cibles

| Profil | Rôle dans la structure | Besoin principal | Fréquence d'usage |
| :--- | :--- | :--- | :--- |
| **Courtier indépendant** | Exerce seul ou en très petite équipe ; gère clients, contrats, renouvellements et compagnies | Gérer seul son portefeuille depuis un espace unique | Quotidienne |
| **Responsable de cabinet** | Supervise plusieurs collaborateurs et un portefeuille partagé | Centraliser les données, répartir les tâches et piloter l'activité | Quotidienne |
| **Assistant / collaborateur administratif** | Saisit les fiches, met à jour les contrats, prépare les dossiers et relances | Retrouver rapidement les pièces et savoir quels dossiers traiter | Quotidienne |

### 1.3. Parcours utilisateurs et périmètre MVP préliminaire

Le document décrit **5 parcours cibles** :
1. **Inscription et prise en main** (découverte, création de compte, paramétrage du cabinet, accès au tableau de bord).
2. **Enregistrement d'un client** (création et consultation d'une fiche assuré centralisée).
3. **Enregistrement d'un contrat** (association au client, compagnie, branche, n° de police, dates d'effet/échéance, prime).
4. **Suivi des échéances** (repérage à J-30 / J-15 / J-7, préparation de relance WhatsApp et mise à jour du statut).
5. **Consultation du tableau de bord** (synthèse clients, contrats actifs, expirations proches et accès direct aux priorités).

Le **MVP initial proposé** se concentre sur **5 blocs essentiels** :
1. Authentification et gestion de l'espace professionnel ;
2. Gestion des clients ;
3. Gestion des contrats ;
4. Suivi des échéances et alertes (avec lien WhatsApp prérempli sans API WhatsApp Business payante au lancement) ;
5. Tableau de bord.

Les modules *Gestion documentaire*, *Sinistres*, *Gestion financière* et *Gestion avancée d'équipe* étaient initialement identifiés comme secondaires ou à confirmer selon l'étude de marché.

### 1.4. Règles transversales, modèle économique et validation marché

- **Exigences transversales :** séparation stricte des données par cabinet (multi-tenant), contrôle d'accès, traçabilité des modifications, sauvegardes régulières, interface 100 % en français utilisable sur desktop et mobile, conformité aux obligations sénégalaises sur les données personnelles.
- **Modèle économique envisagé :** abonnement SaaS mensuel (comparaison entre tarification **par utilisateur** vs **par cabinet**), avec 3 paliers indicatifs à tester :
  - Offre Essentielle : `10 000 FCFA / mois`
  - Offre Professionnelle : `20 000 à 25 000 FCFA / mois`
  - Offre Cabinet : à partir de `35 000 FCFA / mois`
- **KPIs économiques à suivre :** cabinets abonnés, MRR, CAC, coûts d'hébergement/maintenance, taux de résiliation (churn), taux de conversion essai → payant, revenu moyen par cabinet.
- **Validation terrain & feuille de route (6 étapes) :**
  1. Validation du besoin (questionnaire diffusé + entretiens individuels à Dakar sur 9 hypothèses clés) ;
  2. Analyse concurrentielle approfondie (KourtiQ et alternatives) ;
  3. Validation du périmètre MVP ;
  4. Conception fonctionnelle détaillée ;
  5. Validation économique ;
  6. Développement.

---

## 2. Récapitulatif de l'avancement du projet (`Plateforme-AssurFlow`)

Alors que le document préliminaire prévoyait d'attendre la fin de l'étude marché pour démarrer le code, un **prototype applicatif complet** a déjà été développé et intégré sur une stack **Next.js 16 / React 19 / TypeScript**.

### 2.1. Avancement par User Story du document préliminaire (`US-01` à `US-11`)

| ID | User Story | Statut | Implémentation actuelle dans le dépôt | Écarts / Reste à faire |
| :--- | :--- | :--- | :--- | :--- |
| **US-01** | Création d'un compte | **Implémenté (Firebase Auth)** | Inscription e-mail/mot de passe + Google OAuth dans `components/assurflow/pages/login-page.tsx`, `app/(auth)/register/page.tsx` et `lib/assurflow/firebase-auth.ts`. | Créer un vrai enregistrement de cabinet (`cabinetId`) côté base de données à l'inscription. |
| **US-02** | Connexion sécurisée | **Implémenté (Firebase Auth)** | Connexion e-mail/mot de passe, Google popup, réinitialisation mot de passe (`app/(auth)/forget-password/page.tsx`) et écoute `onAuthStateChanged` dans `components/assurflow/app-context.tsx`. | Assurer l'isolation stricte des données par cabinet côté backend (règles/requêtes multi-tenant). |
| **US-03** | Ajouter un client | **Implémenté (prototype local)** | Formulaire complet (`Particulier` / `Entreprise`, coordonnées, notes) et historique initial dans `components/assurflow/pages/add-client-page.tsx` et `app-context.tsx`. | Persister en base de données distante (actuellement dans `localStorage`). |
| **US-04** | Rechercher un client | **Implémenté (prototype local)** | Recherche instantanée par nom/téléphone et filtre par type dans `components/assurflow/pages/clients-list-page.tsx` + recherche globale dans `app-shell.tsx`. | Brancher sur requêtes serveur / indexées quand la base sera active. |
| **US-05** | Modifier un client | **Implémenté (prototype local)** | Édition directe depuis la liste (`clients-list-page.tsx`) et depuis la fiche client (`client-detail-page.tsx`). | Journaliser les modifications côté serveur. |
| **US-06** | Ajouter un contrat | **Implémenté (prototype local)** | Création liée à un client, compagnie, type, dates, calculs financiers (`Prime HT`, `Accessoires`, `TTC`, `Commission`, mode d'émission) via `add-contract-page.tsx` et `lib/assurflow/contract-financials.ts`. | Persister côté serveur et renforcer le contrôle strict `endDate > startDate` en base. |
| **US-07** | Consulter les contrats | **Implémenté (prototype local)** | Liste filtrable par statut, compagnie et branche dans `contracts-list-page.tsx` avec calcul dynamique des jours restants et statuts (`resolveContractStatus`). | Ajout/persistance serveur ; fiche dédiée contrat encore regroupée dans les vues liste/client. |
| **US-08** | Identifier les contrats proches de l'expiration | **Implémenté (prototype local)** | Vue dédiée `components/assurflow/pages/renewals-page.tsx` avec filtres (`J-3`, `J-7`, `J-30`, `J-60`, `Expirés`), compteurs et tri par `daysRemaining`. | Remplacer la date figée `formatToday() = '02/12/2026'` par la date réelle dynamique. |
| **US-09** | Recevoir des alertes d'échéances | **Partiel** | Badges d'échéance, indicateurs dashboard et cloche de notifications dans `app-shell.tsx` (données statiques/seed). | Implémenter un vrai moteur de génération d'alertes dédupliquées (cron/worker) selon J-30 / J-15 / J-7. |
| **US-10** | Préparer une relance WhatsApp | **Implémenté (prototype local)** | Générateur de message prérempli éditable + ouverture directe via `https://wa.me/...` + suivi du statut (`À relancer`, `Relancé`, etc.) dans `renewals-page.tsx`. | Conserver l'approche lien WhatsApp sans surcoût API au lancement (conforme au document). |
| **US-11** | Consulter une synthèse de l'activité | **Implémenté (prototype local)** | Tableau de bord complet (`dashboard-page.tsx`) : KPIs clients, contrats actifs, échéances 30j/7j, sinistres en cours, fil d'activité et raccourcis. | Brancher sur données réelles du cabinet et date système courante. |

### 2.2. Fonctionnalités avancées déjà réalisées au-delà du MVP initial

Plusieurs modules classés « secondaires » ou « à étudier » dans le document préliminaire ont déjà été développés dans le code (notamment suite à l'intégration des derniers commits `AssurFlow` jusqu'à `c0a2b5a`) :

- **Gestion des sinistres :** liste filtrable, déclaration, fiche détaillée, mise à jour de statut et journal des échanges (`claims-list-page.tsx`, `declare-claim-page.tsx`, `claim-detail-page.tsx`, `update-claim-page.tsx`).
- **Comptes courants compagnies (modèle 10 rubriques) :** création automatique/manuelle par compagnie, tenue mensuelle/trimestrielle/annuelle, saisie/modification/rectification d'opérations, calcul des soldes et export Excel structuré (`current-accounts-list-page.tsx`, `current-account-detail-page.tsx`, `lib/assurflow/current-accounts.ts`, `lib/assurflow/current-accounts-excel.ts`).
- **Bordereaux & Export de production Excel :** génération et téléchargement de tableaux de production filtrés par période et compagnie via `exceljs` (`production-export-page.tsx`, `lib/assurflow/production-export.ts`).
- **Import massif Excel / CSV :** parsing multi-feuilles, détection et mapping assisté des colonnes, validation ligne par ligne, gestion des doublons, création automatique de clients et comptes courants, et annulation du dernier lot importé (`data-import-page.tsx`, `lib/assurflow/excel-import.ts`).
- **Gestion documentaire & Rapports :** classement UI des pièces par catégorie (`documents-page.tsx`) et tableaux/exports analytiques (`reports-page.tsx`).
- **Paramètres & Référentiels dynamiques :** gestion du profil, du cabinet, des collaborateurs (UI) et des référentiels compagnies/branches/taux de commission (`settings-page.tsx`, `lib/assurflow/referentials.ts`).
- **Site vitrine & aperçus produit :** landing page complète en français avec aperçus interactifs des écrans et formulaire de demande de démonstration (`landing-page.tsx`, `landing-screen-previews.tsx`).

### 2.3. État du socle technique

- **Frontend / Framework :** Next.js `16.4.3` (App Router, Turbopack), React `19.2.7`, TypeScript `5.2.2` (`strict: true`), Tailwind CSS v4 (design system documenté dans `DESIGN.md`).
- **Qualité & Build vérifiés :** `tsc --noEmit` passe sans erreur et `pnpm build` génère avec succès les 20 routes applicatives (`/`, `/app`, `/dashboard`, `/login`, `/register`, `/forget-password`, `/api/contact`, etc.). Une vulnérabilité connue sur Next.js `16.4.3` est signalée au build (mise à niveau recommandée).
- **Robustesse & Analytics :** `AppErrorBoundary` intégré dans `components/assurflow/assurflow-app.tsx`, suivi PostHog configuré (`instrumentation-client.ts`, `components/PostHogPageView.tsx`).
- **Briques backend présentes mais non encore reliées au cœur métier AssurFlow :**
  - Firebase Auth actif (`config/firbase.ts`, `lib/assurflow/firebase-auth.ts`), Firestore & Firebase Storage initialisés dans `config/firbase.ts` mais pas encore utilisés pour stocker les données métiers.
  - Route `POST /api/contact` (`app/api/contact/route.ts`) prête avec Neon Postgres (`@neondatabase/serverless`) + Resend, mais le formulaire de démo de `landing-page.tsx` reste actuellement en simulation locale.
  - Store Redux (`store/`) hérité du boilerplate, non utilisé par le contexte `AppProvider` d'AssurFlow.

---

## 3. Écarts critiques et prochaines priorités

### 3.1. Priorités techniques (pour passer du prototype au SaaS multi-tenant)

1. **Persistance multi-tenant réelle (`cabinetId`) :** remplacer `localStorage` (`assurflow_state_v1`) et les seeds par une base de données (Neon Postgres ou Firestore) avec séparation stricte par cabinet.
2. **Contrôle d'accès & collaborateurs :** implémenter les rôles (`Administrateur`, `Responsable`, `Collaborateur`) et l'invitation réelle de membres dans un même cabinet.
3. **Date système dynamique & moteur d'alertes (`US-09`) :** supprimer la date statique `02/12/2026` dans `formatToday()` et générer automatiquement des notifications d'échéances dédupliquées.
4. **Stockage réel des documents :** connecter `documents-page.tsx` à Firebase Storage (ou S3/R2) pour téléverser et télécharger de vrais fichiers.
5. **Connexion du formulaire de démo & sécurité :** relier le formulaire de `landing-page.tsx` à `/api/contact`, mettre à niveau Next.js (`16.4.3` → version corrigée) et ajouter des tests automatisés (unitaires sur `contract-financials.ts` / `excel-import.ts` et E2E sur les parcours critiques).

### 3.2. Priorités produit & business (alignement avec le document préliminaire)

1. **Valider les 9 hypothèses terrain :** exploiter les retours du questionnaire et conduire les entretiens auprès des courtiers et agences à Dakar.
2. **Finaliser le benchmark concurrentiel :** comparer précisément l'expérience et les tarifs face à KourtiQ et aux pratiques Excel/WhatsApp.
3. **Maîtriser le périmètre V1 lors de l'onboarding :** même si les modules avancés (Comptes courants, Import/Export Excel, Sinistres) sont déjà prototypés, préserver une entrée en matière ultra-simple centrée sur le MVP (Clients, Contrats, Échéances, WhatsApp) pour ne pas décourager les petites structures.
4. **Valider la tarification & la monétisation :** arbitrer entre abonnement par cabinet ou par utilisateur autour des paliers envisagés (`10 000` / `20 000–25 000` / `≥ 35 000 FCFA`), puis instrumenter les KPIs SaaS (MRR, CAC, conversion, churn).
