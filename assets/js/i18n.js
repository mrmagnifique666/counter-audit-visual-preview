/**
 * COUNTER AUDIT — bilingual content (FR / EN).
 *
 * Single source of truth for every user-facing string. FR and EN must keep an
 * identical key set; tests/unit/i18n.test.mjs fails the build otherwise.
 *
 * Copy rules baked into this file (enforced by tests):
 *  - no guarantees, no "recognized/approved by an agency or court" claims;
 *  - no personal names, no street addresses, no government seals;
 *  - independent qualification service, not a law firm and not an accounting firm;
 *  - the emergency notice states the site suspends neither deadlines nor collection.
 */

export const LOCALES = ['fr', 'en'];
export const DEFAULT_LOCALE = 'fr';

export const dict = {
  fr: {
    brand: {
      name: 'COUNTER AUDIT',
      tagline: 'Qualification indépendante des dossiers fiscaux',
      meaning: 'Un contrôle de contre-vérification : un second regard, méthodique et documenté.',
    },
    meta: {
      title: 'COUNTER AUDIT — Dossier fiscal d’entreprise (Revenu Québec / ARC)',
      description: 'Triage et orientation bilingues pour entreprises confrontées à une cotisation de 50 000 $+, des déclarations en retard ou une saisie. Aucun NAS ni document à l’accueil.',
    },
    nav: {
      situations: 'Situations traitées',
      how: 'Comment ça fonctionne',
      security: 'Sécurité et confidentialité',
      faq: 'Questions fréquentes',
      wizard: 'Qualification',
      privacy: 'Confidentialité',
      lang: 'English',
      menu: 'Menu',
    },
    hero: {
      eyebrow: 'Propriétaires d’entreprise — dossiers fédéraux et québécois',
      title: 'Cotisation de 50 000 $ et plus? Compte saisi? On commence par comprendre le dossier.',
      subtitle: 'Counter Audit clarifie l’agence, le stade et l’urgence, puis vous oriente vers le spécialiste indépendant adapté. Nous organisons le premier transfert : vous n’avez pas à chercher seul la bonne porte.',
      cta: 'Commencer le triage du dossier',
      secondary: 'Voir si ma situation correspond',
      urgent: 'Compte saisi ou échéance proche? Signalez-le au triage',
      duration: 'Environ 3 minutes',
      no_ids: 'Aucun NAS, numéro fiscal ou document demandé.',
      note: 'Service indépendant de qualification et de référence. Pas de promesse de résultat.',
      case_kicker: 'COUNTER AUDIT · REVUE DE DOSSIER',
      case_amount: '50 000 $+',
      case_caption: 'Montant allégué · priorité habituelle',
      case_tag1: 'Revenu Québec',
      case_tag2: 'Revenue Canada',
      case_title: 'Cotisation. Retards de déclaration. Compte saisi.',
      case_copy: 'On clarifie où ça bloque et on trouve le bon spécialiste pour la suite.',
      case_footer: 'Un premier tri. Un interlocuteur adapté.',
    },
    trust: {
      confidential: { title: 'Filtrage confidentiel', desc: 'Vos réponses servent uniquement à qualifier votre dossier.' },
      focus: { title: 'Dossiers de 50 000 $ et plus', desc: 'Priorisation des dettes alléguées à partir de 50 000 $.' },
      referral: { title: 'Orientation vers le bon spécialiste', desc: 'Appariement au professionnel approprié au type de dossier.' },
    },
    disclaimer: {
      short: 'Counter Audit est un service indépendant de qualification. Il ne fournit ni conseil juridique ni conseil fiscal.',
      full: 'Counter Audit qualifie et oriente. Nous ne rendons pas d’avis juridique ou fiscal, nous ne représentons personne devant une agence ou un tribunal, et nous ne sommes ni un cabinet d’avocats, ni un cabinet comptable, ni un organisme gouvernemental.',
    },
    emergency: {
      title: 'Compte gelé ou échéance proche?',
      text: 'Signalez l’urgence dès le début. Les dossiers sous 50 000 $ peuvent aussi être revus lorsqu’une saisie est active, qu’une échéance approche ou qu’une procédure est en cours.',
    },
    situations: {
      title: 'Situations que nous qualifions',
      lead: 'Nous ne donnons pas d’avis. Nous établissons si votre dossier correspond au bon type de spécialiste, au bon stade.',
      items: {
        estimate: { title: 'Cotisation estimative', desc: 'L’agence a fixé un montant en l’absence de déclaration ou de réponse.' },
        audit: { title: 'Cotisation après vérification', desc: 'Vérification ou nouvelle cotisation : dépenses refusées ou crédits retirés.' },
        objection: { title: 'Opposition en cours', desc: 'Vous contestez une cotisation et le processus administratif est ouvert.' },
        seizure: { title: 'Saisie ou gel de compte', desc: 'Un compte bancaire a été saisi ou gelé par l’agence.' },
        lien: { title: 'Hypothèque légale ou recouvrement', desc: 'Une hypothèque légale, un privilège ou une demande de recouvrement a été enregistré.' },
        court: { title: 'Dossier devant les tribunaux', desc: 'L’affaire a dépassé l’étape administrative.' },
      },
    },
    how: {
      title: 'Comment fonctionne la qualification',
      lead: 'Quatre étapes courtes, sans document et sans identifiant fiscal.',
      steps: {
        one: { title: 'Vous répondez à quelques questions', desc: 'Agence, type d’avis, ordre de grandeur, mesures en cours, délais.' },
        two: { title: 'Nous évaluons le stade et l’urgence', desc: 'Un score transparent et priorisé : montant, recouvrement, délais, stade.' },
        three: { title: 'Votre dossier est classé', desc: 'Prioritaire, en revue, ou non prioritaire avec des ressources utiles.' },
        four: { title: 'Le bon spécialiste est proposé', desc: 'Stade administratif ou stade judiciaire : le profil correspondant est proposé.' },
      },
    },
    security: {
      title: 'Sécurité et confidentialité',
      lead: 'Une frontière claire entre ce que nous demandons et ce que nous ne demanderons jamais.',
      items: {
        collect: { title: 'Ce que nous recueillons', desc: 'Le type d’avis, l’ordre de grandeur de la dette, les mesures de recouvrement, les délais et vos coordonnées.' },
        never: { title: 'Ce que nous ne demandons jamais', desc: 'Numéro d’assurance sociale, numéro de compte fiscal, coordonnées bancaires, mots de passe ou documents.' },
        boundary: { title: 'Notre rôle exact', desc: 'Nous qualifions et orientons. Nous ne donnons ni conseil juridique ni conseil fiscal.' },
        anonymity: { title: 'Collecte non anonyme', desc: 'La collecte n’est pas anonyme : l’adresse IP et l’heure sont enregistrées pour la sécurité et la limitation des abus.' },
      },
    },
    faq: {
      title: 'Questions fréquentes',
      items: {
        one: { q: 'Est-ce un cabinet d’avocats ou un cabinet comptable ?', a: 'Non. Counter Audit est un service de qualification et d’orientation. Toute représentation nécessite un professionnel habilité.' },
        two: { q: 'Combien coûte la qualification ?', a: 'La qualification est gratuite et sans engagement.' },
        three: { q: 'Pourquoi le seuil de 50 000 $ ?', a: 'En général, nous priorisons les dossiers à partir de 50 000 $ de dette alléguée. En dessous de ce seuil, un dossier peut être revu s’il y a une saisie active, un délai critique ou une instance déjà intentée.' },
        four: { q: 'Dois-je fournir des documents ?', a: 'Pas à l’étape de la qualification. Aucun document et aucun identifiant fiscal ne sont demandés.' },
        five: { q: 'Mes renseignements sont-ils anonymes ?', a: 'Non. La collecte n’est pas anonyme : l’adresse IP et l’heure sont enregistrées pour la sécurité et la limitation des abus.' },
        six: { q: 'Que se passe-t-il si je ne suis pas prioritaire ?', a: 'Vous recevez un résultat respectueux, des ressources éducatives, et vos renseignements ne sont pas transmis sans votre accord.' },
      },
    },
    cta: {
      title: 'Évaluez votre dossier confidentiellement',
      lead: 'Environ 3 minutes. Aucun identifiant fiscal, aucun document.',
      button: 'Commencer le triage du dossier',
      note: 'Vous pouvez sauvegarder et reprendre plus tard.',
    },
    wizard: {
      title: 'Qualification de votre dossier',
      intro: 'Répondez du mieux que vous pouvez. Environ 3 minutes, aucun identifiant fiscal ni document. Vous pouvez revenir en arrière à tout moment.',
      next: 'Continuer',
      back: 'Retour',
      submit: 'Soumettre ma qualification',
      resume: 'Reprendre où j’étais',
      restart: 'Recommencer',
      progress: 'Étape {current} sur {total}',
      review: 'Vérifier et envoyer',
      saved: 'Vos réponses sont enregistrées localement dans ce navigateur.',
      required: 'Obligatoire',
      of: 'sur',
      complete: 'Qualification terminée',
      error_summary: 'Vérifiez les champs en surbrillance.',
      contact_note: 'Vos coordonnées sont recueillies seulement à cette dernière étape.',
      select_hint: 'Choisissez une option.',
      steps: {
        agency: { title: 'Quelle agence a émis l’avis ?', help: 'Revenu Québec ou l’Agence du revenu du Canada.' },
        notice: { title: 'De quel type d’avis s’agit-il ?', help: 'Le stade de la procédure et la façon dont le montant a été établi.' },
        amount: { title: 'Quel est l’ordre de grandeur de la dette alléguée ?', help: 'Une approximation suffit : aucun montant exact n’est demandé.' },
        enforcement: { title: 'Des mesures de recouvrement sont-elles en cours ?', help: 'Choisissez tout ce qui s’applique. Plusieurs réponses sont possibles.' },
        deadline: { title: 'Y a-t-il un délai critique ?', help: 'Un délai manqué peut avoir des conséquences graves.' },
        court: { title: 'Une instance est-elle déjà devant les tribunaux ?', help: 'Cela détermine le type de spécialiste à proposer.' },
        records: { title: 'Avez-vous accès à vos documents ?', help: 'Avis, cotisations, correspondance avec l’agence.' },
        entity: { title: 'S’agit-il d’un particulier ou d’une entreprise ?', help: 'Le traitement diffère selon le cas.' },
        channel: { title: 'Comment préférez-vous être contacté ?', help: 'Nous respectons votre choix.' },
        contact: { title: 'Vos coordonnées', help: 'Dernière étape. Aucun identifiant fiscal, aucun document.' },
      },
      fields: {
        contact_name: { label: 'Nom', placeholder: 'Votre nom' },
        contact_email: { label: 'Courriel', placeholder: 'nom@exemple.com' },
        contact_phone: { label: 'Téléphone', placeholder: '+1 438 555 0123' },
        message: { label: 'Précisions (facultatif, sans renseignements sensibles)', placeholder: 'Décrivez brièvement votre situation, sans numéro ni coordonnées bancaires.' },
        consent: { label: 'J’accepte que mes réponses soient traitées pour qualifier mon dossier et me contacter.' },
      },
      options: {
        agency: { revenu_quebec: 'Revenu Québec', cra: 'Agence du revenu du Canada (ARC)', both: 'Les deux', unsure: 'Je ne sais pas' },
        notice_type: {
          estimate_assessment: 'Cotisation estimative',
          reassessment: 'Nouvelle cotisation après vérification',
          objection: 'Opposition en cours',
          court: 'Instance devant les tribunaux',
          enforcement: 'Avis de recouvrement',
          unsure: 'Je ne sais pas',
        },
        amount_basis: {
          estimate: 'Montant estimé par l’agence',
          audit_reassessment: 'Vérification / nouvelle cotisation',
          denied_expenses_credits: 'Dépenses ou crédits refusés',
          payroll_gst_qst: 'Retenues à la source / TPS-TVQ',
          unknown: 'Je ne sais pas',
        },
        amount_bracket: {
          lt25k: 'Moins de 25 000 $',
          '25to49': '25 000 $ à 49 999 $',
          '50to99': '50 000 $ à 99 999 $',
          '100to249': '100 000 $ à 249 999 $',
          '250plus': '250 000 $ et plus',
        },
        enforcement: {
          none: 'Aucune',
          collection_demand: 'Demande de recouvrement',
          garnishment: 'Saisie-arrêt (salaire ou compte)',
          lien: 'Hypothèque légale / privilège',
          receivables_seized: 'Saisie de comptes clients',
          bank_frozen: 'Compte bancaire saisi ou gelé',
        },
        deadline: {
          none_known: 'Aucun délai connu',
          more_than_30d: 'Dans plus de 30 jours',
          within_30d: 'Dans 30 jours ou moins',
          within_7d: 'Dans 7 jours ou moins',
          already_passed: 'Déjà dépassé',
        },
        court_filed: { yes: 'Oui', no: 'Non', unsure: 'Je ne sais pas' },
        records_available: { yes: 'Oui, tous', partial: 'En partie', no: 'Non' },
        entity_type: { individual: 'Particulier', business: 'Entreprise', both: 'Les deux' },
        contact_channel: { email: 'Courriel', phone: 'Téléphone', both: 'Courriel et téléphone' },
      },
    },
    result: {
      reference: 'Référence de dossier',
      score: 'Indice de priorité',
      why: 'Pourquoi ce résultat',
      contact_note: 'Conservez votre référence. Aucun document n’est requis à cette étape.',
      restart: 'Faire une autre qualification',
      demo_note: 'Résultat de démonstration : rien n’a été transmis ni enregistré.',
      priority: {
        title: 'Votre dossier semble prioritaire',
        lead: 'Votre situation correspond au seuil et aux critères de priorisation.',
        next: 'Un spécialiste du stade approprié sera proposé. Vous serez contacté par le canal choisi.',
      },
      review: {
        title: 'Votre dossier peut être revu',
        lead: 'Le montant est sous le seuil habituel, mais une mesure active, un délai critique ou une instance justifie une revue.',
        next: 'Un spécialiste examinera ces éléments avant toute orientation.',
      },
      not_priority: {
        title: 'Dossier non prioritaire pour le moment',
        lead: 'Votre situation ne présente pas, en l’état, les critères de priorisation. C’est une réponse honnête, pas un jugement.',
        next: 'Vos réponses ne sont pas transmises. Voici des ressources éducatives qui peuvent vous aider.',
      },
      track: {
        administrative: 'Stade administratif (cotisation, opposition, recouvrement)',
        court: 'Stade judiciaire',
      },
    },
    reasons: {
      amount_eligible: 'Le montant allégué atteint le seuil de priorisation.',
      under_threshold: 'Le montant allégué est sous le seuil habituel de 50 000 $.',
      active_enforcement: 'Une mesure de recouvrement active est signalée.',
      urgent_deadline: 'Un délai critique ou dépassé est signalé.',
      court_filed: 'Une instance est déjà devant les tribunaux.',
      review_exception: 'Une exception au seuil s’applique (saisie, délai ou instance).',
      records_ready: 'Vous avez accès à vos documents.',
      records_missing: 'Vous n’avez pas accès à vos documents pour l’instant.',
      no_aggravating_factor: 'Aucun facteur aggravant n’est signalé.',
    },
    resources: {
      title: 'Ressources éducatives',
      lead: 'Des sources publiques, indépendantes de Counter Audit.',
      items: {
        rq: { title: 'Revenu Québec', desc: 'Oppositions, recouvrement et droits des contribuables.' },
        cra: { title: 'Agence du revenu du Canada', desc: 'Avis d’opposition, allègements et service des litiges.' },
        ombudsman: { title: 'Protecteur du contribuable (ARC)', desc: 'Examen indépendant des plaintes de service.' },
        relief: { title: 'Allègement pour circonstances indépendantes de la volonté', desc: 'Demande de remise ou d’annulation dans certains cas.' },
      },
    },
    owner: {
      title: 'Qui examine votre soumission',
      lead: 'Les soumissions sont examinées de façon centralisée, puis appariées à un professionnel fiscal approprié. Les dossiers au stade judiciaire peuvent être référés à un avocat.',
      central: { title: 'Examen centralisé', desc: 'Chaque soumission est revue de façon centralisée, selon le stade et l’urgence.' },
      specialist: { title: 'Appariement professionnel', desc: 'Le dossier est dirigé vers un professionnel fiscal approprié au type de dossier.' },
      court: { title: 'Dossiers judiciaires', desc: 'Un dossier déjà au stade judiciaire peut être référé à un avocat.' },
    },
    privacy: {
      title: 'Confidentialité',
      purpose: 'Finalité : qualifier votre dossier et, s’il correspond aux critères, le transmettre à un spécialiste approprié. Aucune infolettre et aucune revente de données.',
      retention: 'Conservation : vos réponses sont conservées le temps nécessaire à la qualification et au suivi, puis supprimées selon la politique applicable.',
      contact: 'Contact pour la confidentialité',
      officer_label: 'Responsable du traitement',
      officer: 'Le responsable du traitement est désigné sous le nom « COUNTER AUDIT — Privacy Officer ». Pour toute demande visant vos renseignements personnels, utilisez le formulaire de demande de confidentialité.',
      form_cta: 'Ouvrir le formulaire de demande de confidentialité',
      not_anonymous: 'La collecte n’est pas anonyme : l’adresse IP et l’heure sont enregistrées pour la sécurité et la limitation des abus.',
      consent: 'Vous consentez explicitement avant l’envoi. Le consentement est requis et jamais précoché.',
      modal_title: 'Confidentialité et traitement des données',
      close: 'Fermer',
      last_updated: 'Dernière mise à jour :',
    },
    privacyform: {
      title: 'Demande relative à la confidentialité',
      lead: 'Utilisez ce formulaire uniquement pour une demande visant vos renseignements personnels (accès, correction, suppression ou question).',
      name: { label: 'Nom', placeholder: 'Votre nom' },
      email: { label: 'Courriel de réponse', placeholder: 'nom@exemple.com' },
      phone: { label: 'Téléphone de réponse (facultatif)', placeholder: '+1 438 555 0123' },
      request: { label: 'Votre demande', placeholder: 'Décrivez votre demande, sans numéro ni document.' },
      consent: { label: 'J’accepte que ces renseignements soient traités pour répondre à ma demande de confidentialité.' },
      submit: 'Envoyer ma demande',
      note: 'Ne transmettez aucun identifiant fiscal, document ou renseignement bancaire.',
      success_title: 'Demande reçue',
      success_ref: 'Référence de la demande',
      success_note: 'Conservez votre référence. Une demande relative à la confidentialité ne crée aucun dossier de qualification.',
      error_contact: 'Fournissez un courriel ou un téléphone.',
      restart: 'Nouvelle demande',
    },
    demo: {
      banner: 'Aperçu — mode démonstration. N’entrez aucun renseignement personnel réel.',
      result_note: 'Résultat de démonstration : rien n’a été transmis ni enregistré.',
      form_note: 'Formulaire de démonstration : aucune donnée n’est enregistrée.',
    },
    footer: {
      disclaimer: 'Counter Audit n’est ni un cabinet d’avocats, ni un cabinet comptable, ni un organisme gouvernemental.',
      legal: 'Counter Audit n’est affilié à aucune agence gouvernementale et n’est approuvé par aucune d’elles.',
      not_firm: 'Service indépendant de qualification et d’orientation.',
      rights: '© 2026 COUNTER AUDIT',
    },
    errors: {
      required: 'Ce champ est obligatoire.',
      email: 'Adresse courriel invalide.',
      phone: 'Numéro de téléphone invalide.',
      consent: 'Votre consentement est requis.',
      prohibited: 'N’inscrivez pas de numéro d’assurance sociale, de numéro de compte ni de coordonnées bancaires.',
      too_long: 'Texte trop long.',
      honeypot: 'Soumission refusée.',
      too_fast: 'Soumission trop rapide. Réessayez.',
      invalid_option: 'Option invalide.',
      no_contact: 'Fournissez une adresse courriel ou un téléphone.',
      generic: 'Une erreur est survenue. Réessayez.',
      network: 'Connexion impossible. Vos réponses sont conservées localement.',
      summary: 'Corrigez les champs indiqués.',
    },
  },

  en: {
    brand: {
      name: 'COUNTER AUDIT',
      tagline: 'Independent triage of tax dispute files',
      meaning: 'A counter-check: a second, methodical and documented review.',
    },
    meta: {
      title: 'COUNTER AUDIT — Business tax file triage (Revenu Québec / CRA)',
      description: 'Bilingual triage and referral for businesses facing a $50,000+ assessment, unfiled returns or a frozen account. No SIN or documents at first contact.',
    },
    nav: {
      situations: 'Situations we handle',
      how: 'How it works',
      security: 'Security & privacy',
      faq: 'FAQ',
      wizard: 'Qualification',
      privacy: 'Privacy',
      lang: 'Français',
      menu: 'Menu',
    },
    hero: {
      eyebrow: 'Business owners — federal and Quebec tax files',
      title: 'A $50,000+ assessment? A frozen account? Start by getting the file straight.',
      subtitle: 'Counter Audit clarifies the agency, stage and urgency, then matches eligible files with an appropriate independent specialist. We coordinate the first handoff so you are not left searching for the right door.',
      cta: 'Start a confidential file review',
      secondary: 'See if your situation fits',
      urgent: 'Frozen account or deadline close? Flag it in the review',
      duration: 'About 3 minutes',
      no_ids: 'No SIN, tax account number or documents requested.',
      note: 'Independent qualification and referral service. No promised outcomes.',
      case_kicker: 'COUNTER AUDIT · FILE REVIEW',
      case_amount: '$50,000+',
      case_caption: 'Alleged amount · usual priority',
      case_tag1: 'Revenu Québec',
      case_tag2: 'Revenue Canada',
      case_title: 'Assessment. Unfiled years. Frozen account.',
      case_copy: 'We clarify where the file stands and find the right specialist for what comes next.',
      case_footer: 'First review. The right next conversation.',
    },
    trust: {
      confidential: { title: 'Confidential triage', desc: 'Your answers are used only to qualify your file.' },
      focus: { title: '$50,000+ focus', desc: 'Priority for alleged liabilities from $50,000.' },
      referral: { title: 'Referral to the right specialist', desc: 'Matched to the professional appropriate to the file type.' },
    },
    disclaimer: {
      short: 'Counter Audit is an independent qualification service. It provides neither legal nor tax advice.',
      full: 'Counter Audit qualifies and routes. We do not give legal or tax advice, we do not represent anyone before an agency or a court, and we are not a law firm, an accounting firm, or a government body.',
    },
    emergency: {
      title: 'Frozen account or deadline getting close?',
      text: 'Flag urgency at the start. Files below $50,000 may still be reviewed when a seizure is active, a deadline is near, or proceedings are underway.',
    },
    situations: {
      title: 'Situations we qualify',
      lead: 'We do not give advice. We establish whether your file matches the right kind of specialist, at the right stage.',
      items: {
        estimate: { title: 'Estimated assessment', desc: 'The agency set an amount in the absence of a return or a response.' },
        audit: { title: 'Reassessment after audit', desc: 'Audit or reassessment: expenses denied or credits withdrawn.' },
        objection: { title: 'Objection in progress', desc: 'You are disputing an assessment and the administrative process is open.' },
        seizure: { title: 'Account seizure or freeze', desc: 'A bank account has been seized or frozen by the agency.' },
        lien: { title: 'Legal hypothec or collection', desc: 'A legal hypothec, a lien or a collection demand has been registered.' },
        court: { title: 'File before the courts', desc: 'The matter has moved past the administrative stage.' },
      },
    },
    how: {
      title: 'How qualification works',
      lead: 'Four short steps, no documents and no tax account number.',
      steps: {
        one: { title: 'You answer a few questions', desc: 'Agency, notice type, order of magnitude, measures in place, deadlines.' },
        two: { title: 'We assess stage and urgency', desc: 'A transparent, prioritised score: amount, enforcement, deadlines, stage.' },
        three: { title: 'Your file is classified', desc: 'Priority, review, or not priority with useful resources.' },
        four: { title: 'The right specialist is proposed', desc: 'Administrative or court stage: the matching profile is proposed.' },
      },
    },
    security: {
      title: 'Security & privacy',
      lead: 'A clear line between what we ask and what we will never ask.',
      items: {
        collect: { title: 'What we collect', desc: 'Notice type, order of magnitude, enforcement measures, deadlines and your contact details.' },
        never: { title: 'What we never ask', desc: 'Social insurance number, tax account number, bank details, passwords or documents.' },
        boundary: { title: 'Our exact role', desc: 'We qualify and route. We give neither legal nor tax advice.' },
        anonymity: { title: 'Not anonymous collection', desc: 'Collection is not anonymous: the IP address and timestamp are recorded for security and abuse limiting.' },
      },
    },
    faq: {
      title: 'Frequently asked questions',
      items: {
        one: { q: 'Is this a law firm or an accounting firm?', a: 'No. Counter Audit is a qualification and referral service. Any representation requires a licensed professional.' },
        two: { q: 'What does qualification cost?', a: 'Qualification is free and without obligation.' },
        three: { q: 'Why the $50,000 threshold?', a: 'As a rule we prioritise files from $50,000 of alleged liability. Below that, a file may be reviewed if there is an active seizure, a critical deadline, or a file already in court.' },
        four: { q: 'Do I need to provide documents?', a: 'Not at the qualification stage. No documents and no tax account number are requested.' },
        five: { q: 'Is my information anonymous?', a: 'No. Collection is not anonymous: the IP address and timestamp are recorded for security and abuse limiting.' },
        six: { q: 'What happens if I am not prioritised?', a: 'You get a respectful result, educational resources, and your information is not forwarded without your agreement.' },
      },
    },
    cta: {
      title: 'Assess your case confidentially',
      lead: 'About 3 minutes. No tax identifiers, no documents.',
      button: 'Start a confidential file review',
      note: 'You can save and resume later.',
    },
    wizard: {
      title: 'Qualification of your file',
      intro: 'Answer as best you can. About 3 minutes, no tax identifiers or documents. You can go back at any time.',
      next: 'Continue',
      back: 'Back',
      submit: 'Submit my qualification',
      resume: 'Resume where I left off',
      restart: 'Start over',
      progress: 'Step {current} of {total}',
      review: 'Review and send',
      saved: 'Your answers are saved locally in this browser.',
      required: 'Required',
      of: 'of',
      complete: 'Qualification complete',
      error_summary: 'Check the highlighted fields.',
      contact_note: 'Your contact details are collected only at this final step.',
      select_hint: 'Choose one option.',
      steps: {
        agency: { title: 'Which agency issued the notice?', help: 'Revenu Québec or the Canada Revenue Agency.' },
        notice: { title: 'What type of notice is this?', help: 'The procedural stage and how the amount was determined.' },
        amount: { title: 'What is the order of magnitude of the alleged liability?', help: 'An approximation is enough: no exact amount is requested.' },
        enforcement: { title: 'Are collection measures in progress?', help: 'Select everything that applies. Several answers are possible.' },
        deadline: { title: 'Is there a critical deadline?', help: 'A missed deadline can have serious consequences.' },
        court: { title: 'Is the matter already before a court?', help: 'This determines the type of specialist to propose.' },
        records: { title: 'Do you have access to your documents?', help: 'Notices, assessments, correspondence with the agency.' },
        entity: { title: 'Is this an individual or a business?', help: 'The handling differs by case.' },
        channel: { title: 'How would you prefer to be contacted?', help: 'We respect your choice.' },
        contact: { title: 'Your contact details', help: 'Final step. No tax account number, no documents.' },
      },
      fields: {
        contact_name: { label: 'Name', placeholder: 'Your name' },
        contact_email: { label: 'Email', placeholder: 'name@example.com' },
        contact_phone: { label: 'Phone', placeholder: '+1 438 555 0123' },
        message: { label: 'Anything to add (optional, no sensitive data)', placeholder: 'Briefly describe your situation, without any number or bank details.' },
        consent: { label: 'I agree that my answers may be processed to qualify my file and contact me.' },
      },
      options: {
        agency: { revenu_quebec: 'Revenu Québec', cra: 'Canada Revenue Agency (CRA)', both: 'Both', unsure: 'I do not know' },
        notice_type: {
          estimate_assessment: 'Estimated assessment',
          reassessment: 'Reassessment after audit',
          objection: 'Objection in progress',
          court: 'Matter before the courts',
          enforcement: 'Collection notice',
          unsure: 'I do not know',
        },
        amount_basis: {
          estimate: 'Amount estimated by the agency',
          audit_reassessment: 'Audit / reassessment',
          denied_expenses_credits: 'Denied expenses or credits',
          payroll_gst_qst: 'Payroll deductions / GST-QST',
          unknown: 'I do not know',
        },
        amount_bracket: {
          lt25k: 'Under $25,000',
          '25to49': '$25,000 to $49,999',
          '50to99': '$50,000 to $99,999',
          '100to249': '$100,000 to $249,999',
          '250plus': '$250,000 and up',
        },
        enforcement: {
          none: 'None',
          collection_demand: 'Collection demand',
          garnishment: 'Garnishment (wages or account)',
          lien: 'Legal hypothec / lien',
          receivables_seized: 'Seizure of accounts receivable',
          bank_frozen: 'Bank account seized or frozen',
        },
        deadline: {
          none_known: 'No known deadline',
          more_than_30d: 'More than 30 days away',
          within_30d: 'Within 30 days or less',
          within_7d: 'Within 7 days or less',
          already_passed: 'Already passed',
        },
        court_filed: { yes: 'Yes', no: 'No', unsure: 'I do not know' },
        records_available: { yes: 'Yes, all of them', partial: 'Partly', no: 'No' },
        entity_type: { individual: 'Individual', business: 'Business', both: 'Both' },
        contact_channel: { email: 'Email', phone: 'Phone', both: 'Email and phone' },
      },
    },
    result: {
      reference: 'Case reference',
      score: 'Priority index',
      why: 'Why this result',
      contact_note: 'Keep your reference. No documents are required at this stage.',
      restart: 'Run another qualification',
      demo_note: 'Demonstration result: nothing was sent or stored.',
      priority: {
        title: 'Your file looks like a priority',
        lead: 'Your situation meets the threshold and the prioritisation criteria.',
        next: 'A specialist for the appropriate stage will be proposed. You will be contacted through the channel you chose.',
      },
      review: {
        title: 'Your file can be reviewed',
        lead: 'The amount is below the usual threshold, but an active measure, a critical deadline or a court file justifies a review.',
        next: 'A specialist will examine these elements before any referral.',
      },
      not_priority: {
        title: 'Not a priority file at this time',
        lead: 'Your situation does not currently show the prioritisation criteria. This is an honest answer, not a judgement.',
        next: 'Your answers are not forwarded. Here are educational resources that may help.',
      },
      track: {
        administrative: 'Administrative stage (assessment, objection, collection)',
        court: 'Judicial stage',
      },
    },
    reasons: {
      amount_eligible: 'The alleged amount reaches the prioritisation threshold.',
      under_threshold: 'The alleged amount is below the usual $50,000 threshold.',
      active_enforcement: 'An active collection measure is reported.',
      urgent_deadline: 'A critical or passed deadline is reported.',
      court_filed: 'The matter is already before a court.',
      review_exception: 'A threshold exception applies (seizure, deadline or court file).',
      records_ready: 'You have access to your documents.',
      records_missing: 'You do not have access to your documents at this time.',
      no_aggravating_factor: 'No aggravating factor is reported.',
    },
    resources: {
      title: 'Educational resources',
      lead: 'Public sources, independent of Counter Audit.',
      items: {
        rq: { title: 'Revenu Québec', desc: 'Objections, collection and taxpayer rights.' },
        cra: { title: 'Canada Revenue Agency', desc: 'Notices of objection, relief and dispute services.' },
        ombudsman: { title: 'Taxpayers’ Ombudsperson (CRA)', desc: 'Independent review of service complaints.' },
        relief: { title: 'Relief for circumstances beyond your control', desc: 'A request to cancel or waive in certain cases.' },
      },
    },
    owner: {
      title: 'Who reviews your submission',
      lead: 'Submissions are reviewed centrally and matched to an appropriate tax professional. Court-stage files may be referred to counsel.',
      central: { title: 'Centralised review', desc: 'Every submission is reviewed centrally, by stage and urgency.' },
      specialist: { title: 'Professional matching', desc: 'The file is routed to a tax professional appropriate to the file type.' },
      court: { title: 'Court-stage files', desc: 'A file already at the court stage may be referred to counsel.' },
    },
    privacy: {
      title: 'Privacy',
      purpose: 'Purpose: to qualify your file and, if it meets the criteria, forward it to an appropriate specialist. No newsletter and no resale of data.',
      retention: 'Retention: your answers are kept for as long as needed for qualification and follow-up, then deleted under the applicable policy.',
      contact: 'Privacy contact',
      officer_label: 'Data controller',
      officer: 'The data controller is designated as "COUNTER AUDIT — Privacy Officer". For any request concerning your personal information, use the privacy request form.',
      form_cta: 'Open the privacy request form',
      not_anonymous: 'Collection is not anonymous: the IP address and timestamp are recorded for security and abuse limiting.',
      consent: 'You consent explicitly before sending. Consent is required and never pre-checked.',
      modal_title: 'Privacy and data processing',
      close: 'Close',
      last_updated: 'Last updated:',
    },
    privacyform: {
      title: 'Privacy request',
      lead: 'Use this form only for a request concerning your personal information (access, correction, deletion or question).',
      name: { label: 'Name', placeholder: 'Your name' },
      email: { label: 'Reply email', placeholder: 'name@example.com' },
      phone: { label: 'Reply phone (optional)', placeholder: '+1 438 555 0123' },
      request: { label: 'Your request', placeholder: 'Describe your request, without any number or document.' },
      consent: { label: 'I agree that this information may be processed to answer my privacy request.' },
      submit: 'Send my request',
      note: 'Do not send any tax identifier, document or bank detail.',
      success_title: 'Request received',
      success_ref: 'Request reference',
      success_note: 'Keep your reference. A privacy request does not create a qualification file.',
      error_contact: 'Provide an email or a phone number.',
      restart: 'New request',
    },
    demo: {
      banner: 'Preview — demonstration mode. Do not enter real personal information.',
      result_note: 'Demonstration result: nothing was sent or stored.',
      form_note: 'Demonstration form: no data is stored.',
    },
    footer: {
      disclaimer: 'Counter Audit is not a law firm, not an accounting firm, and not a government body.',
      legal: 'Counter Audit is not affiliated with, and is not approved by, any government agency.',
      not_firm: 'An independent qualification and referral service.',
      rights: '© 2026 COUNTER AUDIT',
    },
    errors: {
      required: 'This field is required.',
      email: 'Invalid email address.',
      phone: 'Invalid phone number.',
      consent: 'Your consent is required.',
      prohibited: 'Do not enter a social insurance number, an account number or bank details.',
      too_long: 'Text is too long.',
      honeypot: 'Submission refused.',
      too_fast: 'Submission too fast. Please try again.',
      invalid_option: 'Invalid option.',
      no_contact: 'Provide an email address or a phone number.',
      generic: 'Something went wrong. Please try again.',
      network: 'Connection failed. Your answers are kept locally.',
      summary: 'Fix the highlighted fields.',
    },
  },
};

function resolve(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && typeof acc === 'object' ? acc[part] : undefined), obj);
}

/** Translate a dot-path key, with interpolation and default-locale fallback. */
export function t(locale, key, vars) {
  let value = resolve(dict[locale], key);
  if (typeof value !== 'string') value = resolve(dict[DEFAULT_LOCALE], key);
  if (typeof value !== 'string') return key;
  if (!vars) return value;
  return value.replace(/\{(\w+)\}/g, (m, name) => (vars[name] !== undefined ? String(vars[name]) : m));
}

/** Flatten a nested dictionary to a { 'a.b.c': 'string' } map. */
export function flattenKeys(obj, prefix = '', out = {}) {
  for (const [key, value] of Object.entries(obj || {})) {
    const next = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) flattenKeys(value, next, out);
    else out[next] = value;
  }
  return out;
}

/** Sorted list of every key in a locale. */
export function keysFor(locale) {
  return Object.keys(flattenKeys(dict[locale])).sort();
}

/** The other locale (for the language toggle). */
export function otherLocale(locale) {
  return locale === 'fr' ? 'en' : 'fr';
}
