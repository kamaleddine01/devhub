// Contenu de la matière « Arabe ». Les blocs marqués rtl: true s'affichent de droite à gauche.
export default [
  {
    category: 'cours', kind: 'lecon', chapter: 'ch1', level: 'debutant', minutes: 15, date: '2026-10-20',
    title: 'La lettre administrative — الرسالة الإدارية',
    description: 'Les éléments obligatoires d’une lettre administrative et un modèle de demande de stage.',
    content: [
      { p: 'La lettre administrative suit une structure fixe. Voici ses éléments, dans l’ordre où ils apparaissent :' },
      { list: ['المرسِل: الاسم والصفة والعنوان', 'المكان والتاريخ', 'المرسَل إليه', 'الموضوع', 'عبارة المخاطبة: السيد المدير المحترم،', 'التحية: تحية طيبة وبعد،', 'صلب الموضوع', 'الخاتمة وعبارة المجاملة', 'التوقيع'], rtl: true },
      { h: 'Modèle : demande de stage — طلب تدريب' },
      { quote: 'من: سارة العمراني، متدربة بشعبة التطوير الرقمي\nإلى: السيد مدير الشركة المحترم\nالموضوع: طلب إجراء تدريب\n\nسيدي المدير المحترم،\nتحية طيبة وبعد،\n\nيشرفني أن ألتمس من سيادتكم الموافقة على إجراء تدريب بمؤسستكم لمدة شهر ابتداءً من ثاني مارس، وذلك في إطار تكويني في شعبة التطوير الرقمي.\n\nوفي انتظار ردكم الإيجابي، تقبلوا مني فائق التقدير والاحترام.\n\nالإمضاء', rtl: true },
    ],
  },
  {
    category: 'cours', kind: 'resume', chapter: 'ch2', level: 'debutant', minutes: 5, date: '2026-10-27',
    title: 'Fiche résumé : les connecteurs logiques — أدوات الربط',
    description: 'Relier ses idées selon leur fonction : ajouter, justifier, conclure, opposer.',
    content: [
      { list: ['للإضافة: و، كما، بالإضافة إلى، فضلاً عن', 'للتعليل: لأنّ، بسبب، نظراً لـ', 'للاستنتاج: إذن، لذلك، وبالتالي', 'للمقابلة: لكنّ، غير أنّ، في حين', 'للترتيب: أولاً، ثانياً، أخيراً'], rtl: true },
    ],
  },
  { category: 'cours', kind: 'pdf', chapter: 'ch3', level: 'debutant', minutes: 25, date: '2026-11-10', title: 'Communication orale — التواصل الشفهي', description: 'Présenter un projet et argumenter à l’oral en arabe.', file: null },

  {
    category: 'exercices', type: 'application', chapter: 'ch1', level: 'debutant', minutes: 25,
    title: 'Rédiger une demande d’attestation',
    description: 'Rédiger une lettre administrative adressée au directeur de l’établissement pour demander une attestation d’inscription, en respectant tous les éléments de la structure.',
    hints: ['Reprenez la liste des éléments de la leçon du chapitre 1.', 'Terminez par une formule de politesse adaptée.'],
  },
];
