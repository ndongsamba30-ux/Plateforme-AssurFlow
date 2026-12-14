# **ASSURFLOW**

## **Document de conception fonctionnelle préliminaire**

### **Profils utilisateurs – Parcours utilisateurs – User Stories – Critères d'acceptation**

**Projet :** AssurFlow  
**Secteur :** InsurTech – SaaS B2B  
**Marché initial :** Dakar, Sénégal  
**Cible initiale envisagée :** Courtiers indépendants et cabinets de courtage en assurance  
**Statut :** Version de travail – Hypothèses à valider auprès des professionnels  
**Objectif :** Préparer la conception fonctionnelle du futur MVP avant tout développement.

---

# **1\. Présentation et vision du projet**

AssurFlow est un projet de solution numérique destiné à simplifier la gestion quotidienne des courtiers et agences d'assurance.

Le projet part d'un constat à vérifier auprès du marché : certains professionnels utilisent plusieurs outils, notamment Excel, WhatsApp, les e-mails et les documents papier, pour gérer leurs clients, leurs contrats et leurs activités.

Cette organisation peut rendre certaines tâches difficiles :

* Retrouver rapidement les informations d'un client.  
* Suivre les contrats et leurs dates d'expiration.  
* Anticiper les renouvellements.  
* Organiser les documents des assurés.  
* Garder une vision claire du portefeuille clients.

L'objectif d'AssurFlow est de proposer une solution simple, accessible et adaptée aux habitudes de travail des professionnels de l'assurance à Dakar.

## **1.1. Vision du produit**

Construire un outil de gestion pratique qui permet à un courtier ou à une agence d'assurance de mieux organiser son portefeuille clients et de ne plus perdre de vue les contrats et les échéances importantes.

## **1.2. Positionnement envisagé**

Contrairement à une stratégie consistant à reproduire les fonctionnalités de plateformes concurrentes comme KourtiQ, AssurFlow souhaite privilégier :

* La simplicité de prise en main.  
* Une expérience adaptée aux petites structures.  
* Une gestion centralisée des informations essentielles.  
* Une utilisation confortable sur ordinateur et téléphone.  
* Une adaptation aux pratiques professionnelles du marché dakarois.  
* Un accompagnement de proximité.

Ces éléments constituent des axes de différenciation envisagés et devront être confrontés aux résultats de l'étude de marché.

## **1.3. Objectif économique**

AssurFlow doit également être conçu comme un produit commercialement viable.

La stratégie envisagée consiste à :

* Commencer avec un marché géographique limité à Dakar.  
* Cibler en priorité les petites structures et les courtiers indépendants.  
* Développer un MVP avec un nombre limité de fonctionnalités.  
* Réduire les coûts techniques et opérationnels.  
* Proposer un abonnement mensuel adapté à la capacité financière des structures ciblées.  
* Faire évoluer le produit en fonction de l'utilisation réelle et des retours clients.

---

# **2\. Identification des profils utilisateurs**

Pour la première version d'AssurFlow, nous envisageons trois profils utilisateurs principaux.

## **2.1. Profil 1 : Le courtier indépendant**

**Description :**

Professionnel qui exerce seul ou avec très peu de collaborateurs. Il gère directement ses clients, ses contrats, les renouvellements et les échanges avec les compagnies d'assurance.

**Besoins supposés :**

* Retrouver rapidement les informations de ses clients.  
* Enregistrer et consulter ses contrats.  
* Être alerté avant les dates d'expiration.  
* Suivre les renouvellements.  
* Éviter de disperser ses informations dans plusieurs outils.

**Difficultés supposées :**

* Gestion manuelle des échéances.  
* Dépendance aux fichiers Excel et à WhatsApp.  
* Manque de visibilité sur les contrats à renouveler.  
* Temps consacré à la recherche d'informations.

**Objectif dans AssurFlow :**

Gérer son portefeuille clients et ses contrats depuis un espace unique, sans avoir besoin d'un logiciel complexe.

## **2.2. Profil 2 : Le responsable d'un cabinet de courtage**

**Description :**

Responsable d'une petite ou moyenne structure qui supervise plusieurs collaborateurs et un portefeuille de clients.

**Besoins supposés :**

