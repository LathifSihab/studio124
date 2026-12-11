/** Copy for the booking pages (/reserver) and the staff area (/studio). Taken from booking.studio124.be. */

export const bookingCopy = {
  meta: {
    title: "Réserver le studio | Studio 124 Bruxelles",
    description:
      "Demande de réservation du Studio 124 à Schaerbeek : location du studio, shooting photo ou production vidéo. Choisissez votre créneau, nous validons votre projet.",
  },
  hero: {
    eyebrow: "Demandes de réservation",
    title: "Réserver",
    intro: "Un studio, une équipe, votre projet.",
  },
  steps: [
    { key: "session", number: "01", title: "Votre session", short: "Session" },
    { key: "schedule", number: "02", title: "Date & heure", short: "Horaire" },
    { key: "project", number: "03", title: "Votre projet", short: "Projet" },
    { key: "contact", number: "04", title: "Vos coordonnées", short: "Contact" },
    { key: "review", number: "05", title: "Envoi de la demande", short: "Envoi" },
  ],
  nav: { back: "Retour", next: "Continuer", stepOf: (n: number, total: number) => `Étape ${n} sur ${total}` },
  session: {
    servicesLegend: "Choisissez votre formule",
    from: "À partir de",
    perHour: "/ h",
    previous: "Ancien tarif :",
    included:
      "Éclairages, fonds et loge inclus. Le staff vous aide à installer le matériel et à changer les fonds.",
    durationLabel: "Durée de la session",
    hours: (h: number) => `${h} heures`,
    technicianPrice: "35 € / h",
    rushNote: "Session dans les 24 h · +15 € au total.",
    cta: "Choisir mon créneau",
  },
  schedule: {
    calendarLabel: "Choisissez une date",
    previousMonth: "Mois précédent",
    nextMonth: "Mois suivant",
    weekdays: ["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"],
    weekdaysLong: ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"],
    slotsLabel: (date: string) => `Heure de début — ${date}`,
    pickDateFirst: "Choisissez d'abord une date.",
    noSlots: "Aucun créneau libre ce jour-là pour cette durée. Essayez une autre date ou une durée plus courte.",
    loading: "Chargement des disponibilités…",
    loadError: "Impossible de charger les disponibilités. Réessayez dans un instant.",
    retry: "Réessayer",
    endsAt: (end: string) => `fin à ${end}`,
    legend: {
      available: "Libre",
      unavailable: "Indisponible",
    },
    nightNote: "Entre 20 h et 8 h, réservez au moins 24 h à l'avance.",
    rushApplies: "Séance dans les 24 h : supplément de 15 €.",
  },
  project: {
    typeLegend: "Type de projet",
    description: "Décrivez votre projet",
    descriptionHint: "Ce que vous voulez réaliser, le style, le matériel ou les fonds souhaités…",
    people: "Nombre de personnes (facultatif)",
    references: "Références visuelles (facultatif)",
    referencesHint: "Liens vers un moodboard, Pinterest, Instagram, Drive…",
  },
  contact: {
    name: "Nom et prénom",
    email: "E-mail",
    phone: "Téléphone",
    organisation: "Société / organisation (facultatif)",
    vatNumber: "N° de TVA (facultatif, pour la facture)",
    acceptTerms: {
      before: "J'ai lu et j'accepte les ",
      link: "conditions générales de réservation",
      after: ".",
    },
  },
  review: {
    intro: "Vérifiez votre demande avant de l'envoyer.",
    session: "Session",
    schedule: "Date & heure",
    project: "Projet",
    contact: "Coordonnées",
    edit: "Modifier",
    submit: "Envoyer la demande",
    sending: "Envoi en cours…",
    afterSubmit:
      "L'envoi enregistre une demande : le studio l'examine, puis vous envoie par e-mail les instructions de paiement par virement. La réservation est confirmée à réception du paiement.",
    error: "L'envoi a échoué. Réessayez ou appelez-nous au 0472 04 05 01.",
  },
  summary: {
    title: "Votre demande",
    dateMissing: "Votre date reste à choisir",
    included: "Matériel & éclairages",
    includedValue: "Inclus",
    total: "Total indicatif",
    validation: "Validation par le Studio",
    note: "Tarifs indicatifs — montant final confirmé par Studio 124 après examen du projet.",
  },
  tracking: {
    eyebrow: "Suivi de votre demande",
    sentBanner: "Merci ! Votre demande est envoyée. Un e-mail de confirmation est en route.",
    notFound: "Ce lien de suivi n'est pas valide. Vérifiez le lien reçu par e-mail ou contactez-nous.",
    status: {
      pending: {
        title: "Demande reçue",
        body: "Le studio examine votre projet. Vous recevrez une réponse par e-mail, avec les instructions de paiement si la demande est validée.",
      },
      awaiting_payment: {
        title: "Validée — paiement attendu",
        body: "Votre demande est validée. Faites le virement ci-dessous pour confirmer la réservation.",
      },
      confirmed: {
        title: "Réservation confirmée",
        body: "Paiement reçu. Merci d'arriver 15 minutes avant le début de la séance.",
      },
      rejected: {
        title: "Demande non retenue",
        body: "Le studio ne peut pas accepter cette demande. N'hésitez pas à proposer une autre date.",
      },
      cancelled: { title: "Réservation annulée", body: "Cette réservation a été annulée." },
      expired: {
        title: "Délai de paiement dépassé",
        body: "Le paiement n'a pas été reçu à temps et le créneau a été libéré. Vous pouvez envoyer une nouvelle demande.",
      },
    },
    payment: {
      title: "Paiement par virement",
      amount: "Montant",
      holder: "Bénéficiaire",
      iban: "IBAN",
      bic: "BIC",
      communication: "Communication structurée",
      dueBy: "À payer avant le",
      ibanPending: "Communiqué par le studio par e-mail",
      qr: "Scannez avec votre application bancaire",
      warning: "Utilisez exactement cette communication : elle relie votre paiement à votre réservation.",
    },
    studioMessage: "Message du studio",
    newRequest: "Nouvelle demande",
  },
  conditions: {
    eyebrow: "Conditions générales",
    title: "Conditions",
    intro: "Comment se passe une réservation au Studio 124.",
    draftNotice:
      "Version de travail — à compléter et valider par Studio 124 avant publication. Ce brouillon ne constitue pas une version définitive.",
  },
} as const;

export const studioCopy = {
  meta: { title: "Côté studio | Studio 124" },
  eyebrow: "Côté studio · Accès privé",
  login: {
    title: "Connexion",
    password: "Mot de passe",
    submit: "Se connecter",
    wrong: "Mot de passe incorrect.",
    notConfigured:
      "L'accès studio n'est pas configuré : définissez STUDIO_PASSWORD et SESSION_SECRET dans les variables d'environnement.",
    devHint: "En développement, le mot de passe par défaut est « studio124 ».",
  },
  logout: "Se déconnecter",
} as const;
