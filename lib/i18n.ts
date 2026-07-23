export type Locale = 'en' | 'es' | 'it' | 'de' | 'pt'

export const locales: { code: Locale; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: 'EN' },
  { code: 'es', label: 'Español', flag: 'ES' },
  { code: 'it', label: 'Italiano', flag: 'IT' },
  { code: 'de', label: 'Deutsch', flag: 'DE' },
  { code: 'pt', label: 'Português', flag: 'PT' },
]

/* ---------- Structural schema (language independent) ---------- */

export type PhaseId = 'north' | 'dna' | 'customer' | 'voice' | 'truth' | 'assets'
export type Anim = 'radar' | 'dna' | 'puzzle' | 'megaphone' | 'timer' | 'box'

export type Question =
  | { id: string; type: 'checkbox'; allowOther?: boolean; options: string[] }
  | { id: string; type: 'radio'; allowOther?: boolean; options: string[] }
  | { id: string; type: 'chips'; max: number; options: string[] }
  | { id: string; type: 'toggles'; options: string[] }
  | { id: string; type: 'golden' }
  | { id: string; type: 'area' }
  | { id: string; type: 'file' }
  | { id: string; type: 'group'; fields: string[]; optional?: boolean }

export type Phase = { id: PhaseId; anim: Anim; questions: Question[] }

export const phases: Phase[] = [
  {
    id: 'north',
    anim: 'radar',
    questions: [
      { id: 'audience', type: 'checkbox', allowOther: true, options: ['consumers', 'b2b', 'gov'] },
      { id: 'future', type: 'radio', allowOther: true, options: ['expensive', 'polluted', 'inefficient'] },
    ],
  },
  {
    id: 'dna',
    anim: 'dna',
    questions: [
      { id: 'golden', type: 'golden' },
      { id: 'values', type: 'chips', max: 3, options: ['quality', 'environment', 'privacy', 'innovation', 'human'] },
    ],
  },
  {
    id: 'customer',
    anim: 'puzzle',
    questions: [
      { id: 'pain', type: 'radio', options: ['time', 'money', 'boring', 'effort'] },
      { id: 'stakeholders', type: 'toggles', options: ['clients', 'investors', 'community'] },
    ],
  },
  {
    id: 'voice',
    anim: 'megaphone',
    questions: [
      { id: 'villain', type: 'radio', allowOther: true, options: ['irresponsible', 'bureaucracy', 'unfair'] },
      { id: 'tone', type: 'radio', options: ['expert', 'friendly', 'rebel'] },
    ],
  },
  {
    id: 'truth',
    anim: 'timer',
    questions: [
      { id: 'fiveSeconds', type: 'area' },
      { id: 'cta', type: 'radio', options: ['download', 'account', 'demo', 'buy'] },
    ],
  },
  {
    id: 'assets',
    anim: 'box',
    questions: [
      { id: 'logo', type: 'file' },
      { id: 'links', type: 'group', optional: true, fields: ['website', 'instagram', 'linkedin', 'tiktok'] },
      { id: 'contact', type: 'group', fields: ['email', 'phone', 'address'] },
    ],
  },
]

/* ---------- Copy ---------- */

type QCopy = {
  prompt: string
  hint?: string
  placeholder?: string
  otherPlaceholder?: string
  prefix1?: string
  ph1?: string
  prefix2?: string
  ph2?: string
  button?: string
}

export type Dictionary = {
  brand: string
  kicker: string
  intro: { badge: string; title: string; subtitle: string; begin: string }
  nav: { back: string; next: string; submit: string; submitting: string }
  errors: { required: string; pickOne: string; max: (n: number) => string; other: string }
  otherLabel: string
  optional: string
  phaseOf: (c: number, t: number) => string
  phases: Record<PhaseId, { label: string; title: string; subtitle?: string }>
  q: Record<string, QCopy>
  opt: Record<string, Record<string, string>>
  schedule: {
    badge: string
    title: string
    subtitle: string
    step1: string
    open: string
    step2: string
    confirm: string
    back: string
  }
  success: { title: string; body: string; restart: string }
}