* Centraliser les données du cabinet.  
* Suivre les contrats et leurs échéances.  
* Avoir une vue globale de l'activité.  
* Répartir les responsabilités entre collaborateurs.  
* Suivre les renouvellements et les dossiers importants.

**Difficultés supposées :**

* Informations réparties entre plusieurs collaborateurs.  
* Manque de visibilité sur le travail réalisé.  
* Difficulté à suivre les échéances.  
* Risque de perte d'informations lorsqu'un collaborateur est absent.

**Objectif dans AssurFlow :**

Disposer d'un espace de gestion centralisé permettant de superviser l'activité du cabinet.

## **2.3. Profil 3 : L'assistant ou collaborateur administratif**

**Description :**

Employé chargé de saisir les informations, de mettre à jour les contrats, de préparer les dossiers et d'effectuer certaines relances.

**Besoins supposés :**

* Enregistrer facilement les clients.  
* Ajouter et modifier les contrats.  
* Retrouver rapidement les documents.  
* Consulter les échéances.  
* Suivre les tâches qui lui sont confiées.

**Difficultés supposées :**

* Saisie répétitive.  
* Recherche manuelle d'informations.  
* Difficulté à savoir quels contrats nécessitent une intervention.

**Objectif dans AssurFlow :**

Effectuer ses tâches quotidiennes plus facilement et disposer d'informations fiables et accessibles.

## **2.4. Tableau récapitulatif**

| Profil | Besoin principal | Utilisation envisagée |
| ----- | ----- | ----- |
| Courtier indépendant | Gérer seul son portefeuille | Quotidienne |
| Responsable de cabinet | Superviser l'activité | Quotidienne |
| Assistant administratif | Gérer les opérations courantes | Quotidienne |

**Hypothèse de ciblage :** les courtiers indépendants et les petits cabinets pourraient constituer les premiers clients d'AssurFlow. Cette priorité sera confirmée après l'analyse des réponses au questionnaire.

---

# **3\. Parcours utilisateurs envisagés**

Les parcours suivants décrivent comment les différents utilisateurs pourraient interagir avec AssurFlow.

Ils représentent des parcours cibles à valider, et non des fonctionnalités déjà développées.

## **3.1. Parcours 1 : Inscription et prise en main**

**Utilisateur concerné :** Courtier indépendant ou responsable de cabinet.

**Objectif :** Accéder rapidement à son espace de gestion.

Étapes :

1. Le professionnel découvre AssurFlow.  
2. Il consulte les informations sur la solution.  
3. Il choisit une formule d'abonnement ou demande un essai.  
4. Il crée son compte.  
5. Il renseigne les informations de son cabinet.  
6. Il accède à son tableau de bord.  
7. Il commence à enregistrer ses clients et ses contrats.

**Résultat attendu :** Le professionnel dispose d'un espace personnel opérationnel et peut commencer à utiliser la plateforme sans formation complexe.

## **3.2. Parcours 2 : Enregistrement d'un client**

**Utilisateur concerné :** Courtier ou assistant administratif.

**Objectif :** Centraliser les informations d'un assuré.

Étapes :

1. L'utilisateur se connecte à AssurFlow.  
2. Il accède à la rubrique « Clients ».  
3. Il sélectionne « Ajouter un client ».  
4. Il renseigne les informations nécessaires : nom, téléphone, adresse e-mail et autres informations utiles.  
5. Il valide l'enregistrement.  
6. Le client apparaît dans la liste du portefeuille.  
7. L'utilisateur peut consulter sa fiche à tout moment.

**Résultat attendu :** Les informations du client sont enregistrées dans une fiche unique et consultables facilement.

## **3.3. Parcours 3 : Enregistrement d'un contrat**

**Utilisateur concerné :** Courtier ou assistant administratif.

**Objectif :** Enregistrer les informations d'un contrat d'assurance.

Étapes :

1. L'utilisateur ouvre la fiche d'un client.  
2. Il sélectionne « Ajouter un contrat ».  
3. Il renseigne les informations du contrat :  
   * Type d'assurance.  
   * Compagnie d'assurance.  
   * Numéro de police.  
   * Date de début.  
   * Date d'expiration.  
   * Montant de la prime, si nécessaire.  
