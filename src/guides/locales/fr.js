// French (France) words for the guide pages. The keys match en.js.
export default {
  code: 'fr',
  name: 'Français',
  tag: 'fr',
  store: 'fr',

  units: {
    gb: '{n} Go',
    mb: '{n} Mo',
    billion: '{n} Md',
    tokens: '{n} tokens',
    bits: '{n} bits',
  },

  fit: {
    excellent: 'Excellente compatibilité',
    good: 'Bonne compatibilité',
    poor: 'Compatibilité faible',
    wontRun: 'Ne fonctionnera pas',
  },

  style: { A: 'Rapide et léger', B: 'Équilibré', C: 'Le plus approfondi' },

  chrome: {
    skipLink: 'Aller au contenu',
    homeLabel: 'Accueil Witlet',
    home: 'Accueil',
    guides: 'Guides',
    privacy: 'Confidentialité',
    support: 'Assistance',
    privacyPolicy: 'Politique de confidentialité',
    terms: 'Conditions d’utilisation',
    englishOnly: 'en anglais',
    cta: 'Obtenir l’app',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    mainNav: 'Navigation principale',
    breadcrumbs: 'Vous êtes ici',
    languages: 'Cette page dans d’autres langues',
    tagline: 'Une IA privée pour le Mac que vous avez déjà.',
    trademark: 'Mac, macOS, iPhone et iPad sont des marques d’Apple Inc.',
    factsTitle: 'Les faits',
    howTitle: 'Comment faire dans Witlet',
    faqTitle: 'Questions et réponses',
    relatedTitle: 'Guides associés',
    allGuides: 'Tous les guides',
    checked: 'Faits vérifiés dans le catalogue de Witlet le {date}.',
    getTitle: 'Obtenez Witlet',
    getText:
      'Téléchargement gratuit sur l’App Store. Nécessite un Mac doté d’Apple silicon (M1 ou ultérieur) sous macOS 14 Sonoma ou version ultérieure, ou un iPhone ou iPad sous iOS ou iPadOS 17 ou version ultérieure. Aucun compte à créer.',
    storeCta: 'Voir sur l’App Store',
    wrongNote: 'Les réponses viennent d’un modèle qui tourne sur votre appareil. Elles peuvent être fausses : vérifiez tout ce qui est important.',
  },

  notFound: {
    metaTitle: 'Page introuvable — Witlet',
    description: 'Cette page n’existe pas. Rendez-vous sur la page d’accueil de Witlet ou sur la liste des guides.',
    title: 'Cette page n’est pas ici',
    text: 'L’adresse est peut-être mal saisie, ou la page a été déplacée.',
    home: 'Aller à la page d’accueil',
    guides: 'Voir tous les guides',
  },

  home: {
    metaTitle: 'Witlet — discutez avec une IA privée, hors ligne, sur Mac',
    description:
      'Witlet vérifie votre Mac, indique les modèles d’IA adaptés et en installe un. Discutez hors ligne, interrogez PDF et documents, dictez, depuis toute app.',
    eyebrow: 'Pour Mac, iPhone et iPad',
    title: 'Une IA privée qui fonctionne sur le Mac que vous avez déjà',
    subtitle:
      'Witlet vérifie votre Mac, montre quels modèles d’IA conviennent à ce que vous voulez faire et en installe un. Après un seul téléchargement, la conversation fonctionne hors ligne, et ce que vous tapez reste sur votre Mac.',
    pointsTitle: 'Ce que fait Witlet',
    points: [
      {
        title: 'Choisit un modèle adapté',
        text: 'Chaque modèle est évalué pour votre Mac avec des mots simples, de « Excellente compatibilité » à « Ne fonctionnera pas », avant tout téléchargement.',
      },
      {
        title: 'Fonctionne hors ligne',
        text: 'Le modèle s’exécute sur votre Mac. Activez le mode Avion et continuez à discuter.',
      },
      {
        title: 'Lit vos documents',
        text: 'Joignez des PDF, des fichiers Word, des feuilles de calcul et plus encore. Ils sont lus sur votre Mac, et les réponses indiquent la page dont elles sont tirées.',
      },
      {
        title: 'Trouve des réponses dans vos fichiers',
        text: 'Ajoutez des dossiers à la Bibliothèque et interrogez-les tous à la fois. Les réponses indiquent le fichier et l’endroit dont elles sont tirées.',
      },
      {
        title: 'Prend des notes de réunion',
        text: 'Enregistrez une réunion sur votre Mac. À l’arrêt, Witlet rédige un résumé, les décisions et les actions à mener.',
      },
      {
        title: 'Répond depuis n’importe quelle app',
        text: 'Sélectionnez du texte et choisissez Demander à Witlet dans le menu Services, ou appuyez sur Contrôle + Option + Commande + Espace.',
      },
      {
        title: 'Écoute et regarde',
        text: 'Dictez un message sur votre Mac. Avec un modèle qui sait regarder des images, joignez-en jusqu’à quatre.',
      },
      {
        title: 'Vos conversations restent à vous',
        text: 'Aucun compte. Les conversations restent sur votre Mac, et vous pouvez les exporter en texte brut, en Markdown ou en PDF.',
      },
    ],
    needsTitle: 'Ce qu’il vous faut',
    needs: [
      'Un Mac doté d’Apple silicon (M1 ou ultérieur).',
      'macOS 14 Sonoma ou version ultérieure.',
      '8 Go de mémoire suffisent pour les petits modèles. 16 Go ou plus sont plus confortables.',
      'Ou un iPhone ou iPad sous iOS ou iPadOS 17 ou version ultérieure.',
    ],
    guidesTitle: 'Guides',
    guidesText:
      'Des faits et des étapes pour chaque modèle, taille de mémoire, tâche, type de document et fonctionnalité.',
    guidesCta: 'Voir tous les guides',
    fullSite:
      'Le site complet de Witlet, avec la politique de confidentialité, les conditions d’utilisation et les réponses de l’assistance, est en anglais.',
    fullSiteCta: 'Ouvrir le site en anglais',
  },

  directory: {
    metaTitle: 'Guides Witlet : modèles, Mac, documents et fonctionnalités',
    description:
      'Tous les guides Witlet en une liste : modèles d’IA pour Mac, ce qui convient à chaque taille de mémoire, tâches, documents et fonctionnalités.',
    title: 'Guides Witlet',
    intro:
      'Chaque guide commence par les faits, montre ensuite comment faire dans Witlet, puis répond aux questions courantes. Les faits sur les modèles viennent du catalogue que l’app utilise elle-même.',
    sections: {
      models: { title: 'Modèles d’IA', text: 'Ce qu’il faut à chaque modèle et les Mac qui lui conviennent.' },
      memory: {
        title: 'Selon la mémoire du Mac',
        text: 'Ce qu’un Mac avec 8, 16, 24, 32 ou 64 Go peut exécuter.',
      },
      use: { title: 'Tâches', text: 'Les six assistants intégrés à Witlet.' },
      documents: { title: 'Documents', text: 'Les types de fichiers que Witlet lit sur votre Mac.' },
      features: { title: 'Fonctionnalités', text: 'Ce que l’app fait d’autre, et comment.' },
    },
  },

  model: {
    metaTitle: 'Lancer {name} sur Mac hors ligne — Witlet',
    description:
      '{name} dans Witlet pour Mac : {size} à télécharger, environ {memory} de mémoire en fonctionnement. Mac compatibles et installation.',
    title: 'Utiliser {name} sur votre Mac, hors ligne',
    intro:
      '{name} est l’un des modèles d’IA que Witlet peut télécharger et exécuter sur un Mac doté d’Apple silicon. Après le téléchargement, il répond sans connexion à Internet, et ce que vous tapez reste sur votre Mac.',
    introVision: 'Il peut regarder des images en plus de lire du texte.',
    listLabel: '{name} : téléchargement de {size}',
    rows: {
      model: 'Modèle',
      type: 'Type',
      size: 'Taille du téléchargement',
      memory: 'Mémoire en fonctionnement',
      parameters: 'Paramètres',
      bits: 'Bits par poids',
      context: 'Conversation la plus longue',
      licence: 'Licence',
      source: 'Provenance des fichiers',
      picks: 'Marqué d’une étoile par Witlet pour',
    },
    typeText: 'Texte uniquement',
    typeVision: 'Texte et images',
    memoryValue: 'Environ {memory}, estimation pour une longue conversation courante',
    parametersActive: '{total}, dont {active} utilisés à la fois',
    licenceAccept:
      'Witlet vous demande de l’accepter, ainsi que sa politique d’utilisation acceptable, avant le téléchargement.',
    sourceValue: 'Hugging Face, à une version fixe, avec vérification après le téléchargement',
    picksValue: 'Les Mac avec {sizes} de mémoire',
    picksNone: 'Ne fait pas partie des choix marqués d’une étoile. Il figure dans la liste complète des modèles.',
    fitTitle: 'Quels Mac peuvent exécuter {name} ?',
    fitIntro:
      'Ces évaluations utilisent la formule de mémoire de Witlet pour un Mac type de chaque taille. L’app mesure votre propre Mac et peut baisser une évaluation quand peu de mémoire est libre ou quand la puce écrirait moins vite que vous ne lisez.',
    fitColumns: { memory: 'Mémoire du Mac', fit: 'Compatibilité selon la mémoire' },
    fitRow: 'Un Mac avec {n} Go',
    howTitle: 'Comment utiliser {name} dans Witlet',
    steps: [
      'Téléchargez Witlet sur le Mac App Store et ouvrez-le. La configuration vérifie la puce, la mémoire et le stockage de votre Mac.',
      'Choisissez le type d’aide que vous voulez. Dans la liste des modèles, activez Détails techniques pour afficher le vrai nom des modèles.',
      'Choisissez {name} et lancez le téléchargement ({size}). Witlet vérifie les fichiers à leur arrivée.',
      'Une fois le téléchargement terminé, la conversation s’ouvre. Elle fonctionne ensuite hors ligne.',
      'Vous utilisez déjà Witlet ? Ouvrez Fenêtre ▸ Modèles (Maj + Commande + M), trouvez {name} et lancez son téléchargement. Il se fait en arrière-plan pendant que vous continuez à discuter.',
    ],
    faq: {
      memoryQ: 'De combien de mémoire {name} a-t-il besoin ?',
      memoryA:
        'Witlet estime qu’il lui faut environ {memory} pendant une longue conversation courante. Sur un Mac type, il atteint « Bonne compatibilité » ou mieux à partir de {n} Go de mémoire.',
      sizeQ: 'Quelle est la taille du téléchargement pour {name} ?',
      sizeA:
        '{size}. Witlet affiche la taille avant de commencer, vérifie les fichiers à leur arrivée et reprend là où il s’était arrêté si le téléchargement est interrompu.',
      picturesQ: '{name} peut-il regarder des images ?',
      picturesYes:
        'Oui. Joignez, collez ou déposez jusqu’à quatre images par message. Elles sont réduites sur votre Mac et enregistrées avec la conversation.',
      picturesNo:
        'Non. Il lit et écrit uniquement du texte. Il peut tout de même répondre à des questions sur des documents, car Witlet convertit les PDF, les fichiers Word et les feuilles de calcul en texte sur votre Mac. Pour les images, choisissez un modèle marqué « Texte et images ».',
      offlineQ: '{name} fonctionne-t-il sans Internet ?',
      offlineA:
        'Oui, après le téléchargement. Le modèle s’exécute sur votre Mac : la conversation continue donc de fonctionner en mode Avion.',
    },
  },

  memory: {
    metaTitle: 'Modèles d’IA hors ligne pour un Mac de {n} Go — Witlet',
    description:
      'Ce qu’un Mac avec {n} Go de mémoire peut exécuter hors ligne : les trois modèles marqués d’une étoile par Witlet, leur taille et tout le catalogue.',
    title: 'Modèles d’IA pour un Mac avec {n} Go de mémoire',
    intro:
      'Sur un Mac avec {n} Go de mémoire, Witlet prévoit de laisser environ {reserved} à macOS et aux apps courantes. Le reste détermine quels modèles d’IA fonctionnent bien. Voici les trois modèles que Witlet marque d’une étoile pour cette taille, puis tous ceux qu’il propose.',
    listLabel: 'Mac avec {n} Go de mémoire',
    rows: {
      memory: 'Mémoire du Mac',
      reserved: 'Réservé à macOS et aux apps',
      limit: 'Maximum utilisable par un modèle',
      picks: 'Modèles marqués d’une étoile',
    },
    about: 'Environ {value}',
    picksTitle: 'Les trois modèles marqués d’une étoile',
    picksColumns: {
      option: 'Choix',
      model: 'Modèle',
      size: 'Téléchargement',
      memory: 'Mémoire en fonctionnement',
      fit: 'Compatibilité selon la mémoire',
    },
    allTitle: 'Tous les modèles sur un Mac de {n} Go',
    allIntro:
      'Les évaluations utilisent la formule de mémoire de Witlet pour un Mac type de cette taille. L’app mesure votre propre Mac et peut baisser une évaluation quand peu de mémoire est libre ou quand la puce écrirait moins vite que vous ne lisez.',
    allColumns: { model: 'Modèle', type: 'Type', size: 'Téléchargement', fit: 'Compatibilité selon la mémoire' },
    steps: [
      'Vous ne savez pas combien de mémoire a votre Mac ? Ouvrez le menu Pomme et choisissez À propos de ce Mac.',
      'Ouvrez Witlet. La configuration lit la puce, la mémoire et le stockage, puis indique en une phrase ce que ce Mac peut exécuter.',
      'Choisissez le type d’aide que vous voulez, puis l’un des modèles marqués d’une étoile, et téléchargez-le.',
      'Discutez hors ligne. Pour ajouter ou supprimer un modèle plus tard, ouvrez Fenêtre ▸ Modèles (Maj + Commande + M).',
    ],
    faq: {
      pickQ: 'Quel modèle d’IA choisir sur un Mac de {n} Go ?',
      pickA:
        'Witlet en marque trois d’une étoile. Rapide et léger : {a}. Équilibré : {b}. Le plus approfondi : {c}. Dans l’app, ils sont décrits avec des mots simples, et leur nom s’affiche quand Détails techniques est activé.',
      otherQ: 'Mon Mac a une autre quantité de mémoire. Quel guide s’applique ?',
      otherA:
        'Witlet retient la plus grande des tailles 8, 16, 24, 32 ou 64 Go dont votre Mac dispose. Un Mac de 18 Go est traité comme un Mac de 16 Go, et un Mac de 96 Go comme un Mac de 64 Go.',
      freezeQ: 'Un modèle peut-il bloquer un Mac de {n} Go ?',
      freezeA:
        'Witlet ne charge pas un modèle qui demande plus de mémoire que macOS ne lui en accorde, ou plus qu’il n’y en a de libre à ce moment-là. Vous recevez un message clair à la place. Fermer d’autres apps peut libérer assez de mémoire quand la marge est faible.',
      macsQ: 'Quels Mac sont compatibles avec Witlet ?',
      macsA:
        'Les Mac dotés d’Apple silicon (M1 ou ultérieur) sous macOS 14 Sonoma ou version ultérieure. Les Mac à processeur Intel ne sont pas pris en charge. 8 Go de mémoire suffisent pour les petits modèles, et 16 Go ou plus sont plus confortables.',
    },
  },

  use: {
    rows: {
      assistant: 'Assistant dans Witlet',
      purpose: 'À quoi il sert',
      behaviour: 'Comment il répond',
      models: 'Fonctionne avec',
      limits: 'Bon à savoir',
    },
    modelsValue: 'Tous les modèles de Witlet. Chacun accepte des documents joints.',
    steps: [
      'Pendant la configuration, choisissez {label} à l’étape Votre tâche.',
      'Plus tard, commencez une nouvelle conversation, cliquez sur le bouton de l’assistant dans la barre d’outils (Option + Commande + A) et choisissez {label}.',
      'Tapez votre message, ou dictez-le avec Maj + Commande + D. Si la question porte sur un document, joignez-le avec Maj + Commande + A.',
      'Depuis une autre app, sélectionnez du texte, cliquez dessus en maintenant la touche Contrôle enfoncée et choisissez Services ▸ Demander à Witlet.',
    ],
    items: {
      write: {
        label: 'Écrire et réécrire',
        metaTitle: 'Assistant de rédaction IA hors ligne pour Mac — Witlet',
        description:
          'Écrivez et réécrivez e-mails, lettres et publications avec un modèle d’IA sur votre Mac. Witlet fonctionne hors ligne, et vos textes restent sur le Mac.',
        title: 'Un assistant de rédaction hors ligne pour votre Mac',
        intro:
          'Écrire et réécrire est l’un des six assistants intégrés à Witlet. Il aide à rédiger des e-mails, des lettres et des publications, et il fonctionne sur votre Mac : vos brouillons y restent.',
        purpose: 'E-mails, lettres et publications, avec vos propres mots',
        behaviour: 'Il a pour consigne d’être chaleureux et clair, et de respecter votre propos et votre style.',
        limits:
          'Un petit modèle sur un Mac de 8 Go écrit des textes plus courts et plus simples qu’un modèle plus grand sur 16 Go ou plus.',
        faq: [
          {
            q: 'Ce que j’écris est-il envoyé quelque part ?',
            a: 'Non. Le modèle s’exécute sur votre Mac, et la conversation y est stockée. Une fois le modèle téléchargé, la rédaction fonctionne sans connexion à Internet.',
          },
          {
            q: 'Gardera-t-il mon style ?',
            a: 'L’assistant a pour consigne de respecter votre propos et votre style. Relisez le résultat avant de l’envoyer. Les réponses peuvent être fausses ou ne pas vous ressembler.',
          },
          {
            q: 'Puis-je l’utiliser dans Mail ou une autre app ?',
            a: 'Oui. Sélectionnez du texte dans n’importe quelle app, cliquez dessus en maintenant la touche Contrôle enfoncée et choisissez Services ▸ Demander à Witlet, ou appuyez sur Contrôle + Option + Commande + Espace. Le panneau propose l’action Rédiger une réponse.',
          },
        ],
      },
      summarise: {
        label: 'Résumer des documents',
        metaTitle: 'Résumer des documents hors ligne sur Mac — Witlet',
        description:
          'Obtenez les points clés des longs rapports et articles avec un modèle d’IA sur votre Mac. Witlet lit PDF, Word et feuilles de calcul sans les envoyer.',
        title: 'Résumer des documents hors ligne sur votre Mac',
        intro:
          'Résumer des documents est l’un des six assistants intégrés à Witlet. Joignez un rapport ou un article et demandez-en les points clés. Le fichier est lu sur votre Mac et n’est envoyé nulle part.',
        purpose: 'Les points clés des longs rapports et articles',
        behaviour: 'Il a pour consigne de résumer avec exactitude et concision, dans un langage simple.',
        limits:
          'Un long document est découpé en parties, et seules celles qui correspondent le mieux à chaque question sont transmises au modèle. Sur un Mac de 8 Go, les documents courts donnent les meilleurs résultats.',
        faq: [
          {
            q: 'Quelle longueur de document peut-il résumer ?',
            a: 'Un message peut contenir jusqu’à trois documents de 25 Mo maximum chacun. Un long document est découpé en parties, et seules celles qui correspondent le mieux à votre question sont utilisées : pour un long fichier, posez donc vos questions un sujet à la fois.',
          },
          {
            q: 'Quels fichiers puis-je joindre ?',
            a: 'Les PDF, y compris numérisés, les fichiers Word, RTF, HTML, Markdown, le texte brut et le code, ainsi que les feuilles de calcul Excel, CSV et TSV. Les fichiers Numbers et l’ancien format .xls ne peuvent pas être lus.',
          },
          {
            q: 'Le document est-il envoyé en ligne ?',
            a: 'Non. Witlet le convertit en texte sur votre Mac. La conversation conserve ce texte, pas le fichier lui-même.',
          },
        ],
      },
      study: {
        label: 'Étudier et expliquer',
        metaTitle: 'Assistant d’étude IA hors ligne pour Mac — Witlet',
        description:
          'Obtenez des explications claires, étape par étape, d’un modèle d’IA exécuté sur votre Mac. Witlet fonctionne hors ligne et vous aide donc même sans réseau.',
        title: 'Un assistant d’étude hors ligne pour votre Mac',
        intro:
          'Étudier et expliquer est l’un des six assistants intégrés à Witlet. Demandez-lui d’expliquer un sujet étape par étape. Il fonctionne sur votre Mac, donc même sans réseau.',
        purpose: 'Des explications claires, étape par étape, sur de nouveaux sujets',
        behaviour:
          'Il a pour consigne d’être un tuteur patient, d’expliquer étape par étape et de vérifier que vous avez compris.',
        limits:
          'Witlet n’est pas une source officielle pour les examens. Vérifiez tout ce qui est important dans vos supports de cours.',
        faq: [
          {
            q: 'Puis-je étudier sans connexion à Internet ?',
            a: 'Oui. Une fois le modèle téléchargé, la conversation fonctionne sur votre Mac, y compris en mode Avion.',
          },
          {
            q: 'Puis-je poser des questions sur mes notes ou sur un chapitre de manuel ?',
            a: 'Oui. Joignez jusqu’à trois documents par message, par exemple un PDF ou un fichier Word. Les réponses indiquent la page ou la section dont elles sont tirées.',
          },
          {
            q: 'Puis-je me fier aux explications ?',
            a: 'Pas aveuglément. Les réponses proviennent d’un modèle exécuté sur votre Mac, et elles peuvent être fausses ou incomplètes. Vérifiez tout ce sur quoi vous serez évalué.',
          },
        ],
      },
      translate: {
        label: 'Traduire',
        metaTitle: 'Traduire un texte hors ligne sur Mac avec l’IA — Witlet',
        description:
          'Traduisez du texte avec un modèle d’IA exécuté sur votre Mac. Witlet fonctionne hors ligne et n’envoie rien à un service de traduction.',
        title: 'Traduire du texte hors ligne sur votre Mac',
        intro:
          'Traduire est l’un des six assistants intégrés à Witlet. Collez ou dictez un texte et demandez-le dans une autre langue. Le modèle s’exécute sur votre Mac : le texte n’est donc pas envoyé à un service de traduction.',
        purpose: 'Des traductions naturelles entre les langues',
        behaviour:
          'Il a pour consigne de traduire fidèlement et naturellement, sans modifier les noms ni les nombres.',
        limits:
          'Les langues qui donnent de bons résultats dépendent du modèle choisi. Witlet n’indique pas les langues de chaque modèle : essayez d’abord avec un texte court.',
        faq: [
          {
            q: 'Quelles langues peut-il traduire ?',
            a: 'Cela dépend du modèle. Witlet ne publie pas de liste de langues pour chaque modèle. Essayez avec un texte court que vous pouvez vérifier, et passez à un modèle plus grand si le résultat est médiocre.',
          },
          {
            q: 'Mon texte est-il envoyé à un service de traduction ?',
            a: 'Non. Le modèle s’exécute sur votre Mac. Après le téléchargement, la traduction fonctionne sans connexion à Internet.',
          },
          {
            q: 'Peut-il traduire un document entier ?',
            a: 'Vous pouvez joindre un document et en demander des passages dans une autre langue. Un long document est découpé en parties, et seules certaines servent à chaque question : Witlet n’est donc pas un outil pour traduire un fichier complet page par page.',
          },
        ],
      },
      brainstorm: {
        label: 'Trouver des idées et planifier',
        metaTitle: 'Brainstorming et plans hors ligne avec l’IA sur Mac — Witlet',
        description:
          'Obtenez idées, noms, plans et projets d’un modèle d’IA exécuté sur votre Mac. Witlet fonctionne hors ligne, et vos idées inachevées restent sur votre Mac.',
        title: 'Trouver des idées et planifier hors ligne sur votre Mac',
        intro:
          'Trouver des idées et planifier est l’un des six assistants intégrés à Witlet. Demandez-lui des idées, des noms, un plan ou un programme. Il fonctionne sur votre Mac : vos premières idées restent privées.',
        purpose: 'Idées, noms, plans et projets',
        behaviour: 'Il a pour consigne d’être un partenaire créatif et de proposer des idées variées et pratiques.',
        limits:
          'Le modèle ne sait rien de ce qui s’est passé après son entraînement et ne peut rien chercher en ligne. Vérifiez vous-même les faits, les dates et les prix.',
        faq: [
          {
            q: 'Peut-il chercher des idées sur le Web ?',
            a: 'Non. Witlet ne navigue pas sur le Web. Les idées viennent du modèle sur votre Mac : vérifiez donc vous-même les faits, les dates et les prix.',
          },
          {
            q: 'Puis-je regrouper les conversations qui vont ensemble ?',
            a: 'Oui. Placez-les dans un projet, un dossier nommé dans la barre latérale. Un projet peut avoir son propre assistant pour les nouvelles conversations.',
          },
          {
            q: 'Puis-je enregistrer un plan qu’il a écrit ?',
            a: 'Oui. Exportez la conversation en texte brut, en Markdown ou en PDF, ou copiez la dernière réponse avec Maj + Commande + C.',
          },
        ],
      },
      code: {
        label: 'Aide au code',
        metaTitle: 'Assistant de programmation IA hors ligne pour Mac — Witlet',
        description:
          'Expliquez, corrigez et écrivez du code avec un modèle d’IA sur votre Mac. Witlet fonctionne hors ligne, colore le code et garde vos sources sur le Mac.',
        title: 'Un assistant de programmation hors ligne pour votre Mac',
        intro:
          'Aide au code est l’un des six assistants intégrés à Witlet. Collez du code et demandez-lui de l’expliquer, de le corriger ou d’écrire quelque chose. Le modèle s’exécute sur votre Mac : votre code source n’est envoyé nulle part.',
        purpose: 'Expliquer, corriger et écrire du code',
        behaviour: 'Il a pour consigne d’être rigoureux, d’expliquer brièvement les corrections et de montrer le code.',
        limits:
          'Sur un Mac de 8 Go, il convient aux courts extraits. 16 Go ou plus conviennent mieux aux morceaux de code plus importants. Witlet n’exécute pas le code et ne le teste pas.',
        faq: [
          {
            q: 'Mon code est-il envoyé à un serveur ?',
            a: 'Non. Le modèle s’exécute sur votre Mac, et la conversation y est stockée.',
          },
          {
            q: 'Peut-il lire mes fichiers source ?',
            a: 'Oui. Joignez jusqu’à trois fichiers par message, de 25 Mo maximum chacun. Le code source, les fichiers JSON et les fichiers journaux sont lus comme du texte.',
          },
          {
            q: 'Quels langages de programmation connaît-il ?',
            a: 'Cela dépend du modèle choisi. Witlet n’indique pas les langages de chaque modèle. Dans les réponses, le code est coloré selon le langage.',
          },
        ],
      },
    },
  },

  documents: {
    rows: {
      files: 'Types de fichiers',
      perMessage: 'Dans un message',
      models: 'Fonctionne avec',
      read: 'Lieu de lecture',
      cites: 'Les réponses indiquent',
      kept: 'Ce que la conversation conserve',
      cannot: 'Ne peut pas lire',
    },
    perMessageValue: 'Jusqu’à {count} documents, de {mb} Mo chacun',
    modelsValue: 'Tous les modèles, pas seulement ceux qui savent regarder des images',
    readValue: 'Sur votre Mac. Rien n’est envoyé en ligne.',
    keptValue: 'Le texte lu, pas le fichier',
    cites: { page: 'La page', section: 'La section', row: 'La feuille et la ligne' },
    steps: [
      'Ouvrez une conversation dans Witlet.',
      'Cliquez sur le trombone dans le champ de message (Maj + Commande + A), déposez-y le fichier, ou copiez le fichier dans le Finder et collez-le.',
      'Posez votre question. Les questions suivantes continuent d’utiliser le document.',
      'Dans le Finder, vous pouvez aussi sélectionner des fichiers, cliquer dessus en maintenant la touche Contrôle enfoncée et choisir Services ▸ Demander à Witlet à propos des fichiers.',
    ],
    commonFaq: [
      {
        q: 'Mon fichier est-il envoyé en ligne ?',
        a: 'Non. Witlet convertit le fichier en texte sur votre Mac, et le modèle qui répond s’exécute lui aussi sur votre Mac. La conversation conserve le texte, pas le fichier.',
      },
      {
        q: 'Quelle longueur le document peut-il avoir ?',
        a: 'Un fichier peut peser jusqu’à 25 Mo, et un message peut en contenir jusqu’à trois. Un long document est découpé en parties, et seules celles qui correspondent le mieux à chaque question sont transmises au modèle. L’indicateur de contexte le signale quand c’est le cas.',
      },
    ],
    items: {
      pdf: {
        label: 'PDF',
        metaTitle: 'Discuter avec un PDF hors ligne sur Mac — Witlet',
        description:
          'Posez des questions sur un PDF à un modèle d’IA exécuté sur votre Mac. Witlet le lit en local, n’envoie rien en ligne et indique la page dans ses réponses.',
        title: 'Discuter avec un PDF hors ligne sur votre Mac',
        intro:
          'Witlet lit un PDF sur votre Mac et vous permet de poser des questions à son sujet. Le fichier n’est pas envoyé en ligne, et les réponses indiquent la page dont elles sont tirées.',
        cannot: 'Les PDF protégés par un mot de passe. Supprimez le mot de passe, puis joignez à nouveau le fichier.',
        faq: [
          {
            q: 'Peut-il lire un PDF numérisé ?',
            a: 'Oui. Les pages numérisées sont lues par reconnaissance de texte sur votre Mac. Si aucun mot n’est reconnaissable, Witlet vous le dit.',
          },
          {
            q: 'Peut-il ouvrir un PDF protégé par un mot de passe ?',
            a: 'Non. Supprimez d’abord le mot de passe, puis joignez à nouveau le fichier.',
          },
        ],
      },
      'scanned-pdf': {
        label: 'PDF numérisé',
        metaTitle: 'Interroger un PDF numérisé hors ligne sur Mac — Witlet',
        description:
          'Witlet lit les pages de PDF numérisés par reconnaissance de texte sur votre Mac, puis répond à vos questions avec un modèle d’IA local. Rien n’est envoyé.',
        title: 'Poser des questions sur un PDF numérisé, hors ligne',
        intro:
          'Un PDF numérisé contient des images de pages, pas du texte. Witlet reconnaît les mots sur votre Mac, puis vous permet de poser des questions à leur sujet. Rien n’est envoyé à un service de reconnaissance.',
        cannot:
          'Les numérisations où aucun mot n’est reconnaissable, comme les pages blanches ou les images sans écriture. Witlet vous le dit.',
        faq: [
          {
            q: 'La numérisation est-elle envoyée à un service de reconnaissance ?',
            a: 'Non. Les mots sont reconnus sur votre Mac.',
          },
          {
            q: 'Faut-il un modèle qui sait regarder des images ?',
            a: 'Non. Les pages numérisées sont d’abord converties en texte : cela fonctionne donc avec tous les modèles.',
          },
        ],
      },
      word: {
        label: 'Word',
        metaTitle: 'Discuter avec un document Word hors ligne sur Mac — Witlet',
        description:
          'Posez des questions sur un fichier Word (.docx ou .doc) à un modèle d’IA sur votre Mac. Witlet le lit en local et indique la section dans ses réponses.',
        title: 'Discuter avec un document Word hors ligne sur votre Mac',
        intro:
          'Witlet lit les fichiers Word sur votre Mac, au format .docx comme à l’ancien format .doc, et vous permet de poser des questions à leur sujet. Word n’a pas besoin d’être installé pour cela, et le fichier n’est pas envoyé en ligne.',
        cannot: 'Aucune limite connue pour les fichiers Word. Un fichier sans texte à lire est signalé.',
        faq: [
          {
            q: 'Dois-je avoir installé Microsoft Word ?',
            a: 'Non. Witlet lit le fichier lui-même.',
          },
          {
            q: 'Modifie-t-il mon document ?',
            a: 'Non. Witlet se contente de lire le fichier. Pour utiliser une réponse, copiez-la et collez-la dans votre document.',
          },
        ],
      },
      excel: {
        label: 'Excel',
        metaTitle: 'Interroger un fichier Excel hors ligne sur Mac — Witlet',
        description:
          'Posez des questions sur un classeur Excel (.xlsx) à un modèle d’IA sur votre Mac. Witlet lit chaque feuille comme un tableau et peut indiquer la ligne.',
        title: 'Poser des questions sur un fichier Excel, hors ligne',
        intro:
          'Witlet lit un classeur Excel (.xlsx) sur votre Mac, à raison d’un tableau par feuille, et vous permet de poser des questions à son sujet. Les réponses peuvent indiquer la feuille et la ligne dont elles sont tirées.',
        cannot:
          'L’ancien format .xls et les fichiers Numbers. Enregistrez un fichier .xls au format .xlsx ou CSV. Dans Numbers, choisissez Fichier ▸ Exporter vers ▸ Excel ou CSV.',
        faq: [
          {
            q: 'Peut-il lire les fichiers .xls ou Numbers ?',
            a: 'Non. Enregistrez un fichier .xls au format Classeur Excel (.xlsx) ou CSV. Dans Numbers, choisissez Fichier ▸ Exporter vers ▸ Excel ou CSV, puis joignez ce fichier.',
          },
          {
            q: 'Peut-il faire les calculs à ma place ?',
            a: 'Il peut répondre à des questions sur le tableau, mais un modèle peut se tromper dans les calculs. Vérifiez les totaux dans votre feuille de calcul.',
          },
        ],
      },
      csv: {
        label: 'CSV',
        metaTitle: 'Interroger un fichier CSV hors ligne sur Mac — Witlet',
        description:
          'Posez des questions sur un fichier CSV ou TSV à un modèle d’IA exécuté sur votre Mac. Witlet le lit en local comme un tableau et peut indiquer la ligne.',
        title: 'Poser des questions sur un fichier CSV, hors ligne',
        intro:
          'Witlet lit les fichiers CSV et TSV sur votre Mac comme des tableaux et vous permet de poser des questions à leur sujet. Les réponses peuvent indiquer la ligne dont elles sont tirées, et le fichier n’est pas envoyé en ligne.',
        cannot: 'Aucune limite connue pour les fichiers CSV et TSV. Un fichier sans texte à lire est signalé.',
        faq: [
          {
            q: 'Lit-il aussi les fichiers séparés par des tabulations ?',
            a: 'Oui. Les fichiers séparés par des virgules (.csv) comme ceux séparés par des tabulations (.tsv) sont lus comme des tableaux.',
          },
          {
            q: 'Peut-il faire les calculs à ma place ?',
            a: 'Il peut répondre à des questions sur le tableau, mais un modèle peut se tromper dans les calculs. Vérifiez les totaux dans un tableur.',
          },
        ],
      },
      markdown: {
        label: 'Markdown',
        metaTitle: 'Discuter avec des notes Markdown hors ligne sur Mac — Witlet',
        description:
          'Posez des questions sur des fichiers Markdown à un modèle d’IA sur votre Mac. Witlet lit les .md en local et exporte aussi les conversations en Markdown.',
        title: 'Discuter avec des notes Markdown hors ligne sur votre Mac',
        intro:
          'Witlet lit les fichiers Markdown (.md et .markdown) sur votre Mac et vous permet de poser des questions à leur sujet. Les réponses sont écrites en texte mis en forme, et une conversation peut être exportée en Markdown.',
        cannot: 'Aucune limite connue pour les fichiers Markdown. Un fichier sans texte à lire est signalé.',
        faq: [
          {
            q: 'Puis-je récupérer la réponse en Markdown ?',
            a: 'Oui. Exportez la conversation en Markdown avec Maj + Commande + E. Le fichier comporte un en-tête YAML avec le titre, le modèle et les dates.',
          },
          {
            q: 'Combien de fichiers Markdown puis-je joindre ?',
            a: 'Jusqu’à trois par message, de 25 Mo maximum chacun.',
          },
        ],
      },
      text: {
        label: 'Texte brut',
        metaTitle: 'Discuter avec un fichier texte ou journal, hors ligne — Witlet',
        description:
          'Posez des questions sur des fichiers texte et des fichiers journaux à un modèle d’IA exécuté sur votre Mac. Witlet les lit en local, et rien n’est envoyé.',
        title: 'Discuter avec un fichier texte ou un fichier journal, hors ligne',
        intro:
          'Witlet lit les fichiers de texte brut et les fichiers journaux (logs) sur votre Mac et vous permet de poser des questions à leur sujet. Rien n’est envoyé en ligne : un journal contenant des informations privées reste donc sur votre Mac.',
        cannot: 'Aucune limite connue pour les fichiers texte. Un fichier sans texte à lire est signalé.',
        faq: [
          {
            q: 'Peut-il lire un très long journal ?',
            a: 'Un fichier peut peser jusqu’à 25 Mo. Un long fichier est découpé en parties, et seules celles qui correspondent le mieux à votre question sont transmises au modèle : précisez donc l’erreur ou l’heure qui vous intéresse.',
          },
          {
            q: 'Puis-je coller du texte sans fichier ?',
            a: 'Oui. Collez-le dans le champ de message, ou sélectionnez-le dans une autre app et choisissez Services ▸ Demander à Witlet.',
          },
        ],
      },
      code: {
        label: 'Code et JSON',
        metaTitle: 'Interroger du code et des fichiers JSON hors ligne — Witlet',
        description:
          'Posez des questions sur du code source et des fichiers JSON à un modèle d’IA sur votre Mac. Witlet les lit en local : votre code n’est envoyé nulle part.',
        title: 'Poser des questions sur du code et des fichiers JSON, hors ligne',
        intro:
          'Witlet lit le code source et les fichiers JSON sur votre Mac comme du texte et vous permet de poser des questions à leur sujet. Le modèle s’exécute en local : votre code n’est donc pas envoyé à un serveur.',
        cannot: 'Witlet lit le code. Il ne l’exécute pas et ne le teste pas.',
        faq: [
          {
            q: 'Combien de fichiers puis-je joindre ?',
            a: 'Jusqu’à trois par message, de 25 Mo maximum chacun.',
          },
          {
            q: 'Le code est-il coloré dans les réponses ?',
            a: 'Oui. Dans les réponses, le code est coloré selon le langage, avec un bouton pour le copier.',
          },
        ],
      },
      html: {
        label: 'HTML',
        metaTitle: 'Discuter avec un fichier HTML hors ligne sur Mac — Witlet',
        description:
          'Posez des questions sur une page web enregistrée à un modèle d’IA sur votre Mac. Witlet lit le texte du fichier HTML en local et n’envoie rien en ligne.',
        title: 'Discuter avec un fichier HTML hors ligne sur votre Mac',
        intro:
          'Witlet lit le texte d’un fichier HTML enregistré sur votre Mac et vous permet de poser des questions à son sujet. Les scripts et les styles sont laissés de côté, et les titres délimitent les sections que les réponses indiquent.',
        cannot:
          'Les adresses web. Witlet n’ouvre pas lui-même les pages web : enregistrez donc d’abord la page dans un fichier.',
        faq: [
          {
            q: 'Puis-je lui donner une adresse web ?',
            a: 'Non. Witlet n’ouvre pas les pages web. Enregistrez la page dans un fichier HTML, ou sélectionnez le texte dans votre navigateur et choisissez Services ▸ Demander à Witlet.',
          },
          {
            q: 'Lit-il les images de la page ?',
            a: 'Non. Il lit le texte du fichier HTML.',
          },
        ],
      },
      rtf: {
        label: 'RTF',
        metaTitle: 'Discuter avec un document RTF hors ligne sur Mac — Witlet',
        description:
          'Posez des questions sur des documents RTF et RTFD à un modèle d’IA exécuté sur votre Mac. Witlet les lit en local, et rien n’est envoyé en ligne.',
        title: 'Discuter avec un document RTF hors ligne sur votre Mac',
        intro:
          'Witlet lit les documents en texte enrichi (.rtf et .rtfd) sur votre Mac et vous permet de poser des questions à leur sujet. Le fichier n’est pas envoyé en ligne.',
        cannot: 'Aucune limite connue pour les fichiers RTF. Un fichier sans texte à lire est signalé.',
        faq: [
          {
            q: 'Lit-il aussi les fichiers .rtfd ?',
            a: 'Oui. Witlet lit les documents .rtf comme les documents .rtfd.',
          },
          {
            q: 'Modifie-t-il mon document ?',
            a: 'Non. Witlet se contente de lire le fichier.',
          },
        ],
      },
    },
  },

  features: {
    items: {
      'quick-ask': {
        label: 'Quick Ask',
        metaTitle: 'IA hors ligne dans toutes les apps Mac : Quick Ask — Witlet',
        description:
          'Sélectionnez du texte dans n’importe quelle app Mac et interrogez Witlet par le menu Services ou un raccourci. Un petit panneau répond sur votre Mac.',
        title: 'Poser une question depuis n’importe quelle app Mac avec Quick Ask',
        intro:
          'Quick Ask est un petit panneau qui s’ouvre par-dessus l’app que vous utilisez. Sélectionnez du texte, posez une question ou choisissez une action rapide, et le modèle sur votre Mac répond. Rien de ce qui se trouve dans le panneau n’est enregistré, sauf si vous le demandez.',
        rows: [
          [
            'S’ouvre avec',
            'Contrôle + Option + Commande + Espace, de n’importe où, même par-dessus les apps en plein écran',
          ],
          ['Depuis du texte sélectionné', 'Services ▸ Demander à Witlet, ou Services ▸ Résumer avec Witlet'],
          ['Depuis des fichiers dans le Finder', 'Services ▸ Demander à Witlet à propos des fichiers'],
          [
            'Actions rapides',
            'Résumer, Expliquer, Points clés, Rédiger une réponse (Commande + 1 à Commande + 4)',
          ],
          [
            'Enregistré',
            'Rien, sauf si vous choisissez Continuer dans Witlet. Le panneau est vidé après être resté masqué 10 minutes.',
          ],
          ['Autorisations', 'Aucune autorisation supplémentaire n’est nécessaire'],
        ],
        steps: [
          'Sélectionnez du texte dans Mail, Safari ou toute autre app.',
          'Cliquez sur la sélection en maintenant la touche Contrôle enfoncée et choisissez Services ▸ Demander à Witlet, ou appuyez sur Contrôle + Option + Commande + Espace.',
          'Tapez une question, ou choisissez une action rapide comme Résumer ou Rédiger une réponse.',
          'Copiez la réponse avec Maj + Commande + C, ou choisissez Continuer dans Witlet pour la conserver comme conversation enregistrée.',
        ],
        faq: [
          {
            q: 'Puis-je changer le raccourci clavier ?',
            a: 'Oui. Ouvrez Witlet ▸ Réglages ▸ Quick Ask pour le modifier ou le désactiver. Si les touches sont déjà prises, Witlet vous le dit et garde les anciennes.',
          },
          {
            q: 'Witlet doit-il être ouvert ?',
            a: 'Tant que le raccourci est activé, Witlet continue de fonctionner après la fermeture de sa dernière fenêtre. Vous pouvez aussi le faire ouvrir à l’ouverture de session, dans Réglages ▸ Quick Ask.',
          },
          {
            q: 'Le texte sélectionné est-il envoyé quelque part ?',
            a: 'Non. macOS transmet la sélection à Witlet sur votre Mac, et le modèle qui répond s’y exécute.',
          },
        ],
      },
      dictation: {
        label: 'Dictée',
        metaTitle: 'Dicter à une IA hors ligne sur Mac — Witlet',
        description:
          'Dictez votre message dans Witlet pour Mac. La voix est reconnue uniquement sur votre Mac, sans repli vers un serveur, et rien ne part avant l’envoi.',
        title: 'Dicter votre message sur votre Mac',
        intro:
          'Dans Witlet, vous pouvez dicter un message et voir les mots apparaître dans le champ de message à mesure que vous parlez. Vous choisissez la langue que vous parlez et la téléchargez une seule fois. Ensuite, la voix est reconnue sur votre Mac et l’audio n’est envoyé nulle part.',
        rows: [
          ['Démarre avec', 'Le micro dans le champ de message, ou Maj + Commande + D'],
          ['Reconnaissance', 'Uniquement sur votre Mac'],
          ['Langues', '95 langues et variantes, chacune téléchargée une seule fois (environ 35 Mo)'],
          ['Où vont les mots', 'Dans le champ de message, à l’emplacement du curseur, à mesure que vous parlez'],
          ['Conservé', 'Le texte que vous envoyez. Aucun enregistrement n’est conservé.'],
          ['Annuler', 'Échap retire les mots dictés'],
          ['Options', 'Double-cliquez sur le micro pour choisir un autre micro, la langue ou « Maintenir pour enregistrer »'],
          ['Autorisations', 'macOS demande l’accès au micro la première fois'],
        ],
        steps: [
          'Cliquez sur le micro dans le champ de message, ou appuyez sur Maj + Commande + D.',
          'La première fois, choisissez la langue que vous parlez et téléchargez-la, puis autorisez le micro quand macOS le demande.',
          'Parlez. Les mots apparaissent dans le champ de message à mesure que vous parlez, et vous pouvez taper en même temps.',
          'Cliquez de nouveau sur le micro ou appuyez sur Retour pour arrêter. Modifiez les mots si vous le souhaitez, puis envoyez.',
        ],
        faq: [
          {
            q: 'Ma voix est-elle envoyée à un serveur ?',
            a: 'Non. La voix est reconnue sur votre Mac, sans repli vers un serveur. Seul le téléchargement de la langue utilise Internet, une fois.',
          },
          {
            q: 'Dans quelles langues puis-je dicter ?',
            a: 'Dans 95 langues et variantes. Changez la vôtre dans Réglages ▸ Voix, où vous pouvez aussi supprimer des téléchargements. La voix n’est pas disponible en tagalog ni en créole haïtien.',
          },
          {
            q: 'Un enregistrement est-il conservé ?',
            a: 'Non. Les mots vont dans le champ de message, et l’audio n’est pas conservé.',
          },
          {
            q: 'La dictée ne démarre pas. Que dois-je vérifier ?',
            a: 'Vérifiez que vous avez choisi une langue parlée dans Réglages ▸ Voix et que Witlet est autorisé à utiliser le micro dans Réglages Système. Si le micro est désactivé, le champ de message l’indique et peut ouvrir Réglages Système.',
          },
        ],
      },
      'voice-mode': {
        label: 'Mode vocal',
        metaTitle: 'Parler à une IA hors ligne sur Mac, iPhone et iPad — Witlet',
        description:
          'Parlez à un modèle d’IA dans Witlet, les mains libres. Il écoute, répond à voix haute et s’arrête si vous l’interrompez. Votre voix reste sur l’appareil.',
        title: 'Parler avec votre modèle, les mains libres',
        intro:
          'En Mode vocal, vous parlez au modèle au lieu d’écrire. Witlet écoute, envoie vos paroles quand vous faites une pause et lit la réponse à voix haute à mesure qu’elle s’écrit. Tout se passe uniquement sur votre appareil.',
        rows: [
          ['Démarre avec', 'Le bouton en forme d’onde du champ de message, ou Contrôle + Commande + V sur Mac'],
          ['Fonctionne sur', 'Mac, iPhone et iPad'],
          ['Langues', '95 langues et variantes, chacune téléchargée une seule fois (environ 35 Mo)'],
          ['Interrompre', 'Parlez pendant la réponse, et elle s’arrête'],
          ['Conservé', 'Les mots, dans la conversation. Aucun enregistrement n’est conservé.'],
          ['Réglages', 'Réglages ▸ Voix : la langue, la voix et le débit de parole'],
        ],
        steps: [
          'Ouvrez une conversation et appuyez sur le bouton en forme d’onde, ou choisissez Conversation ▸ Démarrer une conversation vocale sur Mac.',
          'La première fois, choisissez la langue que vous parlez, téléchargez-la et autorisez le micro.',
          'Parlez. Quand vous faites une pause, Witlet envoie vos paroles et lit la réponse à voix haute.',
          'Parlez par-dessus pour l’interrompre. À la fin, tout l’échange se trouve dans la conversation.',
        ],
        faq: [
          {
            q: 'Ma voix est-elle envoyée à un serveur ?',
            a: 'Non. La voix est transformée en texte sur votre appareil, et l’une des voix d’Apple y lit la réponse. Aucun enregistrement n’est conservé.',
          },
          {
            q: 'Le Mode vocal fonctionne-t-il hors ligne ?',
            a: 'Oui, une fois un modèle et votre langue téléchargés.',
          },
          {
            q: 'Et si j’arrête de parler ?',
            a: 'Après environ 30 secondes de silence, Witlet se met en pause et coupe le micro. Relancez-le quand vous voulez.',
          },
        ],
      },
      'iphone-ipad': {
        label: 'iPhone et iPad',
        metaTitle: 'IA privée et hors ligne sur iPhone et iPad — Witlet',
        description:
          'Utilisez un modèle d’IA sur votre iPhone ou iPad avec Witlet : conversation hors ligne, Mode vocal, photos, documents numérisés et fichiers. Sans compte.',
        title: 'Witlet sur iPhone et iPad',
        intro:
          'Witlet fait tourner des modèles d’IA sur iPhone et iPad comme sur Mac. La configuration vérifie l’appareil, recommande des modèles adaptés à sa mémoire et télécharge celui que vous choisissez. Ensuite, la conversation fonctionne hors ligne.',
        rows: [
          ['Nécessite', 'iOS ou iPadOS 17 ou version ultérieure. Si l’appareil ne peut exécuter aucun modèle, la configuration vous le dit.'],
          ['Conversations', 'Sur iPhone, balayez la conversation pour ouvrir la liste. Sur iPad, elle peut rester à côté.'],
          ['Joindre', 'Photos, images prises avec l’appareil, documents numérisés et fichiers'],
          ['Parler', 'Touchez le micro pour dicter, ou maintenez-le et relâchez quand vous avez fini'],
          ['Ne peut pas lire', 'Les fichiers Word. Exportez-les d’abord en PDF.'],
          ['Uniquement sur Mac', 'Bibliothèque, Réunions, Quick Ask, Raccourcis et le serveur local'],
        ],
        steps: [
          'Téléchargez Witlet depuis l’App Store sur votre iPhone ou iPad et ouvrez-le.',
          'Laissez la configuration vérifier l’appareil, puis choisissez le type d’aide souhaité.',
          'Choisissez un modèle recommandé et téléchargez-le. Le téléchargement continue si vous quittez l’app.',
          'Écrivez, dictez ou démarrez une conversation vocale. Cela fonctionne aussi en mode Avion.',
        ],
        faq: [
          {
            q: 'Mes conversations sont-elles synchronisées avec mon Mac ?',
            a: 'Non. Les conversations restent sur l’appareil où vous les avez écrites. Vous pouvez en exporter ou en partager une vous-même.',
          },
          {
            q: 'Quels modèles mon iPhone peut-il exécuter ?',
            a: 'Cela dépend de la mémoire qu’iOS accorde à Witlet. Les appareils de 4 Go n’ont que les plus petits modèles. Chaque modèle indique sa compatibilité avant le téléchargement.',
          },
          {
            q: 'Que se passe-t-il si je quitte l’app pendant une réponse ?',
            a: 'iOS arrête le modèle en arrière-plan. Ce qui est déjà écrit est conservé, et vous pouvez poursuivre la réponse à votre retour.',
          },
        ],
      },
      pictures: {
        label: 'Images',
        metaTitle: 'Montrer des images à une IA hors ligne sur Mac — Witlet',
        description:
          'Avec un modèle qui sait regarder des images, joignez-en jusqu’à quatre par message dans Witlet. Réduites et enregistrées sur votre Mac, jamais envoyées.',
        title: 'Poser des questions sur des images à un modèle qui sait les regarder',
        intro:
          'Certains modèles de Witlet peuvent regarder des images en plus de lire du texte. Joignez une photo, une capture d’écran ou un schéma et posez votre question. L’image reste sur votre Mac.',
        rows: [
          ['Nécessite', 'Un modèle marqué « Texte et images » dans la liste des modèles'],
          ['Dans un message', 'Jusqu’à 4 images'],
          ['Comment en ajouter', 'Le trombone (Maj + Commande + A), coller, ou déposer sur le champ de message'],
          ['Préparation', 'Réduites sur votre Mac et enregistrées avec la conversation sous forme de petits JPEG'],
          ['Envoi en ligne', 'Jamais'],
        ],
        steps: [
          'Ouvrez Fenêtre ▸ Modèles (Maj + Commande + M) et téléchargez un modèle marqué « Texte et images ».',
          'Dans une conversation qui utilise ce modèle, cliquez sur le trombone, ou collez ou déposez une image dans le champ de message.',
          'Posez votre question sur l’image.',
        ],
        faq: [
          {
            q: 'Quels modèles peuvent regarder des images ?',
            a: 'Ceux qui sont marqués « Texte et images » dans la liste des modèles. Les guides des modèles de ce site le précisent pour chaque modèle.',
          },
          {
            q: 'Que se passe-t-il avec un modèle « Texte uniquement » ?',
            a: 'Un modèle « Texte uniquement » ne peut pas regarder d’images. Witlet convertit alors en texte, sur votre Mac, les mots présents dans l’image, comme pour les documents : vous pouvez donc poser des questions dessus.',
          },
          {
            q: 'Mes images sont-elles envoyées en ligne ?',
            a: 'Non. Elles sont réduites sur votre Mac et enregistrées avec la conversation.',
          },
        ],
      },
      tables: {
        label: 'Tableaux à partir d’images',
        metaTitle: 'Convertir l’image d’un tableau en Excel sur Mac — Witlet',
        description:
          'Witlet pour Mac trouve le tableau dans une photo ou une capture et l’affiche en grille, à vérifier, corriger, copier ou enregistrer en CSV ou Excel.',
        title: 'Transformer l’image d’un tableau en feuille de calcul',
        intro:
          'Donnez à Witlet une photo ou une capture d’écran d’un tableau imprimé : il l’affiche sous forme de grille à côté de l’image. Vérifiez-la, corrigez ce qui doit l’être, puis copiez-la ou enregistrez-la dans un fichier. L’image reste sur votre Mac.',
        rows: [
          [
            'Démarre avec',
            '« Extraire le tableau » sur une image d’une conversation, ou Fichier ▸ Extraire un tableau d’une image',
          ],
          ['Lit', 'Le texte imprimé, pas l’écriture manuscrite ni les graphiques'],
          ['Cellules incertaines', 'Teintées, pour que vous les vérifiiez en premier'],
          ['Vous pouvez modifier', 'Chaque cellule, les lignes et les colonnes, et si la première ligne est un en-tête'],
          ['Copier', 'Comme tableau pour Numbers, Excel ou Pages, ou au format Markdown'],
          ['Enregistrer au format', 'CSV ou Excel'],
          ['Envoi en ligne', 'Jamais. Le tableau est trouvé sur votre Mac.'],
        ],
        steps: [
          'Cliquez sur une image du champ de message ou d’une conversation en maintenant la touche Contrôle enfoncée, puis choisissez « Extraire le tableau ». Pour une image dans un fichier, choisissez Fichier ▸ Extraire un tableau d’une image.',
          'Comparez la grille à l’image, en commençant par les cellules teintées. Double-cliquez sur une cellule pour la corriger.',
          'Ajoutez ou supprimez des lignes et des colonnes si besoin, et indiquez si la première ligne est un en-tête.',
          'Copiez le tableau avec Commande + C, enregistrez-le au format CSV ou Excel, ou choisissez « Poser une question sur ce tableau » pour en parler dans une conversation.',
        ],
        faq: [
          {
            q: 'Le résultat est-il fiable ?',
            a: 'Il peut contenir des erreurs. Witlet peut mal lire un caractère, par exemple O au lieu de 0, réunir deux colonnes ou en couper une. Comparez la grille à l’image avant de vous y fier.',
          },
          {
            q: 'Faut-il un modèle qui sait regarder des images ?',
            a: 'Non. Le tableau est trouvé par reconnaissance de texte sur votre Mac, pas par le modèle.',
          },
          {
            q: 'Combien de temps cela prend-il ?',
            a: 'En général quelques secondes. Pendant que Witlet écrit une réponse, cela peut être beaucoup plus long, et la fenêtre vous le dit.',
          },
          {
            q: 'Que se passe-t-il si Witlet ne trouve aucun tableau ?',
            a: 'Il vous le dit et vous propose à la place le texte de l’image.',
          },
        ],
      },
      library: {
        label: 'Bibliothèque',
        metaTitle: 'Interroger ses fichiers hors ligne sur Mac — Witlet',
        description:
          'Ajoutez des dossiers à la Bibliothèque de Witlet pour Mac, cherchez dans leurs fichiers et interrogez-les. Les réponses citent le fichier et l’endroit.',
        title: 'Chercher dans vos dossiers et leur poser des questions',
        intro:
          'Ajoutez des dossiers à la Bibliothèque, et Witlet lit le texte de leurs fichiers sur votre Mac. Vous pouvez ensuite chercher dans tous ces fichiers au fil de la saisie, ou poser une question dans une conversation et obtenir une réponse qui montre de quels fichiers elle vient.',
        rows: [
          ['À configurer dans', 'Réglages ▸ Bibliothèque ▸ Ajouter un dossier'],
          ['Lit', 'Les fichiers PDF, Word, RTF, texte, Markdown, code, HTML, Excel et CSV, et le texte des images'],
          ['Chercher', 'Fichier ▸ Rechercher dans la Bibliothèque (Maj + Commande + F)'],
          ['Interroger', 'Le bouton aux livres dans le champ de message : « Ma Bibliothèque », ou un seul dossier'],
          ['Les réponses montrent', 'Des sources numérotées, avec le fichier et l’endroit précis'],
          [
            'Laissés de côté',
            'Entre autres, les fichiers de plus de 25 Mo, ceux protégés par mot de passe et ceux d’iCloud qui ne sont pas sur votre Mac. « Afficher les fichiers ignorés » donne la raison pour chacun.',
          ],
          ['Vos fichiers', 'Jamais modifiés, jamais envoyés en ligne'],
        ],
        steps: [
          'Ouvrez Witlet ▸ Réglages ▸ Bibliothèque, cliquez sur « Ajouter un dossier » et choisissez un dossier. Witlet lit ses fichiers en arrière-plan.',
          'Pour trouver quelque chose, choisissez Fichier ▸ Rechercher dans la Bibliothèque (Maj + Commande + F) et tapez. Sélectionnez un résultat pour voir le texte qui l’entoure.',
          'Pour poser une question, cliquez sur le bouton aux livres dans le champ de message, choisissez « Ma Bibliothèque » ou un dossier, puis envoyez votre question.',
          'Cliquez sur une source sous la réponse pour lire le passage dont elle vient. Vous pouvez ouvrir le fichier à partir de là.',
        ],
        faq: [
          {
            q: 'Que se passe-t-il quand mes fichiers changent ?',
            a: 'Tant que Witlet est ouvert, un fichier que vous ajoutez, modifiez, renommez ou supprimez est mis à jour dans la Bibliothèque quelques secondes plus tard. Les changements faits pendant que Witlet était fermé sont rattrapés à la prochaine ouverture.',
          },
          {
            q: 'Et si la réponse n’est pas dans mes fichiers ?',
            a: 'Quand rien ne correspond dans la Bibliothèque, Witlet vous le dit au lieu de laisser le modèle répondre de mémoire. Vous pouvez alors choisir « Demander sans la Bibliothèque ».',
          },
          {
            q: 'Peut-elle trouver la même idée dite autrement ?',
            a: 'Oui, avec un téléchargement de plus, de 252 Mo, proposé dans Réglages ▸ Bibliothèque ▸ Recherche par le sens. Witlet trouve alors aussi les passages qui disent la même chose avec d’autres mots ou dans une autre langue. Vos fichiers sont toujours lus uniquement sur votre Mac.',
          },
          {
            q: 'La Bibliothèque peut-elle lire Notes ou Mail ?',
            a: 'Pas directement. Exportez une note en PDF, ou enregistrez un e-mail en texte enrichi ou en texte brut, dans un dossier qui fait partie de votre Bibliothèque.',
          },
        ],
      },
      meetings: {
        label: 'Réunions',
        metaTitle: 'Enregistrer et transcrire une réunion hors ligne, Mac — Witlet',
        description:
          'Enregistrez une réunion dans Witlet pour Mac et voyez les mots s’afficher. La transcription et les notes sont faites sur votre Mac et y restent.',
        title: 'Enregistrer une réunion et obtenir des notes sur votre Mac',
        intro:
          'Witlet enregistre une réunion ou une note vocale avec le micro et affiche les mots à mesure qu’ils sont reconnus. Quand vous arrêtez, le modèle de votre Mac écrit les notes. L’enregistrement, la transcription et les notes restent sur votre Mac.',
        rows: [
          ['Démarre avec', 'Fichier ▸ Nouvel enregistrement, ou Contrôle + Commande + R'],
          ['Enregistre', 'Le micro. Le son des autres apps n’est pas enregistré.'],
          ['Transcription', 'Reconnue uniquement sur votre Mac'],
          [
            'Notes',
            'Résumé, points clés, décisions, actions à cocher et questions en suspens, chacun avec le moment où cela a été dit',
          ],
          ['Export', 'Markdown, PDF ou texte brut, ou « Copier les notes »'],
          ['Espace nécessaire', 'Environ 30 Mo par heure'],
          ['Supprimer', 'Seulement l’enregistrement, ou toute la réunion'],
          ['Langue', 'Choisie avant de commencer, avec le bouton à côté de « Nouvel enregistrement ». Chacune est téléchargée une seule fois.'],
          ['Autorisations', 'macOS demande l’accès au micro la première fois'],
        ],
        steps: [
          'Choisissez la langue de la réunion avec le bouton à côté de « Nouvel enregistrement ». Choisissez ensuite Fichier ▸ Nouvel enregistrement, ou appuyez sur Contrôle + Commande + R, et autorisez le micro quand macOS le demande la première fois.',
          'Parlez. Les mots s’affichent à mesure qu’ils sont reconnus, et vous pouvez faire une pause à tout moment.',
          'Appuyez de nouveau sur Contrôle + Commande + R pour arrêter. Le modèle utilisé par votre conversation écrit alors les notes.',
          'Cliquez sur une heure dans les notes ou la transcription pour écouter l’enregistrement à partir de là. Les notes peuvent contenir des erreurs : vérifiez-les et modifiez ce qui doit l’être.',
          'Exportez la réunion, ou choisissez « Poser une question sur cette réunion » pour en parler dans une conversation.',
        ],
        faq: [
          {
            q: 'Peut-il enregistrer les deux côtés d’un appel ?',
            a: 'Il n’enregistre que ce que le micro entend. Passez l’appel sur les haut-parleurs de votre Mac, et il entend les deux côtés. Avec un casque, on n’entend que vous.',
          },
          {
            q: 'Faut-il une autorisation pour enregistrer d’autres personnes ?',
            a: 'Selon l’endroit où vous êtes, leur consentement peut être nécessaire. Witlet vous le rappelle la première fois que vous enregistrez.',
          },
          {
            q: 'L’enregistrement est-il envoyé quelque part ?',
            a: 'Non. La voix est reconnue et les notes sont écrites sur votre Mac. Seule la langue choisie est téléchargée, une fois.',
          },
          {
            q: 'Et si Witlet se ferme pendant l’enregistrement ?',
            a: 'Seuls les derniers instants sont perdus. La prochaine fois que vous ouvrez Réunions, l’enregistrement apparaît comme récupéré, et « Transcrire l’enregistrement » refait sa transcription.',
          },
        ],
      },
      shortcuts: {
        label: 'Raccourcis, Spotlight et Siri',
        metaTitle: 'IA hors ligne dans Raccourcis, Spotlight et Siri — Witlet',
        description:
          'Utilisez Witlet dans l’app Raccourcis de votre Mac : poser une question, résumer un texte, interroger des fichiers. Dans Spotlight et avec Siri aussi.',
        title: 'Utiliser Witlet dans Raccourcis, Spotlight et Siri',
        intro:
          'Witlet ajoute ses propres actions à l’app Raccourcis : un raccourci peut interroger le modèle de votre Mac et utiliser la réponse à l’étape suivante. Plusieurs d’entre elles fonctionnent aussi depuis Spotlight et Siri, sans raccourci à créer.',
        rows: [
          ['Demander à Witlet', 'Pose une question, avec un assistant et du texte si vous le souhaitez'],
          ['Exécuter une action rapide', 'Résumer, Expliquer, Points clés ou Rédiger une réponse, sur un texte'],
          [
            'Demander à Witlet à propos des fichiers',
            'Jusqu’à 3 documents et une question, ou un résumé si vous laissez la question vide',
          ],
          ['Aussi dans Raccourcis', '« Ouvrir Quick Ask », « Nouvelle conversation » et « Commencer l’enregistrement »'],
          [
            'Dans Spotlight et Siri',
            '« Demander à Witlet », « Exécuter une action rapide », « Ouvrir Quick Ask » et « Commencer l’enregistrement »',
          ],
          ['Longueur d’une réponse', 'Jusqu’à 2 000 caractères environ'],
          ['Les réponses sont écrites', 'Uniquement sur votre Mac'],
        ],
        steps: [
          'Ouvrez l’app Raccourcis et créez un raccourci.',
          'Cherchez Witlet parmi les actions et ajoutez-en une, comme « Demander à Witlet ».',
          'Écrivez la question, ou utilisez le texte d’une action précédente. Choisissez un assistant si vous le souhaitez.',
          'Ajoutez une action qui utilise la réponse, par exemple pour la copier dans le presse-papiers, puis exécutez le raccourci.',
          'Pour demander sans raccourci, tapez « Demander à Witlet » dans Spotlight ou dites-le à Siri.',
        ],
        faq: [
          {
            q: 'Witlet doit-il être ouvert ?',
            a: 'Non. « Demander à Witlet », « Exécuter une action rapide » et « Demander à Witlet à propos des fichiers » fonctionnent sans ouvrir la fenêtre de Witlet, même quand Witlet n’est pas lancé. La configuration doit être terminée, avec un modèle téléchargé.',
          },
          {
            q: 'Et si Witlet écrit déjà une réponse ?',
            a: 'Le raccourci attend jusqu’à une minute. Il n’interrompt jamais une réponse dans une conversation ou dans Quick Ask.',
          },
          {
            q: 'Que se passe-t-il en cas de problème ?',
            a: 'Le raccourci explique ce qui s’est passé avec des mots simples, par exemple si le modèle est absent, si la mémoire est insuffisante ou si un fichier ne peut pas être lu.',
          },
        ],
      },
      export: {
        label: 'Partager et exporter',
        metaTitle: 'Exporter un chat IA en Markdown, PDF ou texte — Witlet',
        description:
          'Enregistrez ou partagez une conversation Witlet en texte brut, en Markdown ou en PDF paginé, ou exportez-les toutes dans un seul fichier, sur votre Mac.',
        title: 'Exporter une conversation en Markdown, en PDF ou en texte brut',
        intro:
          'Witlet ne partage ou n’exporte une conversation que si vous le demandez. Choisissez le texte brut, Markdown ou PDF pour une conversation, ou enregistrez-les toutes dans un seul fichier.',
        rows: [
          ['Formats', 'Texte brut, Markdown et PDF'],
          ['Raccourci', 'Maj + Commande + E exporte la conversation en Markdown'],
          ['Un export comprend', 'Le titre, le modèle, les dates et le nombre de messages'],
          ['Markdown', 'Un en-tête YAML, et les images dans le fichier si vous le choisissez'],
          [
            'PDF',
            'Paginé (Lettre US ou A4 selon la région), avec les réponses mises en forme, le code coloré, les images et les numéros de page',
          ],
          [
            'Tout en une fois',
            'Fichier ▸ Exporter toutes les conversations les enregistre toutes dans un seul fichier .witletexport',
          ],
        ],
        steps: [
          'Ouvrez la conversation que vous voulez conserver.',
          'Cliquez sur le bouton Partager dans la barre d’outils, ou choisissez Conversation ▸ Exporter la conversation.',
          'Choisissez le texte brut, Markdown ou PDF, puis l’emplacement d’enregistrement ou le destinataire du partage.',
          'Pour une copie de l’ensemble, choisissez Fichier ▸ Exporter toutes les conversations.',
        ],
        faq: [
          {
            q: 'Où va une conversation exportée ?',
            a: 'L’export enregistre un fichier à l’emplacement de votre choix. Le partage transmet la conversation à l’app ou à la personne que vous choisissez dans le menu de partage de macOS. Witlet ne reçoit ni l’un ni l’autre.',
          },
          {
            q: 'Puis-je exporter pendant qu’une réponse est en cours d’écriture ?',
            a: 'Attendez que la réponse soit terminée. La conversation peut alors être exportée.',
          },
          {
            q: 'Puis-je sauvegarder toutes mes conversations ?',
            a: 'Oui. Fichier ▸ Exporter toutes les conversations enregistre chaque conversation, avec ses images et le texte de ses documents, dans un seul fichier.',
          },
        ],
      },
      assistants: {
        label: 'Vos propres assistants',
        metaTitle: 'Créer son assistant IA hors ligne sur Mac — Witlet',
        description:
          'Créez autant d’assistants que vous voulez dans Witlet pour Mac, avec un nom, une icône et vos instructions. Ils fonctionnent avec tout modèle téléchargé.',
        title: 'Créer votre propre assistant dans Witlet',
        intro:
          'En plus de ses six assistants intégrés, Witlet vous permet de créer les vôtres. Donnez à un assistant un nom, une icône et des instructions, puis choisissez-le pour une conversation. Witlet ajoute toujours ses consignes de sécurité à vos instructions.',
        rows: [
          ['Combien', 'Autant que vous voulez'],
          ['Chacun a', 'Un nom, une icône et vos propres instructions'],
          ['Où', 'Réglages ▸ Assistants, ou Nouvel assistant dans la conversation'],
          [
            'En choisir un',
            'Le bouton de l’assistant dans la barre d’outils d’une nouvelle conversation, ou Option + Commande + A',
          ],
          ['Point de départ', 'Tout assistant peut être dupliqué, y compris les assistants intégrés'],
          ['Toujours ajouté', 'Les consignes de sécurité de Witlet'],
          ['En partager un', 'Sous forme de petit fichier .witletassistant, avec le bouton ⋯ dans Réglages ▸ Assistants'],
        ],
        steps: [
          'Ouvrez Witlet ▸ Réglages ▸ Assistants et choisissez Nouvel assistant.',
          'Donnez-lui un nom et une icône, et écrivez ce que vous attendez de lui.',
          'Commencez une nouvelle conversation, cliquez sur le bouton de l’assistant dans la barre d’outils et choisissez-le.',
          'Le premier message fixe l’assistant pour cette conversation. Il devient aussi l’assistant par défaut des nouvelles conversations et de Quick Ask.',
        ],
        faq: [
          {
            q: 'Qu’arrive-t-il aux conversations si je modifie ou supprime un assistant ?',
            a: 'Modifier un assistant change ses prochaines réponses dans toutes les conversations qui l’utilisent. Si vous en supprimez un, ses conversations sont conservées, et c’est l’assistant par défaut qui y répond ensuite.',
          },
          {
            q: 'Puis-je partir d’un assistant intégré ?',
            a: 'Oui. Dupliquez l’un des six assistants intégrés et modifiez la copie.',
          },
          {
            q: 'Mes instructions quittent-elles mon Mac ?',
            a: 'Non. Les assistants sont stockés avec vos conversations sur votre Mac. Un assistant n’en sort que si vous le partagez ou l’exportez.',
          },
          {
            q: 'Puis-je partager un assistant avec quelqu’un ?',
            a: 'Oui. Dans Réglages ▸ Assistants, cliquez sur le bouton ⋯ à côté de l’assistant et choisissez Partager ou Exporter. Le fichier ne contient que son nom, son icône et ses instructions. La personne qui l’ouvre dans Witlet voit d’abord tout cela, et l’assistant n’est ajouté que si elle clique sur « Ajouter l’assistant ».',
          },
        ],
      },
      projects: {
        label: 'Projets',
        metaTitle: 'Organiser ses conversations IA en projets sur Mac — Witlet',
        description:
          'Regroupez vos conversations Witlet dans des projets : des dossiers nommés dans la barre latérale, avec leur icône et, au besoin, leur propre assistant.',
        title: 'Organiser les conversations en projets',
        intro:
          'Un projet est un dossier nommé dans la barre latérale de Witlet, pour les conversations qui vont ensemble. Il se place entre vos conversations épinglées et celles classées par date, et il peut avoir son propre assistant pour les nouvelles conversations.',
        rows: [
          [
            'Un projet a',
            'Un nom, une icône et, si vous le souhaitez, l’assistant avec lequel ses nouvelles conversations commencent',
          ],
          ['En créer un', 'Nouveau projet (Contrôle + Commande + N), ou le bouton dossier dans la barre latérale'],
          [
            'Déplacer une conversation',
            'Déplacer vers un projet dans le menu de la conversation (Option + Commande + P), ou la faire glisser sur un projet',
          ],
          ['Annuler', 'Chaque déplacement peut être annulé'],
          ['Supprimer', 'Gardez les conversations du projet, ou supprimez-les avec lui'],
        ],
        steps: [
          'Appuyez sur Contrôle + Commande + N, ou cliquez sur le bouton dossier dans la barre latérale.',
          'Donnez au projet un nom et une icône. Choisissez un assistant pour ses nouvelles conversations si vous en voulez un.',
          'Faites glisser des conversations sur le projet, ou utilisez Déplacer vers un projet dans le menu d’une conversation.',
          'Commencez une conversation dans le projet avec le bouton plus de son en-tête.',
        ],
        faq: [
          {
            q: 'Qu’arrive-t-il aux conversations quand je supprime un projet ?',
            a: 'C’est vous qui choisissez. Supprimez le projet en gardant ses conversations, ce qui peut être annulé, ou supprimez les conversations avec lui.',
          },
          {
            q: 'La recherche trouve-t-elle toujours les conversations d’un projet ?',
            a: 'Oui. La recherche ouvre les projets qui contiennent des résultats, et le nom d’un projet fait apparaître toutes ses conversations.',
          },
          {
            q: 'Les conversations épinglées ou archivées perdent-elles leur projet ?',
            a: 'Non. Les conversations épinglées et archivées gardent leur projet.',
          },
        ],
      },
      offline: {
        label: 'Hors ligne et privé',
        metaTitle: 'IA hors ligne pour Mac, même en mode Avion — Witlet',
        description:
          'Après un seul téléchargement de modèle, Witlet discute sur votre Mac sans Internet. Conversations, documents, images et dictée y restent. Sans compte.',
        title: 'Une IA avec laquelle discuter hors ligne sur votre Mac',
        intro:
          'Witlet télécharge un modèle d’IA une seule fois, puis l’exécute sur votre Mac. Activez le mode Avion, et la conversation continue de répondre. Vos conversations, vos documents, vos images et votre dictée restent sur votre Mac, et il n’y a pas de compte.',
        rows: [
          ['Conversation', 'Fonctionne sur votre Mac, y compris en mode Avion'],
          ['Compte', 'Aucun'],
          [
            'Reste sur votre Mac',
            'Les conversations, les documents, les images, le texte envoyé depuis d’autres apps et la dictée',
          ],
          [
            'Utilise le réseau pour',
            'Télécharger le modèle que vous avez choisi, et une petite liste signée de modèles au plus une fois par jour, ainsi que « Aide et assistance » lorsque vous l’utilisez',
          ],
          ['Provenance des modèles', 'Hugging Face, à une version fixe, avec vérification après le téléchargement'],
          [
            'Tout supprimer',
            'Réglages ▸ Général ▸ Supprimer toutes les données, qui propose d’abord d’exporter vos conversations',
          ],
        ],
        steps: [
          'Téléchargez Witlet sur le Mac App Store et terminez la configuration, qui télécharge un modèle.',
          'Désactivez le Wi-Fi, ou activez le mode Avion.',
          'Continuez à discuter. La conversation indique « Hors ligne », rien ne quitte votre Mac.',
        ],
        faq: [
          {
            q: 'Quand Witlet utilise-t-il Internet ?',
            a: 'Pour télécharger un modèle que vous avez choisi et, au plus une fois par jour si vous êtes en ligne, pour récupérer une petite liste signée de modèles. Cette requête n’envoie rien sur vous ni sur votre Mac. Les liens vers la politique de confidentialité, les conditions d’utilisation et la page d’assistance s’ouvrent dans votre navigateur. « Aide et assistance » se connecte lorsque vous l’ouvrez, pour envoyer votre signalement et récupérer les réponses.',
          },
          {
            q: 'Quelle différence avec un chatbot en ligne ?',
            a: 'Un chatbot en ligne fonctionne sur les ordinateurs de quelqu’un d’autre : ce que vous tapez quitte donc votre Mac. Witlet exécute le modèle sur votre Mac et, après le téléchargement, il fonctionne sans connexion.',
          },
          {
            q: 'Où mes conversations sont-elles conservées ?',
            a: 'Sur votre Mac, dans l’app. Elles ne sont pas envoyées en ligne, et Witlet ne les synchronise pas. Supprimer une conversation la retire de l’app.',
          },
        ],
      },
    },
  },
};