export const dictionaries: Record<Locale, Dictionary> = {
  /* ============================= ENGLISH ============================= */
  en: {
    brand: 'Business Blueprint',
    kicker: 'Better Technologies',
    intro: {
      badge: 'Better Business Design',
      title: "Let's design the future of your business.",
      subtitle: 'Quick, direct, straight-to-the-point questions. Shall we begin?',
      begin: "Let's go!",
    },
    nav: {
      back: 'Back',
      next: 'Next',
      submit: '🚀 Generate my Business Blueprint & Book my Assessment Call',
      submitting: 'Processing…',
    },
    errors: {
      required: 'This field is required',
      pickOne: 'Please pick an option',
      max: (n) => `Choose up to ${n}`,
      other: 'Please complete the “Other” field',
    },
    otherLabel: 'Other',
    optional: 'Optional',
    phaseOf: (c, t) => `Phase ${c} of ${t}`,
    phases: {
      north: { label: 'The North', title: 'The Vision', subtitle: 'Where are we pointing this?' },
      dna: { label: "Your Brand DNA", title: 'The DNA of your brand', subtitle: 'What you stand for.' },
      customer: { label: "Customer's Mind", title: 'Inside your customer’s mind', subtitle: 'Who you serve and how.' },
      voice: { label: 'Voice & Villain', title: 'Your voice and your villain', subtitle: 'Every great story has an enemy.' },
      truth: { label: 'Moment of Truth', title: 'The moment of truth', subtitle: 'Your landing page in 5 seconds.' },
      assets: { label: 'Digital Assets', title: 'Your digital assets', subtitle: 'Almost there — just the key pieces to build your site.' },
    },
    q: {
      audience: { prompt: "Whose life are we solving? (Select all that apply)", otherPlaceholder: 'Something else…' },
      future: { prompt: "If we don't solve this today, the future will be…", otherPlaceholder: 'In 3 words' },
      golden: {
        prompt: 'The Golden Circle, express edition',
        prefix1: 'We exist to',
        ph1: 'your purpose',
        prefix2: 'We do it through',
        ph2: 'your differentiator',
      },
      values: { prompt: 'Which values would you NEVER trade for more money?', hint: 'Choose up to 3' },
      pain: { prompt: "What's your ideal customer's biggest headache today?" },
      stakeholders: { prompt: 'Who is affected by your business? (Swipe to turn on)' },
      villain: { prompt: 'Every great story has a villain. Who is your brand’s enemy?', otherPlaceholder: 'Someone else…' },
      tone: { prompt: 'If your brand were a person talking to your customer, how would it speak?' },
      fiveSeconds: {
        prompt: 'The 5-second rule',
        hint: 'What must your customer understand in the first 5 seconds so they don’t leave?',
        placeholder: 'e.g. That here they can recycle from home and earn money',
      },
      cta: { prompt: 'The one action you want the user to take after reading?' },
      logo: { prompt: 'Upload your visual identity', hint: 'PNG, JPG or SVG', button: 'Upload file' },
      links: { prompt: 'Current digital presence', hint: 'Optional but recommended' },
      contact: { prompt: 'Where do your customers reach you?', hint: 'This info will go on your site' },
      website: { prompt: 'Current website', placeholder: 'www.yoursite.com' },
      instagram: { prompt: 'Instagram', placeholder: '@username' },
      linkedin: { prompt: 'LinkedIn', placeholder: 'Link to your profile or company' },
      tiktok: { prompt: 'TikTok / Other', placeholder: 'Link' },
      email: { prompt: 'Email', placeholder: 'hi@yourcompany.com' },
      phone: { prompt: 'Phone / WhatsApp', placeholder: '+00 000 000 0000' },
      address: { prompt: 'Physical address', placeholder: 'Street, City, Country' },
    },
    opt: {
      audience: { consumers: 'End consumers', b2b: 'Other businesses (B2B)', gov: 'Government / Communities' },
      future: { expensive: 'More expensive', polluted: 'More polluted', inefficient: 'More inefficient' },
      values: {
        quality: 'Extreme quality',
        environment: 'Environmental impact',
        privacy: 'User privacy',
        innovation: 'Constant innovation',
        human: 'Human touch',
      },
      pain: {
        time: 'They have no time',
        money: 'It costs them a lot of money',
        boring: 'Current options are boring or hard',
        effort: "They feel their effort isn't worth it",
      },
      stakeholders: { clients: 'Clients', investors: 'Investors', community: 'Local community' },
      villain: { irresponsible: 'Irresponsible consumption', bureaucracy: 'Slow bureaucracy', unfair: 'Unfair prices' },
      tone: { expert: 'Expert & Formal (wears a suit)', friendly: 'Friendly & Educational (a great teacher)', rebel: 'Rebellious & Direct (breaks the rules)' },
      cta: { download: 'Download the app', account: 'Create an account', demo: 'Book a demo', buy: 'Buy now' },
    },
    schedule: {
      badge: 'Last step',
      title: 'Book your Assessment Call',
      subtitle: "Pick a time and we'll walk you through your new page and explore synergy opportunities together.",
      step1: 'Choose a slot that works for you.',
      open: 'Open the scheduler',
      step2: "Once you've booked, confirm below to finish.",
      confirm: "I've booked my call",
      back: 'Back',
    },
    success: {
      title: 'All set!',
      body: "We're processing your strategy and preparing the canvas for your new website. See you on the call!",
      restart: 'Start another',
    },
  },

  /* ============================= ESPAÑOL ============================= */
  es: {
    brand: 'Business Blueprint',
    kicker: 'Better Technologies',
    intro: {
      badge: 'Better Business Design',
      title: 'Vamos a diseñar el futuro de tu negocio.',
      subtitle: 'Serán preguntas rápidas, directas y al grano. ¿Empezamos?',
      begin: '¡Vamos!',
    },
    nav: {
      back: 'Atrás',
      next: 'Siguiente',
      submit: '🚀 Generar mi Business Blueprint y Agendar mi Assessment Call',
      submitting: 'Procesando…',
    },
    errors: {
      required: 'Este campo es obligatorio',
      pickOne: 'Selecciona una opción',
      max: (n) => `Elige máximo ${n}`,
      other: 'Completa el campo “Otro”',
    },
    otherLabel: 'Otro',
    optional: 'Opcional',
    phaseOf: (c, t) => `Fase ${c} de ${t}`,
    phases: {
      north: { label: 'El Norte', title: 'La Visión', subtitle: '¿Hacia dónde apuntamos?' },
      dna: { label: 'El ADN de tu Marca', title: 'El ADN de tu marca', subtitle: 'Aquello que defiendes.' },
      customer: { label: 'La Mente del Cliente', title: 'En la mente del cliente', subtitle: 'A quién le resuelves y cómo.' },
      voice: { label: 'Tu Voz y Tu Villano', title: 'Tu voz y tu villano', subtitle: 'Toda gran historia tiene un enemigo.' },
      truth: { label: 'El Momento de la Verdad', title: 'El momento de la verdad', subtitle: 'Tu landing page en 5 segundos.' },
      assets: { label: 'Tus Activos Digitales', title: 'Tus activos digitales', subtitle: '¡Casi listos! Solo los elementos clave para armar tu sitio.' },
    },
    q: {
      audience: { prompt: '¿A quién le estamos resolviendo la vida? (Selecciona todas las que apliquen)', otherPlaceholder: 'Algo más…' },
      future: { prompt: 'Si no resolvemos este problema hoy, el futuro será…', otherPlaceholder: 'En 3 palabras' },
      golden: {
        prompt: 'El Círculo Dorado express',
        prefix1: 'Existimos para',
        ph1: 'tu propósito',
        prefix2: 'Lo hacemos mediante',
        ph2: 'tu diferenciador',
      },
      values: { prompt: '¿Qué valores JAMÁS sacrificarías por ganar más dinero?', hint: 'Elige máximo 3' },
      pain: { prompt: '¿Cuál es el mayor dolor de cabeza de tu cliente ideal hoy?' },
      stakeholders: { prompt: '¿Quiénes se ven afectados por tu negocio? (Desliza para encender)' },
      villain: { prompt: 'Toda gran historia tiene un villano. ¿Cuál es el “enemigo” de tu marca?', otherPlaceholder: 'Otro…' },
      tone: { prompt: 'Si tu marca fuera una persona sentada frente a tu cliente, ¿cómo le hablaría?' },
      fiveSeconds: {
        prompt: 'La regla de los 5 segundos',
        hint: '¿Qué tiene que entender tu cliente en los primeros 5 segundos para no irse?',
        placeholder: 'Ej: Que aquí puede reciclar sin salir de casa y ganar dinero',
      },
      cta: { prompt: '¿Qué única acción quieres que tome el usuario al terminar de leer?' },
      logo: { prompt: 'Sube tu identidad visual', hint: 'PNG, JPG o SVG', button: 'Subir archivo' },
      links: { prompt: 'Presencia digital actual', hint: 'Opcional pero recomendado' },
      contact: { prompt: '¿Dónde te contactan tus clientes?', hint: 'Esta info irá en la página' },
      website: { prompt: 'Sitio web actual', placeholder: 'www.tuweb.com' },
      instagram: { prompt: 'Instagram', placeholder: '@usuario' },
      linkedin: { prompt: 'LinkedIn', placeholder: 'Enlace a tu perfil o empresa' },
      tiktok: { prompt: 'TikTok / Otra', placeholder: 'Enlace' },
      email: { prompt: 'Correo electrónico', placeholder: 'hola@tuempresa.com' },
      phone: { prompt: 'Teléfono / WhatsApp', placeholder: '+00 000 000 0000' },
      address: { prompt: 'Dirección física', placeholder: 'Calle, Ciudad, País' },
    },
    opt: {
      audience: { consumers: 'Consumidores finales', b2b: 'Otras empresas (B2B)', gov: 'Gobierno / Comunidades' },
      future: { expensive: 'Más caro', polluted: 'Más contaminado', inefficient: 'Más ineficiente' },
      values: {
        quality: 'Calidad extrema',
        environment: 'Impacto ambiental',
        privacy: 'Privacidad del usuario',
        innovation: 'Innovación constante',
        human: 'Trato humano',
      },
      pain: {
        time: 'No tiene tiempo',
        money: 'Le cuesta mucho dinero',
        boring: 'Las opciones actuales son aburridas o difíciles',
        effort: 'Siente que su esfuerzo no vale la pena',
      },
      stakeholders: { clients: 'Clientes', investors: 'Inversores', community: 'Comunidad local' },
      villain: { irresponsible: 'El consumo irresponsable', bureaucracy: 'La burocracia lenta', unfair: 'Los precios injustos' },
      tone: { expert: 'Experta y Formal (usa traje)', friendly: 'Amigable y Educativa (como un buen profesor)', rebel: 'Rebelde y Directa (rompe las reglas)' },
      cta: { download: 'Descargar la App', account: 'Crear una cuenta', demo: 'Agendar una demostración', buy: 'Comprar ahora' },
    },
    schedule: {
      badge: 'Último paso',
      title: 'Agenda tu Assessment Call',
      subtitle: 'Elige un horario y te mostraremos tu nueva página mientras exploramos juntos oportunidades de sinergia.',
      step1: 'Elige el horario que mejor te venga.',
      open: 'Abrir el agendador',
      step2: 'Cuando hayas reservado, confirma abajo para finalizar.',
      confirm: 'Ya agendé mi call',
      back: 'Atrás',
    },
    success: {
      title: '¡Todo listo!',
      body: 'Estamos procesando tu estrategia y preparando el lienzo para tu nueva web. ¡Nos vemos en la call!',
      restart: 'Empezar otro',
    },
  },

  /* ============================= ITALIANO ============================= */
  it: {
    brand: 'Business Blueprint',
    kicker: 'Better Technologies',
    intro: {
      badge: 'Better Business Design',
      title: 'Progettiamo il futuro della tua attività.',
      subtitle: 'Domande veloci, dirette e al punto. Iniziamo?',
      begin: 'Andiamo!',
    },
    nav: {
      back: 'Indietro',
      next: 'Avanti',
      submit: '🚀 Genera il mio Business Blueprint e Prenota la mia Assessment Call',
      submitting: 'Elaborazione…',
    },
    errors: {
      required: 'Questo campo è obbligatorio',
      pickOne: 'Seleziona un’opzione',
      max: (n) => `Scegli al massimo ${n}`,
      other: 'Completa il campo “Altro”',
    },
    otherLabel: 'Altro',
    optional: 'Facoltativo',
    phaseOf: (c, t) => `Fase ${c} di ${t}`,
    phases: {
      north: { label: 'Il Nord', title: 'La Visione', subtitle: 'Dove stiamo puntando?' },
      dna: { label: 'Il DNA del Brand', title: 'Il DNA del tuo brand', subtitle: 'Ciò che difendi.' },
      customer: { label: 'La Mente del Cliente', title: 'Nella mente del cliente', subtitle: 'Chi servi e come.' },
      voice: { label: 'Voce e Villain', title: 'La tua voce e il tuo villain', subtitle: 'Ogni grande storia ha un nemico.' },
      truth: { label: 'Il Momento della Verità', title: 'Il momento della verità', subtitle: 'La tua landing page in 5 secondi.' },
      assets: { label: 'I Tuoi Asset Digitali', title: 'I tuoi asset digitali', subtitle: 'Ci siamo quasi — solo gli elementi chiave per il tuo sito.' },
    },
    q: {
      audience: { prompt: 'A chi stiamo risolvendo la vita? (Seleziona tutte quelle valide)', otherPlaceholder: 'Qualcos’altro…' },
      future: { prompt: 'Se non risolviamo questo problema oggi, il futuro sarà…', otherPlaceholder: 'In 3 parole' },
      golden: {
        prompt: 'Il Cerchio d’Oro, versione express',
        prefix1: 'Esistiamo per',
        ph1: 'il tuo scopo',
        prefix2: 'Lo facciamo tramite',
        ph2: 'il tuo elemento distintivo',
      },
      values: { prompt: 'Quali valori non sacrificheresti MAI per guadagnare di più?', hint: 'Scegli al massimo 3' },
      pain: { prompt: 'Qual è il più grande grattacapo del tuo cliente ideale oggi?' },
      stakeholders: { prompt: 'Chi è coinvolto dalla tua attività? (Scorri per attivare)' },
      villain: { prompt: 'Ogni grande storia ha un villain. Qual è il “nemico” del tuo brand?', otherPlaceholder: 'Altro…' },
      tone: { prompt: 'Se il tuo brand fosse una persona seduta davanti al cliente, come parlerebbe?' },
      fiveSeconds: {
        prompt: 'La regola dei 5 secondi',
        hint: 'Cosa deve capire il tuo cliente nei primi 5 secondi per non andarsene?',
        placeholder: 'Es: che qui può riciclare da casa e guadagnare',
      },
      cta: { prompt: 'Qual è l’unica azione che vuoi far compiere all’utente dopo la lettura?' },
      logo: { prompt: 'Carica la tua identità visiva', hint: 'PNG, JPG o SVG', button: 'Carica file' },
      links: { prompt: 'Presenza digitale attuale', hint: 'Facoltativo ma consigliato' },
      contact: { prompt: 'Dove ti contattano i clienti?', hint: 'Queste info andranno sul sito' },
      website: { prompt: 'Sito web attuale', placeholder: 'www.tuosito.com' },
      instagram: { prompt: 'Instagram', placeholder: '@utente' },
      linkedin: { prompt: 'LinkedIn', placeholder: 'Link al profilo o all’azienda' },
      tiktok: { prompt: 'TikTok / Altro', placeholder: 'Link' },
      email: { prompt: 'Email', placeholder: 'ciao@tuaazienda.com' },
      phone: { prompt: 'Telefono / WhatsApp', placeholder: '+00 000 000 0000' },
      address: { prompt: 'Indirizzo fisico', placeholder: 'Via, Città, Paese' },
    },
    opt: {
      audience: { consumers: 'Consumatori finali', b2b: 'Altre aziende (B2B)', gov: 'Governo / Comunità' },
      future: { expensive: 'Più costoso', polluted: 'Più inquinato', inefficient: 'Più inefficiente' },
      values: {
        quality: 'Qualità estrema',
        environment: 'Impatto ambientale',
        privacy: 'Privacy dell’utente',
        innovation: 'Innovazione costante',
        human: 'Rapporto umano',
      },
      pain: {
        time: 'Non ha tempo',
        money: 'Gli costa molto denaro',
        boring: 'Le opzioni attuali sono noiose o difficili',
        effort: 'Sente che il suo sforzo non vale la pena',
      },
      stakeholders: { clients: 'Clienti', investors: 'Investitori', community: 'Comunità locale' },
      villain: { irresponsible: 'Il consumo irresponsabile', bureaucracy: 'La burocrazia lenta', unfair: 'I prezzi ingiusti' },
      tone: { expert: 'Esperta e Formale (in giacca e cravatta)', friendly: 'Amichevole ed Educativa (un bravo insegnante)', rebel: 'Ribelle e Diretta (rompe le regole)' },
      cta: { download: 'Scaricare l’app', account: 'Creare un account', demo: 'Prenotare una demo', buy: 'Comprare ora' },
    },
    schedule: {
      badge: 'Ultimo passo',
      title: 'Prenota la tua Assessment Call',
      subtitle: 'Scegli un orario e ti mostreremo la tua nuova pagina esplorando insieme opportunità di sinergia.',
      step1: 'Scegli lo slot che preferisci.',
      open: 'Apri il calendario',
      step2: 'Dopo aver prenotato, conferma qui sotto per finire.',
      confirm: 'Ho prenotato la mia call',
      back: 'Indietro',
    },
    success: {
      title: 'Tutto pronto!',
      body: 'Stiamo elaborando la tua strategia e preparando la tela per il tuo nuovo sito. Ci vediamo alla call!',
      restart: 'Ricomincia',
    },
  },

  /* ============================= DEUTSCH ============================= */
  de: {
    brand: 'Business Blueprint',
    kicker: 'Better Technologies',
    intro: {
      badge: 'Better Business Design',
      title: 'Lass uns die Zukunft deines Unternehmens gestalten.',
      subtitle: 'Schnelle, direkte Fragen auf den Punkt. Fangen wir an?',
      begin: 'Los geht’s!',
    },
    nav: {
      back: 'Zurück',
      next: 'Weiter',
      submit: '🚀 Meinen Business Blueprint erstellen & Assessment Call buchen',
      submitting: 'Wird verarbeitet…',
    },
    errors: {
      required: 'Dieses Feld ist erforderlich',
      pickOne: 'Bitte eine Option wählen',
      max: (n) => `Wähle bis zu ${n}`,
      other: 'Bitte das Feld „Andere“ ausfüllen',
    },
    otherLabel: 'Andere',
    optional: 'Optional',
    phaseOf: (c, t) => `Phase ${c} von ${t}`,
    phases: {
      north: { label: 'Der Norden', title: 'Die Vision', subtitle: 'Wohin steuern wir?' },
      dna: { label: 'Deine Marken-DNA', title: 'Die DNA deiner Marke', subtitle: 'Wofür du stehst.' },
      customer: { label: 'Im Kopf des Kunden', title: 'Im Kopf deines Kunden', subtitle: 'Wen du bedienst und wie.' },
      voice: { label: 'Stimme & Gegner', title: 'Deine Stimme und dein Gegner', subtitle: 'Jede große Geschichte hat einen Feind.' },
      truth: { label: 'Moment der Wahrheit', title: 'Der Moment der Wahrheit', subtitle: 'Deine Landingpage in 5 Sekunden.' },
      assets: { label: 'Deine digitalen Assets', title: 'Deine digitalen Assets', subtitle: 'Fast geschafft — nur noch die Kernelemente für deine Website.' },
    },
    q: {
      audience: { prompt: 'Wem lösen wir das Leben? (Wähle alle Zutreffenden)', otherPlaceholder: 'Etwas anderes…' },
      future: { prompt: 'Wenn wir dieses Problem heute nicht lösen, wird die Zukunft…', otherPlaceholder: 'In 3 Wörtern' },
      golden: {
        prompt: 'Der Golden Circle, Express-Edition',
        prefix1: 'Wir existieren, um',
        ph1: 'dein Zweck',
        prefix2: 'Wir tun es durch',
        ph2: 'dein Alleinstellungsmerkmal',
      },
      values: { prompt: 'Welche Werte würdest du NIEMALS für mehr Geld opfern?', hint: 'Wähle bis zu 3' },
      pain: { prompt: 'Was ist heute das größte Kopfzerbrechen deines idealen Kunden?' },
      stakeholders: { prompt: 'Wer ist von deinem Unternehmen betroffen? (Zum Aktivieren wischen)' },
      villain: { prompt: 'Jede große Geschichte hat einen Gegner. Wer ist der „Feind“ deiner Marke?', otherPlaceholder: 'Andere…' },
      tone: { prompt: 'Wäre deine Marke eine Person gegenüber deinem Kunden, wie würde sie sprechen?' },
      fiveSeconds: {
        prompt: 'Die 5-Sekunden-Regel',
        hint: 'Was muss dein Kunde in den ersten 5 Sekunden verstehen, um zu bleiben?',
        placeholder: 'z. B. Dass man hier von zu Hause recyceln und Geld verdienen kann',
      },
      cta: { prompt: 'Welche eine Aktion soll der Nutzer nach dem Lesen ausführen?' },
      logo: { prompt: 'Lade deine visuelle Identität hoch', hint: 'PNG, JPG oder SVG', button: 'Datei hochladen' },
      links: { prompt: 'Aktuelle digitale Präsenz', hint: 'Optional, aber empfohlen' },
      contact: { prompt: 'Wo erreichen dich deine Kunden?', hint: 'Diese Infos kommen auf die Website' },
      website: { prompt: 'Aktuelle Website', placeholder: 'www.deineseite.com' },
      instagram: { prompt: 'Instagram', placeholder: '@nutzername' },
      linkedin: { prompt: 'LinkedIn', placeholder: 'Link zu Profil oder Firma' },
      tiktok: { prompt: 'TikTok / Andere', placeholder: 'Link' },
      email: { prompt: 'E-Mail', placeholder: 'hallo@deinefirma.com' },
      phone: { prompt: 'Telefon / WhatsApp', placeholder: '+00 000 000 0000' },
      address: { prompt: 'Physische Adresse', placeholder: 'Straße, Stadt, Land' },
    },
    opt: {
      audience: { consumers: 'Endverbraucher', b2b: 'Andere Unternehmen (B2B)', gov: 'Regierung / Gemeinden' },
      future: { expensive: 'Teurer', polluted: 'Verschmutzter', inefficient: 'Ineffizienter' },
      values: {
        quality: 'Extreme Qualität',
        environment: 'Umweltwirkung',
        privacy: 'Privatsphäre der Nutzer',
        innovation: 'Ständige Innovation',
        human: 'Menschlicher Umgang',
      },
      pain: {
        time: 'Er hat keine Zeit',
        money: 'Es kostet ihn viel Geld',
        boring: 'Aktuelle Optionen sind langweilig oder schwierig',
        effort: 'Er fühlt, dass sich sein Aufwand nicht lohnt',
      },
      stakeholders: { clients: 'Kunden', investors: 'Investoren', community: 'Lokale Gemeinschaft' },
      villain: { irresponsible: 'Verantwortungsloser Konsum', bureaucracy: 'Langsame Bürokratie', unfair: 'Unfaire Preise' },
      tone: { expert: 'Expertin & Formell (trägt Anzug)', friendly: 'Freundlich & Lehrreich (ein guter Lehrer)', rebel: 'Rebellisch & Direkt (bricht Regeln)' },
      cta: { download: 'Die App herunterladen', account: 'Ein Konto erstellen', demo: 'Eine Demo buchen', buy: 'Jetzt kaufen' },
    },
    schedule: {
      badge: 'Letzter Schritt',
      title: 'Buche deinen Assessment Call',
      subtitle: 'Wähle einen Termin und wir zeigen dir deine neue Seite, während wir gemeinsam Synergien erkunden.',
      step1: 'Wähle einen passenden Termin.',
      open: 'Kalender öffnen',
      step2: 'Sobald du gebucht hast, bestätige unten, um abzuschließen.',
      confirm: 'Ich habe meinen Call gebucht',
      back: 'Zurück',
    },
    success: {
      title: 'Alles bereit!',
      body: 'Wir verarbeiten deine Strategie und bereiten die Leinwand für deine neue Website vor. Bis zum Call!',
      restart: 'Neu starten',
    },
  },

  /* ============================= PORTUGUÊS ============================= */
  pt: {
    brand: 'Business Blueprint',
    kicker: 'Better Technologies',
    intro: {
      badge: 'Better Business Design',
      title: 'Vamos desenhar o futuro do seu negócio.',
      subtitle: 'Perguntas rápidas, diretas e ao ponto. Vamos começar?',
      begin: 'Vamos!',
    },
    nav: {
      back: 'Voltar',
      next: 'Próximo',
      submit: '🚀 Gerar meu Business Blueprint e Agendar minha Assessment Call',
      submitting: 'Processando…',
    },
    errors: {
      required: 'Este campo é obrigatório',
      pickOne: 'Selecione uma opção',
      max: (n) => `Escolha no máximo ${n}`,
      other: 'Complete o campo “Outro”',
    },
    otherLabel: 'Outro',
    optional: 'Opcional',
    phaseOf: (c, t) => `Fase ${c} de ${t}`,
    phases: {
      north: { label: 'O Norte', title: 'A Visão', subtitle: 'Para onde estamos apontando?' },
      dna: { label: 'O ADN da sua Marca', title: 'O ADN da sua marca', subtitle: 'Aquilo que você defende.' },
      customer: { label: 'A Mente do Cliente', title: 'Na mente do cliente', subtitle: 'Para quem você resolve e como.' },
      voice: { label: 'Sua Voz e Seu Vilão', title: 'Sua voz e seu vilão', subtitle: 'Toda grande história tem um inimigo.' },
      truth: { label: 'O Momento da Verdade', title: 'O momento da verdade', subtitle: 'Sua landing page em 5 segundos.' },
      assets: { label: 'Seus Ativos Digitais', title: 'Seus ativos digitais', subtitle: 'Quase lá — só os elementos-chave para montar seu site.' },
    },
    q: {
      audience: { prompt: 'Para quem estamos resolvendo a vida? (Selecione todas que se aplicam)', otherPlaceholder: 'Outra coisa…' },
      future: { prompt: 'Se não resolvermos este problema hoje, o futuro será…', otherPlaceholder: 'Em 3 palavras' },
      golden: {
        prompt: 'O Círculo Dourado express',
        prefix1: 'Existimos para',
        ph1: 'seu propósito',
        prefix2: 'Fazemos isso por meio de',
        ph2: 'seu diferencial',
      },
      values: { prompt: 'Quais valores você JAMAIS sacrificaria por mais dinheiro?', hint: 'Escolha no máximo 3' },
      pain: { prompt: 'Qual é a maior dor de cabeça do seu cliente ideal hoje?' },
      stakeholders: { prompt: 'Quem é afetado pelo seu negócio? (Deslize para ligar)' },
      villain: { prompt: 'Toda grande história tem um vilão. Qual é o “inimigo” da sua marca?', otherPlaceholder: 'Outro…' },
      tone: { prompt: 'Se sua marca fosse uma pessoa diante do cliente, como ela falaria?' },
      fiveSeconds: {
        prompt: 'A regra dos 5 segundos',
        hint: 'O que seu cliente precisa entender nos primeiros 5 segundos para não sair?',
        placeholder: 'Ex: que aqui ele pode reciclar de casa e ganhar dinheiro',
      },
      cta: { prompt: 'Qual única ação você quer que o usuário tome após ler?' },
      logo: { prompt: 'Envie sua identidade visual', hint: 'PNG, JPG ou SVG', button: 'Enviar arquivo' },
      links: { prompt: 'Presença digital atual', hint: 'Opcional, mas recomendado' },
      contact: { prompt: 'Onde seus clientes entram em contato?', hint: 'Essa info irá no site' },
      website: { prompt: 'Site atual', placeholder: 'www.seusite.com' },
      instagram: { prompt: 'Instagram', placeholder: '@usuario' },
      linkedin: { prompt: 'LinkedIn', placeholder: 'Link do perfil ou empresa' },
      tiktok: { prompt: 'TikTok / Outra', placeholder: 'Link' },
      email: { prompt: 'E-mail', placeholder: 'ola@suaempresa.com' },
      phone: { prompt: 'Telefone / WhatsApp', placeholder: '+00 000 000 0000' },
      address: { prompt: 'Endereço físico', placeholder: 'Rua, Cidade, País' },
    },
    opt: {
      audience: { consumers: 'Consumidores finais', b2b: 'Outras empresas (B2B)', gov: 'Governo / Comunidades' },
      future: { expensive: 'Mais caro', polluted: 'Mais poluído', inefficient: 'Mais ineficiente' },
      values: {
        quality: 'Qualidade extrema',
        environment: 'Impacto ambiental',
        privacy: 'Privacidade do usuário',
        innovation: 'Inovação constante',
        human: 'Trato humano',
      },
      pain: {
        time: 'Não tem tempo',
        money: 'Custa muito dinheiro',
        boring: 'As opções atuais são chatas ou difíceis',
        effort: 'Sente que seu esforço não vale a pena',
      },
      stakeholders: { clients: 'Clientes', investors: 'Investidores', community: 'Comunidade local' },
      villain: { irresponsible: 'O consumo irresponsável', bureaucracy: 'A burocracia lenta', unfair: 'Os preços injustos' },
      tone: { expert: 'Especialista e Formal (usa terno)', friendly: 'Amigável e Educativa (um bom professor)', rebel: 'Rebelde e Direta (quebra as regras)' },
      cta: { download: 'Baixar o app', account: 'Criar uma conta', demo: 'Agendar uma demonstração', buy: 'Comprar agora' },
    },
    schedule: {
      badge: 'Último passo',
      title: 'Agende sua Assessment Call',
      subtitle: 'Escolha um horário e mostraremos sua nova página enquanto exploramos juntos oportunidades de sinergia.',
      step1: 'Escolha o horário que funciona para você.',
      open: 'Abrir o agendador',
      step2: 'Depois de agendar, confirme abaixo para finalizar.',
      confirm: 'Já agendei minha call',
      back: 'Voltar',
    },
    success: {
      title: 'Tudo pronto!',
      body: 'Estamos processando sua estratégia e preparando a tela para o seu novo site. Vejo você na call!',
      restart: 'Começar outro',
    },
  },
}