4. Il valide les informations.  
5. Le contrat est associé au client.  
6. Le contrat apparaît dans la liste des contrats.

**Résultat attendu :** Le contrat est enregistré et sa date d'expiration peut être suivie.

## **3.4. Parcours 4 : Suivi des échéances**

**Utilisateur concerné :** Courtier indépendant ou responsable de cabinet.

**Objectif :** Anticiper les expirations et les renouvellements.

Étapes :

1. L'utilisateur accède à son tableau de bord.  
2. Il consulte les contrats arrivant prochainement à expiration.  
3. Il identifie les contrats nécessitant une action.  
4. Il ouvre la fiche du contrat.  
5. Il consulte les coordonnées du client.  
6. Il peut préparer une relance via WhatsApp.  
7. Il met à jour le statut du renouvellement après son suivi.

**Résultat attendu :** L'utilisateur dispose d'une vision claire des contrats à renouveler et peut anticiper ses relances.

**Hypothèse fonctionnelle :** des alertes pourraient être proposées à J-30, J-15 et J-7 avant expiration. Ces délais restent à confirmer avec les professionnels.

## **3.5. Parcours 5 : Consultation du tableau de bord**

**Utilisateur concerné :** Responsable de cabinet ou courtier indépendant.

**Objectif :** Avoir une vision rapide de son activité.

Étapes :

1. L'utilisateur se connecte.  
2. Il accède au tableau de bord.  
3. Il consulte le nombre de clients enregistrés.  
4. Il consulte le nombre de contrats actifs.  
5. Il identifie les contrats arrivant à expiration.  
6. Il accède rapidement aux dossiers nécessitant une action.

**Résultat attendu :** L'utilisateur peut identifier rapidement les priorités de son activité.

---

# **4\. Définition préliminaire du MVP**

Le MVP (Minimum Viable Product) correspond à la première version commercialisable d'AssurFlow, avec uniquement les fonctionnalités indispensables pour répondre à un problème prioritaire.

L'objectif n'est pas de développer immédiatement un logiciel complet de courtage.

Il s'agit de construire une première solution suffisamment utile pour être testée par de vrais professionnels et obtenir leurs retours.

## **4.1. Fonctionnalités prioritaires envisagées**

| Fonctionnalité | Description | Priorité |
| ----- | ----- | ----- |
| Authentification | Création de compte et connexion sécurisée | Essentielle |
| Gestion des clients | Création, consultation et modification des fiches clients | Essentielle |
| Gestion des contrats | Enregistrement et consultation des contrats | Essentielle |
| Suivi des échéances | Identification des contrats proches de leur expiration | Essentielle |
| Tableau de bord | Synthèse des clients, contrats et échéances | Essentielle |
| Relances WhatsApp | Préparation d'un message de relance avec un lien WhatsApp | Importante |
| Gestion des documents | Ajout et consultation de documents liés aux clients ou contrats | À confirmer |
| Gestion des sinistres | Suivi détaillé des dossiers de sinistres | À étudier |
| Gestion financière | Paiements, impayés et commissions | À étudier |
| Gestion d'équipe | Attribution des tâches et gestion des collaborateurs | À étudier |

## **4.2. Périmètre initial proposé**

Pour limiter les coûts et accélérer la validation commerciale, la première version pourrait se concentrer sur cinq blocs :

1. Connexion et gestion de l'espace professionnel.  
2. Gestion des clients.  
3. Gestion des contrats.  
4. Suivi des échéances et alertes.  
5. Tableau de bord.

La relance WhatsApp pourrait être intégrée sous forme d'un lien permettant d'ouvrir une conversation avec un message prérempli, sans développer immédiatement une intégration WhatsApp Business payante ou complexe.

Les modules de sinistres, de comptabilité et de gestion avancée des équipes pourraient être reportés jusqu'à confirmation de leur priorité.

---

# **5\. User Stories et critères d'acceptation**

Les User Stories décrivent les besoins fonctionnels du point de vue des utilisateurs.

Elles permettent de traduire les parcours en fonctionnalités concrètes et testables.

## **5.1. Fonctionnalité : Authentification**

**US-01 : Création d'un compte**

