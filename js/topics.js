/* Specification topic lists, grouped by teaching year, per subject. */
(function (App) {
  App.TOPICS_BY_SUBJECT = {

    'ancient-history': [
      // Y12 — H407/21 Republic and Empire
      { id: 'ah-augustus', year: 'Y12', unit: 'The Julio-Claudian Emperors', name: 'Augustus, 31 BC–AD 14' },
      { id: 'ah-tiberius', year: 'Y12', unit: 'The Julio-Claudian Emperors', name: 'Tiberius, AD 14–37' },
      { id: 'ah-gaius', year: 'Y12', unit: 'The Julio-Claudian Emperors', name: 'Gaius, AD 37–41' },
      { id: 'ah-claudius', year: 'Y12', unit: 'The Julio-Claudian Emperors', name: 'Claudius, AD 41–54' },
      { id: 'ah-nero', year: 'Y12', unit: 'The Julio-Claudian Emperors', name: 'Nero, AD 54–68' },
      { id: 'ah-rep-constitution', year: 'Y12', unit: 'Breakdown of the Late Republic', name: 'The form of the Constitution' },
      { id: 'ah-rep-challenges', year: 'Y12', unit: 'Breakdown of the Late Republic', name: 'Challenges to the Constitution' },
      { id: 'ah-rep-success', year: 'Y12', unit: 'Breakdown of the Late Republic', name: 'How politicians achieved success' },
      { id: 'ah-rep-social', year: 'Y12', unit: 'Breakdown of the Late Republic', name: 'Social and economic relationships' },
      { id: 'ah-rep-individuals', year: 'Y12', unit: 'Breakdown of the Late Republic', name: 'Key individuals in the breakdown' },
      // Y13 — H407/13 Macedon and the Greek World
      { id: 'ah-persian-challenge', year: 'Y13', unit: 'Relations Between Greek States', name: 'The challenge of the Persian Empire, 492–479 BC' },
      { id: 'ah-greece-conflict', year: 'Y13', unit: 'Relations Between Greek States', name: 'Greece in conflict, 479–446 BC' },
      { id: 'ah-peace-conflict', year: 'Y13', unit: 'Relations Between Greek States', name: 'Peace and conflict, 446–431 BC' },
      { id: 'ah-archidamian', year: 'Y13', unit: 'Relations Between Greek States', name: 'The Archidamian War, 431–420 BC' },
      { id: 'ah-peloponnesian-end', year: 'Y13', unit: 'Relations Between Greek States', name: 'End of the Peloponnesian War, 419–404 BC' },
      { id: 'ah-philip-macedon', year: 'Y13', unit: 'The Rise of Macedon', name: "Philip and the growth of Macedonian power" },
      { id: 'ah-alexander-career', year: 'Y13', unit: 'The Rise of Macedon', name: "The major events of Alexander's career" },
      { id: 'ah-philip-alexander-aims', year: 'Y13', unit: 'The Rise of Macedon', name: 'Change and continuity in their aims' },
      { id: 'ah-philip-alexander-character', year: 'Y13', unit: 'The Rise of Macedon', name: 'The character and beliefs of both men' },
      { id: 'ah-philip-alexander-relationships', year: 'Y13', unit: 'The Rise of Macedon', name: 'Relationships with the army, Greeks and conquered states' },
    ],

    'maths': [
      // Y12
      { id: 'ma-algebra', year: 'Y12', unit: 'Pure', name: 'Algebraic expressions, indices and surds' },
      { id: 'ma-quadratics', year: 'Y12', unit: 'Pure', name: 'Quadratic functions and equations' },
      { id: 'ma-simultaneous', year: 'Y12', unit: 'Pure', name: 'Simultaneous equations and inequalities' },
      { id: 'ma-polynomials', year: 'Y12', unit: 'Pure', name: 'Polynomials, graphs and transformations' },
      { id: 'ma-binomial', year: 'Y12', unit: 'Pure', name: 'The binomial expansion' },
      { id: 'ma-coord-geom', year: 'Y12', unit: 'Pure', name: 'Coordinate geometry: lines and circles' },
      { id: 'ma-trig-1', year: 'Y12', unit: 'Pure', name: 'Trigonometry: rules, graphs and identities' },
      { id: 'ma-exp-log-1', year: 'Y12', unit: 'Pure', name: 'Exponentials and logarithms' },
      { id: 'ma-differentiation-1', year: 'Y12', unit: 'Pure', name: 'Differentiation: gradients and stationary points' },
      { id: 'ma-integration-1', year: 'Y12', unit: 'Pure', name: 'Integration: reverse of differentiation, area' },
      { id: 'ma-vectors-1', year: 'Y12', unit: 'Pure', name: 'Vectors (2D)' },
      { id: 'ma-sequences-1', year: 'Y12', unit: 'Pure', name: 'Sequences and series' },
      { id: 'ma-sampling', year: 'Y12', unit: 'Statistics', name: 'Statistical sampling' },
      { id: 'ma-data', year: 'Y12', unit: 'Statistics', name: 'Data presentation and interpretation' },
      { id: 'ma-probability', year: 'Y12', unit: 'Statistics', name: 'Probability' },
      { id: 'ma-distributions-1', year: 'Y12', unit: 'Statistics', name: 'Statistical distributions (binomial)' },
      { id: 'ma-hypothesis-1', year: 'Y12', unit: 'Statistics', name: 'Statistical hypothesis testing (binomial)' },
      { id: 'ma-mechanics-quantities', year: 'Y12', unit: 'Mechanics', name: 'Modelling and quantities in mechanics' },
      { id: 'ma-kinematics-1', year: 'Y12', unit: 'Mechanics', name: 'Kinematics (constant acceleration)' },
      { id: 'ma-forces-1', year: 'Y12', unit: 'Mechanics', name: "Forces and Newton's laws" },
      // Y13
      { id: 'ma-proof', year: 'Y13', unit: 'Pure', name: 'Proof (contradiction, deduction, exhaustion)' },
      { id: 'ma-algebra-2', year: 'Y13', unit: 'Pure', name: 'Further algebra: partial fractions and functions' },
      { id: 'ma-trig-2', year: 'Y13', unit: 'Pure', name: 'Further trigonometry: radians and identities' },
      { id: 'ma-parametric', year: 'Y13', unit: 'Pure', name: 'Parametric equations' },
      { id: 'ma-sequences-2', year: 'Y13', unit: 'Pure', name: 'Further sequences and series' },
      { id: 'ma-differentiation-2', year: 'Y13', unit: 'Pure', name: 'Further differentiation (chain, product, quotient, implicit)' },
      { id: 'ma-integration-2', year: 'Y13', unit: 'Pure', name: 'Further integration (substitution, by parts, DEs)' },
      { id: 'ma-numerical', year: 'Y13', unit: 'Pure', name: 'Numerical methods' },
      { id: 'ma-vectors-2', year: 'Y13', unit: 'Pure', name: 'Further vectors (3D)' },
      { id: 'ma-conditional-prob', year: 'Y13', unit: 'Statistics', name: 'Conditional probability' },
      { id: 'ma-normal', year: 'Y13', unit: 'Statistics', name: 'The Normal distribution' },
      { id: 'ma-hypothesis-2', year: 'Y13', unit: 'Statistics', name: 'Further hypothesis testing (correlation, Normal)' },
      { id: 'ma-kinematics-2', year: 'Y13', unit: 'Mechanics', name: 'Further kinematics (variable acceleration)' },
      { id: 'ma-moments', year: 'Y13', unit: 'Mechanics', name: 'Moments' },
      { id: 'ma-forces-2', year: 'Y13', unit: 'Mechanics', name: 'Further forces, projectiles and connected particles' },
    ],

    'economics': [
      // Y12 — Theme 1 & Theme 3
      { id: 'ec-nature', year: 'Y12', unit: 'Theme 1: Markets & Market Failure', name: '1.1 Nature of economics' },
      { id: 'ec-markets-work', year: 'Y12', unit: 'Theme 1: Markets & Market Failure', name: '1.2 How markets work' },
      { id: 'ec-market-failure', year: 'Y12', unit: 'Theme 1: Markets & Market Failure', name: '1.3 Market failure' },
      { id: 'ec-gov-intervention-1', year: 'Y12', unit: 'Theme 1: Markets & Market Failure', name: '1.4 Government intervention' },
      { id: 'ec-business-growth', year: 'Y12', unit: 'Theme 3: Business & Labour Markets', name: '3.1 Business growth' },
      { id: 'ec-business-objectives', year: 'Y12', unit: 'Theme 3: Business & Labour Markets', name: '3.2 Business objectives' },
      { id: 'ec-revenue-costs', year: 'Y12', unit: 'Theme 3: Business & Labour Markets', name: '3.3 Revenues, costs and profits' },
      { id: 'ec-market-structures', year: 'Y12', unit: 'Theme 3: Business & Labour Markets', name: '3.4 Market structures' },
      { id: 'ec-labour-market', year: 'Y12', unit: 'Theme 3: Business & Labour Markets', name: '3.5 Labour market' },
      { id: 'ec-gov-intervention-3', year: 'Y12', unit: 'Theme 3: Business & Labour Markets', name: '3.6 Government intervention' },
      // Y13 — Theme 2 & Theme 4
      { id: 'ec-econ-performance', year: 'Y13', unit: 'Theme 2: The UK Economy', name: '2.1 Measures of economic performance' },
      { id: 'ec-agg-demand', year: 'Y13', unit: 'Theme 2: The UK Economy', name: '2.2 Aggregate demand (AD)' },
      { id: 'ec-agg-supply', year: 'Y13', unit: 'Theme 2: The UK Economy', name: '2.3 Aggregate supply (AS)' },
      { id: 'ec-national-income', year: 'Y13', unit: 'Theme 2: The UK Economy', name: '2.4 National income' },
      { id: 'ec-econ-growth', year: 'Y13', unit: 'Theme 2: The UK Economy', name: '2.5 Economic growth' },
      { id: 'ec-macro-policy', year: 'Y13', unit: 'Theme 2: The UK Economy', name: '2.6 Macroeconomic objectives and policies' },
      { id: 'ec-intl-econ', year: 'Y13', unit: 'Theme 4: A Global Perspective', name: '4.1 International economics' },
      { id: 'ec-poverty-inequality', year: 'Y13', unit: 'Theme 4: A Global Perspective', name: '4.2 Poverty and inequality' },
      { id: 'ec-emerging-economies', year: 'Y13', unit: 'Theme 4: A Global Perspective', name: '4.3 Emerging and developing economies' },
      { id: 'ec-financial-sector', year: 'Y13', unit: 'Theme 4: A Global Perspective', name: '4.4 The financial sector' },
      { id: 'ec-state-role', year: 'Y13', unit: 'Theme 4: A Global Perspective', name: '4.5 Role of the state in the macroeconomy' },
    ],
  };

  App.getTopics = function (subjectId) {
    return App.TOPICS_BY_SUBJECT[subjectId] || [];
  };

  App.getTopic = function (subjectId, topicId) {
    return App.getTopics(subjectId).find(function (t) { return t.id === topicId; });
  };

  App.getTopicsByYear = function (subjectId, year) {
    return App.getTopics(subjectId).filter(function (t) { return t.year === year; });
  };
})(window.App = window.App || {});
