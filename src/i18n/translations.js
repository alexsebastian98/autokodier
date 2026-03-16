export const translations = {
  en: {
    // Sidebar
    'nav.clinicalAI': 'Clinical AI',
    'nav.dashboard': 'Dashboard',
    'nav.coder': 'Coder',
    'nav.history': 'History',
    'nav.analytics': 'Analytics',

    // TopBar
    'topbar.subtitle': 'Autocoding engine for clinical documentation',
    'topbar.title': 'ICD-10-GM Operations Console',
    'topbar.demo': 'Demo Mode',
    'topbar.icdTag': 'ICD-10-GM (Germany)',

    // Dashboard
    'dashboard.codedToday': 'Coded today',
    'dashboard.codedTodayHelper': 'Total notes processed in this session',
    'dashboard.avgConfidence': 'Average confidence',
    'dashboard.avgConfidenceHelper': 'Mean confidence across all suggestions',
    'dashboard.timeSaved': 'Time saved',
    'dashboard.timeSavedHelper': 'Estimated coding effort avoided',
    'dashboard.errorRate': 'Error rate',
    'dashboard.errorRateHelper': 'Pending records over total history',
    'dashboard.recentActivity': 'Recent Activity',
    'dashboard.chartTitle': 'Coded cases by ICD chapter (7 days)',

    // Coder
    'coder.inputTitle': 'Clinical note input',
    'coder.inputSubtitle':
      'Paste a German clinical note. The mock multilingual BERT classifier returns top ICD-10-GM suggestions.',
    'coder.placeholder': 'Paste clinical findings here...',
    'coder.characters': 'characters',
    'coder.tokens': 'tokens (preview)',
    'coder.loadCardiology': 'Load Cardiology Example',
    'coder.loadPulmonology': 'Load Pulmonology Example',
    'coder.loadNeurology': 'Load Neurology Example',
    'coder.coding': 'Coding note...',
    'coder.codeNote': 'Code Note',
    'coder.lastProcessing': 'Last processing',
    'coder.ms': 'ms',
    'coder.tokensBackend': 'tokens (backend)',
    'coder.suggestionsTitle': 'Top 5 ICD-10-GM Suggestions',
    'coder.suggestionsSubtitle': 'Review model confidence and accept relevant diagnoses.',
    'coder.noSuggestions': 'No suggestions yet. Submit a note to start coding.',
    'coder.acceptedCodesTitle': 'Accepted Codes',
    'coder.clear': 'Clear',
    'coder.noAccepted': 'No accepted codes for the active note.',
    'coder.remove': 'Remove',
    'coder.exportFhir': 'Export Accepted Codes as FHIR',

    // CodeCard
    'codeCard.accept': 'Accept',
    'codeCard.fhirExport': 'FHIR Export',

    // ConfidenceBar
    'confidence.label': 'Confidence',

    // History
    'history.title': 'Coding History',
    'history.subtitle': 'Review encoded notes and acceptance state.',
    'history.category': 'Category',
    'history.sortConfidence': 'Sort confidence',
    'history.highToLow': 'High to low',
    'history.lowToHigh': 'Low to high',
    'history.col.timestamp': 'Timestamp',
    'history.col.notePreview': 'Note preview',
    'history.col.topCode': 'Top code',
    'history.col.confidence': 'Confidence',
    'history.col.category': 'Category',
    'history.col.status': 'Status',

    // Analytics
    'analytics.modelInfo': 'Model Info',
    'analytics.modelName': 'Model name',
    'analytics.modelNameValue': 'bert-base-multilingual-cased (mock fine-tune)',
    'analytics.trainingNote': 'Training note',
    'analytics.trainingNoteValue': 'Demonstration classifier with deterministic keyword scoring',
    'analytics.supportedLanguage': 'Supported language',
    'analytics.supportedLanguageValue': 'German clinical notes',
    'analytics.icdVersion': 'ICD version',
    'analytics.icdVersionValue': 'ICD-10-GM 2024',

    // Charts
    'chart.categoryTitle': 'Cases by ICD chapter',
    'chart.trendTitle': 'Confidence Trend (30 days)',
    'chart.volumeTitle': 'Daily Coding Volume',
    'chart.pieTitle': 'Distribution by ICD chapter',

    // Toast messages
    'toast.codedSuccess': 'Clinical note coded successfully',
    'toast.emptyNote': 'Please provide a clinical note before coding.',
    'toast.codingFailed': 'Coding request failed. Check backend availability.',
    'toast.codeAccepted': 'Code {{code}} accepted',
    'toast.alreadyAccepted': 'Code already accepted for this note.',
    'toast.noCodeForExport': 'No accepted code available for export.',
    'toast.fhirDownloaded': 'FHIR bundle downloaded',

    // Date / number locale
    'locale': 'en-GB',
  },

  de: {
    // Sidebar
    'nav.clinicalAI': 'Klinische KI',
    'nav.dashboard': 'Dashboard',
    'nav.coder': 'Kodierer',
    'nav.history': 'Verlauf',
    'nav.analytics': 'Analytik',

    // TopBar
    'topbar.subtitle': 'Automatische Kodierung klinischer Dokumentation',
    'topbar.title': 'ICD-10-GM Betriebskonsole',
    'topbar.demo': 'Demo-Modus',
    'topbar.icdTag': 'ICD-10-GM (Deutschland)',

    // Dashboard
    'dashboard.codedToday': 'Heute kodiert',
    'dashboard.codedTodayHelper': 'Gesamt verarbeitete Befunde in dieser Sitzung',
    'dashboard.avgConfidence': 'Ø Konfidenz',
    'dashboard.avgConfidenceHelper': 'Mittlere Konfidenz aller Vorschläge',
    'dashboard.timeSaved': 'Zeitersparnis',
    'dashboard.timeSavedHelper': 'Geschätzter eingesparter Kodieraufwand',
    'dashboard.errorRate': 'Fehlerquote',
    'dashboard.errorRateHelper': 'Ausstehende Einträge im Verhältnis zum Gesamtverlauf',
    'dashboard.recentActivity': 'Letzte Aktivität',
    'dashboard.chartTitle': 'Kodierte Fälle nach ICD-Kapitel (7 Tage)',

    // Coder
    'coder.inputTitle': 'Klinischer Befund',
    'coder.inputSubtitle':
      'Klinischen Befund auf Deutsch einfügen. Der Mock-multilinguale BERT-Klassifikator liefert die besten ICD-10-GM-Vorschläge.',
    'coder.placeholder': 'Klinische Befunde hier einfügen…',
    'coder.characters': 'Zeichen',
    'coder.tokens': 'Tokens (Vorschau)',
    'coder.loadCardiology': 'Kardiologie-Beispiel laden',
    'coder.loadPulmonology': 'Pulmologie-Beispiel laden',
    'coder.loadNeurology': 'Neurologie-Beispiel laden',
    'coder.coding': 'Befund wird kodiert…',
    'coder.codeNote': 'Befund kodieren',
    'coder.lastProcessing': 'Letzte Verarbeitung',
    'coder.ms': 'ms',
    'coder.tokensBackend': 'Tokens (Backend)',
    'coder.suggestionsTitle': 'Top 5 ICD-10-GM Vorschläge',
    'coder.suggestionsSubtitle': 'Modellkonfidenz prüfen und relevante Diagnosen akzeptieren.',
    'coder.noSuggestions': 'Noch keine Vorschläge. Befund einreichen, um die Kodierung zu starten.',
    'coder.acceptedCodesTitle': 'Akzeptierte Codes',
    'coder.clear': 'Leeren',
    'coder.noAccepted': 'Keine akzeptierten Codes für den aktiven Befund.',
    'coder.remove': 'Entfernen',
    'coder.exportFhir': 'Akzeptierte Codes als FHIR exportieren',

    // CodeCard
    'codeCard.accept': 'Akzeptieren',
    'codeCard.fhirExport': 'FHIR-Export',

    // ConfidenceBar
    'confidence.label': 'Konfidenz',

    // History
    'history.title': 'Kodierverlauf',
    'history.subtitle': 'Kodierte Befunde und Akzeptanzstatus prüfen.',
    'history.category': 'Kategorie',
    'history.sortConfidence': 'Konfidenz sortieren',
    'history.highToLow': 'Hoch nach niedrig',
    'history.lowToHigh': 'Niedrig nach hoch',
    'history.col.timestamp': 'Zeitstempel',
    'history.col.notePreview': 'Befundvorschau',
    'history.col.topCode': 'Hauptcode',
    'history.col.confidence': 'Konfidenz',
    'history.col.category': 'Kategorie',
    'history.col.status': 'Status',

    // Analytics
    'analytics.modelInfo': 'Modell-Info',
    'analytics.modelName': 'Modellname',
    'analytics.modelNameValue': 'bert-base-multilingual-cased (Mock-Feinabstimmung)',
    'analytics.trainingNote': 'Trainingshinweis',
    'analytics.trainingNoteValue': 'Demonstrationsklassifikator mit deterministischem Keyword-Scoring',
    'analytics.supportedLanguage': 'Unterstützte Sprache',
    'analytics.supportedLanguageValue': 'Deutsche klinische Befunde',
    'analytics.icdVersion': 'ICD-Version',
    'analytics.icdVersionValue': 'ICD-10-GM 2024',

    // Charts
    'chart.categoryTitle': 'Fälle nach ICD-Kapitel',
    'chart.trendTitle': 'Konfidenz-Trend (30 Tage)',
    'chart.volumeTitle': 'Tägliches Kodiervolumen',
    'chart.pieTitle': 'Verteilung nach ICD-Kapitel',

    // Toast messages
    'toast.codedSuccess': 'Klinischer Befund erfolgreich kodiert',
    'toast.emptyNote': 'Bitte einen klinischen Befund eingeben.',
    'toast.codingFailed': 'Kodierungsanfrage fehlgeschlagen. Backend-Verfügbarkeit prüfen.',
    'toast.codeAccepted': 'Code {{code}} akzeptiert',
    'toast.alreadyAccepted': 'Code für diesen Befund bereits akzeptiert.',
    'toast.noCodeForExport': 'Kein akzeptierter Code für den Export verfügbar.',
    'toast.fhirDownloaded': 'FHIR-Bundle heruntergeladen',

    // Date / number locale
    'locale': 'de-DE',
  },
};