En tant que courtier ou responsable de cabinet, je souhaite créer un compte afin d'accéder à mon espace AssurFlow.

Critères d'acceptation :

* L'utilisateur peut saisir son nom, son adresse e-mail et un mot de passe.  
* Les champs obligatoires sont vérifiés.  
* L'adresse e-mail doit respecter un format valide.  
* Le mot de passe doit respecter les règles de sécurité définies.  
* Le compte est créé uniquement lorsque les informations sont valides.  
* Un message confirme la création du compte.

**US-02 : Connexion**

En tant qu'utilisateur, je souhaite me connecter afin d'accéder à mes données professionnelles.

Critères d'acceptation :

* L'utilisateur peut saisir son adresse e-mail et son mot de passe.  
* Les informations sont vérifiées.  
* En cas de succès, l'utilisateur accède à son tableau de bord.  
* En cas d'erreur, un message explicite est affiché.  
* Un utilisateur ne peut pas accéder aux données d'un autre cabinet.

## **5.2. Fonctionnalité : Gestion des clients**

**US-03 : Ajouter un client**

En tant que courtier, je souhaite enregistrer un nouveau client afin de centraliser ses informations.

Critères d'acceptation :

* Un bouton permet d'ajouter un client.  
* Le formulaire contient les informations nécessaires.  
* Les champs obligatoires sont contrôlés.  
* Le client est enregistré après validation.  
* Le client apparaît dans la liste.  
* Un message confirme l'enregistrement.

**US-04 : Rechercher un client**

En tant qu'utilisateur, je souhaite rechercher un client afin de retrouver rapidement sa fiche.

Critères d'acceptation :

* Une barre de recherche est disponible.  
* La recherche peut être effectuée par nom ou numéro de téléphone.  
* Les résultats correspondent aux informations saisies.  
* L'utilisateur peut ouvrir la fiche du client.  
* Aucun résultat n'est affiché lorsque le client n'existe pas.

**US-05 : Modifier un client**

En tant qu'utilisateur, je souhaite modifier les informations d'un client afin de conserver des données à jour.

Critères d'acceptation :

* L'utilisateur peut accéder à la fiche du client.  
* Il peut modifier les champs autorisés.  
* Les nouvelles informations sont enregistrées après validation.  
* Les modifications sont visibles lors de la prochaine consultation.

## **5.3. Fonctionnalité : Gestion des contrats**

**US-06 : Ajouter un contrat**

En tant que courtier, je souhaite enregistrer un contrat afin de suivre sa durée de validité.

Critères d'acceptation :

* L'utilisateur peut sélectionner un client existant.  
* Il peut saisir le numéro de police, la compagnie, le type d'assurance et les dates du contrat.  
* La date d'expiration doit être postérieure à la date de début.  
* Les champs obligatoires sont vérifiés.  
* Le contrat est associé au bon client.  
* Le contrat apparaît dans la liste des contrats.

**US-07 : Consulter les contrats**

En tant qu'utilisateur, je souhaite consulter mes contrats afin de connaître leur situation.

Critères d'acceptation :

* Une liste des contrats est disponible.  
* Chaque contrat affiche les informations principales.  
* L'utilisateur peut accéder à la fiche détaillée.  
* Les contrats peuvent être filtrés par statut.  
* Le statut est calculé à partir des dates et des règles définies.

## **5.4. Fonctionnalité : Suivi des échéances**

**US-08 : Identifier les contrats proches de leur expiration**

En tant que courtier, je souhaite identifier les contrats qui arrivent à expiration afin d'anticiper les renouvellements.

Critères d'acceptation :

* Les contrats proches de leur date d'expiration sont identifiés.  
* Le nombre de jours restants est visible.  
* Les contrats expirés sont distingués des contrats encore actifs.  
* Les contrats sont classés selon leur date d'expiration.  
* L'utilisateur peut accéder directement à la fiche du contrat.

**US-09 : Recevoir des alertes d'échéances**

En tant que courtier, je souhaite recevoir des alertes avant l'expiration d'un contrat afin de ne pas oublier les renouvellements.

Critères d'acceptation :

* Le système identifie les contrats arrivant aux échéances configurées.  
* Une alerte est générée selon les règles définies.  
* L'alerte identifie le client et le contrat concernés.  
* Une même alerte ne doit pas être générée plusieurs fois pour la même échéance.  
* L'utilisateur peut consulter les alertes depuis son espace.

