# Tôtem · Étude de faisabilité

> Sources : [field-evidence/sources_feasibility.md](field-evidence/sources_feasibility.md). Les hypothèses économiques sont notées [E-x] (partie 3.1).

**Verdict.** Tôtem est faisable comme outil de **repérage et d'orientation**, pas comme outil de diagnostic. Il faut trois conditions :
1. prouver qu'une mesure faite à la maison ne rassure pas à tort, ce qui est l'hypothèse la plus risquée (partie 5) ;
2. garder les données de santé sur l'appareil, pour rester à la portée de nos moyens ;
3. faire financer la certification du test par un partenaire, pendant que le carnet et l'orientation, qui ne devraient pas être des dispositifs médicaux (partie 2.1), créent l'usage. Cela suppose qu'ils apportent une valeur que Mon espace santé n'apporte pas : c'est à tester (H4 du cadrage).

---

## 1. Faisabilité technique

### 1.1 Ce que le problème impose

| Contrainte | Pourquoi | Conséquence | Difficulté |
|---|---|---|---|
| **Des symboles d'une taille physique exacte** | L'acuité se mesure en angle. À 3 m, un symbole « 10/10 » mesure 4,4 mm (5 minutes d'arc). | Sur un écran de 460 pixels par pouce, cela fait environ 80 pixels : la résolution n'est pas le verrou, la calibration l'est. Il faut connaître la taille réelle de l'écran, grâce à une base de modèles ou à une carte bancaire posée sur l'écran (format ID-1, 85,60 × 53,98 mm). | Moyenne |
| **Plusieurs mètres de distance pour la vue de loin** | Une myopie ne se voit pas de près. Les tests validés se font entre 1,5 et 2,5 m (DigiVis) ou à 2–3 m (Peek) [S-27][S-23]. | Il faut décider qui tient l'écran et comment l'enfant répond à distance. Trois options restent ouvertes (1.4). | **Élevée** |
| **Un œil à la fois** | Une baisse sur un seul œil passe inaperçue si l'on teste les deux ensemble. | Il faut un cache-œil (en carton imprimable ou fourni), avec un risque de « triche » à surveiller. | Moyenne |
| **Des couleurs fiables** | La gamme de couleurs, le point blanc, la luminosité et les filtres du système (mode nuit, réglage automatique du blanc) varient d'un écran à l'autre. L'application ne peut pas toujours les détecter ni les couper (à vérifier système par système en phase 2). | Un test de couleurs sur tablette a été validé chez l'enfant dès 4 ans, sur des tablettes calibrées en couleur [S-12] : sans calibration, rien ne garantit ce résultat. Il faudra une liste d'appareils caractérisés et des planches tolérantes aux écarts. | **Élevée** |
| **Un enfant de 6 ans** | Son attention est courte et sa lecture incertaine. | Nous visons 3 minutes au plus par jeu. L'enfant répond par un geste (montrer la porte, toucher l'animal), pas en lisant. | Moyenne |
| **Ne jamais rassurer à tort** | Un faux « tout va bien » peut faire plus de mal que pas de test du tout : il retarde la consultation. | Le résultat est volontairement prudent : au moindre doute, Tôtem conseille de consulter. Il ne dit jamais « vue normale ». Si la distance, la lumière ou le cache-œil ne sont pas respectés, la partie est à refaire. | **Élevée** |
| **Un suivi dans le temps** | Repérer une évolution demande de comparer des mesures faites dans les mêmes conditions. | Les mêmes réglages sont gardés d'une fois sur l'autre. Si la famille change de téléphone, une nouvelle calibration est nécessaire. | Faible |

### 1.2 Dépendances externes

