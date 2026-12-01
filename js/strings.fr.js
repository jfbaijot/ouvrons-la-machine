/* Every word the visitor reads, and every illustrative value, lives in this file.
   To add a language: copy this file as strings.en.js, translate the values, load it in index.html
   and set LANG in site.js. The logic in site.js contains no text. */
window.STR = window.STR || {};
window.STR.fr = {
  lang: "fr", dec: ",",
  brand: ["Ouvrons", "la machine !"],
  nav: ["Accueil", "Apprendre", "Tout est calculé", "Le contexte", "Deviner la suite", "Aller plus loin"],
  routes: ["accueil", "apprendre", "calcule", "contexte", "suite", "plus"],
  titles: ["Ouvrons la machine !", "Apprendre de ses erreurs", "Tout est calculé", "Le contexte change tout", "Deviner la suite", "Aller plus loin"],
  common: {
    kicker: "Expérience", manip: "Je manipule", obs: "J’observe", disc: "Je découvre", ask: "Je m’interroge",
    real: "Calcul réel", illu: "Illustration", prev: "Précédent", next: "Suivant",
    chW: "Des mots", chN: "Des nombres", chC: "Des calculs",
    author: "Un projet pédagogique de Jean-François Baijot",
    foot: "Aucune donnée n’est collectée : tout se passe dans votre navigateur."
  },

  home: {
    sub: "Comprendre comment fonctionne l’intelligence artificielle",
    hFilm: "Une machine peut-elle faire des découvertes mathématiques ?",
    pFilm: "Trois minutes pour une question, et une invitation.",
    cuts: ["Le film · 2:27", "Version longue, avec une question ouverte · 3:17"],
    nFilm: "Narration générée par intelligence artificielle à partir d’un enregistrement de ma propre voix.",
    hXp: "À vous d’expérimenter",
    pXp: "Quatre expériences d’une ou deux minutes. Suivez l’ordre proposé, ou commencez par celle qui vous intrigue.",
    xp: [
      ["Expérience 1", "Apprendre de ses erreurs", "Faites apprendre une machine qui n’a qu’un seul réglage."],
      ["Expérience 2", "Tout est calculé", "Regardez votre prénom devenir des nombres, puis des 0 et des 1."],
      ["Expérience 3", "Le contexte change tout", "Changez un mot, et voyez un autre mot changer de sens."],
      ["Expérience 4", "Deviner la suite", "Laissez la machine choisir le mot suivant."]
    ],
    hSig: "Ce que fait la machine", pSig: "Tout le parcours tient dans ce trajet.",
    hHow: "Comment nous allons le découvrir",
    curious: "La curiosité suffit."
  },

  learn: {
    hook1: "Personne ne donne à la machine le bon réglage.", hook2: "On lui montre un exemple. Elle se trompe. Elle se corrige.",
    modes: ["Apprendre", "Tester"],
    hLearn: "Une machine qui doit apprendre un taux de change",
    pLearn: "Son seul indice : un vieux reçu. 100 € avaient donné 110 $.",
    in: "Entrée", setting: "Réglage", pred: "Prédiction", known: "Résultat connu", err: "Erreur",
    lSlider: "Essayez d’abord vous-même : déplacez le réglage.",
    bLearn: "Apprendre de son erreur", bReset: "Recommencer",
    manualCount: "Réglage placé à la main : la machine n’a encore rien appris par elle-même.",
    histManual: w => `Réglage placé à la main sur × ${w}`,
    count: n => n === 0 ? "Aucune correction pour l’instant." : `${n} correction${n > 1 ? "s" : ""} effectuée${n > 1 ? "s" : ""}.`,
    explain: (e, h, d, w0, w1) => `Erreur : ${e} $. La machine en corrige la moitié : ${h} $ pour 100 €, soit ${d} sur le réglage. ${w0} devient ${w1}.`,
    hist: (n, w, p, e) => `${n}. réglage × ${w} → ${p} $ (erreur ${e} $)`,
    near: "L’erreur est devenue minuscule. La machine n’a jamais reçu le taux : elle l’a approché à force de corrections.",
    nRule: "La règle est celle du cours : à chaque essai, corriger la moitié de l’erreur.",
    nRate: "Hypothèse de cet exemple : un taux constant, sans frais. Taux fictif du cours, pas un taux de change réel.",
    hTest: "Et avec un montant qu’elle n’a jamais vu ?",
    pTest: "La machine n’a appris qu’avec 100 €. Donnez-lui un autre montant.",
    lAmount: "Montant à convertir", frozen: w => `Le réglage reste à × ${w}. La machine n’apprend plus : elle utilise ce qu’elle a appris.`,
    expected: "Attendu, au taux de l’exemple", gap: "Écart",
    tUntrained: "Elle n’a encore rien appris : sa réponse est loin du compte. Revenez à « Apprendre », puis testez de nouveau.",
    tHalf: "C’est mieux, mais elle peut encore apprendre. Quelques corrections de plus, et revenez tester.",
    tGood: "Elle n’avait jamais vu ce montant, et elle répond presque juste. Ici, c’est possible parce que le taux est le même pour tous les montants.",
    tManual: "Ce réglage, c’est vous qui l’avez trouvé, pas la machine. Revenez à « Apprendre », cliquez sur « Recommencer », et laissez-la y arriver seule.",
    hDisc: "Apprendre, puis utiliser",
    pDisc: "Ce sont deux moments différents. Pendant l’apprentissage, le réglage bouge. Ensuite, il ne bouge plus : la machine s’en sert.",
    pDisc2: "Un seul exemple suffit ici parce que le problème est très simple : un taux, toujours le même. Les vraies machines apprennent sur un très grand nombre d’exemples.",
    q: "Et avec des milliards de réglages au lieu d’un seul ?", pq: "C’est exactement ce qu’est un grand modèle de langage. Le cours vous y conduit pas à pas."
  },

  calc: {
    hook1: "Vous voyez des mots.", hook2: "L’ordinateur manipule des nombres.", hook3: "Et pourtant, il vous répond avec des mots…",
    hWrite: "Comment un ordinateur voit-il votre texte ?", lWrite: "Écrivez un mot ou votre prénom.", def: "Chat",
    cSee: "Lettre", cNum: "Nombre", cBin: "Pour l’ordinateur",
    bNum: "Et sous forme de nombres ?", bBin: "Et pour l’ordinateur ?",
    nReal: "Ces nombres ne sont pas inventés. C’est le codage UTF-8, le plus répandu au monde pour écrire du texte, calculé à l’instant.",
    sum: (c, n, b) => `${c} caractère${c > 1 ? "s" : ""}  →  ${n} nombre${n > 1 ? "s" : ""}  →  ${b} chiffres 0 ou 1`,
    words: ["", "un nombre", "deux nombres", "trois nombres", "quatre nombres"],
    utf: (ch, k) => `« ${ch} » occupe ${k} au lieu d’un : en UTF-8, les lettres accentuées, les symboles et les émojis prennent plus de place.`,
    flipHint: "Touchez l’un des 0 ou des 1 : vous changez le nombre, donc la lettre.",
    flipped: (a, na, b, nb) => `${na} est devenu ${nb} : « ${a} » est devenu « ${b} ».`,
    flippedNone: (na, nb) => `${na} est devenu ${nb} : ce nombre ne correspond à aucune lettre visible.`,
    bReset: "Rétablir mon mot",
    flipOnly: "Pour cette expérience, seuls les caractères codés sur un seul nombre (un octet) peuvent être modifiés.",
    hAsk: "Mais comment effectuer des calculs sur le langage lui-même ?",
    pAsk: "Ces nombres permettent d’écrire un mot. Disent-ils quelque chose de son sens ?", bCmp: "Comparer deux mots",
    pairs: [["chat", "char", "Un seul nombre change. Le sens n’a plus rien à voir."], ["chat", "félin", "Presque aucun nombre en commun. Le sens est pourtant proche."]],
    vCmp: "Ces nombres codent l’écriture, pas le sens.", nCmp: "Codes calculés à l’instant.",
    hMap: "Il faut d’autres nombres",
    pMap: "Coder les lettres ne suffit pas. Un modèle de langage a besoin, en plus, de nombres qu’il apprend lui-même : pour chaque élément du langage, une liste de nombres où les mots de sens proche deviennent voisins.",
    mapAlt: "Schéma : chat, félin et chien sont proches ; char, voiture et camion sont proches, loin des premiers.",
    mapWords: [["chat", 70, 45], ["félin", 150, 83], ["chien", 78, 131], ["char", 218, 104], ["voiture", 290, 118], ["camion", 236, 191]],
    nMap: "Positions choisies à la main pour montrer l’idée ; elles ne viennent pas d’un vrai modèle.",
    pChain: "Tout ce que fait un assistant comme ChatGPT tient dans ce trajet.",
    q: "Comment des nombres peuvent-ils porter du sens ?", pq: "C’est l’une des choses que le cours vous fera découvrir."
  },

  ctx: {
    hook1: "Un même mot.", hook2: "Deux contextes, deux sens.",
    hChange: "Changez un seul mot de la phrase", tokens: ["J’ai", null, "un", "avocat"], later: "ne peut pas être utilisé",
    nTap: "Touchez un mot de la phrase pour voir ce qu’il peut utiliser.",
    nIllu: "L’épaisseur des liens montre l’idée ; ce ne sont pas des mesures prises sur un vrai modèle.",
    nSelf: "Dans un vrai modèle, chaque élément utilise aussi sa propre représentation. Ce lien n’est pas dessiné ici, pour simplifier.",
    hVec: "Les nombres du mot « avocat »",
    pVec: "Pour la machine, « avocat » est une liste de nombres. Au départ, cette liste est la même dans toutes les phrases.",
    vBase: "Au départ : le mot seul", vCtx: v => `Après avoir utilisé « ${v} »`,
    nVec: "Huit nombres choisis à la main. Un vrai modèle en utilise des centaines ou des milliers par mot.",
    hDisc: "Le mot n’a pas changé. Ses nombres, si.",
    pDisc1: "Chaque élément du texte utilise sa propre représentation et celles qui le précèdent, et en retient ce qui l’aide. On appelle ce mécanisme l’attention.",
    pDisc2: "Dans ce type de modèle, un élément du texte peut utiliser les informations qui le précèdent, mais pas celles qui le suivent.",
    q: "Mais comment une machine peut-elle déterminer, par des calculs, quelles informations du contexte sont pertinentes ?", pq: "C’est ce que le cours vous fera découvrir.",
    first: "Premier mot de la phrase : rien avant lui à utiliser.",
    looks: (w, s) => `« ${w} » s’appuie surtout sur « ${s} ».`,
    looksEven: w => `« ${w} » utilise ce qui précède, sans y trouver d’indice décisif.`,
    contexts: [
      { verb: "consulté", cardT: "Un juriste", cardP: "Une personne, le droit, le tribunal.", shift: [0.30, -0.12, 0.00, 0.38, -0.28, 0.02, 0.22, -0.18], w: [0.15, 0.70, 0.15] },
      { verb: "mangé", cardT: "Un fruit", cardP: "La cuisine, le noyau, la salade.", shift: [-0.30, 0.38, 0.00, -0.22, 0.30, 0.45, -0.20, 0.02], w: [0.15, 0.70, 0.15] },
      { verb: "vu", cardT: "On ne peut pas savoir", cardP: "« vu » ne dit pas s’il s’agit d’un juriste ou d’un fruit. L’information manque dans la phrase : les deux sens restent possibles.", shift: [0.02, 0.06, 0.00, 0.04, 0.02, 0.10, 0.00, -0.04], w: [0.20, 0.55, 0.25] }
    ],
    base: [0.50, 0.32, 0.70, 0.40, 0.58, 0.22, 0.48, 0.42]
  },

  gen: {
    hook1: "Un assistant n’écrit pas une réponse d’un seul coup.", hook2: "Il choisit un élément de texte. Puis le suivant. Puis le suivant.",
    nTok: "Ces éléments s’appellent des tokens : souvent un mot, parfois un morceau de mot ou un signe de ponctuation. Ici, pour simplifier, chaque token est un mot ou un signe.",
    hCtx: "Changez le début de la phrase", stem: "le ciel est",
    contexts: [
      { pre: "Par une belle journée d’été,", opts: [["bleu", 72], ["dégagé", 14], ["clair", 8], ["gris", 4], ["noir", 2]] },
      { pre: "En pleine nuit,", opts: [["noir", 55], ["étoilé", 28], ["sombre", 10], ["clair", 5], ["bleu", 2]] },
      { pre: "Juste avant l’orage,", opts: [["gris", 40], ["noir", 25], ["menaçant", 20], ["lourd", 12], ["bleu", 3]] }
    ],
    step2: {
      "bleu": [["azur", 40], ["et", 35], [".", 25]], "dégagé": [[".", 55], ["et", 30], [",", 15]], "clair": [[".", 45], ["et", 40], [",", 15]],
      "gris": [["et", 45], [".", 35], ["sombre", 20]], "noir": [[".", 40], ["et", 35], ["d’encre", 25]], "étoilé": [[".", 60], ["et", 25], [",", 15]],
      "sombre": [["et", 50], [".", 35], [",", 15]], "menaçant": [[".", 55], ["et", 30], [",", 15]], "lourd": [["et", 50], [".", 35], [",", 15]]
    },
    newCtx: s => `Nouveau contexte : « ${s} »`,
    pBars: "Pour chaque suite possible, la machine calcule à quel point elle est plausible.",
    bPick: "Laisser la machine choisir", bAgain: "Recommencer la phrase",
    joined: "L’élément choisi fait maintenant partie du contexte. Les suites plausibles ne sont plus les mêmes : tout est recalculé.",
    done: "Élément après élément : c’est ainsi qu’un assistant écrit sa réponse.",
    tally: (n, parts) => `Sur ${n} essai${n > 1 ? "s" : ""} : ${parts}.`,
    tallyNote: "Recommencez plusieurs fois : la machine ne choisit pas toujours le même mot. C’est pourquoi un assistant peut répondre différemment à la même question.",
    nIllu: "Aucun modèle de langage ne fonctionne dans cette page : les pourcentages sont choisis à la main pour montrer l’idée. Seul le tirage au sort est réel.",
    hTruth: "Plausible ne veut pas dire vrai", truthStem: "La capitale de l’Australie est",
    truthOpts: [["Canberra", 58], ["Sydney", 34], ["Melbourne", 8]], truthAnswer: "Canberra",
    pTruth: "Dans cet exemple fabriqué, nous avons donné 34 % à « Sydney » : une suite que beaucoup trouveraient naturelle. Naturelle, mais fausse.",
    ok: "Plausible, et vrai.", ko: w => `« ${w} » était plausible… mais c’est faux. La capitale est Canberra.`,
    hDisc: "La probabilité d’une suite de mots n’est pas la probabilité qu’une affirmation soit vraie.",
    pDisc: "Un modèle de langage calcule ce qui est plausible comme suite d’un texte. Qu’une suite soit plausible ne garantit pas qu’elle soit exacte : une réponse convaincante n’est pas forcément une réponse correcte.",
    pDisc2: "Les assistants actuels disposent de moyens pour raisonner et pour vérifier. Le cours explique lesquels, et leurs limites.",
    q: "Comment un modèle peut-il alors raisonner, et vérifier ce qu’il avance ?", pq: "C’est la dernière étape du cours."
  },

  more: {
    hook1: "Vous venez d’ouvrir la machine quatre fois.", hook2: "Le cours relie ces découvertes, pas à pas.",
    hPath: "Le parcours complet",
    path: [
      ["Apprendre", "Comment une machine modifie ses réglages à partir de ses erreurs."],
      ["Représenter", "Comment les mots deviennent des nombres qui portent du sens."],
      ["Générer", "Comment un modèle construit sa réponse, mot après mot."],
      ["Raisonner", "Comment il peut résoudre des problèmes, vérifier des résultats… et néanmoins se tromper."]
    ],
    course: "Le cours : Comment fonctionnent les assistants IA",
    noPrior: "Aucune connaissance préalable en intelligence artificielle ou en mathématiques avancées n’est nécessaire.",
    curious: "La curiosité suffit.",
    hOpen: "Pour les curieux",
    pOpen1: "En 1960, le physicien Eugene Wigner s’étonnait de « la déraisonnable efficacité des mathématiques dans les sciences de la nature ».",
    pOpen2: "Aujourd’hui, une nouvelle question se pose : la déraisonnable efficacité des grands modèles de langage en mathématiques.",
    qOpen: "Dans quelle mesure la nature elle-même a-t-elle façonné le langage mathématique à travers lequel nous la percevons ?",
    pOpen3: "Le cours ne prétend pas y répondre. Il donne de quoi y réfléchir.",
    back: "Revoir le film", again: "Refaire une expérience",
    hSrc: "Sources du film",
    src: [["OpenAI, 20 mai 2026 : annonce du résultat", "https://openai.com/index/model-disproves-discrete-geometry-conjecture/"], ["Alon et al., Remarks on the disproof of the unit distance conjecture (arXiv:2605.20695)", "https://arxiv.org/abs/2605.20695"], ["Quanta Magazine, 3 août 2026 : Why the Legendary Erdős Problems Are Falling to AI", "https://www.quantamagazine.org/why-the-legendary-erdos-problems-are-falling-to-ai-20260803/"]]
  }
};