Les délais de rappel seront définis après validation auprès des professionnels.

**US-10 : Préparer une relance WhatsApp**

En tant que courtier, je souhaite préparer une relance WhatsApp à partir d'un contrat afin de contacter rapidement mon client.

Critères d'acceptation :

* Un bouton de relance est disponible depuis la fiche du contrat.  
* Le système prépare un message contenant les informations utiles.  
* Le numéro du client est utilisé lorsqu'il est disponible.  
* L'utilisateur peut modifier le message avant son envoi.  
* Le lien ouvre WhatsApp.  
* L'utilisateur reste responsable de l'envoi du message.

## **5.5. Fonctionnalité : Tableau de bord**

**US-11 : Consulter une synthèse de mon activité**

En tant que courtier ou responsable de cabinet, je souhaite consulter un tableau de bord afin d'avoir une vision rapide de mon portefeuille.

Critères d'acceptation :

* Le tableau de bord affiche le nombre de clients enregistrés.  
* Il affiche le nombre de contrats actifs.  
* Il affiche les contrats proches de leur expiration.  
* Il affiche les contrats expirés.  
* Les indicateurs correspondent aux données enregistrées.  
* Un accès direct aux contrats concernés est disponible.

---

# **6\. Règles de gestion et exigences transversales**

Certaines règles doivent être prises en compte dès la conception.

## **6.1. Gestion des données**

* Chaque cabinet dispose d'un espace de données séparé.  
* Un utilisateur ne peut consulter que les données auxquelles il est autorisé à accéder.  
* Les données clients et contrats doivent être protégées.  
* Les modifications importantes doivent pouvoir être tracées.  
* Des mécanismes de sauvegarde doivent être prévus.

## **6.2. Gestion des contrats**

* Un contrat doit être associé à un client.  
* Chaque contrat doit avoir une date de début et une date d'expiration.  
* Un contrat expiré doit être identifiable.  
* Un renouvellement doit pouvoir être enregistré sans perdre l'historique nécessaire.  
* Les dates doivent être présentées clairement.

## **6.3. Utilisabilité**

* L'interface doit être disponible en français.  
* L'utilisation doit être simple et intuitive.  
* Les principales actions doivent être accessibles en quelques étapes.  
* L'application doit être adaptée aux ordinateurs et aux smartphones.  
* Les formulaires doivent être compréhensibles par des utilisateurs non techniques.

## **6.4. Sécurité et confidentialité**

* Authentification sécurisée.  
* Séparation des données entre cabinets.  
* Contrôle des accès.  
* Protection des informations personnelles.  
* Sauvegardes régulières.  
* Prise en compte des obligations applicables au Sénégal en matière de protection des données personnelles.

---

# **7\. Hypothèses économiques et stratégie de rentabilité**

La rentabilité est une dimension importante du projet.

AssurFlow ne doit pas devenir un logiciel trop complexe à développer et à maintenir par rapport aux revenus qu'il peut générer.

## **7.1. Cible commerciale initiale**

Le marché de lancement envisagé est Dakar.

Les premiers prospects à cibler seraient :

* Les courtiers indépendants.  
* Les petits cabinets de courtage.  
* Les agences d'assurance ayant une gestion encore largement manuelle.

Les grandes compagnies d'assurance ne constituent pas la cible prioritaire de la première version.

## **7.2. Modèle économique envisagé**

Le modèle économique retenu comme hypothèse est un abonnement SaaS mensuel.

Deux possibilités devront être comparées :

**Option A : Abonnement par utilisateur**

Chaque utilisateur du cabinet paie un abonnement.

**Option B : Abonnement par cabinet**

Le cabinet paie un montant mensuel selon son volume d'activité ou le nombre d'utilisateurs autorisés.

L'option par cabinet mérite d'être étudiée pour les petites structures, car elle offre une meilleure prévisibilité des dépenses.

## **7.3. Hypothèses tarifaires à tester**

Des premières hypothèses de prix pourront être soumises aux professionnels :