| Dépendance | Usage | Risque | Parade |
|---|---|---|---|
| Systèmes iOS et Android | Affichage, luminosité, caméra, rappels locaux | Les filtres d'écran ne sont pas toujours contrôlables, et les versions évoluent. | Contrôle des conditions avant chaque partie, liste d'appareils validés |
| Magasins d'applications | Distribution | Apple examine de près les applis médicales. Il exige une méthode documentée, et parfois une autorisation réglementaire, pour toute mesure de santé [S-19]. | Le test n'est pas publié avant certification. Le démonstrateur reste en distribution de test. |
| Données d'écrans (taille, densité, couleurs) | Calibration | Couverture probablement incomplète, licence à vérifier | Mesure par carte bancaire, et caractérisation d'appareils par nos soins |
| Détection du visage sur l'appareil (option) | Estimer la distance entre l'enfant et l'écran, et vérifier qu'il ne s'avance pas | Précision à distance à vérifier. Il s'agit d'un composant d'IA, avec des conséquences légales (2.3). | Repère au sol et mètre ruban, en alternative sans caméra |
| Annuaire Santé de l'ANS, en données ouvertes | Trouver un professionnel par spécialité et par lieu | Il faut respecter la licence et la charte de réutilisation. L'ancienne extraction est annoncée comme stoppée fin 2026 : il faut utiliser la nouvelle [S-20]. | Une mise à jour périodique, sur un format suivi |
| Grand écran piloté par le téléphone (option) | Afficher à 3 m | Protocoles de diffusion variables, et taille d'écran inconnue | Calibration par carte bancaire |
| Hébergement (seulement si synchronisation) | Sauvegarde entre appareils | Hébergeur certifié HDS très probablement obligatoire (2.2) | Tout reste sur l'appareil par défaut, avec un export chiffré |

### 1.3 Limites matérielles

Tôtem doit fonctionner :
- sur un téléphone familial partagé (avec plusieurs profils) ;
- hors connexion ;
- sur des appareils anciens ou d'entrée de gamme.

Nous supposons qu'ils sont plus fréquents dans les familles modestes, là où les troubles de la vue non corrigés sont aussi plus nombreux [S-1]. C'est à vérifier en entretien. Un appareil qui ne peut pas être calibré n'affiche pas de résultat : Tôtem oriente alors directement vers un professionnel.

### 1.4 Options laissées ouvertes à la phase 2

- **Vue de loin :**
  - écran à 2–3 m, l'enfant montre la direction et le parent saisit la réponse (inspiré de Peek, où un tiers mène le test [S-23]) ;
  - deux appareils, comme DigiVis [S-27] ;
  - ou un grand écran piloté par le téléphone.
- **Couleurs :** tous les appareils avec des planches tolérantes aux écarts, ou une liste fermée d'appareils caractérisés.
- **Distance :** repère physique, ou estimation par la caméra.
- **Données :** uniquement sur l'appareil, ou avec une synchronisation chez un hébergeur certifié.
- **Application :** native, multiplateforme ou web.

---

## 2. Faisabilité légale et réglementaire

### 2.1 Statut de chaque fonction au regard du dispositif médical

