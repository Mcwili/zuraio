/** How it helps page copy (EN, DE, FR, IT). Source: meeting brief Nov 2026 */

export const HOW_IT_HELPS_LOCALES = ['de', 'en', 'fr', 'it'];

const BRAND_ALT = {
  en: 'The Zuraio workspace in a company\'s own colours and logo, with a personal greeting and quick-start skills',
  de: 'Der Zuraio-Arbeitsbereich in den eigenen Farben und mit dem Logo eines Unternehmens, mit persönlicher Begrüssung und Schnellstart-Skills',
  fr: 'L’espace de travail Zuraio aux couleurs et au logo de l’entreprise, avec un accueil personnel et des skills de démarrage rapide',
  it: 'Lo spazio di lavoro Zuraio con i colori e il logo dell’azienda, con un saluto personale e skill di avvio rapido',
};

const IN_USE_ALT = {
  guidedEn:
    'Zuraio asking one guided question at a time to document a defect',
  guidedFr:
    'Zuraio posant des questions guidées pour comparer deux offres hypothécaires',
};

export const copyHowItHelps = {
  en: {
    metaTitle: 'How it helps | Zuraio',
    nav: {
      howItWorks: 'How it helps',
      skills: 'Skills',
      security: 'Security',
      about: 'About',
      bookDemo: 'Book a 30-minute demo',
    },
    hero: {
      eyebrow: 'HOW IT HELPS',
      heading: 'Less admin. More time for the work that matters.',
      sub: 'Zuraio prepares meetings, drafts replies and finds answers in your own emails, documents and systems. Every answer shows its source, and your team decides what happens next.',
      cta: 'Book a 30-minute demo',
    },
    blocks: [
      {
        id: 'start-your-day',
        title: 'Start your day',
        body: 'Mindstack brings your email, meetings, tasks and commitments into one daily view. Search across mail, events, tasks, memos and contacts, and see a record of what Zuraio has done.',
      },
      {
        id: 'ask-your-company',
        title: 'Ask your company',
        body: 'Ask in plain language. Zuraio answers from your emails, documents and systems and shows its sources. Keep work in projects, share files with a team, save results to SharePoint, or speak instead of typing.',
      },
      {
        id: 'get-work-done',
        title: 'Get work done',
        body: 'A skill is a saved way of doing a task: the sources, the steps and the format of the result. Skills are versioned and reviewed before your team uses them, and they stay in your company\'s skill vault. We build the first ones with you.',
        skillSector: 'architecture',
      },
      {
        id: 'let-it-run',
        title: 'Let it run',
        body: 'Run a task once or on a schedule. Each run opens its own chat you can read. Fixed processes can chain skills, approvals and integrations (Processes is labelled beta in the product).',
      },
      {
        id: 'use-it-where-you-are',
        title: 'Use it where you are',
        body: 'Ask Zuraio from WhatsApp or Telegram, including voice messages. Share a folder from your computer with the Local Connector.',
      },
      {
        id: 'make-and-present',
        title: 'Make and present',
        body: 'Build pages and presentations in Canvas in your company\'s colours and fonts. Export to PowerPoint, PDF, Google Slides or images. Translate whole documents and keep the layout.',
      },
    ],
    yourBrand: {
      id: 'your-brand',
      title: 'Your brand',
      body: 'Your workspace carries your name, logo and colours. It starts in Zuraio\'s style and switches to yours, and each person can set their own preferences.',
      imageFile: 'brand-look-en.webp',
      imageWidth: 2000,
      imageHeight: 989,
      imageAlt: BRAND_ALT.en,
    },
    inUse: {
      'ask-your-company': {
        file: 'in-use-guided-questions-en.webp',
        width: 2000,
        height: 988,
        alt: IN_USE_ALT.guidedEn,
      },
    },
    cta: {
      heading: 'Show us one task that takes too long.',
      body: 'In 30 minutes we\'ll show you how Zuraio would handle it, with your own example.',
      demo: 'Book a 30-minute demo',
    },
    footerTrademark:
      'Microsoft, Microsoft 365, Outlook, SharePoint, Teams, Exchange and Dynamics 365 are trademarks of the Microsoft group of companies. bexio, Abacus, Klara, Proffix, SAP, Salesforce, HubSpot, Odoo and Sage are trademarks of their respective owners.',
  },
  de: {
    metaTitle: 'So hilft Zuraio | Zuraio',
    nav: {
      howItWorks: 'So hilft Zuraio',
      skills: 'Skills',
      security: 'Sicherheit',
      about: 'Über uns',
      bookDemo: '30-Minuten-Demo buchen',
    },
    hero: {
      eyebrow: 'SO HILFT ZURAIO',
      heading: 'Weniger Administration. Mehr Zeit für die Arbeit, die zählt.',
      sub: 'Zuraio bereitet Sitzungen vor, entwirft Antworten und findet Antworten in Ihren eigenen E-Mails, Dokumenten und Systemen. Jede Antwort zeigt ihre Quelle, und Ihr Team entscheidet, was weiter passiert.',
      cta: '30-Minuten-Demo buchen',
    },
    blocks: [
      {
        id: 'start-your-day',
        title: 'Den Tag starten',
        body: 'Mindstack bringt E-Mail, Sitzungen, Aufgaben und Verpflichtungen in eine tägliche Übersicht. Suchen Sie in Mails, Terminen, Aufgaben, Notizen und Kontakten, und sehen Sie, was Zuraio erledigt hat.',
      },
      {
        id: 'ask-your-company',
        title: 'Ihr Unternehmen fragen',
        body: 'Fragen Sie in einfacher Sprache. Zuraio antwortet aus Ihren E-Mails, Dokumenten und Systemen und zeigt die Quellen. Arbeiten Sie in Projekten, teilen Sie Dateien im Team, speichern Sie Ergebnisse in SharePoint oder sprechen Sie statt zu tippen.',
      },
      {
        id: 'get-work-done',
        title: 'Arbeit erledigen',
        body: 'Ein Skill ist eine gespeicherte Art, eine Aufgabe zu erledigen: die Quellen, die Schritte und das Format des Ergebnisses. Skills sind versioniert und werden geprüft, bevor Ihr Team sie nutzt, und sie bleiben im Skill-Tresor Ihres Unternehmens. Die ersten bauen wir mit Ihnen.',
        skillSector: 'architecture',
      },
      {
        id: 'let-it-run',
        title: 'Laufen lassen',
        body: 'Führen Sie eine Aufgabe einmalig oder nach Plan aus. Jeder Lauf öffnet einen eigenen Chat, den Sie lesen können. Feste Abläufe können Skills, Freigaben und Integrationen verketten (Processes ist im Produkt als Beta gekennzeichnet).',
      },
      {
        id: 'use-it-where-you-are',
        title: 'Dort nutzen, wo Sie sind',
        body: 'Fragen Sie Zuraio über WhatsApp oder Telegram, auch per Sprachnachricht. Teilen Sie einen Ordner von Ihrem Computer mit dem Local Connector.',
      },
      {
        id: 'make-and-present',
        title: 'Erstellen und präsentieren',
        body: 'Erstellen Sie Seiten und Präsentationen in Canvas in den Farben und Schriften Ihres Unternehmens. Export nach PowerPoint, PDF, Google Slides oder als Bilder. Übersetzen Sie ganze Dokumente und behalten Sie das Layout bei.',
      },
    ],
    yourBrand: {
      id: 'your-brand',
      title: 'Ihre Marke',
      body: 'Ihr Arbeitsbereich trägt Ihren Namen, Ihr Logo und Ihre Farben. Er startet im Zuraio-Stil und wechselt zu Ihrem, und jede Person kann eigene Voreinstellungen setzen.',
      imageFile: 'brand-look-de.webp',
      imageWidth: 2000,
      imageHeight: 987,
      imageAlt: BRAND_ALT.de,
    },
    inUse: {
      'ask-your-company': {
        file: null,
        width: null,
        height: null,
        alt: '',
      },
    },
    cta: {
      heading: 'Zeigen Sie uns eine Aufgabe, die zu lange dauert.',
      body: 'In 30 Minuten zeigen wir Ihnen, wie Zuraio sie erledigen würde, mit Ihrem eigenen Beispiel.',
      demo: '30-Minuten-Demo buchen',
    },
    footerTrademark:
      'Microsoft, Microsoft 365, Outlook, SharePoint, Teams, Exchange und Dynamics 365 sind Marken der Microsoft-Unternehmensgruppe. bexio, Abacus, Klara, Proffix, SAP, Salesforce, HubSpot, Odoo und Sage sind Marken ihrer jeweiligen Inhaber.',
  },
  fr: {
    metaTitle: 'Comment Zuraio aide | Zuraio',
    nav: {
      howItWorks: 'Comment Zuraio aide',
      skills: 'Skills',
      security: 'Sécurité',
      about: 'À propos',
      bookDemo: 'Réserver une démo de 30 minutes',
    },
    hero: {
      eyebrow: 'COMMENT ZURAIO AIDE',
      heading: 'Moins d’administratif. Plus de temps pour l’essentiel.',
      sub: 'Zuraio prépare les séances, rédige des réponses et trouve des réponses dans vos propres e-mails, documents et systèmes. Chaque réponse indique sa source, et votre équipe décide de la suite.',
      cta: 'Réserver une démo de 30 minutes',
    },
    blocks: [
      {
        id: 'start-your-day',
        title: 'Commencer la journée',
        body: 'Mindstack réunit e-mails, séances, tâches et engagements dans une vue quotidienne. Recherchez dans les mails, événements, tâches, mémos et contacts, et consultez ce que Zuraio a fait.',
      },
      {
        id: 'ask-your-company',
        title: 'Interroger votre entreprise',
        body: 'Posez vos questions en langage simple. Zuraio répond à partir de vos e-mails, documents et systèmes et montre ses sources. Travaillez par projets, partagez des fichiers en équipe, enregistrez des résultats dans SharePoint ou parlez au lieu d’écrire.',
      },
      {
        id: 'get-work-done',
        title: 'Faire avancer le travail',
        body: 'Un skill est une manière enregistrée d’accomplir une tâche : les sources, les étapes et le format du résultat. Les skills sont versionnés et vérifiés avant utilisation par votre équipe, et ils restent dans le coffre-fort de skills de votre entreprise. Nous construisons les premiers avec vous.',
        skillSector: 'architecture',
      },
      {
        id: 'let-it-run',
        title: 'Laisser tourner',
        body: 'Exécutez une tâche une fois ou selon un calendrier. Chaque exécution ouvre son propre fil de discussion que vous pouvez lire. Les processus fixes peuvent enchaîner skills, validations et intégrations (Processes est marqué bêta dans le produit).',
      },
      {
        id: 'use-it-where-you-are',
        title: 'L’utiliser là où vous êtes',
        body: 'Interrogez Zuraio depuis WhatsApp ou Telegram, y compris par messages vocaux. Partagez un dossier de votre ordinateur avec le Local Connector.',
      },
      {
        id: 'make-and-present',
        title: 'Créer et présenter',
        body: 'Créez des pages et des présentations dans Canvas aux couleurs et aux polices de votre entreprise. Exportez vers PowerPoint, PDF, Google Slides ou images. Traduisez des documents entiers en conservant la mise en page.',
      },
    ],
    yourBrand: {
      id: 'your-brand',
      title: 'Votre marque',
      body: 'Votre espace de travail porte votre nom, votre logo et vos couleurs. Il démarre dans le style Zuraio et passe au vôtre, et chaque personne peut définir ses propres préférences.',
      imageFile: 'brand-look-fr.webp',
      imageWidth: 2000,
      imageHeight: 988,
      imageAlt: BRAND_ALT.fr,
    },
    inUse: {
      'ask-your-company': {
        file: 'in-use-guided-questions-fr.webp',
        width: 2000,
        height: 987,
        alt: IN_USE_ALT.guidedFr,
      },
    },
    cta: {
      heading: 'Montrez-nous une tâche qui prend trop de temps.',
      body: 'En 30 minutes, nous vous montrons comment Zuraio s’en chargerait, avec votre propre exemple.',
      demo: 'Réserver une démo de 30 minutes',
    },
    footerTrademark:
      'Microsoft, Microsoft 365, Outlook, SharePoint, Teams, Exchange et Dynamics 365 sont des marques du groupe Microsoft. bexio, Abacus, Klara, Proffix, SAP, Salesforce, HubSpot, Odoo et Sage sont des marques de leurs propriétaires respectifs.',
  },
  it: {
    metaTitle: 'Come aiuta Zuraio | Zuraio',
    nav: {
      howItWorks: 'Come aiuta Zuraio',
      skills: 'Skill',
      security: 'Sicurezza',
      about: 'Chi siamo',
      bookDemo: 'Prenotare una demo di 30 minuti',
    },
    hero: {
      eyebrow: 'COME AIUTA ZURAIO',
      heading: 'Meno amministrazione. Più tempo per ciò che conta.',
      sub: 'Zuraio prepara le riunioni, scrive bozze di risposta e trova risposte nelle vostre e-mail, nei documenti e nei sistemi. Ogni risposta mostra la sua fonte, e il vostro team decide il passo successivo.',
      cta: 'Prenotare una demo di 30 minuti',
    },
    blocks: [
      {
        id: 'start-your-day',
        title: 'Iniziare la giornata',
        body: 'Mindstack riunisce e-mail, riunioni, compiti e impegni in una vista quotidiana. Cercate tra mail, eventi, attività, memo e contatti, e vedete cosa ha fatto Zuraio.',
      },
      {
        id: 'ask-your-company',
        title: 'Chiedere alla vostra azienda',
        body: 'Fate domande in linguaggio semplice. Zuraio risponde dalle vostre e-mail, documenti e sistemi e mostra le fonti. Lavorate per progetti, condividete file con il team, salvate risultati in SharePoint o parlate invece di scrivere.',
      },
      {
        id: 'get-work-done',
        title: 'Portare avanti il lavoro',
        body: 'Una skill è un modo salvato di svolgere un compito: le fonti, i passi e il formato del risultato. Le skill sono versionate e verificate prima che il team le usi, e restano nel deposito skill della vostra azienda. Le prime le costruiamo con voi.',
        skillSector: 'architecture',
      },
      {
        id: 'let-it-run',
        title: 'Lasciarla girare',
        body: 'Eseguite un compito una volta o secondo un calendario. Ogni esecuzione apre una chat dedicata che potete leggere. I processi fissi possono concatenare skill, approvazioni e integrazioni (Processes è contrassegnato beta nel prodotto).',
      },
      {
        id: 'use-it-where-you-are',
        title: 'Usarlo dove siete',
        body: 'Interrogate Zuraio da WhatsApp o Telegram, anche con messaggi vocali. Condividete una cartella dal vostro computer con il Local Connector.',
      },
      {
        id: 'make-and-present',
        title: 'Creare e presentare',
        body: 'Create pagine e presentazioni in Canvas con i colori e i caratteri della vostra azienda. Esportate in PowerPoint, PDF, Google Slides o immagini. Traducete documenti interi mantenendo il layout.',
      },
    ],
    yourBrand: {
      id: 'your-brand',
      title: 'Il vostro marchio',
      body: 'Il vostro spazio di lavoro porta il vostro nome, logo e colori. Parte nello stile Zuraio e passa al vostro, e ogni persona può impostare le proprie preferenze.',
      imageFile: 'brand-look-it.webp',
      imageWidth: 2000,
      imageHeight: 988,
      imageAlt: BRAND_ALT.it,
    },
    inUse: {
      'ask-your-company': {
        file: null,
        width: null,
        height: null,
        alt: '',
      },
    },
    cta: {
      heading: 'Mostrateci un compito che richiede troppo tempo.',
      body: 'In 30 minuti vi mostriamo come lo gestirebbe Zuraio, con il vostro esempio.',
      demo: 'Prenotare una demo di 30 minuti',
    },
    footerTrademark:
      'Microsoft, Microsoft 365, Outlook, SharePoint, Teams, Exchange e Dynamics 365 sono marchi del gruppo Microsoft. bexio, Abacus, Klara, Proffix, SAP, Salesforce, HubSpot, Odoo e Sage sono marchi dei rispettivi titolari.',
  },
};

export function getHowItHelpsCopy(locale) {
  return copyHowItHelps[locale] ?? copyHowItHelps.en;
}