* Offre Essentielle : 10 000 FCFA par mois.  
* Offre Professionnelle : 20 000 à 25 000 FCFA par mois.  
* Offre Cabinet : à partir de 35 000 FCFA par mois.

Ces montants sont des hypothèses de travail, et non des tarifs définitifs.

Ils devront être confrontés à la volonté réelle de payer, aux coûts de fonctionnement et à la comparaison avec les solutions concurrentes.

## **7.4. Principes pour limiter les coûts**

* Commencer avec un MVP réduit.  
* Utiliser une architecture technique évolutive mais simple.  
* Privilégier les services techniques dont le coût est proportionné au nombre d'utilisateurs.  
* Éviter les intégrations payantes complexes au lancement.  
* Automatiser les tâches essentielles.  
* Reporter les fonctionnalités avancées non indispensables.

## **7.5. Indicateurs de rentabilité à suivre**

* Nombre de cabinets abonnés.  
* Revenu mensuel récurrent (MRR).  
* Coût d'acquisition d'un client (CAC).  
* Coût mensuel d'hébergement et de maintenance.  
* Taux de résiliation.  
* Taux de conversion des essais gratuits en abonnements payants.  
* Revenu moyen par cabinet.

La rentabilité devra être évaluée à partir de ces indicateurs et non uniquement du nombre d'inscriptions.

---

# **8\. Éléments restant à valider auprès du marché**

La conception actuelle repose sur des hypothèses issues de l'étude préliminaire du projet.

Les éléments suivants ne sont pas encore considérés comme validés :

1. Le problème le plus important pour les courtiers dakarois.  
2. La priorité entre les échéances, les sinistres, la gestion documentaire et les paiements.  
3. Le niveau de simplicité attendu.  
4. L'intérêt pour les alertes automatiques.  
5. L'intérêt pour les relances WhatsApp.  
6. La volonté de payer un abonnement mensuel.  
7. Le nombre d'utilisateurs par cabinet.  
8. Le niveau d'assistance attendu.  
9. Les fonctionnalités indispensables dès la première version.

Un questionnaire de validation a été préparé et diffusé auprès des courtiers et agences d'assurance.

Des entretiens individuels complémentaires sont également prévus.

Les réponses recueillies permettront de confirmer, modifier ou supprimer certaines hypothèses.

---

# **9\. Prochaines étapes du projet**

La progression proposée est la suivante :

**Étape 1 – Validation du besoin**

* Collecter les réponses au questionnaire.  
* Réaliser des entretiens avec des professionnels.  
* Identifier les problèmes les plus fréquents et les plus coûteux.

**Étape 2 – Analyse concurrentielle**

* Approfondir l'étude de KourtiQ et des autres solutions.  
* Obtenir des démonstrations.  
* Comparer les fonctionnalités, les tarifs et les expériences d'utilisation.

**Étape 3 – Validation du MVP**

* Sélectionner les fonctionnalités prioritaires.  
* Écarter les fonctionnalités secondaires.  
* Définir le périmètre précis de la première version.

**Étape 4 – Conception fonctionnelle détaillée**

* Finaliser les profils utilisateurs.  
* Finaliser les parcours utilisateurs.  
* Valider les User Stories.  
* Définir les critères d'acceptation.

**Étape 5 – Validation économique**

* Tester les hypothèses tarifaires.  
* Estimer les coûts techniques.  
* Définir les objectifs commerciaux du lancement à Dakar.

**Étape 6 – Développement**  
Le développement ne commencera qu'après validation suffisante du besoin, du périmètre fonctionnel et de la faisabilité économique.

---

# **10\. Conclusion**

AssurFlow ambitionne de devenir une solution de gestion simple, pratique et accessible aux courtiers et agences d'assurance de Dakar.

Le projet ne cherche pas à reproduire toutes les fonctionnalités des logiciels concurrents. Il souhaite identifier les difficultés les plus importantes des professionnels et construire progressivement une solution qui y répond efficacement.

La priorité est de développer un produit utile, facile à adopter et économiquement viable.

Les profils utilisateurs, parcours, User Stories et critères d'acceptation présentés dans ce document constituent une première base de conception fonctionnelle.

Ils seront ajustés en fonction des résultats de l'étude de marché et des retours des professionnels avant toute décision définitive de développement.