| Fonction | Qualification | Conséquence |
|---|---|---|
| **Jeux avec un résultat individuel et une orientation** (« consultez sous un mois ») | **Dispositif médical.** Sa finalité est le dépistage, et il analyse les données d'un enfant précis, au-delà du simple stockage [S-14]. Il serait **de classe IIa au moins** (règle 11 : une information qui sert à une décision de diagnostic). Écrire « ceci n'est pas un diagnostic » n'y change rien : c'est la finalité annoncée qui compte. | Il faut : un organisme notifié, un système de management de la qualité (en pratique selon la norme ISO 13485), une évaluation clinique et le marquage CE. Une étude clinique sur des enfants demande : un promoteur (une équipe étudiante ne peut pas l'être seule) et son assurance obligatoire ; l'avis d'un comité de protection des personnes ; un dossier déposé au CPP et à l'ANSM : selon le tableau de l'ANSM, pour une investigation visant le marquage CE d'un dispositif non invasif de classe I ou IIa, l'avis favorable du CPP suffit pour démarrer (règlement 2017/745, art. 70.7.a), alors que les dispositifs invasifs et la classe III exigent en plus l'autorisation de l'ANSM [S-38] ; une formalité CNIL, en principe une déclaration de conformité à la MR-001 [S-32] ; le consentement des titulaires de l'autorité parentale et l'accord de l'enfant. |
| **Carnet** : rappels des examens obligatoires, ordonnances, « qui consulter à cet âge » selon des règles générales | **Probablement hors dispositif médical.** Il stocke, rappelle et informe, sans analyser ni comparer de résultat individuel [S-14]. La comparaison des résultats dans le temps relève des jeux, donc du dispositif médical. | Il peut être publié sans certification. Cette qualification sera confirmée par un avis réglementaire avant toute publication. Mon espace santé propose déjà gratuitement un carnet numérique de l'enfant et des rappels (voir le cadrage). La valeur propre de Tôtem avant certification devrait donc tenir à l'orientation (qui consulter, selon l'âge et les règles d'accès) et à l'annuaire. Reste à vérifier que Mon espace santé ne les propose pas, et qu'un financeur les paierait (H4 du cadrage). |
| **Démonstrateur pendant le cursus** | Il n'est pas mis sur le marché. | Il sert aux tests d'usage avec des familles volontaires. Il ne rend aucun résultat sur la vue de l'enfant. Une mesure comparée à celle d'un professionnel relèverait d'une étude encadrée (première ligne). |

### 2.2 Données personnelles

| Donnée | Nature | Base légale | Ce que ça impose |
|---|---|---|---|
| Profil de l'enfant (prénom ou surnom, année de naissance, port de lunettes) | Donnée d'un mineur | Consentement du parent (RGPD, art. 6.1.a et art. 8). Si l'enfant est traité comme utilisateur direct, il faut avant 15 ans un accord conjoint de l'enfant et du parent (loi Informatique et libertés, art. 45) [S-24]. Selon la CNIL, l'accord d'un seul des parents suffit [S-28]. | Minimisation : pas de nom complet, pas de photo, pas de sexe (inutile au test). |
| Résultats des jeux | **Donnée de santé** (RGPD, art. 4.15 et 9) | Consentement explicite (art. 9.2.a) | Traitement sur l'appareil. Une analyse d'impact (AIPD, art. 35) est nécessaire avant le lancement : données sensibles et personnes vulnérables. Un délégué à la protection des données sera obligatoire si Tôtem traite ces données à grande échelle (art. 37.1.c). |
| Images de la caméra (si l'option est retenue) | Donnée personnelle (le visage d'un enfant) | Même consentement | Traitées en mémoire, jamais enregistrées ni envoyées. Elles ne servent jamais à identifier quelqu'un. |
| Indicateurs pour le financeur | Doivent être **anonymes**, pas seulement pseudonymes | Un indicateur vraiment anonyme sort du RGPD. L'activation d'un code reste un traitement de données (contrat), mais sans donnée de santé. | Nous comptons des codes activés, jamais de résultats individuels. Une mutuelle qui connaîtrait la vue d'un enfant pourrait s'en servir pour sélectionner ses adhérents. |
| Sauvegarde ou synchronisation (option) | Données de santé hébergées pour le compte de la famille | Consentement | Un **hébergeur certifié HDS** est très probablement obligatoire : le texte vise les données de santé recueillies lors d'activités de prévention ou de diagnostic et hébergées pour le compte du patient (code de la santé publique, art. L. 1111-8) [S-17]. À confirmer avec un juriste. |
| Rapports de plantage et statistiques d'usage | Peuvent contenir des données de santé | Consentement | Désactivés par défaut, ou rendus anonymes. |

### 2.3 Règles du secteur et du produit

- **Accès aux soins de l'enfant.** Sans ordonnance, un orthoptiste ne peut faire que le dépistage des 9–15 mois et des 30 mois–5 ans, et le bilan visuel des 16–42 ans [S-5]. Pour un enfant de 6 à 8 ans, Tôtem oriente donc vers le médecin traitant ou le pédiatre (examens obligatoires à 6 ans et à 8–9 ans [S-4]), ou vers l'ophtalmologiste. L'orthoptiste intervient sur ordonnance. Ces règles sont datées dans l'application et revues chaque année.
- **Règlement européen sur l'IA.** Un composant d'IA, par exemple l'estimation de la distance par la caméra, intégré à un dispositif médical qui passe par un organisme notifié, peut relever des systèmes d'IA à haut risque. Ces obligations s'appliquent à partir du **2 août 2028** et s'ajoutent à celles du dispositif médical [S-15]. L'omnibus de 2026 a resserré la notion de « composant de sécurité » : il faudra réévaluer si l'estimation de distance reste concernée.
- **Magasins d'applications.** Une mesure de santé sans méthode validée ni autorisation peut être refusée [S-19]. Apple demande en plus aux applis Santé ou Médical distribuées dans l'UE de déclarer s'il s'agit d'un dispositif médical réglementé et, si oui, de fournir le numéro d'enregistrement EUDAMED du fabricant (SRN) [S-37].
- **Autres textes à analyser en phase 2 :** la nouvelle directive sur la responsabilité du fait des produits défectueux, qui couvre les logiciels (directive (UE) 2024/2853), et le règlement sur la cyber-résilience (règlement (UE) 2024/2847) pour le carnet hors dispositif médical. Nous ne les avons pas encore analysés.
- **Neutralité.** Tôtem n'oriente jamais vers une enseigne. Tout partenaire du secteur optique devra signer une clause de neutralité.

### 2.4 Nos droits sur les données et les services tiers

| Élément | Situation | Ce que nous faisons |
|---|---|---|
| Planches d'Ishihara | Protégées par le droit d'auteur, détenu par la fondation Isshinkai [S-21] | Nous concevons nos propres planches (*Les animaux cachés*), qu'il faudra valider. |
| Symboles d'acuité pour enfants (type LEA) | « LEA SYMBOLS » est une marque déposée de Lea Test Ltd. ; les tests sont fabriqués en exclusivité par Good-Lite [S-25] | Nous utilisons notre propre symbole (*la porte*), étalonné sur l'anneau de Landolt de la norme ISO 8596. |
| Annuaire Santé | Données ouvertes sous Licence Ouverte 2.0, avec une charte de réutilisation [S-20] | Nous respectons la charte et mettons les données à jour. |
| Bases d'écrans, bibliothèques logicielles | Licences variables | Nous vérifions chaque licence avant de choisir, en phase 2. |

---

## 3. Viabilité économique

### 3.1 Hypothèses

| Code | Hypothèse | Comment la vérifier |
|---|---|---|
| E-1 | Un ETP coûte 65 k€ par an, charges comprises. | Grilles de salaires des développeurs juniors |
| E-2 | Un financeur paie de 2 à 5 € par enfant actif et par an. | Entretiens P3 (H4 du cadrage) |
| E-3 | Une première certification en classe IIa coûte de 150 à 400 k€, étude clinique pédiatrique comprise. | Devis d'un organisme notifié et d'un consultant. Repères : les frais d'organisme notifié pour une petite entreprise commencent vers 10–15 k€ (OpenRegulatory) ; le barème NSAI fixe l'évaluation de la documentation technique entre 19 500 et 75 000 € [S-16]. Le coût de l'étude clinique dépend de sa taille (partie 5). |
| E-4 | Une fois certifié, la qualité et le réglementaire coûtent de 40 à 90 k€ par an (surveillance, suivi après mise sur le marché, DPO, assurance). | Mêmes devis |
| E-5 | L'analyse d'impact coûte de 3 à 8 k€, une seule fois [S-17]. | Devis d'un juriste |
| E-6 | À la sortie, le DPO externalisé, l'assurance et un avis réglementaire coûtent environ 15 k€ par an. | Devis |

### 3.2 Coûts par étape

| Étape | Ce qui coûte | Ordre de grandeur |
|---|---|---|
| **Pendant le cursus** : démonstrateur, tests avec des familles | Comptes développeur (environ 100 € par an), 2 ou 3 appareils de test d'occasion, impressions de planches et de cache-œil | **Moins de 2 k€** au total |
| **À la sortie** : carnet hors dispositif médical, données sur l'appareil | 2 ETP, soit 130 k€ [E-1], AIPD [E-5], DPO, assurance et avis réglementaire [E-6] | **≈ 150 k€ la première année** |
| **Test certifié**, porté avec un partenaire | Certification [E-3], puis par an : 3 ETP, soit 195 k€ [E-1], qualité ≈ 65 k€ [E-4], certification amortie sur 5 ans ≈ 55 k€, outils et magasins ≈ 15 k€ | **150 à 400 k€ une fois, puis ≈ 330 k€ par an** |
| Option : synchronisation | Hébergeur certifié HDS | 150 à 1 500 € par mois [S-17] : **à éviter** |

Les coûts hors infrastructure dominent : équipe, qualité et preuve clinique. L'infrastructure reste presque nulle tant que les données restent sur l'appareil.

### 3.3 Comment Tôtem serait financé

1. **Les mutuelles, en premier.** Le modèle visé, à valider en entretien (H4 du cadrage) : elles achèteraient des codes d'activation pour les familles qu'elles couvrent. Ce serait pour elles une action de prévention mesurable par le nombre de codes activés, sans accès aux résultats. La capacité existe : les complémentaires ont collecté 46,5 Md€ de cotisations santé en 2024 [S-26]. Mais la ligne budgétaire manque : les seules dépenses de prévention des complémentaires que la DREES sait chiffrer sont des achats de vaccins, moins de 200 M€ en 2022 [S-18]. Nous visons donc un pilote, pas un contrat cadre.
2. **Les employeurs, en second**, comme service aux salariés parents.
3. **Un partenaire industriel du dispositif médical** pour le test. Il finance la certification et la commercialisation, et Tôtem perçoit une redevance ou une part du capital. Le taux reste à négocier (notre hypothèse de travail est de 5 à 12 %).
4. **L'Assurance maladie** ne prend en charge un dispositif médical numérique qu'après une évaluation favorable de la HAS. En 2025, celle d'OdySight, une appli de télésurveillance de la vue pour adultes, a été défavorable : être marqué CE ne suffit pas, il faut prouver un bénéfice clinique [S-13]. C'est un horizon lointain.

Un abonnement payé par les familles irait contre notre promesse et contre l'équité d'accès. Nous ne le gardons que comme plan de repli.

**Point mort** (hypothèses E-1 à E-6, enfants de 6 à 8 ans, environ 2,2 millions aujourd'hui [S-22] ; les générations suivantes sont moins nombreuses, avec 677 803 naissances en 2023, chiffre provisoire [S-22], donc la base baissera) :

| Prix payé par enfant et par an | Enfants nécessaires (carnet, ≈ 150 k€/an) | Enfants nécessaires (test certifié, ≈ 330 k€/an) |
|---|---|---|
| 2 € | 75 000 (3,4 % de la classe d'âge) | 165 000 (7,5 %) |
| 3 € | 50 000 (2,3 %) | 110 000 (5 %) |
| 5 € | 30 000 (1,4 %) | 66 000 (3 %) |

**Trois scénarios, deux ans après la sortie :**
- **pessimiste** : aucun financeur signé, le carnet vit de subventions d'amorçage et le test certifié attend ;
- **réaliste** : une mutuelle pilote, 20 000 enfants à 3 €, soit 60 k€, ce qui couvre 40 % du carnet ; le test dépend du partenaire. Ce scénario suppose qu'un financeur paie pour le carnet et l'orientation malgré Mon espace santé, ce qui n'est pas acquis ;
- **optimiste** : trois financeurs, 80 000 enfants à 4 €, soit 320 k€, ce qui couvre presque l'exploitation du test certifié.

---

## 4. Comment les trois axes tiennent ensemble

1. **Le statut de dispositif médical (légal) fixe la trajectoire (économique).** Une certification à 150–400 k€ est hors de portée d'une équipe étudiante. D'où l'ordre : démonstrateur pendant le cursus, puis carnet hors dispositif médical, puis test certifié avec un partenaire.
2. **Les données sur l'appareil (technique) suppriment l'hébergement HDS (économique)**, mais privent le financeur d'indicateurs. Nous comptons des codes activés au lieu de partager des résultats. Le droit va dans le même sens : sans consentement explicite, aucun résultat de santé ne peut être transmis à un assureur (RGPD, art. 9).
3. **Une mesure de distance par l'IA (technique) peut ajouter des obligations d'IA à haut risque dès 2028 (légal)**, donc un coût (économique). L'option sans caméra est moins élégante mais plus légère : c'est un arbitrage de la phase 2.
4. **Des planches d'Ishihara protégées (légal) obligent à créer nos propres planches (technique)**, qu'il faut valider nous-mêmes. Cela alourdit l'étude clinique (économique).
5. **Les règles d'accès aux soins (légal) font la valeur de l'orientation (produit)**, mais elles changent. Il faut les maintenir à jour, ainsi que l'annuaire, ce qui a un coût récurrent.
6. **Le marquage CE (légal) est obligatoire avant toute mise sur le marché du test, et les magasins d'applications demandent de déclarer ce statut (dépendance).** Avant la certification, les revenus ne peuvent donc venir que du carnet et de l'orientation, face à un carnet public gratuit (Mon espace santé). C'est la fragilité économique principale avant certification.

---

## 5. L'hypothèse la plus risquée et comment nous la traitons

> **Un parent, chez lui, avec son propre téléphone, peut mesurer la vision de loin de son enfant de 6 à 8 ans de façon assez fiable pour ne pas le rassurer à tort, sans multiplier les fausses alertes.**

**Pourquoi c'est la plus risquée :**
- **Tout repose sur elle.** Le bénéfice promis aux familles, la preuve clinique exigée pour la certification et l'intérêt du financeur en dépendent.
- **Les études sont partagées.**
  - *Plutôt favorables :* avec DigiVis, des parents ont obtenu chez 89 enfants de 4 à 10 ans des mesures comparables à la clinique, mais en consultation et sous la supervision d'un étudiant en médecine [S-8]. Dans une autre étude DigiVis, 70 % des 120 patients (dont 44 enfants de 5 à 10 ans) se sont testés à domicile, avec un écart moyen quasi nul avec la clinique [S-27].
  - *Plutôt défavorables :* avec une autre application, des parents laissés seuls, avec un repère au sol à 3 m, ont obtenu des résultats nettement différents de la clinique. Leurs mesures donnaient une vue plus mauvaise : l'erreur allait vers trop d'orientations, pas vers une fausse réassurance. Les auteurs déconseillent ces tests sans supervision [S-11]. Au Paraguay, chez des 6–16 ans, Peek n'a repéré que 48 % des enfants à orienter (spécificité de 83 %) et tendait à surestimer la vue, donc à rassurer à tort [S-10]. Au Kenya, mené par des enseignants formés, il a repéré 77 % des élèves ayant au moins un œil sous 6/12 (spécificité de 91 %) [S-9].
- **L'échec serait dangereux dans les deux sens.** Un faux « tout va bien » retarde la consultation : il peut faire plus de mal que l'absence de test. À l'inverse, trop de fausses alertes encombreraient les consultations et décourageraient les professionnels (H3).

**Pourquoi pas les autres :**
- Le doute des parents (H1) est critique, mais il se teste sans dépense, par des entretiens, dès qu'ils seront possibles.
- Le payeur est incertain, mais il existe des solutions de repli, et un mauvais payeur ne rend pas le produit dangereux.
- Le cadre légal est connu dans ses grandes lignes et son coût est estimé : c'est un coût à confirmer, pas une inconnue qui peut rendre le produit dangereux.

**Comment nous la traitons, en trois temps :**

| Quand | Action | Critère | Si le critère n'est pas atteint |
|---|---|---|---|
| **Dès que le terrain est possible, sans code** | Protocole papier en famille : symboles imprimés à 2–3 m, cache-œil, le parent mène le jeu. On observe sans aider. | 2 familles sur 3 au moins réussissent à placer la distance, à cacher un œil et à terminer en moins de 5 minutes. | On change de protocole, par exemple deux appareils ou un grand écran, avant toute conception. |
| **Phase 2, puis étude** | Choix du protocole et des appareils. Recherche d'un promoteur (service hospitalier, école d'orthoptie) et d'un financement : l'étude n'a lieu qu'une fois les deux trouvés. Étude préparée avec un service d'ophtalmologie pédiatrique ou une école d'orthoptie, avec l'avis d'un comité de protection des personnes, un dossier déposé à l'ANSM (sans autorisation à attendre pour un logiciel non invasif de classe IIa [S-38]) et la formalité CNIL (MR-001) [S-32]. Comparaison à la mesure de l'orthoptiste. La taille se calcule sur le nombre d'enfants à orienter, pas sur le total : pour qu'une sensibilité observée de 90 % ait une borne basse (intervalle de confiance à 95 %) au-dessus de 77 %, il faut environ 50 enfants à orienter, soit 250 à 500 enfants si 10 à 20 % le sont. Une centaine d'enfants ne suffirait que pour une étude pilote. | Sensibilité ≥ 85 % et spécificité ≥ 90 % : une sensibilité nettement supérieure à celle de Peek à l'école (77 %), pour une spécificité proche (91 %), avec un seuil de vision à fixer comme dans cette étude (6/12) [S-9]. | Le test n'est pas publié. |
| **Si l'échec se confirme** | Pivot préparé à l'avance | — | Tôtem reste un carnet et un outil d'orientation hors dispositif médical, ou le test est réservé à un usage encadré (infirmière scolaire, orthoptiste). |

Le test des couleurs est moins risqué : un test calibré peut atteindre ce niveau chez l'enfant [S-12]. Il dépend cependant de la liste d'appareils validés (partie 1.1).
